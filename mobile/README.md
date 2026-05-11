# Recipe Inbox (Mobile)

Expo (React Native) app — paste an Instagram Reel URL or share one from Instagram, get back a structured French recipe.

## Setup

```bash
npm install
# point at your backend (defaults to http://localhost:8000)
# edit app.json → expo.extra.apiBaseUrl, OR set per-build via app.config.ts later
npm start
# scan the QR with Expo Go on your iPhone
```

The **paste-URL** path (RecipeListScreen → "+" → AddRecipeScreen) works in Expo Go.

The **iOS Share Extension** path is wired via `expo-share-intent` in `app.json` but only activates when you build a Dev Client:

```bash
npx eas build --profile development --platform ios
```

You'll need an Apple Developer account ($99/yr) for device install. For Android later:

```bash
npx eas build --profile preview --platform android
```

## Pointing at production

Edit `app.json` → `expo.extra.apiBaseUrl` to your Railway URL, then rebuild.
