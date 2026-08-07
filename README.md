# Bravus Games

Official website for Bravus Games — a modern, clean, and fast mobile games studio site.

## Stack

- Next.js 15 (App Router)
- React 19 + TypeScript
- Tailwind CSS 4
- Framer Motion
- Lucide Icons

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Spanish (`/es`) is the default locale.

## Project structure

- `src/data/games.json` — games and categories (add games here)
- `src/data/roadmap.json` — process steps and release roadmap
- `src/i18n/dictionaries/` — ES / EN copy (no hardcoded UI text)
- `src/components/` — reusable UI building blocks
- `src/app/[locale]/` — localized pages

## Adding a game

1. Add an entry in `src/data/games.json`
2. Add the localized name in `es.json` and `en.json` under `games.items`
3. Drop the image in `public/images/games/`
4. When published, set `stores.googlePlay` (and later `stores.appStore`)

Example store fields:

```json
"stores": {
  "googlePlay": "https://play.google.com/store/apps/details?id=...",
  "appStore": null
}
```

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm run start` — serve production build
- `npm run lint` — ESLint
