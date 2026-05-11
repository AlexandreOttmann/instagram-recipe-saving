# Recipe Backend

Django + DRF + Celery backend that turns Instagram Reels into structured French recipes via Gemini.

## Local dev

```bash
cp .env.example .env       # then fill GEMINI_API_KEY
docker compose up -d       # postgres + redis
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver           # in one terminal
celery -A recipe_project worker -l info  # in another terminal
```

## Smoke test

```bash
curl -X POST http://localhost:8000/api/recipes/ \
  -H "Content-Type: application/json" \
  -d '{"instagram_url":"https://www.instagram.com/reel/REAL_ID/"}'

# poll until status=ready
curl http://localhost:8000/api/recipes/1/
```

## Deploy to Railway

Four services:
- `web` — uses `Dockerfile`, runs gunicorn (default CMD)
- `worker` — same image, override CMD: `celery -A recipe_project worker -l info`
- `postgres` — Railway plugin, sets `DATABASE_URL`
- `redis` — Railway plugin, sets `REDIS_URL`

Required env vars on web + worker: `GEMINI_API_KEY`, `DJANGO_SECRET_KEY`, `DJANGO_ALLOWED_HOSTS`.
