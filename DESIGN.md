---
project: brainrush
version: 1.0.0
status: active
orientation: hub-first responsive; each game owns its full-viewport play surface
palette:
  hub_paper: "#F7F3EC"
  hub_ink: "#1A1712"
  hub_ink_muted: "#6B6357"
  hub_accent: "#147D78"
  rush_cosmic: "#070B18"
  rush_cosmic_accent: "#38BDF8"
  rush_espresso: "#16100B"
  rush_espresso_accent: "#F5C542"
  rush_paper: "#F4F1E8"
  rush_paper_accent: "#2563EB"
  rush_neon: "#080514"
  rush_neon_accent: "#22D3EE"
---

# BrainRush · Visual & Interaction Contract

## 1. Hub (brainrush.run/)

- **The cards are the page.** `/` is a quiet paper index: one masthead brand link, a 3-column grid of game cover cards, and a small footer. No hero paragraph wall, no marketing band, no template guide stacked below the grid. This follows the studio's neal.fun reference: the game is the content and the hub's job is to route people to it.
- **Tokens** (`src/hub/hub.css`): paper `#F7F3EC`, ink `#1A1712` (+ muted `#6B6357`), accent `#147D78`. Fonts: Silkscreen for the brand wordmark, JetBrains Mono for card titles, system CJK sans for body. Keep the hub to this small set; a game's own palette enters only inside its play surface.
- **Card anatomy**: 800×420 cover artwork (`public/cards/<slug>.webp`) on top; below it the game title (`cardTitle`) and exactly one restrained genre chip (`genre`, from the controlled gameplay vocabulary) on the same row. Nothing else — no `cardLine` hook, no descriptions, no per-game tag lists or colored dots. `cardLine`, descriptions, and SEO metadata stay in `game-facts.ts`/`game-content.ts` for catalog, storefront pages, and structured data; they are not rendered on the hub cards. The chip uses the neutral hub tokens only (muted ink, hairline border), not per-game colors. OG/share posters are a separate 1200×630 image (`public/og/<slug>.png`, or the game's own `/<slug>/og*.png`).
- **Motion**: hover scales a card to `1.023`, active to `1.011`, 75 ms linear, with `contain: layout style`; `prefers-reduced-motion` disables the transforms and plant animation.
- **Footer**: the interactive pixel plant toy (local watering streak in `localStorage`) and Liz's sign-off links. It is a small toy, not a second navigation menu.
- **Masthead**: only the brand link (icon + wordmark). Do not put anchor links, taglines, or llms/robots links in the header.

## 2. Storefront and play stage

- `/<slug>/` is a full-viewport stage (`100dvh`, no page scroll): game first, metadata in the document head and structured data. Avoid hidden "machine-only" prose blocks; the complete bilingual spec is the real `/games/<slug>.md` alternate.
- Most storefronts mount `/play/<slug>/` in an iframe that fills the stage. Brain Rush mounts its app directly; Pocket Shell is composed into the document by the worker and uses a paper-colored boot screen (`#E8E4DC` with a coral dot).
- The page title/H1 and metadata describe the game; the frame title names it for assistive tech. Keep stage background aligned with the game's first paint to avoid a bright flash.
- **Icon boundary**: the hub mark (root `/favicon.ico`, `/brain-rush-icon.svg`, `/apple-touch-icon.png`, plus `/og/hub.png`) belongs to the hub home and 404. Each game storefront declares its own `themeColor` and `icons` in `src/hub/game-facts.ts` (`/<slug>/...` or inline SVG data URI; `rel="icon"` required; `apple-touch-icon` must be PNG). The explicit exception is Brain Rush: `/rush/` is the same product as the hub, so its storefront uses `/rush/favicon.ico`, `/rush/brain-rush-icon.svg`, `/rush/apple-touch-icon.png` (copied from the canonical `public/` brand assets by the build). Other games do not reuse the hub mark.
- Each game owns Its in-stage HUD and visual language. The hub does not wrap games in device bezels, extra toolbars, or duplicated controls.

## 3. Brain Rush game surface

- **Canvas 2D** game with a theme-aware boot shell in `index.html` so first paint matches the selected world. Themes in `src/game/themes.ts`:
  - Starfield `#070B18` / accent `#38BDF8`
  - Pixel Café `#16100B` / accent `#F5C542`
  - Sunny Desk `#F4F1E8` / accent `#2563EB`
  - Synth Grid `#080514` / accent `#22D3EE`
- **Heroes**: 8 multi-frame pixel characters from Pixel Frog's CC0 Pixel Adventure 1 & 2 roster, packed into `src/assets/pixel-roster.png` (`1728×432`, 48×48 cells, ~19 KB lossless PNG8). They are drawn from real animation strips (idle / run / cheer / hit), not emoji or vector redraws.
- **Falling tiles and feedback**: tactile cream tiles with a plinth/sheen, a bright active border, high-contrast tile text, clear correct/wrong/miss feedback, and streak/fever states. Keep the tile face readable at mobile sizes.
- **Copy**: bilingual EN/ZH through `src/rush-shell/copy.ts`; user-facing strings stay in the game shell, not hardcoded in the renderer. WeChat CN release (`WX_RELEASE_CN=1`) must contain zero English title leakage.
- **Buttons and modals**: minimal top/bottom controls, no tutorial modal wall. Pause/restart/menu and mistake-book/data/feedback panels open from explicit taps and close via their close/exit helpers.
- **Sound**: Web Audio procedural SFX plus the tracked BGM bed (`src/assets/bgm-bed.mp3`; the audio core also accepts a fever track when that asset exists). Audio unlocks only after a user gesture and respects the mute toggle (`M`) and persisted setting.

## 4. Interaction and accessibility

- Touch actions execute immediately on a single tap; no confirm-second-tap or tooltip-then-confirm flows. Tap an answer tile to snap/slam, tap a lane or drag on the play surface.
- Short viewports never clip controls: landscape (`width >= 600 && width > height`) uses a two-column menu, and short landscape (`height < 560`, e.g. `844×390`, `667×375`) compresses to a single-row header + compact rows (all control hit rows >= 48px) above the bottom dock. Portrait stacks stage + command card.
- Safe area is sensed, not guessed: Web reads `env(safe-area-inset-*)` through a hidden probe and reacts to `ResizeObserver`/`visualViewport`; channel shells use host `safeArea`/`avoidAreas` (Douyin uses a symmetric band per element, never collapsing the whole safe rect for a side rail). The arena floor is clamped above the cue/host safe bottom so tiles, player, cue and CTA never collide.
- Desktop shows keyboard hints only for real pointer/keyboard input (`A/D` or arrows to move, Space/S/↓ to fast-drop, `1–5` lanes, `P`/`Esc` pause, `M` mute).
- Keep hit targets large enough for thumbs, maintain visible `:focus-visible` rings in the hub, and provide `prefers-reduced-motion` fallbacks for the hub plant and boot dots.
- Particle bursts are bounded by `PARTICLE_CONFIG` / `INTERACTION_CONFIG`: max 50 particles, finite lifetimes, cleanup after animation.

## 5. Visual judgment calls (not enforceable by a script)

- Subtract before adding. One primary visual anchor per screen; the hub is cover art, the game is the play surface.
- No AI-slop styling: no neon-glass panel soup, no decorative stat dashboards, no emoji substitutes for real sprite art, no extra font/weight/color tiers without a product reason.
- Visual claims must be checked on a real rendered page (mobile + desktop, light + dark worlds) before calling a change done.
- Gates that already enforce adjacent contracts: `npm run verify:seo` (metadata/structured data/H1/noscript), `npm run verify:arch` (bundle budget, shell file cap, legacy paths), `tsx scripts/verify-shell-layout.ts` (shell layout).
