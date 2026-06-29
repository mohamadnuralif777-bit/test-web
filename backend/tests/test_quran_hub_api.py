"""Backend API tests for Quran Hub."""
import os
import json
import uuid
import requests
import pytest

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "https://quran-reader-322.preview.emergentagent.com").rstrip("/")
API = f"{BASE_URL}/api"

EXPECTED_MATERIAL_IDS = {
    "tafsir-al-zalzalah",
    "pengantar-ilmu-hadits",
    "adab-terhadap-guru",
    "tafsir-al-alaq",
    "tafsir-ad-duha",
    "hijrah-ke-madinah",
    "fiqih-thaharah",
    "kewajiban-terhadap-quran",
}


# Categories
class TestCategories:
    def test_get_categories(self):
        r = requests.get(f"{API}/categories", timeout=20)
        assert r.status_code == 200
        data = r.json()
        assert isinstance(data, list)
        assert len(data) == 6
        for c in data:
            assert "id" in c and "label" in c and "count" in c
            assert isinstance(c["count"], int)
        ids = {c["id"] for c in data}
        assert {"tafsir", "hadits", "sirah", "fiqih", "kisah-nabi", "akhlak"} == ids


# Materials list
class TestMaterials:
    def test_list_materials(self):
        r = requests.get(f"{API}/materials", timeout=20)
        assert r.status_code == 200
        data = r.json()
        assert isinstance(data, list)
        assert len(data) == 8
        ids = {m["id"] for m in data}
        assert EXPECTED_MATERIAL_IDS == ids
        # content_html should be excluded from list
        for m in data:
            assert "content_html" not in m
            assert "title" in m and "category" in m

    def test_filter_by_category_tafsir(self):
        r = requests.get(f"{API}/materials", params={"category": "tafsir"}, timeout=20)
        assert r.status_code == 200
        data = r.json()
        assert len(data) >= 1
        assert all(m["category"] == "tafsir" for m in data)
        ids = {m["id"] for m in data}
        assert "tafsir-al-zalzalah" in ids

    def test_search_zalzalah(self):
        r = requests.get(f"{API}/materials", params={"search": "zalzalah"}, timeout=20)
        assert r.status_code == 200
        data = r.json()
        assert len(data) >= 1
        assert any("zalzalah" in m["id"].lower() for m in data)

    def test_search_empty_result(self):
        r = requests.get(f"{API}/materials", params={"search": "xyznoresult"}, timeout=20)
        assert r.status_code == 200
        assert r.json() == []


# Material detail
class TestMaterialDetail:
    def test_get_material_detail(self):
        r = requests.get(f"{API}/materials/tafsir-al-zalzalah", timeout=20)
        assert r.status_code == 200
        m = r.json()
        assert m["id"] == "tafsir-al-zalzalah"
        assert "content_html" in m and m["content_html"]
        assert "<h2>" in m["content_html"]
        assert m["title_arabic"]

    def test_get_material_not_found(self):
        r = requests.get(f"{API}/materials/does-not-exist", timeout=20)
        assert r.status_code == 404


# Stats
class TestStats:
    def test_stats(self):
        r = requests.get(f"{API}/stats", timeout=20)
        assert r.status_code == 200
        data = r.json()
        assert data["total_materials"] == 8
        assert data["total_categories"] == 6


# AI Chat SSE streaming (budget exhausted is expected - validate streaming pipeline)
class TestAIChat:
    def test_ai_chat_sse_stream(self):
        session_id = f"test-{uuid.uuid4().hex[:8]}"
        payload = {"session_id": session_id, "message": "Apa itu shalat?"}
        with requests.post(
            f"{API}/ai/chat", json=payload, stream=True, timeout=60
        ) as r:
            assert r.status_code == 200
            ct = r.headers.get("content-type", "")
            assert "text/event-stream" in ct
            chunks = []
            done_seen = False
            for raw in r.iter_lines(decode_unicode=True):
                if not raw:
                    continue
                chunks.append(raw)
                if raw.strip() == "data: [DONE]":
                    done_seen = True
                    break
            assert done_seen, f"SSE [DONE] not received. chunks={chunks}"
            assert len(chunks) >= 1
            # Parse - either content or error event should be present
            has_payload = False
            for line in chunks:
                if line.startswith("data: ") and "[DONE]" not in line:
                    body = line[6:]
                    try:
                        obj = json.loads(body)
                        if "content" in obj or "error" in obj:
                            has_payload = True
                    except json.JSONDecodeError:
                        pass
            assert has_payload, f"No content/error event in stream. chunks={chunks}"

    def test_ai_history(self):
        session_id = f"test-{uuid.uuid4().hex[:8]}"
        # Send a message to create history (consume stream)
        with requests.post(
            f"{API}/ai/chat",
            json={"session_id": session_id, "message": "Halo"},
            stream=True, timeout=60,
        ) as r:
            for _ in r.iter_lines():
                pass
        r2 = requests.get(f"{API}/ai/history/{session_id}", timeout=20)
        assert r2.status_code == 200
        msgs = r2.json()
        assert isinstance(msgs, list)
        # Should at least have the user message persisted
        assert any(m.get("role") == "user" and m.get("content") == "Halo" for m in msgs)
