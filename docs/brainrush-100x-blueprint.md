# Brain Rush — 100X First-Principles Architecture & Design Blueprint (v2)

## 1. Root-Cause Audit & Zero-Sunk-Cost Pivots

After reviewing baseline Brain Rush (`frozen-pre-100x-2026-12-09`), competitive benchmarks (Zetamac, Monkeytype, Lumines, NYT Games), our own `niche-tasks` research (`014-wechat-minigame-x-creators`, `015-antpixelpuzzle-reverse-engineering`, `003-visual-systems-lab`), and honest visual critique of our v1 prototype:

1. **Killed Static 3D-ish AI Stickers → Adopted Real Multi-Frame 2D Pixel Art (CC0 1.0)**
   - **Why v1 failed**: Tilting/bouncing a single static AI-rendered chibi sticker looks rigid and artificial ("太呆了").
   - **v2 10X Wheel**: Packed **8 hand-crafted multi-frame characters** (Ninja Frog, Virtual Guy, Mask Dude, Pink Man, Turbo Chick, Shroomy, Hop Bunny, Phantom) + 6-frame `Collected` impact burst from Pixel Frog's **CC0 1.0 Universal** *Pixel Adventure 1 & 2* packs (zero generative AI, 4.9★ across 1,000+ ratings) into a **16.3 KB lossless WebP atlas** (`src/assets/pixel-roster.webp`, ~260+ real animation frames!). Every hero runs true 14–24fps Idle, Run, Somersault Cheer, and Hit animations with nearest-neighbor crispness (`imageSmoothingEnabled = false`).

2. **Killed "AI-Generated HTML Dashboard" Look → Full-Bleed Living Arcade Stage + 4 Unlockable World Skins**
   - **Why v1 failed**: White thick-black-bordered neo-brutalist cards on cream dot-grid felt like an AI HTML demo rather than a game, and needlessly discarded the original twilight arcade atmosphere.
   - **v2 10X Direction**: The 60fps Canvas runs full-screen **even on the Start Screen**, with your animated pixel hero patrolling the horizon rail. Players unlock & switch between **4 complete Arena World Skins** (`src/game/themes.ts`):
     - **Starfield (`cosmic`, Starter)** — honors & 10X-elevates the original midnight cosmos with 3-layer parallax stars, Fever speed-lines, glowing cyan rail, and sculpted pearl/cobalt keycap tiles.
     - **Pixel Café (`espresso`, Starter)** — inspired by *Ant Pixel Puzzle* (`015`), warm low-fatigue dark cocoa/wood palette with honey-gold & terracotta highlights.
     - **Sunny Desk (`paper`, Unlocks at 10 solved)** — quiet sunlit classroom stationery graph paper with soft ceramic shadows (zero thick black cartoon outlines).
     - **Synth Grid (`neon`, Unlocks at 8× streak or 25 score)** — retro perspective arcade grid with cyan/magenta velocity sparks.

3. **Viral, Competitive & Retention Loops Learned from `niche-tasks` (`014` & `015`)**
   - **Numbered Daily Challenge (`Daily #N` / `每日第 N 期`) + Daily Streak (`🔥 Nd`)**: Deterministic daily issue counter + Mulberry32 seeded question sequences (separate Math & Word pools) that give students a shared daily benchmark.
   - **Zero-Backend Head-to-Head Rival Duel Links (`?ch=...`) + Live Ghost Pace HUD**: Any run copies a compact challenge URL encoding the exact question seed, target score, accuracy, and rival hero. Friends opening the link get a glowing Rival Duel Banner and race a live **Rival Ghost Pace** indicator during the 60s sprint.
   - **Competitive Rank Ladder (`C → B → A → S → S+`) + Near-Miss Nudges + Unlock Celebrations**: Post-run screen stamps your pixel rank, calls out exact gaps (*"Only 2 more for S-Rank!"*), celebrates newly unlocked Worlds & Heroes with 1-click **Equip**, offers **Save Card PNG** (`800×440` offscreen Canvas poster), **Duel Friend**, and **1-click Mistake Revenge Drill**.
   - **Fast, Non-Grindy Unlocks**: 2 Heroes + 2 Worlds unlocked Day-1; remaining 6 Heroes & 2 Worlds unlock via crisp, achievable micro-goals (5× streak, 10 solved, 1st 60s Sprint, 5 Word solves, 10× FEVER, Daily/Rival win).

4. **Typography, Block Craft, Device Adaptation & Build-vs-Buy ROI**
   - Self-hosted `@fontsource/silkscreen` (pixel arcade logo/badges/ranks), `@fontsource-variable/jetbrains-mono` (tabular numerals, equations, timers), and `@fontsource-variable/space-grotesk` (UI + EN/ZH words) — zero Google Fonts CDN latency, zero FOUT.
   - Removed both `@heroicons/react` and `lucide-react` completely (2,090 → 63 Vite modules); replaced with one inline SVG icon kit (`src/game/icons.tsx`) and a crisp `中文 / EN` toggle.
   - Adaptive device detection (`src/game/device.ts`): touch/mobile/WeChat Mini-Program clients see zero keyboard hints; desktop clients see inline `[Space]` + adaptive `A/D` vs `←/→` whispers that fade after 2 answers.
   - Kept and upgraded local `services/mathService.ts` (seeded Mulberry32 RNG + near-miss distractors + exact Chinese remainder `……` format) and curated `services/wordService.ts` (>1,500 PEP Words entries with POS-matched distractors) for 0ms offline play and full invariant test coverage.

## 2. Architecture Overview

```mermaid
flowchart LR
  App["App.tsx (State + Progress + URL Rival Parser)"] --> Engine["GameEngine.tsx (60fps rAF Host)"]
  Engine --> MenuCanvas["renderer.ts::renderMenuBackdrop"]
  Engine --> Sim["simulation.ts (Pure Deterministic Loop)"]
  Sim --> PlayCanvas["renderer.ts::renderArena"]
  PlayCanvas --> Sprites["characterSprites.ts (16KB CC0 Multi-Frame Atlas)"]
  PlayCanvas --> Themes["themes.ts (4 Unlockable World Skins)"]
  Sim --> Audio["audioService.ts (Pentatonic Streak Web Audio)"]
  App --> Progress["progression.ts (Unlocks, Daily #N, Ranks, ?ch= Codec)"]
  App --> Poster["scoreCard.ts (800x440 Canvas Share Poster)"]
```

## 3. Automated Quality Gates (`015` Principle)

- `npm run check` (`tsc --noEmit`)
- `npm run test:math` (140 matrix invariants across Easy/Normal/Hard/Devil + remainders + negatives)
- `npm run test:word` (12 bilingual direction/difficulty matrices)
- `npm run test:feel` (block-load invariants)
- `npm run test:sim` (Daily 60s + Rival `?ch=` identical-question determinism, Fast-Drop slam + Flow/Fever + pixel burst VFX + ≤50 particle cap, World/Hero unlock progression, Rank grading, Mistake Drill rotation, desktop/touch keyboard hint gate)
- `npm run test:worker` + `npm run verify:seo` (all 6 canonical pages, sitemap, robots, llms, `/play/rush/` noindex)
- Real `:9223` Chromium visual + FPS verification on Desktop `1280×720` and Touch Mobile `390×844`.
