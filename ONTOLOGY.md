# BrainRush model

BrainRush is one domain with two layers: a hub that introduces and routes games, and each game's playable runtime. A game has one canonical URL; the hub never owns a game's simulation and a game never owns the hub's discovery metadata.

## What exists

- **Hub** — `/`: a paper card grid built from the catalog. Game identity/routing facts live in `src/hub/game-facts.ts`, long-form bilingual copy in `src/hub/game-content.ts`, and `src/hub/catalog.ts` joins them into `GameEntry[]` plus the generated Markdown spec, structured data, sitemap, and `llms.txt`.
- **Game entry** — one record per slug, split as:
  - `GameIdentityFacts` in `game-facts.ts`: slug, names/aliases, `cardTitle`, artwork, `genre` (one value from the `GAME_GENRES` gameplay vocabulary), SEO title/description, `themeColor`, `icons`, `mount`, `workerBinding`, `legacyHosts`, `legacyZhRedirect`, `cameraAccess`. `game-facts.ts` also derives the `GameSlug` / `WorkerBinding` types from `gameFacts` and owns `hubIdentity`/`hubIcons`.
  - `GameContent` in `game-content.ts`: H1s, summaries, premises, mechanics, tips, developer notes, controls, facts, FAQ.
- **Storefront** — `/<slug>/`: the indexable canonical page. It carries page metadata, JSON-LD, one H1, the game's own `themeColor`/`icons` (or the explicit Rush brand exception), and the full-viewport play stage. Brain Rush mounts its app directly (`mount: direct`); Pocket Shell is composed at request time (`mount: composed`); other games load `/play/<slug>/` in a full-viewport iframe (`mount: iframe`).
- **Play shell** — `/play/<slug>/`: the `noindex` playable surface. When the matching Cloudflare binding exists in the Worker environment, `/play/<slug>/*` is proxied to the child service after stripping the prefix; otherwise it is served from `dist/play/<slug>/` (Brain Rush and embedded static games). Game assets stay relative to that prefix. The worker relaxes child `frame-ancestors` so the hub can frame it.
- **Game runtime** — Brain Rush lives in this repo. The other games live in sibling repos and join the hub in one of two ways: a Cloudflare service binding declared in `wrangler.jsonc` (`afterbell`, `rewire`, `flappy`, `holopinch`, `trauma`, `pocket`), or an embedded static build copied from `public/play/<slug>/` at build time (`paperbag`, `sizzle`). Static games still declare a `workerBinding` token so `/<slug>/` storefront assets can fall back to `/play/<slug>/` when no runtime binding exists; binding-less icons can instead be inline SVG data URIs.
- **Player data** — Brain Rush keeps scores, mistakes, run history, unlocks, appearance, settings, and language in `localStorage`. No accounts or uploads. The only write endpoint is an explicit player-submitted `POST /api/feedback`, forwarded to a GitHub issue and/or Telegram when configured.
- **Build output** — `dist/`: Vite output for `/play/rush/`; generated hub and storefront HTML; `/games/<slug>.md`; `404.html`; `sitemap.xml`; `robots.txt`; `llms.txt`; copied cards, OG images, fonts, brand assets, and embedded game builds. `build-hub-seo.ts` copies every directory under `public/play/` and every `/og/` image referenced by `game.image`.

## Request flow

```mermaid
flowchart LR
  Browser --> Worker["worker/index.ts"]
  Worker -->|"apex / canonical redirects"| Browser
  Worker -->|" / · /<slug>/ · /games/<slug>.md · assets"| Assets["env.ASSETS (dist)"]
  Worker -->|"/play/rush/* · static games"| Assets
  Worker -->|"/play/<slug>/* · child bound"| Child["child service binding"]
  Worker -->|"GET /<slug>/ · mount=composed"| Compose["storefront + child runtime"]
  Worker -->|"/<slug>/<storefront asset>"| Child
  Worker -->|"storefront asset fallback"| Assets
  Worker -->|"POST /api/feedback"| Delivery["GitHub issue / Telegram"]
  Storefront --> Play["/play/<slug>/ playable shell"]
  Play --> Runtime["game runtime"]
```

## Source and derivation rules

- `game-facts.ts` is the single slug list and the only module the Worker imports; it deliberately carries no FAQ or long-form copy, keeping the Worker bundle small.
- `game-content.ts` is keyed by `GameSlug`; `catalog.ts` joins `gameFacts` + `gameContent` and derives paths, schemas, Markdown, sitemap, and `llms.txt` (every llms.txt game entry comes from catalog fields — no hand-written highlight list, no hardcoded game count, one entry per game). Do not add per-game payload to `catalog.ts`.
- `worker/index.ts` derives from `gameFacts`: valid slugs, child services, legacy host redirects, `/zh` redirects, `mount: composed` handling, storefront asset allowlist, and camera `Permissions-Policy`.
- Hub UI (`HomePage`, `Document`, `GamePage`) reads `cardTitle`, `genre`, `themeColor`, and `icons` from the catalog; hub cards render only the cover, title, and one genre chip (`cardLine` remains catalog data, not card UI); `build-hub-seo.ts` derives card/OG copies and copies `public/play/*`. `genre` is the sole gameplay classification and stays inside the controlled `GAME_GENRES` vocabulary — never engine, 3D/2D, duration, or art-style terms.
- `scripts/verify-seo-geo.ts` derives page identity, icon, canonical, schema, and sitemap checks from the catalog. Its `EXPECTED_GAME_ALIASES` map is the one intentional independent alias fixture (guards shared `#game` alias parity); add a key for every new slug (`zhName` + `altNames`, or `[]`).
- `contentUpdatedAt` in `catalog.ts` is the actual UTC date of the content change, bumped by hand in the same PR as the copy/metadata edit; never auto-derived from the build day.
- The step-by-step add-game and rollback checklist is in [README.md](./README.md) and [README.en.md](./README.en.md).

## What must stay true

1. **One canonical URL per game.** `/<slug>/` is canonical. Legacy hosts declared in `legacyHosts` and `/games/<slug>` redirect to it; `http://` and `www.` normalize to `https://brainrush.run`; bare `/<slug>` and `/play/<slug>` gain the trailing slash. Games with `legacyZhRedirect` also redirect `/<slug>/zh` to the canonical page.
2. **Storefront is indexable, play shell is noindex.** The worker sets `X-Robots-Tag: noindex, follow` on `/play/<slug>/`; storefronts keep canonical, OG, Twitter, JSON-LD, theme color, and icons aligned with the catalog.
3. **Icon ownership.** Hub home/404 use `hubIdentity`/`hubIcons` with root assets `/favicon.ico`, `/brain-rush-icon.svg`, `/apple-touch-icon.png`. Each game storefront declares game-owned `icons` under `/<slug>/...` or inline SVG data URI, with at least one `rel="icon"` and a PNG `apple-touch-icon`. **Brain Rush is the explicit brand-reuse exception**: `/rush/` is the same product as the hub, so it uses `/rush/favicon.ico`, `/rush/brain-rush-icon.svg`, `/rush/apple-touch-icon.png`; the build copies the canonical brand assets into `dist/rush/` and `dist/play/rush/`. Other games must not reuse the hub mark.
4. **Games stay isolated.** Hub code does not import a game's simulation. Game builds must use relative asset paths. A static embedded sibling game reaches production only after its build is synced into this repo through Git; a service-bound game releases from its own repo and is routed through the declared binding. Hub-side changes (catalog entry, route, binding) always go through a PR.
5. **No hidden editorial layer.** The visible surface is the product. The bilingual spec is a real Markdown endpoint linked with `<link rel="alternate" type="text/markdown">`; `verify-seo-geo.ts` rejects hidden `<noscript>` headings/main text and oversized editorial noscript blocks.
6. **Brain Rush state has clear owners.** `RushShellController` (`src/rush-shell/state.ts`) owns shell state and `GameState` transitions (`MENU` / `PLAYING` / `PAUSED` / `GAME_OVER` / `CUSTOMIZE`); `RushSimulation` (`src/game/simulation.ts`) owns gameplay. Modes are `QUICK_60`, `DAILY_60`, `CLASSIC`, and `MISTAKE_DRILL`: timed modes do not deduct lives; classic deducts per difficulty; math topic filters apply only to classic (60s/Daily stay standard). Daily runs seed from the local date; friend challenges carry a seed via `?ch=` so both players get the same question set. WeChat shares the same simulation/renderer/progression kernel with a zero-DOM canvas shell.
7. **Local-first privacy.** Gameplay preferences and progress stay in the browser. Do not add account, upload, or external question-service dependencies.

## Where decisions live

- Routing, host redirects, headers, composed mount, storefront asset proxy, feedback: `worker/index.ts` and `wrangler.jsonc`
- Slug, routing, identity facts and icons: `src/hub/game-facts.ts`
- Bilingual game copy/FAQ: `src/hub/game-content.ts`
- Joined catalog, schemas, Markdown/sitemap/llms generators: `src/hub/catalog.ts`
- Static generation and asset copying: `scripts/build-hub-seo.ts`
- Storefront/hub rendering: `src/hub/` (`HomePage`, `GamePage`, `Document`, `hub.css`)
- Brain Rush state and persistence: `src/rush-shell/` · `src/game/` · `services/`
- Visual and interaction contract: [DESIGN.md](./DESIGN.md)
- Verification: `npm run build` (check + all tests + hub SSG + SEO), `npm run test:worker`, `npm run verify:seo`, `npm run verify:arch`
