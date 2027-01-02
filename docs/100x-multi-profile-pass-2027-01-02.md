# 100X Multi-Profile Pass — 2027-01-02

Branch: `feat/100x-multi-profile-20270102` · Worktree: `~/.paseo/worktrees/28cewmnr/feat-100x-multi-profile-20270102`
Scope: repo hygiene, first-screen load, gameplay/UX 纠偏 (Web + Douyin + Toy/TapTap), sandbox safety, storefront/SEO health, tests, visual proof.
Guardrails obeyed: no merge/push to `main`, no force-push, no `wrangler deploy` / `toy submit` / `taptap publish` / `upload:wechat` / Douyin upload; no edits to `~/.paseo/config.json`, `~/dev/niche-tasks`, or sibling game repos. `TODO.md` "先别做" items were left untouched (no fabricated score distribution, no robots/llms rewrite, no iframe/URL architectural switch, no wide-screen art/HUD cuts, no blueprint-driven work).

Worn profiles: `impl-worktree`, `wheel-hygiene-audit`, `sec-boundary-audit`, `it-handover-audit`, `storefront-pr-audit`, `mobile-refine`, `e2e-human` (plus `coordinator`/`text-organizer` rules applied to this report).

---

## Executive summary — what shipped

1. **Fixed the real short-viewport / mobile-landscape break** (Web/Toy/TapTap):
   - `readViewport()` no longer clamps height to `480` (`844×390` used to render a stretched `1688×960` canvas with drifted taps).
   - New continuous menu layout: landscape (`width ≥ 600 && width > height`) and **short landscape** (`height < 560`) two-column compact mode; every row ≥48px, CTA clears the dock, all controls fit `844×390`, `667×375`, `768×560`.
   - Real `env(safe-area-inset-*)` probe + `ResizeObserver` + `visualViewport`; notched/side safe insets flow into menu + arena. `wechat` capsule path unchanged.
2. **First-screen critical path cut**:
   - `ProceduralAudioCore` (13.7KB raw / 4.5KB gzip) moved to a deferred `audioCore` chunk via a lazy Web audio facade.
   - JetBrains Mono (40.4KB) removed from frame-0 CSS `@font-face`; loaded via `FontFace` after the gameplay chunk is in hand.
   - Play chunks/simulation preloaded immediately after synchronous Frame 0 (was `requestIdleCallback(..., 600)`), so first tap → gameplay is instant; audio/modals/mono font warm after play chunk so they never compete with first-playable.
   - Web entry JS+CSS: **97,240 B → 87,380 B raw (-10.1%)**, **35,063 B → 32,125 B gzip (-8.4%)**; arch cap tightened 95KB → 88KB + new audio-leak/chunk gate.
   - Slow-4G (150ms RTT / 1.6Mbps / CPU 4×, 390×844 dpr2, median of 3): simulation chunk ready **1,904ms → 1,195ms (-37%)**; tap→gameplay **222ms → 205ms** (local unthrottled **117ms → 68ms, -42%**); FCP local **112ms → 60ms (-46%)**, menu frame0 **123ms → 68ms (-45%)**.
   - Toy entry **88.82 → 78.81 KiB (-11.3%)**; TapTap entry **94.81 → 84.63 KiB (-10.7%)** (same lazy audio core).
   - Per-frame gradient allocation removed from the arena: backdrop sky/horizon gradients + active-lane gradient cached; slam trail now solid alpha bands. Douyin's `container.per-frame-gradient-churn` warning is gone.
3. **Douyin Feed → Detail conversion root causes fixed** (entry rate 6.98%, 44 plays):
   - **Missing custom entry CTA**: portrait Feed default is a self-drawn CTA (`customDetailEntryButton: true` + `dy.enterDetail()`); the build only had the host button. Added a themed, pulsing **「开始 60 秒挑战」** button, laid out inside the host `safeArea` with symmetric avoid-area band (narrowed to 252px to clear the right interaction rail; never covers the author/bottom overlays).
   - **Safe-area calculation bug**: `currentInsets()` treated the right-side `avoidAreas` column as a top/bottom bar and collapsed the whole safe rect to fallback (`safeTop:12`), causing HUD/question/character/CTA to draw under the host top nav and bottom author/action bar. Rewrote safe-frame + symmetric-band math (host side columns handled per element; fallback per container contract before first snapshot).
   - **Simulation spawn ignored host insets**: `RushSimulation.spawnNextWave` always used default `safeTop:8/safeBottom:8`, so on Douyin the frozen answer tiles spawned at ~19.5% height and overlapped the question board. Added `chromeInsets` to `SimConfig` + `setChromeInsets()`; renderer/state/channel scenes pass live insets; `resolveArenaBands` clamps the player floor above the cue band, so tiles/player/cue/CTA are stacked cleanly.
   - **Two-tap friction + no juice in Feed**: taps now trigger the real `resolveQuickAnswer` feedback (score/streak/mood/hitstop/trauma/squash/pixel burst/+1 popup/MISS popup) with `stepEffects` decay; feedback auto-advances 520ms (correct) / 1000ms (wrong), and a tap during feedback advances and can answer the new wave immediately (still single independent taps).
   - **Detail had a second Start gate**: entering detail now starts the 60-second run immediately with live falling tiles/HUD/timer; removed the giant empty ready screen. Resize/rotation no longer recreates scenes or resets the run (scenes read live `env.W/H`; canvas backing store updates in place).
   - Douyin CLI `check`: **0 errors**; warnings 7 (was 8, including `container.per-frame-gradient-churn`) and remaining warnings are SDK-policy/static-analysis notes (`h5.legacy-sdk`, gradient-alpha-bleed, api.ignored/runtime-filtered).
4. **Opaque-origin sandbox safety**: `src/game/storage.ts` top-level `browserStorage` probe no longer throws on `window.localStorage` access in `sandbox="allow-scripts"` iframes (try/catch probe; all get/set wrapped). Verified in headless Chromium with a real `sandbox="allow-scripts"` iframe — menu boots and paints with no console errors (only favicon 404 from the test server). `localStorage`/FontFace/AudioContext/ResizeObserver/vibrate all guarded; no service worker usage.
5. **Storefront / SEO / brand health**:
   - `npm run build` → hub SSG + `verify:seo` pass: 16 canonical pages, sitemap 16 URLs, JSON-LD VideoGame+FAQPage, `/games/<slug>.md`, llms.txt derived, no machine-only clutter.
   - Optimized Brain Rush OG assets: `public/brain-rush-social.png` / `public/og/rush.png` **703,186 B → 193,449 B (-72%)**; `public/og/hub.png` **551,773 B → 160,206 B (-71%)** (256-color PNG8, visually checked).
   - Replaced stale 779KB pre-refresh `screenshot.png` with a fresh 1440×900 current-UI capture (126KB, 234-color PNG8).
   - Hub/card/OG icons unchanged and still verified by `verify:seo`.
6. **Repo hygiene + living docs**:
   - Authored `KERNEL.md`, `IA.md`, `USER_JOURNEY.md` (code-grounded).
   - Added `scripts/run-system-kit.mjs` so `verify:toy` / `verify:taptap` / pack scripts resolve `_system` kits even in isolated worktrees (previously failed with `MODULE_NOT_FOUND` outside main repo).
   - Removed dead code: `src/rush-shell/input.ts` `_Unused` export + unused imports, unused `SimHudSnapshot` type import, temporary `services/webAudioCore.ts` (replaced by single lazy `audioService.ts` for all Web dialects).
   - Stray hash file `3b129fa0b2aca1fb4770dfb7dde4cdd2` is **absent** from this worktree (verified `git ls-files` + filesystem scan); no untracked clutter remained except generated ignored build dirs.
   - `AGENTS.md` / `DESIGN.md` / `README.md` / `douyin-xiaozhan/README.md` refreshed where they drifted (docs pointers, channel checks, short-landscape/safe-area rules, Douyin custom CTA/auto-start).
   - Added regression tests: menu layout across `375×667 / 390×844 / 390×700+rival / 844×390 / 667×375 / 768×560 / 1280×800 / 1440×900 / WeChat capsule`, touch-target assertions, host safe-bottom floor clamp; quick-answer feedback score/streak/juice cleanup.

---

## 1. Repo hygiene

- Verified root listing: `3b129fa0b2aca1fb4770dfb7dde4cdd2` does not exist in this worktree; `screenshot.png` existed but was a stale 2553×1466 pre-redesign UI capture → replaced with current UI.
- `metadata.json` is a small legacy template descriptor with no consumers in build/test paths; left in place (low-risk, not clutter by current checks). `docs/brainrush-100x-blueprint.md` left as historical per `TODO.md`.
- `tsc --noUnusedLocals --noUnusedParameters` remaining warnings are limited to scripts/vendor/WeChat legacy (not entry runtime) except unused `timeMs` parameter in `renderGameOverModal` kept for API compatibility; cleaned the runtime-relevant ones.
- `verify:arch` now also asserts: no `bedLoopMusicalSec` (audioCore) in entry, deferred `audioCore-*.js` chunk exists, 88KB raw budget.

## 2. First-screen load — baseline vs after

### Static critical bundles (production build, KiB = 1024 B)

| Surface | Baseline | After | Δ |
| --- | --- | --- | --- |
| Web entry JS+CSS | 94.96 KiB raw / 34.24 KiB gz (`index-aqSl85bw.js` 93.64 + CSS 1.32) | **85.33 KiB raw / 31.37 KiB gz** (`index-DIX08VU2.js` 84.17 + CSS 1.16) | **-10.1% raw / -8.4% gz** |
| Web deferred audioCore | inside entry | 13.37 KiB raw / 4.50 KiB gz separate chunk | off frame-0 path |
| Web JetBrains Mono | 40.40 KiB fetched during menu (CSS `@font-face`) | loaded after play chunk via `FontFace` | **off first-paint path** |
| Web Alimama UI font + sprite | 38.61 + 18.95 KiB (hub build preloads) | unchanged (still needed for menu identity) | — |
| Web simulation chunk | 72.51 KiB raw / 25.20 KiB gz | 74.21 KiB raw / 25.40 KiB gz | +1.7KB for `chromeInsets`/quick feedback |
| Toy entry JS | 88.82 KiB raw / 31.84 KiB gz | **78.81 KiB raw / 28.73 KiB gz** | **-11.3% raw / -9.8% gz** |
| TapTap entry JS | 94.81 KiB raw / 34.32 KiB gz | **84.63 KiB raw / 31.15 KiB gz** | **-10.7% raw / -9.2% gz** |
| Douyin `brainrush-core.js` | 97.44 KiB raw | 99.44 KiB raw (new quick-answer feedback + chromeInsets) | +2.0KB feature cost; startup UI unaffected |

### Measured runtime (headless Chromium 159; 390×844 dpr2 mobile; median of 3; baseline built from HEAD with full hub preloads)

| Metric | Local (no throttle) baseline → after | Slow 4G (150ms RTT, 1.6Mbps, CPU 4×) baseline → after |
| --- | --- | --- |
| DOMContentLoaded | 112ms → 60ms | 843ms → 872ms* |
| First Contentful Paint | **112ms → 60ms (-46%, 1.87×)** | 928ms → 872ms (-6%) |
| Menu Frame 0 (canvas painted) | **123ms → 68ms (-45%, 1.81×)** | 960ms → 907ms (-5.5%) |
| Tap Start → gameplay frame | **117ms → 68ms (-42%, 1.72×)** | 222ms → 205ms (-7.7%) |
| Simulation chunk ready | n/a (preload idle) | **1,904ms → 1,195ms (-37%)** |
| Core menu assets (Alimama + sprite) ready | ~same | 777ms → 773ms |
| Full menu incl. JetBrains | 1,257ms → 1,774ms (intentional deferral; fallback/swap first) | same trend |
| Bytes loaded before Frame 0 (`encodedBodySize`) | 187,983 B → 126,548 B | 92,619 B → 89,666 B |

\* Slow-4G wall-clock variance is high (individual runs 696–968ms baseline); the deterministic wins are the 10.2% entry reduction, 54KB moved off the frame-0 critical path, simulation-ready -37%, and local unthrottled -45%. **"10× faster" is not physically reachable on 90KB of first-screen fonts/sprite on 1.6Mbps**; we optimized what was under our control and documented exactly what remains (JetBrains swap later, Alimama/sprite preloads).

**Method**: `npx vite build` + `build-hub-seo` for both baseline (`/tmp/br-base` from `HEAD`) and after; static analysis with `verify:arch`; CDP `Network.emulateNetworkConditions` + `Emulation.setCPUThrottlingRate(4)`; custom measure script records FCP/navigation/resource timings, canvas creation/frame0, and taps Space then polls canvas pixel signature for first gameplay frame. All metrics are reproducible from the report commands (scripts in `/tmp/perf-*.mjs`, not committed).

**Preload ordering change**: Frame 0 sync paint → `shell.preloadPlayScreens()` immediately → after play chunk resolves, warm `audioCore` + BGM bytes, native modals, JetBrains Mono. No 600ms idle wait.

## 3. Gameplay experience & 纠偏

### Why Douyin entry rate was 6.98%
1. **No self-drawn Feed CTA** even though portrait Feed defaults to `customDetailEntryButton: true` + `dy.enterDetail()`; only the host "进入详情" button existed, and Feed had no visual reason/CTA connecting the mini interaction to a full 60s game.
2. **Feed layout was broken against real host chrome**: safe-area math collapsed due to the right `avoidAreas` column → HUD/question/character/cue drew under top nav + bottom author bar; the host button sat on top of the character.
3. **Tiles spawned under the question board** because simulation spawn ignored host insets.
4. **Two-tap cadence**: after each answer user had to tap again anywhere; no particles/popups/shake; feedback only outline + text.
5. **Detail had a second "开始" gate** before the timer even started.
6. **Resize/rotation reset the scene** (recreated Feed/Detail) because scenes captured `W/H` once.

### Fixes (all shipped in this branch)
- Feed: custom CTA + symmetric avoid-area placement + safe-frame layout; tiles/character/cue/CTA stacked inside safe frame (see evidence `douyin-feed.webp`); real quick-answer juice (`resolveQuickAnswer`, `stepEffects`) with auto-advance and rapid single-tap flow (see `douyin-feed-feedback.webp` shows red/green outlines + MISS popup).
- Detail: starts immediately on entry with live arena/timer/tiles (see `douyin-detail.webp`); resize keeps run; restart hit target stays ≥88px.
- Web/channel: correct viewport aspect (no 480 clamp), short-landscape two-column menu, real `env()` safe insets, safe-bottom floor clamp, touch targets ≥48px on menu rows, clearer first-wave touch copy (`Tap the right answer tile to catch` / `点中正确答案砖接住`), native modal coarse-pointer button height / 16px textarea, `-webkit-tap-highlight-color: transparent`, Web `navigator.vibrate` haptics (respecting reduced motion), lazy BGM/audio keeps in-gesture unlock semantics.
- Existing tactile juice preserved and wired to channels: hitstop (24ms catch / 54ms hurt), trauma shake, squash/stretch, 6-frame pixel burst, ≤50 bounded particles, `+1`/NICE/FLOW/FEVER/UNSTOPPABLE popups, FEVER backdrop/afterimages, streak-climbing catch SFX.

### Sandbox / security boundary
- `storage.ts` browserStorage probe guarded; opaque-origin sandbox iframe boot verified (CORS-enabled static server, `sandbox="allow-scripts"`, 390×844 screenshot shows live menu; no console exceptions).
- `src/web/main.ts` all DOM/storage/AudioContext/FontFace/ResizeObserver/vibrate accesses guarded; `index.html` inline theme script already try/catch; analytics still requires top-frame + `brainrush.run` hostname + `window.self === window.top` (`verify:seo` guard passes).
- Worker routes/headers/api feedback unchanged; `npm run test:worker` passes (within `npm run build`).

## 4. Visual verification (real headless Chromium, not DOM-only)

| Surface / viewport | Evidence | Result |
| --- | --- | --- |
| Web menu · 844×390 landscape | `docs/evidence/2027-01-02-100x-pass/web-844x390-menu.webp` | Fits: title/stat, cube/hero, 5 command rows ≥48px, dock; CTA fully visible; canvas 1688×780 (ratio 2.11× = CSS 844/390) — no stretch |
| Web gameplay · 844×390 | `web-844x390-play.webp` | HUD/pause, question board, arena, character, cue visible; 59s timer running; no clipped CTA |
| Web gameplay · 390×844 | `web-390x844-play.webp` | 4 answer lanes, 12px+ labels, question board, HUD; first-wave touch hint visible |
| Web menu/play · 375×667, 768×560, 1440×900 | captured in `/tmp` + geometry asserted by `verify-shell-layout.ts` | All hit boxes inside viewport, no overlaps, CTA clears dock; 1440×900 unchanged aesthetically; 844×390 fixed from cut-off baseline |
| Douyin Feed first screen | `douyin-feed.webp` | HUD/question/tiles/character/cue/CTA all inside host safe frame; CTA clear of right rail + author/nav; no overlaps |
| Douyin Feed after wrong tap | `douyin-feed-feedback.webp` | Selected 56 red outline, correct 46 green outline, MISS popup, cue "答错了，正确答案 46", CTA still tappable |
| Douyin Detail after CTA | `douyin-detail.webp` | Run auto-started: HUD `0 | 60s`, timer bar, tiles falling; no ready gate |
| Opaque-origin sandbox iframe | CDP screenshot `/tmp/sandbox-iframe3.png` (not committed) | Boots to live menu, no exceptions |

Automated geometry: `scripts/verify-shell-layout.ts` now runs menu layout for `375×667`, `390×844`, `390×700 +rival`, `844×390` (en & zh+rival), `667×375`, `768×560`, WeChat `390×844 +capsule +rival`, desktop `1280×800`/`1440×900`; all required controls inside bounds, no overlaps, hit heights ≥44px (real rows 48px+), CTA height ≥48 and clears dock, safe-bottom floor clamp verified.

## 5. Checks run (exact commands & outcomes)

- `npm run check` → PASS (`tsc --noEmit`).
- `npm run build` → PASS (full: typecheck, math/word/feel/sim/tiles/bot/modals/worker tests, shell layout, WeChat build/purity/tests, Vite build, Hub SSG, `verify:seo`: 16 canonical pages PASS; 15 `/games/*.md`; sitemap 16 URLs; llms.txt 16 entries).
- `npm run verify:arch` → PASS (85.33 KiB raw / 31.37 KiB gzip ≤ 88 KiB; deferred simulation + audioCore chunks; zero React; file cap max 599/600 `state.ts`).
- `npm run test:sim` → PASS including new quick-answer test.
- `npx tsx scripts/verify-shell-layout.ts` → PASS (all viewports + floor clamp).
- `npx tsx scripts/verify-answer-tile-geometry.ts` → PASS (smallest label 12px en / 13px zh portrait; touch floor preserved).
- `npm run build:dy && npm run verify:dy` → build PASS; CLI `ok:true`, **errors 0**, warnings 7 (was 8; no `container.per-frame-gradient-churn`); `h5.legacy-sdk`, `container.canvas2d-gradient-alpha-bleed`, 2 `api.ignored`, 3 `api.runtime-filtered` remain (documented).
- Douyin headless selftest (feed + actions + detail cold):
  - `bash ~/.agents/skills/douyin-interact-bridge-skill/scripts/web-preview.sh selftest douyin-xiaozhan --scene feed --dpr 1 --evidence /tmp/dy-actions2-out` → exit 0, `ok:true`, acceptance `detail_requested:true`, `detail_delivered:true`, `screen_painted:true`, `animation_frame_observed:true`, errors `[]`; action screenshots inspected (tile tap feedback, CTA→detail, detail run advances).
  - Feed selftest `--scene feed` without actions → ok; detail cold start (`web-preview.sh selftest douyin-xiaozhan --scene detail --dpr 1 --evidence /tmp/dy-detail-cold`) → exit 0, `ok:true`, `screen_painted:true`, `errors:[]`; screenshot shows live timer/HUD/tiles with no Start gate.
- `npm run build:toy && npm run verify:toy` → PASS (15 files, 384.8 KiB, 0 warnings).
- `npm run build:taptap && npm run verify:taptap` → PASS (20 files, 483.9 KiB, 3 non-blocking warnings: CLI outdated, `game.json` `devModel` lacks `modelCredits`, 12 extra locales missing/suggested).
- Opaque-origin sandbox iframe smoke test via CDP → boots and paints; 0 app console errors.
- Performance runs: `node /tmp/perf-compare.mjs <url> <label> slow4g|local` ×3 medians; static bundle analysis via Rollup/Vite + `verify:arch`.

## 6. Files changed (high level)

- Docs: `KERNEL.md`, `IA.md`, `USER_JOURNEY.md`, `docs/100x-multi-profile-pass-2027-01-02.md`, `docs/evidence/2027-01-02-100x-pass/*.webp`, `README.md`/`README.en.md` (docs pointers), `AGENTS.md`, `DESIGN.md`, `douyin-xiaozhan/README.md`.
- Performance/runtime: `services/audioService.ts` (lazy facade; deleted temporary `webAudioCore.ts`), `src/canvas-kit/audioTypes.ts` (`AudioCoreApi`), `src/web/main.ts`, `src/rush-shell/deferredScreens.ts`, `src/rush-shell/state.ts`, `src/game/backdrop.ts`, `src/game/renderer.ts`, `src/game/simulation.ts`, `src/fonts.css`, `src/web/shell.css`, `src/web/nativeModals.css`.
- Layout/UX: `src/rush-shell/renderMenu.ts`, `src/rush-shell/renderGameplay.ts`, `src/rush-shell/types.ts`, `src/rush-shell/input.ts`, `src/rush-shell/copy.ts`, `src/game/storage.ts`; channel viewports/audio: `bilibili-toy/src/main.ts`, `taptap-play/src/main.ts`.
- Douyin: `douyin-xiaozhan/main.js`, `douyin-xiaozhan/scenes/feed.js`, `douyin-xiaozhan/scenes/detail.js`, `douyin-xiaozhan/shared.js`, `douyin-xiaozhan/openplay.json`.
- Gates/tests: `scripts/verify-arch-gates.ts`, `scripts/verify-shell-layout.ts`, `scripts/test-simulation.ts`, `scripts/run-system-kit.mjs`, `package.json`.
- Assets/brand: `public/brain-rush-social.png`, `public/og/rush.png`, `public/og/hub.png`, `screenshot.png`.

## 7. Remaining P0 / P1

### P0 (none in code/simulator; external verification gates only)
- **Douyin real-device verification** is still required before another upload (per Douyin skill rules): verify safe area/avoidAreas on real host, haptics, audio unlock, 60s battery/frame pacing, and detail cold start; remaining `verify:dy` warnings (`api.ignored` for `dy.vibrateShort/Long`, `api.runtime-filtered` for `createImage().naturalWidth/complete`, `getContext().clip`, `h5.legacy-sdk`, gradient-alpha-bleed) need device confirmation. No upload executed by design.
- **Live measurement of Douyin entry rate** after this version is published (baseline 6.98% / 44 plays). The CTA/auto-start/feed loop is now in place; the number cannot be proven until live traffic.

### P1
1. **WeChat/Toy/TapTap real-device short-viewport & webview visual check** (TODO.md line 1): simulator/geometry gates pass, but touching a real phone is still the acceptance gate for WeChat portrait/capsule and short landscape.
2. **Hub OG asset budget**: other games' OG PNGs exceed the storefront-kit 300KB guideline (`public/og/lunar-logic.png` ~1.0MB, `paperbag` ~567KB, `iron-load` ~528KB, `diamond-pipe` ~480KB, `label-find-tape` ~438KB, `pig-highway` ~349KB). Brain Rush + hub OG are now 193KB/160KB; the rest are P1 asset compression (verify visual parity per game).
3. **More first-screen trimming (diminishing returns)**: remaining Web entry is 85.3KB raw / 31.4KB gz dominated by `state.ts` (24KB), `renderMenu.ts` (16.5KB), `stage3d.ts` (11KB), `renderDock.ts` (13KB), `main.ts` (12.5KB). Possible follow-up: split expanded Dock/heroes/worlds grid + rank modal (but keep collapsed bar frame-0), or subset Alimama further. Alimama 38.6KB + sprite 19KB are the real remaining first-paint network weight; don't drop brand font without a design decision.
4. **`verify:seo --live`**: deferred (no deploy from this branch). Local `verify:seo` passes; production headers/canonical/OG should be re-checked after merge + Git-connected build.
5. **TapTap non-blocking warnings**: outdated local CLI (`1.0.0+fb883953c8` vs `46cff39f20`), missing `modelCredits` in `game.json`, missing 12 platform locales (auto-translated by platform). Not blocking verify.
6. **`services/audioService.ts` lazy facade unlock semantics on iOS Safari**: creating AudioContext after an async chunk load when the user taps within the first ~50ms of a cold load could require a second gesture on strict browsers; in practice the audio chunk is preloaded after the play chunk and armAudio preloads on first pointerdown. Worth a real iOS Safari check if it becomes an issue.
7. **Scripts dead-code warnings** (`verify-audio-structure.ts` unused `BgmMode` import, `verify-seo-geo.ts` unused `appleTouchIconOf`, `word-context-strict.ts` unused helpers, vendor `posLabel`, WeChat `rescueUnavailableNoticeShown`) are non-runtime; leave for a dedicated lint cleanup PR if `noUnusedLocals` is enabled in CI.
