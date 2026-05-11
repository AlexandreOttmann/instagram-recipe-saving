import re

from rest_framework import serializers

from .models import Recipe

INSTAGRAM_URL_RE = re.compile(
    r"^https?://(www\.)?instagram\.com/(reel|reels|p|tv)/[A-Za-z0-9_\-]+",
)


class RecipeSerializer(serializers.ModelSerializer):
    class Meta:
        model = Recipe
        fields = [
            "id",
            "instagram_url",
            "status",
            "error",
            "title",
            "creator",
            "thumbnail_url",
            "caption",
            "transcript",
            "ingredients",
            "steps",
            "prep_time_min",
            "cook_time_min",
            "servings",
            "tags",
            "created_at",
            "updated_at",
        ]
        read_only_fields = [f for f in fields if f != "instagram_url"]

    def validate_instagram_url(self, value: str) -> str:
        if not INSTAGRAM_URL_RE.match(value):
            raise serializers.ValidationError(
                "URL doit pointer vers un Reel Instagram (instagram.com/reel/... ou /p/...)."
            )
        return value.split("?")[0].rstrip("/")
