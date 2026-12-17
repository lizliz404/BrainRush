# Studio-Wide BGM Lifecycle Audit (2026-12-18)

**Scope:** Read-only code inspection of all 10 studio games under `/home/liz/dev/game/` to establish a consistent studio audio-lifecycle standard: short-loop reflex/cognitive/arcade games should play signature BGM warmly on **Menu** and **GameOver/Settlement** screens while smoothly fading BGM out to silence during **Active Gameplay** so crisp SFX remain unmasked; atmospheric exploration, multi-track action, diegetic ASMR/soundscape, and zero-BGM games keep their intentional architecture.

**Summary Verdict Breakdown (10 Games):**
- **Fixed in this PR (1):** `BrainRush` (Web + WeChat)
- **`SHOULD FADE OUT IN GAMEPLAY` (2):** `flappybird-2026` (Web + WeChat), `paperbag-party` (Web)
- **`KEEP` (7):** `afterbell`, `rewire-city` (intentional dynamic/biome gameplay music); `sizzle`, `trauma` (diegetic ASMR / somatic soundscape, no musical BGM); `pocket-shell`, `firsthand` (zero-BGM pure SFX/foley); `holopinch` (no audio)

---

## Studio Comparison Table

| # | Game | Platforms | Current BGM Architecture | Gameplay State Behavior | Verdict |
|---|---|---|---|---|---|
| 1 | **BrainRush** | Web + WeChat | Looping 8s MP3 bed (`bgm-bed.mp3`) + baked 4s fever pulse + synth SFX (`ProceduralAudioCore`) | **Fixed in PR:** Smoothly fades out to `0` over `0.45s` in `game`/`paused` (fever pulse silenced); fades in `0.45s` on `menu` and `0.55s` on `gameover` (`0.85` gain, `12 kHz`) | **KEEP (Fixed in this PR)** |
| 2 | **flappybird-2026** | Web + WeChat | Looping MP3 (`bgm.mp3` / `bgm-loop.mp3`) + synth SFX (`Sfx` / `WxAudioEngine`) | **Always-on, ducked only:** Ducks to `1.1/3.5` (~31%) on Web and `0.15/0.34` (~44%) on WeChat during `playing`; swells on `paused` & `dead` | **SHOULD FADE OUT IN GAMEPLAY** |
| 3 | **paperbag-party** | Web | Baked 4.0s 120 BPM toy marimba + shaker loop (`bakePartyLoopBuffer`) + synth SFX + charge osc | **Always-on flat gain (`0.22`):** Starts on first gesture / `startPlay()`; never ducked, faded, or stopped during active arena play | **SHOULD FADE OUT IN GAMEPLAY** |
| 4 | **afterbell** | Web + WeChat | 6 wing-specific 64 BPM procedural themes + filtered rain ambience + `plinkfx` SFX (`AudioEngine`) | Active during exploration (`tickBgm`), lowpass + `0.42x` on pause, payoff-cue ducking, user BGM/SFX sliders | **KEEP** |
| 5 | **rewire-city** | Web | Track-based `HTMLAudioElement` (`title`, `transit`, `lift`, `boss`) -> WebAudio `musicBus` + SFX | Dynamic floor/boss crossfades (`1–3s`), fades to silence on death (`2.5s`), ducks on pause (`0.35x`) & radio (`0.55x`), damage lowpass stun | **KEEP** |
| 6 | **sizzle** | Web (WeChat-ready) | **Zero BGM** — Route C kitchen ASMR (`sizzle-bed.mp3`, `crust-crackle.mp3`) + impact SFX + haptics | Pure physics-coupled diegetic frying/crackle with `18 ms` mid-air silence gap | **KEEP** |
| 7 | **trauma** | Web | **No musical BGM** — low-level filtered noise bed (`Soundscape`, `0.018` gain) + 340 Hz UI tick | Noise cutoff & gain directly encode somatic hold states (`compression` / `listening` / `idle`) | **KEEP** |
| 8 | **pocket-shell** | Web + WeChat | **Zero BGM** — procedural tactile button/latch/event synth (`Sound` / `WxTactileAudio`) | Pure discrete tactile SFX; no BGM layer exists | **KEEP** |
| 9 | **firsthand** | Web | **Zero BGM** — ZzFX discrete foley bus (`FoleyBus`, `volume = 0.3`) | Pure discrete documentary/sim foley events; no BGM layer exists | **KEEP** |
| 10 | **holopinch** | Web | **No audio** (`getUserMedia` requests `audio: false`) | Silent webcam hand-tracking interaction | **KEEP** |

---

## Per-Game Evidence (`[Fact]` Citations)

### 1. BrainRush — **KEEP (Fixed in this PR)**
- `[Fact]` `BrainRush/src/canvas-kit/audioTypes.ts:7, 105-133`: `BgmMode` supports `'menu' | 'game' | 'gameover'`. `HYBRID_BGM_SPEC` defines `menuBedGain: 0.85` (`menuLowpassHz: 12000`, `menuFadeInSec: 0.45`), `playBedGain: 0` (`gameplayFadeOutSec: 0.45`), `pausedBedGain: 0` (`pausedFadeOutSec: 0.25`), and `gameoverBedGain: 0.85` (`gameoverLowpassHz: 12000`, `gameoverFadeInSec: 0.55`).
- `[Fact]` `BrainRush/src/canvas-kit/audioCore.ts:308-330, 482-485, 506-526`: `targetBedGain()` returns `0` during active gameplay and pause, `0.85` on `'menu'` and `'gameover'`. `targetFeverGain()` enforces `this.targetBedGain() <= 0 -> 0` so the fever pulse bed stays silent during gameplay while all catch/miss/slam/laneTick/record SFX fire directly to `ctx.destination` (`audioCore.ts:246, 275-306`) with zero BGM timers or oscillators.
- `[Fact]` `BrainRush/src/rush-shell/state.ts:186-189, 223, 231, 239, 266-268, 368-387`: Shared shell controller transitions `'menu'` -> `'game'` (fade-out) -> `'gameover'` (fade-in) -> `'menu'` (seamless, no source restart) or `'game'` (fade-out on rematch).
- `[Fact]` `BrainRush/services/audioService.ts:40-50` & `BrainRush/wechat-minigame/src/wx-audio.ts:74-163`: Both Web and WeChat delegate 100% of BGM/SFX state to `ProceduralAudioCore`; WeChat resets `desiredPaused = false` whenever `mode !== 'game'` (`wx-audio.ts:152`) so `onHide`/`onShow` resumes `'gameover'` and `'menu'` warmly.

### 2. flappybird-2026 — **SHOULD FADE OUT IN GAMEPLAY**
- `[Fact]` `/home/liz/dev/game/flappybird-2026/src/sfx.ts:12-20, 149-185`: Web loads `audio/bgm.mp3` into a looping `AudioBufferSourceNode` and uses `setBgmDucked(ducked)` to crossfade between `BGM.idleGain = 3.5` and `BGM.duckGain = 1.1` (`duckTc = 0.28`, `swellTc = 0.55`).
- `[Fact]` `/home/liz/dev/game/flappybird-2026/src/game.ts:402-417, 739`: Calls `sfx.setBgmDucked(this.state === 'playing')` in the main update loop, and un-ducks on `pause()` (`game.ts:405`).
- `[Fact]` `/home/liz/dev/game/flappybird-2026/wechat-minigame/src/wx-audio.ts:13-16, 100-110` & `wechat-minigame/src/main.ts:95, 102, 112`: WeChat plays `assets/audio/bgm-loop.mp3` via `wx.createInnerAudioContext` and switches volume between `BGM_IDLE_VOL = 0.34` and `BGM_DUCK_VOL = 0.15` on `playing` vs `ready`/`dead`.
- **Recommendation:** Short-loop 1-tap reflex gameplay with crisp flap/streak/graze SFX benefits directly from BrainRush's pattern: drop gameplay `duckGain` / `BGM_DUCK_VOL` to `0` (with smooth fade-out on run start and fade-in on `ready`/`dead`, keeping `paused` silent).

### 3. paperbag-party — **SHOULD FADE OUT IN GAMEPLAY**
- `[Fact]` `/home/liz/dev/game/paperbag-party/src/audio/audioTypes.ts:64-120`: Pre-bakes a 4.0s (2-bar, 120 BPM) marimba + bass + shaker loop (`bakePartyLoopBuffer`).
- `[Fact]` `/home/liz/dev/game/paperbag-party/src/audio/audioCore.ts:44-89`: `startBgm()` starts the looping buffer at constant gain `0.22` (`audioCore.ts:63`) with no mode switching, lowpass, or fade envelope; `stopBgm()` is only invoked by `setMuted(true)` (`audioCore.ts:48`).
- `[Fact]` `/home/liz/dev/game/paperbag-party/src/main.ts:144, 202, 219`: Calls `audio.startBgm()` on first gesture, `startPlay()`, and unmute; never fades or pauses BGM when entering active arena play, where continuous `updateChargeTone` (`210–640 Hz`, `audioCore.ts:204-241`) and throw/impact SFX carry core combat feedback.
- **Recommendation:** Add a `'title' | 'playing' | 'result'` mode (mirroring BrainRush) so the cheerful 4s party loop plays warmly on Title/Result/Drafting screens and smoothly fades to `0` (~0.45s) during active arena rounds.

### 4. afterbell — **KEEP**
- `[Fact]` `/home/liz/dev/game/afterbell/packages/client-core/src/audioCore.ts:26-34, 185-225, 662-687, 783-785, 879, 944-950`: Slow 64 BPM procedural BGM with 6 wing/biome themes (`resolveBgmTheme`) and filtered rain ambience (`startRainLoop`), default `DEFAULT_BGM_VOLUME = 0.28`, pause muffle (`PAUSED_LOWPASS_HZ = 900`, `0.42x` gain), and payoff-cue ducking (`DUCKING_PAYOFF_CUES`).
- `[Fact]` `/home/liz/dev/game/afterbell/apps/web/src/audio.ts:80-114`, `apps/web/src/game.ts:134, 419`, `apps/wechat-minigame/src/game.ts:122, 165, 434-436`: Wing transitions dynamically switch themes (`setTheme`) and tick music during active exploration; Web exposes an explicit `.bgm-slider` (`apps/web/src/ui.ts:697, 880-881`).
- **Rationale:** Atmospheric nocturnal puzzle-exploration relies on per-wing music and rain ambience as core worldbuilding, already restrained and user-adjustable.

### 5. rewire-city — **KEEP**
- `[Fact]` `/home/liz/dev/game/rewire-city/src/data/sounds.json:34-39` & `src/audio/audio.ts:50-55, 81-82, 212-222, 305-356`: Multi-track streaming music (`title`, `transit`, `lift`, `boss`) routed through `musicBus -> stunMusic -> master` with exponential crossfades (`setMusic`), pause ducking (`0.35x`), radio speech ducking (`0.55x`), damage lowpass stun, and `volMusic` setting.
- `[Fact]` `/home/liz/dev/game/rewire-city/src/main.ts:244, 265, 312, 317, 433, 437, 449, 626`: Transitions smoothly across title (`2s`), floor (`2.5s`), boss (`1s`/`3s`), death silence (`setMusic('', 2.5)`), and victory (`title`, `3s`).
- **Rationale:** 3D action-crawler uses dynamic music states (exploration vs. boss vs. death silence) as intentional pacing and tension feedback.

### 6. sizzle — **KEEP**
- `[Fact]` `/home/liz/dev/game/sizzle/src/audio/sizzleAudio.ts:9-14, 30-38, 163-250`: Explicitly zero-BGM ("Zero-BGM pure kitchen ASMR"); drives `sizzle-bed.mp3` and `crust-crackle.mp3` directly from pan contact, oil coverage, burn intensity, stereo pan X, and an `18 ms` mid-air silence gap when food lifts off the skillet.
- **Rationale:** Already pure unmasked diegetic gameplay audio.

### 7. trauma — **KEEP**
- `[Fact]` `/home/liz/dev/game/trauma/src/audio/soundscape.ts:1-99` & `src/main.ts:39, 110, 160`: No musical BGM; uses a single low-level procedural noise loop (`noiseGain = 0.018`, `2200 Hz` lowpass) modulated continuously by `setHold(intensity, mode)` (`compression` -> `350 Hz` / `0.036`; `listening` -> `2350 Hz` / `0.008`) plus a soft 340 Hz UI tick.
- **Rationale:** The noise texture is the primary somatic feedback channel, not background music.

### 8. pocket-shell — **KEEP**
- `[Fact]` `/home/liz/dev/game/pocket-shell/src/shell/sound.ts:6-171` & `wechat-minigame/src/wx-audio.ts:17-120`: Zero BGM; synthesizes tactile silicone button clicks, battery-door latch clicks, and discrete gameplay event tones (`start`, `drop`, `land`, `merge`, `crown`, `bump`, `tilt`, `over`) on both Web and WeChat.
- **Rationale:** Pure tactile SFX; no BGM to fade out.

### 9. firsthand — **KEEP**
- `[Fact]` `/home/liz/dev/game/firsthand/src/platform/audio.ts:4-48` & `src/chapters/ch02-bread-at-noon/foley.ts:44`: Zero BGM; `FoleyBus` plays discrete ZzFX patches (`ZZFX.volume = 0.3`) triggered by simulation events (`ambientPurchase`, etc.).
- **Rationale:** Pure discrete foley; no BGM to fade out.

### 10. holopinch — **KEEP**
- `[Fact]` `/home/liz/dev/game/holopinch/src/main.ts:595` & `src/hands.ts:232`: Requests webcam video only (`audio: false`); repository contains zero WebAudio/HTMLAudio code or audio assets outside third-party MediaPipe WASM runtime files.
- **Rationale:** Silent interaction; no audio lifecycle changes needed.
