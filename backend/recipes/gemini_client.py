from __future__ import annotations

import json
import logging
import time
from pathlib import Path
from typing import Any

from django.conf import settings
from google import genai
from google.genai import types

from .prompts import RECIPE_RESPONSE_SCHEMA, RECIPE_SYSTEM_INSTRUCTION, build_user_prompt

logger = logging.getLogger(__name__)


class GeminiError(Exception):
    pass


def _client() -> genai.Client:
    if not settings.GEMINI_API_KEY:
        raise GeminiError("GEMINI_API_KEY is not configured")
    return genai.Client(api_key=settings.GEMINI_API_KEY)


def _wait_active(client: genai.Client, file_name: str, timeout: float = 120.0) -> Any:
    deadline = time.monotonic() + timeout
    while True:
        f = client.files.get(name=file_name)
        state = getattr(f.state, "name", str(f.state))
        if state == "ACTIVE":
            return f
        if state == "FAILED":
            raise GeminiError(f"Gemini file {file_name} failed to process")
        if time.monotonic() > deadline:
            raise GeminiError(f"Gemini file {file_name} did not become ACTIVE in {timeout}s")
        time.sleep(2)


def extract_recipe(video_path: Path, caption: str) -> dict:
    client = _client()
    uploaded = client.files.upload(file=str(video_path))
    try:
        active = _wait_active(client, uploaded.name)
        response = client.models.generate_content(
            model=settings.GEMINI_MODEL,
            contents=[active, build_user_prompt(caption)],
            config=types.GenerateContentConfig(
                system_instruction=RECIPE_SYSTEM_INSTRUCTION,
                response_mime_type="application/json",
                response_schema=RECIPE_RESPONSE_SCHEMA,
                temperature=0.2,
            ),
        )
        text = (response.text or "").strip()
        if not text:
            raise GeminiError("Empty response from Gemini")
        try:
            data = json.loads(text)
        except json.JSONDecodeError as exc:
            raise GeminiError(f"Invalid JSON from Gemini: {exc}") from exc
        return _normalize(data)
    finally:
        try:
            client.files.delete(name=uploaded.name)
        except Exception:
            logger.warning("Could not delete Gemini file %s", uploaded.name)


def _normalize(data: dict) -> dict:
    return {
        "title": (data.get("title") or "").strip()[:200],
        "transcript": data.get("transcript") or "",
        "ingredients": data.get("ingredients") or [],
        "steps": data.get("steps") or [],
        "prep_time_min": data.get("prep_time_min"),
        "cook_time_min": data.get("cook_time_min"),
        "servings": data.get("servings"),
        "tags": [t.lower() for t in (data.get("tags") or []) if isinstance(t, str)],
    }
