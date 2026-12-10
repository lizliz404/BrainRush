# Game-over panel + BGM lifecycle evidence (2026-12-10)

Real browser, 390×844, CDP on `127.0.0.1:9223`. No screenshot farming: the run is
driven once per label and the audio state is read from counters.

## Files

| File | What it is |
| --- | --- |
| `before-gameover-390x844.webp` | panel before this change (four filled blocks stacked) |
| `after-gameover-390x844.webp` | panel after this change, from the same scripted run |
| `after-gameover-dense-390x844.webp` | densest state (rival + surpass + 2 unlocks + revenge + rescue + 3 footer cards) |
| `after-gameover-wechat-390x844.webp` | WeChat footer (no score-card saver, 2 cards), same renderer |
| `before-audio-lifecycle.json`, `after-audio-lifecycle.json` | per-state marks, BGM chains, oscillator times |
| `app-with-audio-probe.html` | boots the same `bootWebRush()` as `index.html`, one script earlier |
| `audio-probe.js` | counts AudioContexts and oscillators, fingerprints BGM mode |
| `run-gameover-audio-probe.py` | the driver (real clicks via CDP) |
| `gameover-layout-harness.html` | layout-only harness for the dense state |

## Audio lifecycle (both labels agree)

| Moment | AudioContext | Context state | BGM chain | Notes scheduled in last 4 s |
| --- | --- | --- | --- | --- |
| Boot, no gesture yet | 0 (never constructed) | – | none | 0 |
| Menu, after first tap | 1 | running | `menu` | 9 |
| 60s run started | 1 | running | `game` | 45 |
| Run over, overlay shown | 1 | running | stopped | 0 |
| Play Again (Space) | 1 | running | `game` | 27 |
| Back arrow to menu | 1 | running | `menu` | 45 |

Chain order: `menu@0.0s, game@2.0s, game@69.1s, menu@70.6s`.

BGM mode is read from the one low-pass filter each BGM chain builds: `audioCore.ts`
uses 1350 Hz for menu and 1900 Hz for game, and SFX never create a filter, so the
corner frequency is an exact "which music started" signal. The overlay's
`bgmMode` field is the last chain *started*; music can already be stopped, which
is why the scheduled-oscillator column exists next to it.

## Rerun

```bash
npm run dev                                     # vite on :3000
BR_LABEL=after browser-harness < run-gameover-audio-probe.py
# layout only, densest state:
#   open gameover-layout-harness.html?variant=dense at 390x844
```

## Gaps

- The page is a harness page that boots the same `bootWebRush()`: `index.html` is
  owned by the lazy-split worker, and CDP
  `Page.addScriptToEvaluateOnNewDocument` did not execute in this shared browser,
  so the probe had to live one script earlier than `index.html` allows.
- WeChat runtime audio (`wx.createWebAudioContext`) is covered by the unit test
  "menu BGM starts only after gesture, switches menu/game, and resumes correctly
  after unmute", not by a device run.
- Desktop wide layout is not art-directed; only 390×844 was reviewed.
