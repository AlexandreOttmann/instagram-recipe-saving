# Instagram Recipe Inbox

Turn Instagram cooking Reels into a clean, searchable French cookbook.

## Why

Instagram's "saved posts" is a great place to bookmark recipes and a terrible place to actually cook from — videos are unsearchable, ingredient lists live in captions, and quantities come in cups and sticks of butter. This app pulls each saved Reel through Gemini's video understanding and stores a structured recipe in French with metric units.

It's a personal-scale MVP: single user, no auth, optimised for "works for me" over "scales to the world".

## How it works

1. Paste an Instagram Reel URL in the mobile app (or share one to it from Instagram via the iOS Share Extension).
2. The Django API enqueues a Celery task; the worker downloads the MP4 with `yt-dlp`, uploads it to the Gemini Files API, and prompts Gemini 2.5 to extract a structured recipe — translating to French and converting all quantities to metric (g, ml, °C) along the way.
3. The mobile app polls until the recipe is ready, then renders it alongside the original Reel embedded via WebView (the video itself is never re-hosted).

## Stack

### Mobile ([mobile/](mobile/))

- **Expo SDK 54 / React Native 0.81 / React 19** — cross-platform mobile framework. Expo's managed workflow keeps the iteration loop fast (scan a QR with Expo Go, hot-reload on device) and only escalates to a native build when a feature actually needs one.
- **TypeScript** — typed end-to-end so the recipe JSON shape stays honest between the API and the UI.
- **`expo-router`** — file-based routing for React Native (the screens in `app/` map directly to routes), similar in spirit to Next.js's app router.
- **`expo-share-intent`** — registers the iOS Share Extension declaratively in `app.json` so an Instagram Reel can be shared straight into the app. Same library handles Android when the time comes, so the iOS work doesn't have to be redone.
- **`react-native-webview`** — embeds the original Instagram Reel inside each recipe screen. Embedding (rather than re-hosting the MP4) sidesteps Instagram's ToS and keeps storage costs at zero.

### Backend ([backend/](backend/))

- **Django 5.1 + Django REST Framework** — batteries-included web framework with a clean ORM and an admin UI essentially for free. DRF handles the JSON API surface (recipe list, detail, create-from-URL).
- **Celery 5.4 + Redis** — the Reel → recipe pipeline takes tens of seconds (download + Gemini round-trip), so the API endpoint returns immediately with a `pending` recipe row and offloads the real work to a Celery worker. Redis is both the broker and the result backend.
- **Postgres 16** — primary store for recipes, ingredients, and steps. Postgres specifically (over SQLite) for `JSONField` ergonomics and so prod and local share the same engine.
- **`yt-dlp`** — fetches the underlying MP4 from a Reel URL. Instagram blocks anonymous downloads, so the worker is configured with either a cookies file or a browser cookie jar (`YTDLP_COOKIES_FROM_BROWSER`).
- **`google-genai` (Gemini 2.5 Files API)** — the actual recipe extraction. The MP4 is uploaded to the Files API, then Gemini is prompted to return structured JSON (title, ingredients with metric quantities, steps) in French regardless of the source language. The prompt lives in `recipes/prompts.py`.
- **Gunicorn + Docker** — production WSGI server, packaged into a single Docker image that runs as either the web service or the worker (CMD override decides which).

### Infra

- **Railway** (production) — four services from one repo: `web` (Django/Gunicorn), `worker` (Celery, same image, different CMD), plus managed `postgres` and `redis` plugins that inject `DATABASE_URL` / `REDIS_URL` automatically. Chosen over Heroku/Fly mainly for pricing and how cleanly the worker service composes with the web service.
- **Docker Compose** (local) — spins up Postgres and Redis only; Django and Celery run on the host inside a venv so reloads are instant. Ports are remapped (`5433`, `6380`) to avoid clashing with any locally-installed Postgres/Redis.

## Repo layout

```
.
├── backend/   Django + DRF API, Celery worker, Gemini extraction
└── mobile/    Expo (React Native) app — paste URL or share from Instagram
```

Setup instructions live in each subdirectory:
- [backend/README.md](backend/README.md) — local dev, smoke test, Railway deploy
- [mobile/README.md](mobile/README.md) — Expo Go for paste-URL flow, EAS Dev Build for the Share Extension

## Status

MVP done: a Reel URL goes in, a structured French recipe comes out and is browsable in the app.

- Paste-URL flow works in Expo Go — no native build required.
- iOS Share Extension is wired via `expo-share-intent` in `app.json` but only activates inside an EAS Dev Build (Apple Developer account needed for device install).
- Android Share Intent is deferred — same library covers it when needed.
