# Brain Rush — 100X First-Principles Architecture & Design Blueprint (v3)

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

## 2. Shared Core + Multi-Dialect Architecture (v3)

```mermaid
flowchart TB
  subgraph Core["Shared Platform-Agnostic Core (src/game/* + services/mathService.ts)"]
    Sim["simulation.ts (Pure Deterministic Loop + Rescue)"]
    Rend["renderer.ts (Canvas 2D Arena + Menu Backdrop)"]
    Sprites["characterSprites.ts (19 KB CC0 PNG8 Atlas)"]
    Themes["themes.ts (4 Unlockable World Skins)"]
    Prog["progression.ts (Daily #N, ?ch= Codec, Ranks, Unlocks)"]
    Math["services/mathService.ts (Seeded Mulberry32 Arithmetic)"]
    Sim --> Rend
    Rend --> Sprites
    Rend --> Themes
  end

  subgraph Web["Web Dialect (/play/rush/, React UI + Lazy Word Bank)"]
    App["App.tsx + GameEngine.tsx (index.js 133.6 KB)"]
    Vendor["vendor.js (React 19, 193.8 KB cached)"]
    LazyWord["wordService.js (195.9 KB lazy-loaded on Word tap)"]
    WebFonts["3 Latin WOFF2 Fonts (70 KB total)"]
    App --> Core
    App -. dynamic import .-> LazyWord
  end

  subgraph WX["WeChat Mini-Game Dialect (wechat-minigame/, Zero-DOM 117 KB)"]
    WxMain["dist/game.js (68 KB Pure Canvas 2D + PC Keys)"]
    WxChan["wx-channel.ts (5:4 Share, GameClub, Ad Rescue, Sampled WeAnalysis)"]
    ODC["openDataContext/index.js (3.7 KB Friend/Group Rank + Surpass Bar)"]
    WxMain --> Core
    WxMain --> WxChan
    WxChan --> ODC
  end
```

### v2 → v3 Holistic 10X Engineering Gains

| Dimension | v2 Baseline | v3 Shipped | Delta / Why It Matters |
|---|---|---|---|
| Web app entry JS (`index-*.js`) | `508.81 KB` (149 KB gz) | **`133.62 KB`** (`41.76 KB` gz) | **-74% initial app JS** (`vendor` cached separately + `wordService` lazy-loaded) |
| Word bank on Math Sprint | `250 KB` eager | **`0 KB`** (lazy `195.85 KB`) | Math players never download 1,500 vocab rows |
| Web CSS (`index-*.css`) | `50.40 KB` (`18.93 KB` gz) | **`30.27 KB`** (`6.41 KB` gz) | **-66% gzip CSS** via 3-file Latin WOFF2 `src/fonts.css` |
| Web Font files | `9` files (`145 KB`, Cyrillic/Greek/Viet) | **`3` WOFF2 files (`70 KB`)** | **-52% font payload** |
| Unused deps (`animejs`) | Installed | **Removed** | Cleaner dep graph (`62` Vite modules in `827ms`) |
| Sprite atlas format | `pixel-roster.webp` (`16.3 KB`) | **`pixel-roster.png` (`18.95 KB` PNG8)** | Universal lossless pixel atlas shared by Web + iOS/Android WeChat Canvas 2D |
| WeChat Mini-Game dialect | None | **`117.7 KB` total `dist/`** (`<350 KB` gate) | Zero DOM/BOM/eval, shares 100% of `simulation.ts` + `renderer.ts` + `characterSprites.ts` + `themes.ts` + `progression.ts` (~3× leaner than `afterbell`'s WeChat shell because Canvas renderer is shared directly) |
| Automated solvability gate | Unit tests only | **`npm run test:bot` (30-day / 2,033 waves)** | Speed-runner bot proves 30 consecutive future Daily #N seeds 100% solvable, 0 duplicate tiles, deterministic replay |

### WeChat Viral Fission & Monetization Kit (`niche-tasks/014` & `015`)

- **Zero-Server Friend & Group Ranking (`openDataContext/index.ts`, `3.7 KB`)**: Reads `nickname || nickName` safely (fixing the `014` pitfall), renders Retina DPR Friend Top-7, Group Ranking (`withShareTicket: true`), and GameOver **"再多答 N 题就能超越「好友名」"** viral surpass bar.
- **Pure Competitive Viral Share (`assets/share-5x4.png`, `500×400` exact 5:4, `26 KB`)**: Zero illegal 3-second share-reward heuristics; carries `?ch=...` Rival Duel payload for exact same-question PK.
- **Channel & IAA Readiness**: Native `wx.createGameClubButton` (auto-hidden during gameplay & modals), optional user-tapped `▶` `wx.createRewardedVideoAd` rescue (`+15s` / `+1 Life`, hidden when `WX_REWARDED_AD_ID` is unset), post-2-run "Add to My Mini-Program" retention nudge, PC Mini-Game keyboard (`A/D`, `←/→`, `1–5`, `Space`), deterministic FNV-1a sampled `wx.reportEvent` for WeAnalysis 5,000/day free cap, and strict CN-release audit guard (`WX_RELEASE_CN=1` -> `0 "Brain Rush"` leakage).
- **CI Upload Ready**: `npm run upload:wechat:dry-run` verifies `WX_RELEASE_CN=1` bundle + `miniprogram-ci` payload against `~/.agents/env/wechat-minigame-test.env` without mutating WeChat servers.

## 3. Automated Quality Gates (`015` Principle)

- `npm run check` (`tsc --noEmit`)
- `npm run test:math` (140 matrix invariants across Easy/Normal/Hard/Devil + remainders + negatives)
- `npm run test:word` (12 bilingual direction/difficulty matrices)
- `npm run test:feel` (block-load invariants)
- `npm run test:sim` (Daily 60s + Rival `?ch=` identical-question determinism, Fast-Drop slam + Flow/Fever + pixel burst VFX + ≤50 particle cap, World/Hero unlock progression, Rank grading, Mistake Drill rotation, desktop/touch keyboard hint gate)
- `npm run test:bot` (30-day future Daily #N speed-runner calibration gate across 2,033 waves + Word Sprint + all 4 difficulties)
- `npm run build:wechat && npm run verify:wechat && npm run test:wechat && npm run upload:wechat:dry-run` (zero-DOM purity `<350 KB`, 5:4 share card, OpenDataContext + runtime VM tests, CN-release audit check)
- `npm run test:worker` + `npm run verify:seo` (all 6 canonical pages, sitemap, robots, llms, `/play/rush/` noindex)
- Real `:9223` Chromium visual + network verification on Web v3 (confirming lazy `wordService` split + 3 Latin fonts + 0 errors) and WeChat Mini-Game Canvas (`390×844` Menu + Rival Banner + Friend Rank OpenDataContext + Gameplay + GameOver Surpass/Rescue).
