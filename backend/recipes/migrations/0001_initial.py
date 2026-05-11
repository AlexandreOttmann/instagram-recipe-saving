from django.db import migrations, models


class Migration(migrations.Migration):
    initial = True

    dependencies = []

    operations = [
        migrations.CreateModel(
            name="Recipe",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False)),
                ("instagram_url", models.URLField(unique=True)),
                (
                    "status",
                    models.CharField(
                        choices=[
                            ("pending", "Pending"),
                            ("processing", "Processing"),
                            ("ready", "Ready"),
                            ("failed", "Failed"),
                        ],
                        default="pending",
                        max_length=16,
                    ),
                ),
                ("error", models.TextField(blank=True, default="")),
                ("title", models.CharField(blank=True, default="", max_length=200)),
                ("creator", models.CharField(blank=True, default="", max_length=100)),
                ("thumbnail_url", models.URLField(blank=True, default="", max_length=1000)),
                ("caption", models.TextField(blank=True, default="")),
                ("transcript", models.TextField(blank=True, default="")),
                ("ingredients", models.JSONField(default=list)),
                ("steps", models.JSONField(default=list)),
                ("prep_time_min", models.IntegerField(blank=True, null=True)),
                ("cook_time_min", models.IntegerField(blank=True, null=True)),
                ("servings", models.IntegerField(blank=True, null=True)),
                ("tags", models.JSONField(default=list)),
                ("created_at", models.DateTimeField(auto_now_add=True)),
                ("updated_at", models.DateTimeField(auto_now=True)),
            ],
            options={"ordering": ["-created_at"]},
        ),
    ]
