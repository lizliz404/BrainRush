# Arena composition audit — 2026-12-12

Scope: the gameplay arena's vertical composition (top chrome → question board → play field →
bottom cue) at 390x844 and 1280x800, plus the widest/tallest real answer-tile shapes.
Checked against `high-leverage-craft-checklist.md` (attention budget, what earns screen space)
and `spacing-audit-checklist.md` (outer > block > card > element, 4/8 tokens, one shared edge).

## What the docs say → what the frames proved → what changed

| # | Doc rule | Measured before | Change |
|---|---|---|---|
| 1 | Chrome and content must not share space; a player must never read a tile and a label on the same pixels | Wide 3-line tiles are placed by a bare viewport percentage (`19.5%`), unrelated to the chrome stack. At 390x540 the tile's top edge sits at **92.5px**, i.e. **above the lane frame (128px)** and 2.5px from the question band (ends 90px). At 390x480 it crosses into the question band. At 390x844 the same shape lands at 151.8px — no overlap at that height, which is why the defect was height-dependent. | Bands are named (`hud`, `question`, `arena`, `cue`) and derived from the chrome stack. Spawn is clamped into the arena band; the tile layer is clipped to the arena frame. |
| 2 | Most gaps widen; tightly-related pairs tighten — but a 5px gap is a seam, not breathing room | Adjacent wide tiles were **4.9–5.0px** apart at every size and lane count (390x844: right edge 100.9 → next left 105.8; 3 lanes: 131.4 → 136.4; 1280x800: 422.5 → 427.5). Three-line tiles read as one continuous strip. | `ANSWER_TILE_MIN_LANE_GAP_PX = 12`, measured edge-to-edge on the widest+tallest shape. Compact tiles keep their existing ~12.8px air. |
| 3 | Nothing may draw outside its container | A missed tile is only removed at `y > 102%`, so its face (plus a 6–7px plinth and 4px shadow) reaches **110% of the canvas**: at 390x844 that is y 806–873, straight over the floor rail and the instruction line at 819–830 (`before-fall97-wide3-4-390x844.png`). No clip existed on the tile layer. | The tile layer is clipped to the arena frame and the floor rail is re-stroked in front of it, so a missed tile sinks behind the stage floor. `after-fall88/97/101` show the cue band untouched. |
| 4 | The bottom band is not dead space; the quietest text belongs there | Instruction line: 11px at 62% alpha, baseline `height - safeBottom - 6`, inside the tile fall path, shown for every input device including touch. | Reserved cue band (`CUE_BAND_HEIGHT_PX = 14`) between the arena and the safe-area edge. 10px at 40% alpha, baseline on the band. Visibility: keyboard/pointer only, plus a touch player's first two timed runs (see below). |
| 5 | One ruler: text-bearing content shares one edge | HUD edge 12px vs play field edge 11.7px (3% of 390) on portrait. | `contentInset` is one number for the HUD and the lane frame on portrait. |

## The band contract

`resolveArenaBands(width, height, insets)` in `src/game/simulation.ts` returns the only
authority for vertical placement:

```
hudTop ─────────── HUD_ BAND_HEIGHT (32)
hudBottom
   gap 8
questionTop ────── 44 (portrait) / 48 (wide, shares the HUD row)
questionBottom
   gap 8
arenaTop ───────── clip start (first y a tile may occupy)
trackTop ───────── lane frame top = max(arenaTop + 8, height * 0.14)
  … play field …
arenaBottom ────── frame bottom = min(floorY + 8, cueTop - 8)  ← clip end
   gap 8
cueTop ─────────── CUE_BAND_HEIGHT (14)
cueBottom ──────── height - safeBottom - 4
```

* `renderGameplayView` reads `hudTop`, `questionTop/Bottom`, `cueBaseline`, `contentInset` from it.
* `renderArena` clips the tile layer to the same frame rect.
* `spawnNextWave` clamps the tile's top edge to `trackTop + ARENA_TILE_TOP_PAD_PX`, taking
  `max(comfortRow, bandMinimum)` so tall viewports keep the tuned pacing (bot calibration
  `waves` count is unchanged at 2097 vs 2095 on `origin/main`).
* `resolveAnswerTileBounds` remains the single geometry contract for render, tap and catch;
  `answerTileHeightRatio` is now shared by bounds and spawn.

Design calls made without asking, each reversible:

1. **Landscape keeps HUD and question board on one row.** It is already the densest honest
   layout for a wide viewport; stacking would cost 48px of play field for no legibility gain.
2. **Cue visibility.** Keyboard/pointer sessions always see it: it is the only place `Space = ↓`
   and `1–5 = lane` are taught. Touch sessions see it only until `completedTimedRuns >= 2`:
   "tap a tile" is self-evident, so keeping it forever is permanent mid-run prose — exactly the
   cognitive load the operator asked to remove.
3. **`arenaSafeHeight` floor lowered 420 → 320.** The old clamp computed percentages against
   420 while drawing on a 390-tall landscape canvas, which pushed the cue band off-screen.

## Verification

```
npm run check                 # tsc
npm test                      # math/word/feel/sim/bot/worker/wechat/build/arch gates
npx tsx scripts/verify-answer-tile-geometry.ts
npm run build                 # includes build:hub + verify:seo
```

`scripts/verify-answer-tile-geometry.ts` now enforces, mechanically:

* band ordering and cue-safety for 10 viewports x 3 inset cases (web default, notched, WeChat capsule);
* every spawn row inside the arena band for 1/2/3-line tiles at 2–5 lanes on all viewports;
* `>= 12px` edge-to-edge air between adjacent tiles at 2–5 lanes on all viewports;
* all 3002 English + 3002 Chinese production labels still render at `>= 12px`, unsquashed,
  with lines that reassemble to the original label (no mid-word splits);
* portrait play field and top chrome resolve to the same content edge.

## Frames

| File | Shows |
|---|---|
| `before-spawn-wide3-4-390x844.png` / `after-spawn-wide3-4-390x844.png` | worst shape, spawn row; 5px seams vs 12px air |
| `before-spawn540-wide3-4-390x540.png` / `after-spawn540-wide3-4-390x540.png` | the height-dependent top defect and the fix |
| `before-fall97-wide3-4-390x844.png` / `after-fall88|97|101-…` | missed tile over the cue band vs clipped at the stage floor |
| `before-live-390x844-02.png` / `after-live-390x844-01.png` | real game, portrait |
| `before-desktop-1280x800-04.png` / `after-live-1280x800-01.png` | real game, desktop |
| `after-cue-*-cuecrop.png` | cue band: keyboard, first-run touch, returning touch |
| `before-/after-harness-measurements.json` | the exact numbers quoted above |
| `harness.html` | renders the real `renderGameplayView` with a frozen wave; `?w=&h=&scenario=&y=` |

## Honest gaps

* The top overlap is **height-dependent**: at 390x844 the widest tile lands at 151.8px, below the
  question band (90px). The claimed y≈86–100 band reproduces at ~390x520 and below, and on any
  viewport shorter than 740px the tile spawns above the lane frame. The contract fixes all
  heights; the 390x844 frame is not evidence of an overlap.
* WeChat's real `safeTop`/`capsuleBottom` are approximated (tests cover 20/90 and 47/96). The
  spawn uses the default insets while the clip uses the live ones, so a divergent capsule can
  clip a tile's first row but cannot let it enter the chrome or the cue.
* Touch cue visibility is verified from the harness state, not from a device run.
