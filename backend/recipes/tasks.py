from __future__ import annotations

import logging
import tempfile

from celery import shared_task

from . import gemini_client, ingestion
from .models import Recipe

logger = logging.getLogger(__name__)


@shared_task(bind=True, max_retries=2, default_retry_delay=30)
def process_reel(self, recipe_id: int) -> None:
    recipe = Recipe.objects.get(id=recipe_id)
    recipe.status = Recipe.Status.PROCESSING
    recipe.error = ""
    recipe.save(update_fields=["status", "error"])

    try:
        with tempfile.TemporaryDirectory() as tmp:
            mp4_path, meta = ingestion.download(recipe.instagram_url, tmp)
            recipe.caption = meta.caption
            recipe.creator = meta.uploader
            recipe.thumbnail_url = meta.thumbnail

            data = gemini_client.extract_recipe(mp4_path, meta.caption)

            recipe.title = data["title"]
            recipe.transcript = data["transcript"]
            recipe.ingredients = data["ingredients"]
            recipe.steps = data["steps"]
            recipe.prep_time_min = data["prep_time_min"]
            recipe.cook_time_min = data["cook_time_min"]
            recipe.servings = data["servings"]
            recipe.tags = data["tags"]

            recipe.status = Recipe.Status.READY
            recipe.save()
    except Exception as exc:
        logger.exception("process_reel failed for recipe %s", recipe_id)
        recipe.status = Recipe.Status.FAILED
        recipe.error = str(exc)[:2000]
        recipe.save(update_fields=["status", "error"])
        raise
