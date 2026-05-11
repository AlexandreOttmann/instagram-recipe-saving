from __future__ import annotations

import logging
from dataclasses import dataclass
from pathlib import Path

from django.conf import settings
from yt_dlp import YoutubeDL

logger = logging.getLogger(__name__)


@dataclass
class ReelMeta:
    caption: str
    uploader: str
    thumbnail: str
    duration: float


class IngestionError(Exception):
    pass


def download(instagram_url: str, target_dir: str) -> tuple[Path, ReelMeta]:
    out_template = str(Path(target_dir) / "reel.%(ext)s")
    ydl_opts: dict = {
        "outtmpl": out_template,
        "format": "mp4/bestvideo+bestaudio/best",
        "merge_output_format": "mp4",
        "quiet": True,
        "no_warnings": True,
        "noplaylist": True,
    }

    cookies_browser = settings.YTDLP_COOKIES_FROM_BROWSER
    cookies_file = settings.YTDLP_COOKIES_FILE
    if cookies_browser:
        ydl_opts["cookiesfrombrowser"] = (cookies_browser,)
    elif cookies_file:
        ydl_opts["cookiefile"] = cookies_file

    try:
        with YoutubeDL(ydl_opts) as ydl:
            info = ydl.extract_info(instagram_url, download=True)
    except Exception as exc:
        raise IngestionError(f"yt-dlp failed: {exc}") from exc

    duration = float(info.get("duration") or 0)
    if duration and duration > settings.RECIPE_MAX_VIDEO_SECONDS:
        raise IngestionError(
            f"Video too long ({duration:.0f}s > {settings.RECIPE_MAX_VIDEO_SECONDS}s)"
        )

    mp4_path = Path(target_dir) / "reel.mp4"
    if not mp4_path.exists():
        candidates = list(Path(target_dir).glob("reel.*"))
        if not candidates:
            raise IngestionError("Downloaded file not found")
        mp4_path = candidates[0]

    meta = ReelMeta(
        caption=info.get("description") or "",
        uploader=info.get("uploader") or info.get("channel") or "",
        thumbnail=info.get("thumbnail") or "",
        duration=duration,
    )
    return mp4_path, meta
