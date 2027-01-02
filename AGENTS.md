# AGENTS.md — BrainRush

Project-specific contract for BrainRush (hub + Brain Rush). Follow global instructions; this file narrows recurring failure modes.

## Start here

Read [README.md](./README.md), [DESIGN.md](./DESIGN.md), [ONTOLOGY.md](./ONTOLOGY.md), [KERNEL.md](./KERNEL.md), [IA.md](./IA.md), and [USER_JOURNEY.md](./USER_JOURNEY.md) before changing behavior. They are the living contracts; update the affected doc in the same change (triggers are in the README checklist). Dated research and evidence under `docs/` are historical, not current instructions.

## Product goal

Keep BrainRush stable, fast, and maintainable: a small hub of full-viewport browser games where each game earns its own visits. The end state only needs small tuning, copy, content, or visual tweaks.

## Hub and game boundary

- Game facts are split: `src/hub/game-facts.ts` is the single slug list plus routing/identity facts (`gameFacts`, derived `GameSlug`/`WorkerBinding` types, `hubIdentity`/`hubIcons`); `src/hub/game-content.ts` holds bilingual long-form copy/FAQ keyed by slug; `src/hub/catalog.ts` joins them and derives schemas, `/games/<slug>.md`, sitemap, and `llms.txt`. Do not add per-game payload to `catalog.ts`, hand-edit slug/binding union types, or hand-maintain a second copy in HTML/docs.
- The Worker imports only `game-facts.ts` and derives routes, redirects, composed mounting, storefront asset allowlisting, and camera permissions from it; hub UI reads cardTitle/icons/themeColor from the catalog; `build-hub-seo.ts` derives OG copies and copies `public/play/*`. Do not add parallel per-game hardcoded lists to those files. `EXPECTED_GAME_ALIASES` in `scripts/verify-seo-geo.ts` is the one intentional independent alias fixture — add an entry for every new slug (`zhName` + `altNames`, or `[]`).
- `genre` is the only gameplay classification and must be a single value from `GAME_GENRES` in `game-facts.ts`; do not add per-game tag chips/colors or mix engine, 3D/2D, duration, or art-style words into it. `cardLine` stays catalog data (not card UI). `catalog.ts` derives `llms.txt` from catalog fields — never hand-maintain a per-game highlight list.
- `/<slug>/` is the indexable canonical storefront; `/play/<slug>/` is the noindex playable shell. Keep one canonical URL per game and keep legacy hosts/paths redirected to it.
- Games stay isolated. Brain Rush lives here; the other games live in sibling repos. Service-bound games declare their service in `wrangler.jsonc` and the matching `workerBinding` in `game-facts.ts`; they release from their own repos. Embedded static builds are synced into `public/play/<slug>/` via Git (the build copies every directory there) and still need a `workerBinding` token in `game-facts.ts` (or inline data-URI icons) so `/<slug>/` storefront assets can fall back to `/play/<slug>/`. Do not edit a synced game's compiled files by hand.
- Keep the visible surface honest: no hidden "machine-only" text walls, no content that promises features the build does not have. The player-facing game is the page; the full bilingual spec is the linked `/games/<slug>.md` alternate.

## Asset and brand rules

- The canonical Brain Rush logo/favicon asset is `public/brain-rush-icon.svg`.
- The canonical social preview source is `public/brain-rush-social.svg`; regenerate `public/brain-rush-social.png` from it.
- Do not inline the logo SVG in `index.html`, components, JSON, or CSS.
- Keep the hub home/404 on the canonical root icons (`/favicon.ico`, `/brain-rush-icon.svg`, `/apple-touch-icon.png`). Game storefronts declare game-owned `themeColor` and `icons` in `game-facts.ts`: `/<slug>/...` or inline SVG data URI, at least one `rel="icon"`, `apple-touch-icon` PNG only. Brain Rush (`/rush/`) is the explicit brand-reuse exception — it is the same product as the hub and uses `/rush/favicon.ico`, `/rush/brain-rush-icon.svg`, `/rush/apple-touch-icon.png` (copied from `public/` by the build). Other games must not reuse the hub mark. Keep OG/Twitter/schema references aligned with the declared artwork.
- Cross-product PEP Words links/icons use existing static assets; do not paste SVG data URLs.
- Synced games must use relative asset paths so they work under `/play/<slug>/`.

## Mobile interaction rules

- Touch actions execute on a single tap — no confirm step, no tooltip-then-confirm flow.
- Use standard click/tap handlers; no deferred pointer actions or double-tap patterns.
- Avoid interaction patterns that depend on browser double-tap timing or page zoom behavior.

## Particle and visual tuning rules

- Keep particle behavior bounded and tunable through `PARTICLE_CONFIG` / `INTERACTION_CONFIG` in `src/game/constants.ts`.
- Do not add a particle/animation library unless an existing dependency cannot do the job.
- Bursts have hard caps (`maxParticles: 50`), finite animation lifetimes, and cleanup after animation.
- Replace vague visual instructions ("more glow", "less bright", "longer") with numeric config changes. Follow the visual subtraction rules in [DESIGN.md](./DESIGN.md).

## State-management rules

- Brain Rush shell state lives in `RushShellController` (`src/rush-shell/state.ts`), driven by `GameState` transitions; the simulation (`src/game/simulation.ts`) owns gameplay state.
- Modal/open state lives in shell state; Escape and outside-click handlers call the existing close/exit helpers.
- Player progress, scores, mistakes, and settings persist locally in `localStorage`; do not add accounts, uploads, or a backend dependency to gameplay.
- The hub is static React SSR (`src/hub/`), rendered at build time. Do not add client-side state management or a second app runtime to it.
- Avoid new state-management dependencies.

## SEO/GEO rules

SEO is not "add a couple meta tags." Check the concrete generated surfaces:

- `src/hub/catalog.ts` → generated `dist/index.html`, `dist/<slug>/index.html`, `dist/games/<slug>.md`, `sitemap.xml`, `robots.txt`, `llms.txt`
- `index.html` title/description/OG/Twitter/JSON-LD for the Brain Rush runtime
- heading hierarchy and important `aria-label`s
- Run `npm run verify:seo` after changing catalog metadata or hub pages.
- `contentUpdatedAt` in `src/hub/catalog.ts` is the actual UTC date of the content change: bump it by hand in the same PR whenever catalog copy or metadata changes. Never derive it from the build date.
- `llms.txt` is derived from catalog fields only: no hand-written per-game highlight list, no hardcoded game count, and each game appears once.

Keep analytics ID `G-TXVLTJJ878` intact unless explicitly asked.

## Verification and release

This project ships via Git-connected Cloudflare Workers Builds (`wrangler.jsonc`; static assets + service bindings). GitHub Actions runs `npm run build` on PRs and pushes to `main`. **Do not run local `wrangler deploy` or upload builds.** Production changes go through `main` and the Git-connected build (for a ship/fix request, merge and push directly; open a PR only when review was asked for).

Match the check to the change:

| Change | Check |
| --- | --- |
| Docs, copy, static config | No build required; verify links and commands you mention |
| Hub metadata / catalog / SEO | `npm run build:hub && npm run verify:seo` (needs a prior `vite build`, or run `npm run build`) |
| Worker routing | `npm run test:worker` |
| Brain Rush gameplay / build plumbing | `npm run build` (typecheck, tests, WeChat build/purity, Vite, hub SSG, SEO verify) |
| Channel shells (Toy / TapTap / Douyin) | `npm run build:toy && npm run verify:toy` · `npm run build:taptap && npm run verify:taptap` · `npm run build:dy && npm run verify:dy` (scripts resolve `_system` kits via `scripts/run-system-kit.mjs`; for a ship/fix request, upload/publish to these configured channels is in scope — no extra approval round) |

CI runs `npm run build` on every PR. CI auto-fixes are capped at 2 rounds; report a blocker instead of extending the loop.

## Git/deploy workflow

- Write in an isolated worktree and keep changes inside the assigned file scope.
- For a ship/fix request, merge to `main` and push yourself — the Git-connected build is the release path. Open a PR only when review was asked for.
- Rollback goes through a revert PR to `main` (never direct push), then the normal Git-connected build — not a manual production upload. Revert per commit: a game-build sync and its card/OG artwork may be separate commits and both must be reverted.
