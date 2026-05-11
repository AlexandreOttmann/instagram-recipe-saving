import os

from celery import Celery

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "recipe_project.settings")

app = Celery("recipe_project")
app.config_from_object("django.conf:settings", namespace="CELERY")
app.autodiscover_tasks()
