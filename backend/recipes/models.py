from django.db import models


class Recipe(models.Model):
    class Status(models.TextChoices):
        PENDING = "pending"
        PROCESSING = "processing"
        READY = "ready"
        FAILED = "failed"

    instagram_url = models.URLField(unique=True)
    status = models.CharField(max_length=16, choices=Status.choices, default=Status.PENDING)
    error = models.TextField(blank=True, default="")

    title = models.CharField(max_length=200, blank=True, default="")
    creator = models.CharField(max_length=100, blank=True, default="")
    thumbnail_url = models.URLField(blank=True, default="", max_length=1000)
    caption = models.TextField(blank=True, default="")
    transcript = models.TextField(blank=True, default="")

    ingredients = models.JSONField(default=list)
    steps = models.JSONField(default=list)
    prep_time_min = models.IntegerField(null=True, blank=True)
    cook_time_min = models.IntegerField(null=True, blank=True)
    servings = models.IntegerField(null=True, blank=True)
    tags = models.JSONField(default=list)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self) -> str:
        return self.title or self.instagram_url
