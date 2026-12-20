# BrainRush

> [Brain Rush](https://brainrush.run/rush/) plus a small collection of browser games. Questions stay at the top, answers fall from the sky — catch the right ones, dodge the wrong ones; this repo is also the hub for [brainrush.run](https://brainrush.run/).

![Brain Rush screenshot](screenshot.png)

**[Play Brain Rush](https://brainrush.run/rush/)** · **[Game hub](https://brainrush.run/)** · Free · client-side · offline-friendly · data stays in your browser · *[中文](README.md)*

Current contracts: [DESIGN.md](./DESIGN.md) (visual & interaction) · [ONTOLOGY.md](./ONTOLOGY.md) (model, routing & boundaries)

## What this repo is

- **Hub**: `brainrush.run/` is a statically generated card index for small browser games. The game list, bilingual copy, JSON-LD, Markdown specs, sitemap, and llms.txt all come from `src/hub/catalog.ts`.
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

- **Controls**: `A` / `D` or `←` / `→` to move, `Space` / `S` / `↓` for a fast drop, `1`–`5` to snap to a lane; on touch, tap a target position or answer block, or drag the character.
- **Subjects**: Math (operations, number range, remainders/negatives, quick templates; topic filters apply only to Classic — 60s Sprint and Daily Challenge use the standard set) and Word (English ↔ Chinese translation with adjustable direction, using the PEP Words `question-kit` packs).
- **Modes**: `60s Sprint`, `Daily Challenge` (same daily set, seeded by local date), `Classic Run` (lives by difficulty); the mistake book can start a mistake drill.
- **Difficulty**: Easy 4 lives, Normal 3, Hard 2, Devil 1 (Classic only).

### Unlocks

4 worlds: Starfield and Pixel Café start unlocked; Sunny Desk unlocks at 10 total correct answers; Synth Grid unlocks at an 8× streak or a 25-point run.

8 pixel heroes (Pixel Adventure CC0 sprite roster): Ninja Frog and Virtual Guy start available; Mask Dude at a 5× streak; Pink Man at 15 total correct answers; Turbo Chick after one scoring 60s Sprint; Shroomy at 5 Word correct answers; Hop Bunny at a 10× streak (FEVER); Phantom after one scoring Daily Challenge or beating a friend challenge.

### Local data and feedback

Best scores, mistake book, 60s history, hero/world choices, settings, and language live in `localStorage`: no login, no uploads, no external question service. The only network write is an explicit player-submitted `POST /api/feedback` when feedback is sent (deployed environment forwards to a GitHub issue or Telegram).

## Hub and game boundary

- `/<slug>/` is the indexable canonical storefront; `/play/<slug>/` is the `noindex` playable shell. Each game has one canonical URL; legacy hosts and `/games/<slug>` 301 to it.
- Brain Rush mounts directly at `/rush/`; Pocket Shell is composed by the Worker into one HTML document; the other games load `/play/<slug>/` in a full-viewport iframe.
- The hub owns discovery, metadata, routing, and shared brand; each game owns its simulation and rendering. The full bilingual spec is the linked `<link rel="alternate" type="text/markdown">` at `/games/<slug>.md`.

## Add-game and rollback checklist

Version note: **[catalog-driven]** below means `src/hub/catalog.ts` already carries `mount` / `workerBinding` / `icons` / `tags` / `legacyHosts` (the identity refactor). In that layout the Worker, build, and verifier derive from the catalog — do not add another hardcoded list. **[current main]** covers the transition until those fields land.

### Add one game (minimal)

- [ ] **Pick a slug and mount**: the game must run under `/play/<slug>/` with relative asset paths. Default `mount: 'iframe'`; `direct` for a runtime built and mounted in this repo (Brain Rush); `composed` for a Worker-composed storefront (Pocket Shell).
- [ ] **Pick delivery**:
  - **Service binding**: the game is its own Worker. Add `{ binding, service }` to `wrangler.jsonc` `services` and set the same `workerBinding` in the catalog entry. The child serves its playable app at `/` and may serve `/<slug>/favicon*`, `/apple-touch-icon.png`, `/og*.png`, `/manifest.webmanifest`, `/audio/bgm.mp3` storefront assets; the Worker strips the `/play/<slug>/*` prefix before proxying.
  - **Static embedded**: put the build under `public/play/<slug>/`; no `wrangler.jsonc` service is needed. [catalog-driven] `scripts/build-hub-seo.ts` copies every directory under `public/play/`; [current main] also add a copy block in `copyPublicAssets()`. Give the catalog entry a `workerBinding` token anyway (when the env binding is absent, runtime falls back to `ASSETS` at `/play/<slug>/`) so `/<slug>/` storefront assets such as icons can fall back to `/play/<slug>/`; without a token, use inline SVG data-URI icons.
- [ ] **Add the catalog entry** in `src/hub/catalog.ts`: copy, `cardImage`, `image`, `themeColor`, `icons`, `tags`, `mount`, plus `altNames` / `legacyHosts` / `legacyZhRedirect` / `cameraAccess` when needed.
- [ ] **Add artwork**: hub card `public/cards/<slug>.webp` (800×420, ≤50 KB); share poster `public/og/<slug>.png` (1200×630). [catalog-driven] copy lists are derived from catalog/directories; [current main] also add the OG name to `ogCards` in `scripts/build-hub-seo.ts`.
- [ ] **Icon boundary**: Hub root icons (`/favicon.ico`, `/brain-rush-icon.svg`, `/apple-touch-icon.png`, canonical sources in `public/`) belong only to the hub home and 404. In the catalog-driven layout a game storefront declares its own `icons`: paths must live under `/<slug>/` or be inline SVG data URIs, `apple-touch-icon` must be a PNG, and the hub mark must not be reused. [current main] has no per-game icon field yet; do not copy or hardcode hub icons in `Document.tsx` ahead of the migration.
- [ ] **No duplicate hardcoding**: [catalog-driven] a new binding name only needs adding to the `WorkerBinding` union in `catalog.ts`; Worker routes, legacy hosts, storefront asset allowlist, home card tags, page icons/theme color, sitemap/llms, and verifier aliases/icons all derive from the catalog. [current main] sync only these transitional copies:

  | Location | [current main] transitional copy |
  | --- | --- |
  | `worker/index.ts` | `GAME_SLUGS`, `CHILD_SERVICES`, `LEGACY_HOST_REDIRECTS`, `storefrontAssetMatch`, `/games` and `/zh` regexes, `/pocket/` special case |
  | `src/hub/HomePage.tsx` | `cardTags` |
  | `src/hub/Document.tsx` | root favicon links (only change when migrating to catalog identity) |
  | `scripts/build-hub-seo.ts` | `ogCards`, static `public/play/<slug>` copy block |
  | `scripts/verify-seo-geo.ts` | `EXPECTED_GAME_ALIASES` |

- [ ] **Verify**: run `npm run build` (CI runs it too); check `/`, `/<slug>/`, `/play/<slug>/`, `/games/<slug>.md`, `/sitemap.xml`, `/llms.txt`, card/icon/OG assets, and the `verify:seo` output.

### Doc update triggers

- Change a public boundary (add/remove a game, slug/alias, mount mode, binding or legacy host, storefront icon/identity, routes or build outputs, commands/release/rollback) → update README and ONTOLOGY in the same PR; if hub/storefront visuals or interaction rules change → also DESIGN; if collaboration guardrails or gates change → AGENTS.
- A game-internal change that does not affect public URLs, boundaries, commands, or design contracts needs no root-doc edit; keep its own contract in its repo.

### Release and rollback

- **Release**: PR to `main` → GitHub Actions runs `npm run build` → Git-triggered Cloudflare Workers Builds deploys. Never run local `wrangler deploy`. A source push in a sibling game repo does not update the live page by itself; sync its build into this repo (for example `public/play/<slug>/`) and compare the deployed script and stylesheet names with the build.
- **Roll back**: `git revert` the merge/sync commit(s) to undo on `main` and push, then let the Git-triggered build finish. **Revert per commit**: if a build sync and its card/OG artwork landed in separate commits, revert both; reverting only the build commit does not restore the card/OG. For service-bound games, roll back in the game's own repo and confirm the binding still points at the right service.

## Docs

Living contracts move with the code: [README.md](./README.md) · [README.en.md](./README.en.md) · [DESIGN.md](./DESIGN.md) · [ONTOLOGY.md](./ONTOLOGY.md). Dated research and evidence are archived under `docs/`.
