# Home card + in-run HUD, second pass (2026-12-10)

Operator rulings: drop the section labels, cut the micro-copy to at most one
legible gray line per section, take the mute toggle out of the run HUD, and keep
the bottom hint row for real keyboard desktops only. Low intrusion, low
cognitive load.

## Files

| File | What it is |
| --- | --- |
| `before-menu-390x844.webp` / `after-menu-390x844.webp` | home card, phone |
| `before-gameplay-390x844.webp` / `after-gameplay-390x844.webp` | 60s sprint HUD, phone |
| `before-menu-desktop-1280x800.webp` / `after-menu-desktop-1280x800.webp` | home card, desktop |
| `before-gameplay-desktop-1280x800.webp` / `after-gameplay-desktop-1280x800.webp` | desktop HUD, the one place the hint may appear |
| `menu-hud-shots.py` | driver: real compositor taps, viewport set before boot |

## What changed, per ruling

1. **Section labels deleted.** `练什么` / `怎么玩` / `难度` are gone, and with them
   `drawSectionHeading` and the three copy keys. The grouped controls state
   their own choice.
2. **Micro-copy cut.** `限时快冲` / `第 N 期 · 全员同题` / `不限时` (9-10px) are gone;
   mode tiles are icon + one label, centred as a pair. The difficulty section
   keeps exactly one 12px gray line (`N 条命`, right aligned, 20px above the
   roller) because lives are what actually differs between difficulties.
   The card lost ~40px of height; the freed space stays empty instead of being
   re-filled.
3. **Mute removed from the run HUD.** Right cluster is timer + pause only.
   `GameplayRenderActions.onToggleMute`, `copy.soundOn/Off` and the `hud-mute`
   hit rect are deleted. The menu keeps its speaker button; the `M` shortcut
   still exists as an invisible keyboard affordance.
4. **Hint row is desktop-only and one short line.** `← / → 移动 · 空格速降`
   (`A / D move · Space slam`), only when `vp.isDesktop` and the active input
   device is not touch. The `1–5 选道` tail is gone.

## Two defects the screenshots exposed

- A 390px phone viewport rendered the **keyboard** hint row: `isTouch` is
  decided once at boot from UA/media queries, and `inputDevice` could not leave
  `'touch'` when those guessed wrong. The hint now depends on the viewport being
  a desktop and on the input device actually in use.
- On a touch-capable laptop, a mouse click could never flip `inputDevice` back
  to `'pointer'` (the branch required `!viewport.isTouch`), so mouse behaviour
  and the keyboard hint never came back. A mouse event now counts as proof of a
  mouse.

## Roller

The far end of the difficulty roller is no longer drawn when the clip would cut
it (a half glyph read as a rendering bug). A `‹` / `›` glyph appears on the side
where another level exists, so the hidden levels stay discoverable. The WeChat
smoke test asserts both halves of that contract.

## Rerun

```bash
npm run dev
BR_LABEL=after browser-harness < menu-hud-shots.py
```
