from fastapi import FastAPI, APIRouter, HTTPException, Header, Depends
from fastapi.responses import StreamingResponse
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import re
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
ADMIN_TOKEN = os.environ.get('ADMIN_TOKEN')

app = FastAPI()
api_router = APIRouter(prefix="/api")

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


class ChatRequest(BaseModel):
    session_id: str
    message: str
    material_id: Optional[str] = None


class MaterialIn(BaseModel):
    title: str
    title_arabic: str = ""
    category: str
    level: str = "Pemula"
    duration: int = 15
    excerpt: str = ""
    thumbnail: str = ""
    content_html: str
    id: Optional[str] = None


def slugify(text: str) -> str:
    text = text.lower().strip()
    text = re.sub(r"[^a-z0-9\s-]", "", text)
    text = re.sub(r"\s+", "-", text)
    return text[:60].strip("-") or "materi"


def make_excerpt(html: str) -> str:
    return strip_html(html, 220)


def strip_html(html: str, limit: int = 6000) -> str:
    # Drop head/style/script blocks so CSS/JS never leaks into plain text
    cleaned = re.sub(r"<head[\s\S]*?</head>", " ", html, flags=re.IGNORECASE)
    cleaned = re.sub(r"<(script|style)[\s\S]*?</\1>", " ", cleaned, flags=re.IGNORECASE)
    plain = re.sub(r"<[^>]+>", " ", cleaned)
    plain = re.sub(r"\s+", " ", plain).strip()
    return plain[:limit]


async def require_admin(x_admin_token: str = Header(default="")):
    if not ADMIN_TOKEN or x_admin_token != ADMIN_TOKEN:
        raise HTTPException(status_code=401, detail="Token admin tidak valid")
    return True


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


# ----------------------------- Admin CRUD -----------------------------
@api_router.post("/admin/verify")
async def admin_verify(_: bool = Depends(require_admin)):
    return {"ok": True}


@api_router.post("/admin/materials")
async def create_material(payload: MaterialIn, _: bool = Depends(require_admin)):
    valid_cats = {c["id"] for c in CATEGORIES}
    if payload.category not in valid_cats:
        raise HTTPException(status_code=400, detail="Kategori tidak valid")

    mid = payload.id or slugify(payload.title)
    base = mid
    n = 1
    while await db.materials.find_one({"id": mid}):
        n += 1
        mid = f"{base}-{n}"

    doc = payload.model_dump()
    doc["id"] = mid
    if not doc.get("excerpt"):
        doc["excerpt"] = make_excerpt(doc["content_html"])
    doc["created_at"] = datetime.now(timezone.utc).isoformat()
    await db.materials.insert_one(doc)
    doc.pop("_id", None)
    return doc


@api_router.put("/admin/materials/{material_id}")
async def update_material(material_id: str, payload: MaterialIn, _: bool = Depends(require_admin)):
    existing = await db.materials.find_one({"id": material_id})
    if not existing:
        raise HTTPException(status_code=404, detail="Materi tidak ditemukan")
    update = payload.model_dump(exclude={"id"})
    if not update.get("excerpt"):
        update["excerpt"] = make_excerpt(update["content_html"])
    await db.materials.update_one({"id": material_id}, {"$set": update})
    doc = await db.materials.find_one({"id": material_id}, {"_id": 0})
    return doc


@api_router.delete("/admin/materials/{material_id}")
async def delete_material(material_id: str, _: bool = Depends(require_admin)):
    res = await db.materials.delete_one({"id": material_id})
    if res.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Materi tidak ditemukan")
    return {"ok": True, "deleted": material_id}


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

    # Inject the currently-open material so the tutor is ready to discuss it.
    if req.material_id:
        mat = await db.materials.find_one({"id": req.material_id}, {"_id": 0})
        if mat:
            context = strip_html(mat.get("content_html", ""), 6000)
            system_message += (
                "\n\nKONTEKS: Pengguna sedang membuka materi di bawah ini. "
                "Jadikan ini rujukan utama saat menjawab, dan kaitkan jawabanmu dengan materi ini.\n"
                f"JUDUL MATERI: {mat.get('title','')}\n"
                f"ISI MATERI:\n{context}"
            )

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
