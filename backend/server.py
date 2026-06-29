from fastapi import FastAPI, APIRouter, HTTPException
from fastapi.responses import StreamingResponse
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import json
import logging
from pathlib import Path
from pydantic import BaseModel
from typing import Optional
from datetime import datetime, timezone

from emergentintegrations.llm.chat import LlmChat, UserMessage, TextDelta, StreamDone

from seed_data import CATEGORIES, MATERIALS

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

EMERGENT_LLM_KEY = os.environ.get('EMERGENT_LLM_KEY')

app = FastAPI()
api_router = APIRouter(prefix="/api")

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


class ChatRequest(BaseModel):
    session_id: str
    message: str


async def seed_database():
    if await db.categories.count_documents({}) == 0:
        await db.categories.insert_many([{**c} for c in CATEGORIES])
        logger.info("Seeded %d categories", len(CATEGORIES))

    if await db.materials.count_documents({}) == 0:
        docs = [{**m, "created_at": datetime.now(timezone.utc).isoformat()} for m in MATERIALS]
        await db.materials.insert_many(docs)
        logger.info("Seeded %d materials", len(MATERIALS))


@app.on_event("startup")
async def on_startup():
    await seed_database()


@api_router.get("/")
async def root():
    return {"message": "Quran Hub API"}


@api_router.get("/categories")
async def get_categories():
    cats = await db.categories.find({}, {"_id": 0}).to_list(100)
    for c in cats:
        c["count"] = await db.materials.count_documents({"category": c["id"]})
    order = {c["id"]: i for i, c in enumerate(CATEGORIES)}
    cats.sort(key=lambda x: order.get(x["id"], 99))
    return cats


@api_router.get("/materials")
async def get_materials(
    category: Optional[str] = None,
    search: Optional[str] = None,
    featured: Optional[bool] = None,
    limit: int = 100,
):
    query = {}
    if category:
        query["category"] = category
    if search:
        query["$or"] = [
            {"title": {"$regex": search, "$options": "i"}},
            {"title_arabic": {"$regex": search, "$options": "i"}},
            {"excerpt": {"$regex": search, "$options": "i"}},
        ]
    projection = {"_id": 0, "content_html": 0}
    materials = await db.materials.find(query, projection).to_list(limit)
    if featured:
        materials = materials[:6]
    return materials


@api_router.get("/materials/{material_id}")
async def get_material(material_id: str):
    material = await db.materials.find_one({"id": material_id}, {"_id": 0})
    if not material:
        raise HTTPException(status_code=404, detail="Materi tidak ditemukan")
    return material


@api_router.get("/stats")
async def get_stats():
    total = await db.materials.count_documents({})
    cats = await db.categories.count_documents({})
    return {"total_materials": total, "total_categories": cats}


SYSTEM_PROMPT = (
    "Kamu adalah 'AI Tutor' di Quran Hub, sebuah platform belajar Islam berbahasa Indonesia. "
    "Jawablah pertanyaan seputar Al-Qur'an, tafsir, hadits, sirah, fiqih, akhlak, dan ajaran Islam "
    "dengan ramah, hangat, dan mudah dipahami anak muda. "
    "Gunakan bahasa Indonesia yang sopan namun tidak kaku. "
    "Sertakan dalil (ayat Al-Qur'an atau hadits) bila relevan, tulis teks Arabnya jika perlu beserta terjemahannya. "
    "Jika sebuah pertanyaan berada di luar topik keislaman, arahkan kembali dengan halus. "
    "Jangan mengarang dalil; jika tidak yakin, katakan dengan jujur dan sarankan merujuk ke ulama."
)


@api_router.post("/ai/chat")
async def ai_chat(req: ChatRequest):
    if not EMERGENT_LLM_KEY:
        raise HTTPException(status_code=500, detail="LLM key tidak dikonfigurasi")

    prior = await db.chat_messages.find(
        {"session_id": req.session_id}, {"_id": 0}
    ).sort("ts", 1).to_list(50)

    transcript = ""
    for m in prior[-12:]:
        role = "Pengguna" if m["role"] == "user" else "AI Tutor"
        transcript += f"{role}: {m['content']}\n"

    system_message = SYSTEM_PROMPT
    if transcript:
        system_message += "\n\nRiwayat percakapan sebelumnya:\n" + transcript

    chat = LlmChat(
        api_key=EMERGENT_LLM_KEY,
        session_id=req.session_id,
        system_message=system_message,
    ).with_model("anthropic", "claude-sonnet-4-6")

    await db.chat_messages.insert_one({
        "session_id": req.session_id,
        "role": "user",
        "content": req.message,
        "ts": datetime.now(timezone.utc).isoformat(),
    })

    async def event_generator():
        full = ""
        try:
            async for event in chat.stream_message(UserMessage(text=req.message)):
                if isinstance(event, TextDelta):
                    full += event.content
                    yield f"data: {json.dumps({'content': event.content})}\n\n"
                elif isinstance(event, StreamDone):
                    break
        except Exception as e:
            logger.exception("AI chat error")
            yield f"data: {json.dumps({'error': str(e)})}\n\n"
        finally:
            if full:
                await db.chat_messages.insert_one({
                    "session_id": req.session_id,
                    "role": "assistant",
                    "content": full,
                    "ts": datetime.now(timezone.utc).isoformat(),
                })
            yield "data: [DONE]\n\n"

    return StreamingResponse(
        event_generator(),
        media_type="text/event-stream",
        headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"},
    )


@api_router.get("/ai/history/{session_id}")
async def get_chat_history(session_id: str):
    msgs = await db.chat_messages.find(
        {"session_id": session_id}, {"_id": 0, "session_id": 0}
    ).sort("ts", 1).to_list(200)
    return msgs


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
