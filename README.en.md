# BrainRush

> [Brain Rush](https://brainrush.run/rush/) plus a small collection of browser games. Questions stay at the top, answers fall from the sky — catch the right ones, dodge the wrong ones; this repo is also the hub for [brainrush.run](https://brainrush.run/).

![Brain Rush screenshot](screenshot.png)

**[Play Brain Rush](https://brainrush.run/rush/)** · **[Game hub](https://brainrush.run/)** · Free · client-side · offline-friendly · data stays in your browser · *[中文](README.md)*

Current contracts: [DESIGN.md](./DESIGN.md) (visual & interaction) · [ONTOLOGY.md](./ONTOLOGY.md) (model, routing & boundaries)

## What this repo is

- **Hub**: `brainrush.run/` is a statically generated card index for 9 games. The game list, bilingual copy, JSON-LD, Markdown specs, sitemap, and llms.txt all come from `src/hub/catalog.ts`.
- **Brain Rush**: `/rush/` is the directly mounted 60-second arithmetic/vocabulary reaction game. Its code lives here (`src/`, `services/`, `index.html`), and shares one zero-DOM WeChat Mini Game build (`wechat-minigame/`).
- **Hub mount layer**: `worker/index.ts` owns canonical URLs, legacy host redirects, `/play/<slug>/` routes, and feedback. The other games live in sibling repos — Afterbell, Rewire City, Flappy FPV, HoloPinch, Trauma, and Pocket Shell arrive through Cloudflare service bindings; Paperbag Party and Sizzle builds are synced under `public/play/<slug>/`.

See [ONTOLOGY.md](./ONTOLOGY.md) for the request flow and boundaries.

## Quick Start

Requires Node 22 (same as CI).

```bash
npm ci
npm run dev        # Brain Rush only: http://localhost:3000/play/rush/
npm run build      # typecheck + tests + WeChat build/purity + Vite + hub SSG + SEO checks
npm run preview    # preview the Vite build
```

Hub pages are generated at build time. To view the home page or a `/<slug>/` storefront, run `npm run build` and serve `dist/`.

Useful individual commands:

```bash
npm run check        # tsc --noEmit
npm run test:worker  # Worker routing and response headers
npm run build:hub    # Hub/storefront/Markdown/sitemap/llms.txt generation
npm run verify:seo   # metadata and structured-data checks on generated pages
npm run verify:arch  # bundle budget, file-size cap, legacy-path gates
npm run build:wechat && npm run verify:wechat && npm run test:wechat
```

## How to Play Brain Rush

A question appears at the top and answer blocks fall toward you. Move the character to catch the correct answer. Classic mode charges lives on wrong answers and misses; 60-second modes do not — they score correct answers.

- **Controls**: `A` / `D` or `←` / `→` to move, `Space` / `S` / `↓` for a fast drop, `1`–`5` to snap to a lane; on touch, tap a lane or drag the character.
- **Subjects**: Math (operations, number range, remainders/negatives, quick templates) and Word (English ↔ Chinese translation, using the PEP Words `question-kit` packs).
- **Modes**: `60s Sprint`, `Daily Challenge` (same daily set, seeded by local date), `Classic Run` (lives by difficulty).
- **Difficulty**: Easy 4 lives, Normal 3, Hard 2, Devil 1 (Classic only).

### Unlocks

4 worlds: Starfield and Pixel Café start unlocked; Sunny Desk unlocks at 10 total correct answers; Synth Grid unlocks at an 8× streak or a 25-point run.

8 pixel heroes (Pixel Adventure CC0 sprite roster): Ninja Frog and Virtual Guy start available; Mask Dude at a 5× streak; Pink Man at 15 total correct answers; Turbo Chick after one 60s Sprint; Shroomy at 5 Word correct answers; Hop Bunny at a 10× streak (FEVER); Phantom after one Daily Challenge or beating a friend challenge.

### Local data and feedback

Best scores, mistake book, 60s history, hero/world choices, settings, and language live in `localStorage`: no login, no uploads, no external question service. The only network write is an explicit player-submitted `POST /api/feedback` when feedback is sent (deployed environment forwards to a GitHub issue or Telegram).

## Hub and game boundary

- `/<slug>/` is the indexable canonical storefront; `/play/<slug>/` is the `noindex` playable shell. Each game has one canonical URL; legacy hosts and `/games/<slug>` 301 to it.
- Brain Rush mounts directly at `/rush/`; Pocket Shell is composed by the Worker into one HTML document; the other games load `/play/<slug>/` in a full-viewport iframe.
- The hub owns discovery, metadata, routing, and shared brand; each game owns its simulation and rendering. The full bilingual spec is the linked `<link rel="alternate" type="text/markdown">` at `/games/<slug>.md`.

## Extend, release, roll back

**Add a game** (see [ONTOLOGY.md](./ONTOLOGY.md)):

1. Finish the build in the game's own repo; use relative asset paths that work under `/play/<slug>/`.
2. Add an entry to `src/hub/catalog.ts`; add `public/cards/<slug>.webp` and `public/og/<slug>.png`.
3. Register its mount: a service binding goes in `wrangler.jsonc` and `worker/index.ts` (`CHILD_SERVICES` / `GAME_SLUGS`); an embedded static build is synced into `public/play/<slug>/` and its copy list in `scripts/build-hub-seo.ts`.
4. Add the storefront asset allowlist in `worker/index.ts` and, if needed, the alias oracle in `scripts/verify-seo-geo.ts`; run `npm run build`.

**Release**: changes go through a PR to `main`; GitHub Actions runs `npm run build`; Cloudflare Workers Builds is Git-triggered. Never run local `wrangler deploy`. A game update in a sibling repo does not update the public page by itself: sync its build into this repo (for example `public/play/sizzle/`), then compare the deployed script and stylesheet names with the build.

**Roll back**: `git revert` the merge commit on `main` and push, then let the Git-triggered build finish. Reverting a sync commit restores the previous embedded build and card together. For service-bound games, roll back in the game's own repo and confirm the binding still points at the right service.

## Docs

Living contracts move with the code: [README.md](./README.md) · [README.en.md](./README.en.md) · [DESIGN.md](./DESIGN.md) · [ONTOLOGY.md](./ONTOLOGY.md). Dated research and evidence are archived under `docs/`.
