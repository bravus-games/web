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

## Infrastructure and deployment

- **Source:** the public `bravus-games/web` repository on GitHub (`github.com/bravus-games/web`); `main` is the production working branch.
- **Hosting:** the `web` project in the Bravus Games Vercel workspace, connected to that GitHub repository.
- **Domain:** `bravusgames.com` points to the Vercel project.
- **Deploy:** make and review a change on a branch, merge it into `main`, then check the resulting production deployment and build logs in Vercel. Vercel is connected to GitHub. No deployment is performed by this repository's scripts.

This describes the marketing website only. The Impostor One app backend is a separate Supabase project; it is not hosted by this Vercel project.

## Privacy policy and adding a game

The localized privacy policy is modular. Common studio and website disclosures live in `src/content/legal/privacy/es.ts` and `en.ts` under `commonSections`. Per-game disclosures live in each file's `games` array and use the shared `PrivacyGame` type from `src/content/legal/types.ts`. `LegalPageContent` renders the common section and reusable native `<details>/<summary>` game accordions.

To add a published game:

1. Add one matching entry to both locale `games` arrays, with the same stable kebab-case `id`, localized name, version, icon path and alt text, platform, product line, visual summary and privacy sections.
2. Keep the `id` permanent after publication because it is the public fragment anchor (for example, `#impostor-one`). Put the icon asset under `public/` and use its site-relative path.
3. Keep the two entries equivalent in scope and update the game store's privacy disclosures at the same time. Do not add a catalog game until its processing details are confirmed.

Game content is rendered in the initial HTML even while an accordion is collapsed. With a single game its accordion starts open; a matching fragment opens its entry automatically.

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
