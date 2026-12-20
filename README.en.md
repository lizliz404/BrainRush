# BrainRush

> [Brain Rush](https://brainrush.run/rush/) plus a small collection of browser games. Questions stay at the top, answers fall from the sky — catch the right ones, dodge the wrong ones; this repo is also the hub for [brainrush.run](https://brainrush.run/).

![Brain Rush screenshot](screenshot.png)

**[Play Brain Rush](https://brainrush.run/rush/)** · **[Game hub](https://brainrush.run/)** · Free · client-side · offline-friendly · data stays in your browser · *[中文](README.md)*

Current contracts: [DESIGN.md](./DESIGN.md) (visual & interaction) · [ONTOLOGY.md](./ONTOLOGY.md) (model, routing & boundaries)

## What this repo is

- **Hub**: `brainrush.run/` is a statically generated card index for small browser games. Routing and identity facts live in `src/hub/game-facts.ts`, bilingual long-form copy in `src/hub/game-content.ts`, and `src/hub/catalog.ts` joins them to generate JSON-LD, Markdown specs, sitemap, and llms.txt.
- **Brain Rush**: `/rush/` is the directly mounted falling-answer arcade for mental math and English-Chinese vocabulary — move to catch the falling correct answer; 60-second sprints are only one set of modes. Its code lives here (`src/`, `services/`, `index.html`), and shares one zero-DOM WeChat Mini Game build (`wechat-minigame/`).
- **Hub mount layer**: `worker/index.ts` derives canonical URLs, legacy host redirects, `/play/<slug>/` routes, storefront asset allowlisting, and feedback from `game-facts.ts` only (long-form copy never enters the Worker bundle). The other games live in sibling repos — Afterbell, Rewire City, Flappy FPV, HoloPinch, Trauma, and Pocket Shell arrive through Cloudflare service bindings; Paperbag Party and Sizzle builds are synced under `public/play/<slug>/`.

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

### Add one game (minimal)

- [ ] **Pick a slug and mount**: the game must run under `/play/<slug>/` with relative asset paths. Default `mount: 'iframe'`; `direct` for a runtime mounted in this repo (Brain Rush's `renderRushDirectPage` boot shell); `composed` for a Worker-composed storefront (Pocket Shell).
- [ ] **Pick delivery**:
  - **Service binding (separate Worker)**: add `{ binding, service }` to `wrangler.jsonc` `services` and set the same name in `game-facts.ts` `workerBinding`. The child serves its playable app at `/` and may serve storefront assets (`favicon*`, `apple-touch-icon.png`, `og.png`/`og-image.png`/`og-share.png`, `manifest.webmanifest`, `brain-rush-social.png`, `audio/bgm.mp3`); the Worker strips the `/play/<slug>/` prefix when proxying and proxies `/<slug>/<asset>` to the child.
  - **Static embedded**: put the build under `public/play/<slug>/`; no `wrangler.jsonc` service is needed, and the build copies every directory under `public/play/`. Still give `game-facts.ts` a `workerBinding` token (when the env binding is absent, runtime falls back to `ASSETS` at `/play/<slug>/`) so `/<slug>/` storefront assets such as icons have a route; without a token, icons must be inline SVG data URIs. `/play/<slug>/` itself uses the same ASSETS fallback.
- [ ] **Write routing and identity facts** in `src/hub/game-facts.ts`, the single slug list: add a `GameIdentityFacts` entry to `gameFacts` with `name`, `zhName`, `altNames`, `cardTitle`, `cardImage`, `image`, `genre` (one value from the `GAME_GENRES` gameplay vocabulary), `seoTitle`, `seoDescription`, `themeColor`, `icons`, `mount`, plus `workerBinding` / `legacyHosts` / `legacyZhRedirect` / `cameraAccess` when needed. `GameSlug` / `WorkerBinding` types derive from this data — do not hand-edit union types; put a new binding name directly in the entry's `workerBinding`.
- [ ] **Write content** in `src/hub/game-content.ts` under the same slug: `GameContent` (`h1En/h1Zh`, `summary*`, `premise*`, `mechanics`, `tips`, `devNote*`, `controls`, `facts`, `faq`). `src/hub/catalog.ts` only joins `gameFacts + gameContent`; it does not need a per-game edit.
- [ ] **Add artwork**: hub card `public/cards/<slug>.webp` (800×420, ≤50 KB); share poster `public/og/<slug>.png` (1200×630, `image` uses `${siteUrl}/og/<slug>.png`). The build copies cards and `/og/` images from the catalog automatically; if `image` points at the game's own `/<slug>/og*.png`, put it under `public/play/<slug>/` or in the child service.
- [ ] **Icon boundary**: hub home and 404 use root icons (`/favicon.ico`, `/brain-rush-icon.svg`, `/apple-touch-icon.png`, canonical sources in `public/`, declared by `hubIdentity`/`hubIcons`). A game storefront declares its own `icons` in `game-facts.ts`: hrefs must start with `/<slug>/` or be inline SVG data URIs (`data:image/svg+xml,...`); at least one `rel="icon"` is required, and `apple-touch-icon` must be a PNG. **The only brand-reuse exception is Brain Rush**: `/rush/` is the same product as the hub, so its storefront icons are `/rush/favicon.ico`, `/rush/brain-rush-icon.svg`, `/rush/apple-touch-icon.png`; the build copies the Brain Rush brand icons from `public/` into `dist/rush/` and `dist/play/rush/`. Other games must not reuse the hub mark.
- [ ] **No duplicate hardcoding**: `worker/index.ts` derives routes, legacy host redirects, `/zh` redirects, storefront asset allowlist, `composed` mounting, and camera permissions from `game-facts.ts`; `HomePage`/`Document`/`GamePage` read `icons`/`themeColor` from the catalog; `build-hub-seo.ts` copies `public/play/*` and `/og/` images from `game.image` automatically; every `llms.txt` game entry is derived from catalog fields — never hand-maintain a highlight list. A normal new game needs no edits to those files. The one intentional independent alias fixture is `EXPECTED_GAME_ALIASES` in `scripts/verify-seo-geo.ts`: **add an entry for every new slug** (`zhName` + `altNames`, or `[]` when there are no aliases) or the new game's alias check will fail.
- [ ] **Bump the content date**: when any game copy, genre or metadata changes, set `contentUpdatedAt` in `src/hub/catalog.ts` to the actual UTC date in the same PR; never auto-derive it from the build day.
- [ ] **Verify**: run `npm run build` (CI runs it too); check `/`, `/<slug>/`, `/play/<slug>/`, `/games/<slug>.md`, `/sitemap.xml`, `/llms.txt`, card/icon/OG assets, and the `verify:seo` output; after release, `npm run verify:seo -- --live https://brainrush.run` checks live page identity.

### Doc update triggers

- Change a public boundary (add/remove a game, slug/alias, mount mode, binding or legacy host, storefront icon/identity, routes or build outputs, commands/release/rollback) → update README and ONTOLOGY in the same PR; if hub/storefront visuals or interaction rules change → also DESIGN; if collaboration guardrails or gates change → AGENTS.
- A game-internal change that does not affect public URLs, boundaries, commands, or design contracts needs no root-doc edit; keep its own contract in its repo.

### Release and rollback

- **Release**: PR to `main` → GitHub Actions runs `npm run build` → Git-triggered Cloudflare Workers Builds deploys. Never run local `wrangler deploy`. Only static embedded games (`public/play/<slug>/`) need their new build synced into this repo, then compare the deployed script and stylesheet names with the build; service-bound games deploy in their own repo and go live through the binding without syncing a build here.
- **Roll back**: go through a revert PR — never push directly to `main`: create a branch or use GitHub's Revert to make the revert commit(s) (whole PR or specific commits), open a PR, let CI pass, merge, and let the Git-triggered build finish. **Revert per commit**: if a build sync and its card/OG artwork landed in separate commits, revert both in the rollback PR; reverting only the build commit does not restore the card/OG. Service-bound games roll back in their own repo and confirm the binding still points at the right service.
