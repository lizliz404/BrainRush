# BrainRush model

BrainRush is one domain with two layers: a hub that introduces and routes games, and each game's playable runtime. A game has one canonical URL; the hub never owns a game's simulation and a game never owns the hub's discovery metadata.

## What exists

- **Hub** — `/`: a paper card grid built from `src/hub/catalog.ts`. The catalog is the single source for each game's title, names/aliases, artwork, genre, bilingual description, controls, FAQ, and the generated Markdown spec, structured data, sitemap, and `llms.txt`.
- **Game entry** — one catalog record per slug. It describes the public promise of the game (what it is, how to play, controls, tips, FAQ), not its internal simulation.
- **Storefront** — `/<slug>/`: the indexable canonical page. It carries page metadata, JSON-LD, one H1, and the full-viewport play stage. Brain Rush mounts its app directly (`mount: direct`); Pocket Shell is composed at request time (`mount: composed`); other games load `/play/<slug>/` in a full-viewport iframe (`mount: iframe`).
- **Play shell** — `/play/<slug>/`: the `noindex` playable surface. For a service-bound game, paths are rewritten to the child service prefix; for an embedded static game, the same path is served from `dist/play/<slug>/`. Game assets stay relative to that prefix. The worker relaxes child `frame-ancestors` so the hub can frame it.
- **Game runtime** — Brain Rush lives in this repo. The other games live in sibling repos and join the hub in one of two ways: a Cloudflare service binding declared in `wrangler.jsonc` (`afterbell`, `rewire`, `flappy`, `holopinch`, `trauma`, `pocket`), or an embedded static build copied from `public/play/<slug>/` at build time (`paperbag`, `sizzle`). Static games still use the catalog binding/route path so `/<slug>/` storefront assets can fall back to `/play/<slug>/` when no runtime binding exists.
- **Player data** — Brain Rush keeps scores, mistakes, run history, unlocks, appearance, settings, and language in `localStorage`. No accounts or uploads. The only write endpoint is an explicit player-submitted `POST /api/feedback`, forwarded to a GitHub issue and/or Telegram when configured.
- **Build output** — `dist/`: Vite output for `/play/rush/`; generated hub and storefront HTML; `/games/<slug>.md`; `404.html`; `sitemap.xml`; `robots.txt`; `llms.txt`; copied cards, OG images, fonts, brand assets, and embedded game builds.

## Request flow

```mermaid
flowchart LR
  Browser --> Worker["worker/index.ts"]
  Worker -->|"apex / canonical redirects"| Browser
  Worker -->|" / · /<slug>/ · /games/<slug>.md · assets"| Assets["env.ASSETS (dist)"]
  Worker -->|"/play/rush/*"| Assets
  Worker -->|"/play/<slug>/*"| Child["child service binding"]
  Worker -->|"no binding"| Assets
  Worker -->|"GET /pocket/"| Compose["storefront + pocket runtime"]
  Worker -->|"POST /api/feedback"| Delivery["GitHub issue / Telegram"]
  Storefront --> Play["/play/<slug>/ playable shell"]
  Play --> Runtime["game runtime"]
```

The build (`scripts/build-hub-seo.ts`) runs after `vite build`: it copies static assets and embedded builds, then writes the hub, storefront pages, Markdown docs, sitemap, robots, and `llms.txt` from the catalog.

## What must stay true

1. **One canonical URL per game.** `/<slug>/` is canonical. Legacy hosts (`afterbell.brainrush.run`, `rewire.brainrush.run`, `flappybird.lizliz.xyz`, `holopinch.lizliz.xyz`) and `/games/<slug>` redirect to it; `http://` and `www.` normalize to `https://brainrush.run`; bare `/<slug>` and `/play/<slug>` gain the trailing slash. `/flappy/zh` and `/holopinch/zh` redirect to the canonical page.
2. **Storefront is indexable, play shell is noindex.** The worker sets `X-Robots-Tag: noindex, follow` on `/play/<slug>/`; storefronts keep canonical, OG, Twitter, and JSON-LD aligned with the catalog.
3. **The catalog is the public-facts source.** Metadata, structured data, game Markdown, sitemap, and `llms.txt` are generated; do not hand-edit a second copy. `verify-seo-geo.ts` holds an independent alias oracle for shared game entities.
4. **Games stay isolated.** Hub code does not import a game's simulation. Game builds must use relative asset paths. A sibling game's release only reaches production after its build is synced into this repo (strategy for a service binding or an embedded build) through Git.
5. **No hidden editorial layer.** The visible surface is the product. The bilingual spec is a real Markdown endpoint linked with `<link rel="alternate" type="text/markdown">`; `verify-seo-geo.ts` rejects hidden `<noscript>` headings/main text and oversized editorial noscript blocks.
6. **Brain Rush state has clear owners.** `RushShellController` (`src/rush-shell/state.ts`) owns shell state and `GameState` transitions (`MENU` / `PLAYING` / `PAUSED` / `GAME_OVER` / `CUSTOMIZE`); `RushSimulation` (`src/game/simulation.ts`) owns gameplay. Modes are `QUICK_60`, `DAILY_60`, `CLASSIC`, and `MISTAKE_DRILL`: timed modes do not deduct lives; classic deducts per difficulty; math topic filters apply only to classic (60s/Daily stay standard). Daily runs seed from the local date; friend challenges carry a seed via `?ch=` so both players get the same question set. WeChat shares the same simulation/renderer/progression kernel with a zero-DOM canvas shell.
7. **Local-first privacy.** Gameplay preferences and progress stay in the browser. Do not add account, upload, or external question-service dependencies.

## Catalog and hardcoding state

- In the catalog-driven layout (`catalog.ts` has `mount` / `workerBinding` / `icons` / `tags` / `legacyHosts`), `worker/index.ts`, `scripts/build-hub-seo.ts`, and `scripts/verify-seo-geo.ts` derive per-game lists from the catalog. A new game is one catalog record (+ a `WorkerBinding` name if it needs a new binding token) and its assets — no parallel slug/alias/icon/tag lists.
- On current `main`, those derived lists do not exist yet: the temporary copies live in `worker/index.ts`, `HomePage.tsx`, `Document.tsx`, `build-hub-seo.ts`, and `verify-seo-geo.ts`. Sync them only when the catalog fields are absent; do not add a third copy anywhere else.
- The step-by-step add-game and rollback checklist is in [README.md](./README.md) (and [README.en.md](./README.en.md)).

## Where decisions live

- Routing, host redirects, headers, Pocket composition, feedback: `worker/index.ts` and `wrangler.jsonc`
- Public game facts and generated docs: `src/hub/catalog.ts` · `scripts/build-hub-seo.ts`
- Storefront/hub rendering: `src/hub/` (`HomePage`, `GamePage`, `Document`, `hub.css`)
- Brain Rush state and persistence: `src/rush-shell/` · `src/game/` · `services/`
- Icon/identity boundary: hub root icons in `public/` + `hubIdentity` (catalog-driven); game icons per catalog entry under `/<slug>/` or inline data URI; verifier rules in `scripts/verify-seo-geo.ts`
- Visual and interaction contract: [DESIGN.md](./DESIGN.md)
- Verification: `npm run build` (check + all tests + hub SSG + SEO), `npm run test:worker`, `npm run verify:seo`, `npm run verify:arch`
