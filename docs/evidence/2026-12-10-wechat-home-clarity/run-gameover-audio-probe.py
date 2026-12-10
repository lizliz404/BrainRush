"""Drive the real Brain Rush web build for game-over + BGM lifecycle evidence.

Run with:  BR_LABEL=before browser-harness < run-gameover-audio-probe.py

One run, six states, real compositor input at 390x844:

  1. boot            - nothing may have constructed an AudioContext yet
  2. inert menu tap  - menu BGM starts (and only because of the gesture)
  3. start 60s run   - game BGM
  4. run ends        - BGM stops, game-over overlay renders   (screenshot)
                      the 60s sprint plays out in real time, so run it in the
                      foreground: a background tab throttles rAF and the sim
                      crawls instead of ending.
  5. Space           - Play Again restarts the run            (game BGM back)
  6. back arrow      - goMenu restores menu BGM               (screenshot)

Every read goes through `ejs()`: in this shared daemon `js()` follows the
contended "current tab" and can read a different tab than the clicks hit.

No `src/` file is touched: `app-with-audio-probe.html` boots the same
`bootWebRush()` as index.html with `audio-probe.js` loaded one step earlier, the
taps are real compositor input, and the run length is whatever the shipped game
does when nobody taps. This exists because screenshots alone cannot show which
BGM mode is running or whether audio was constructed before a gesture.

Coordinates: the 60s mode tile centre (85, 277) and the gameplay back arrow
centre (29, 28) are layout constants of the home menu and the gameplay HUD.
"""

import json
import os
import pathlib

HOME = pathlib.Path("/home/liz/.paseo/worktrees/28cewmnr/brainrush-wechat-home-clarity-20261210/docs/evidence/2026-12-10-wechat-home-clarity")
LABEL = os.environ.get("BR_LABEL", "run")
APP = "http://127.0.0.1:3000/play/rush/docs/evidence/2026-12-10-wechat-home-clarity/app-with-audio-probe.html"

tab = mytab("about:blank")  # own tab: the shared daemon's "current tab" is contended
mytab()
ecd("Network.enable")
ecd("Network.setCacheDisabled", cacheDisabled=True)
for attempt in range(4):
    ecd("Page.navigate", url=APP)
    wait(3.0)
    eviewport(390, 844, mobile=True, scale=1)
    ok = ejs("typeof window.__audioProbe === 'object' && typeof window.__probeMark === 'function'")
    print(f"[boot] attempt {attempt} probe={ok} page={einfo()}", flush=True)
    if ok:
        break
else:
    raise SystemExit("probe never installed")

marks = []


def mark(label):
    m = json.loads(ejs(f"JSON.stringify(window.__probeMark({json.dumps(label)}))"))
    marks.append(m)
    print(
        f"[mark] {label:<22} ctx={m['ctxCount']} {m['ctxState']} bgm={m['bgmMode']} "
        f"oscTotal={m['oscTotal']} oscLast4s={m['oscLast4000ms']}",
        flush=True,
    )
    return m


def bgm():
    """Every BGM chain the page built, as mode@elapsed-seconds."""
    chains = json.loads(ejs("JSON.stringify(window.__audioProbe.bgmChains)"))
    if not chains:
        return []
    t0 = chains[0]["t"]
    return [f"{c['mode']}@{round((c['t'] - t0) / 1000, 1)}s" for c in chains]


def dump():
    snap = json.loads(ejs("JSON.stringify(window.__probeSnapshot())"))
    out = HOME / f"{LABEL}-audio-lifecycle.json"
    out.write_text(
        json.dumps(
            {"label": LABEL, "url": einfo()["u"], "view [w,h]": [einfo()["w"], einfo()["h"]],
             "marks": marks, "bgmChains": bgm(), "snapshot": snap},
            indent=2,
            ensure_ascii=False,
        )
    )
    print(f"[json] {out}", flush=True)


def shot(name):
    p = HOME / f"{LABEL}-{name}.png"
    eshot(str(p))
    print(f"[shot] {p}", flush=True)


print("[boot] page:", einfo(), flush=True)
print("[boot] probe installed:", ejs("typeof window.__audioProbe"), flush=True)
ejs("(async () => await window.__probePatchCore('/play/rush/src/canvas-kit/audioCore.ts'))()", await_promise=True)
print("[boot] engine calls tracked so far:", ejs("window.__audioProbe.events.length"), flush=True)

activate_tab(tab)
wait(0.5)
print("[boot] framerate:", ejs("(async () => { let n = 0; const t0 = performance.now(); await new Promise((r) => { const f = () => { n += 1; if (performance.now() - t0 < 500) requestAnimationFrame(f); else r(); }; requestAnimationFrame(f); }); return Math.round(n / ((performance.now() - t0) / 1000)); })()", await_promise=True), "fps", flush=True)

mark("boot-no-gesture")
shot("01-menu-no-gesture")

# 1. Inert menu tap. First user gesture: menu BGM may start here and not before.
eclick(196, 640)
wait(1.3)
mark("menu-after-gesture")
print("[bgm chains]", bgm(), flush=True)
shot("02-menu-bgm")

# 2. Chinese copy for the WeChat audience (only if the profile is not already
#    zh: the toggle shows the *other* language, so a blind click flips it the
#    wrong way). Then start the 60s sprint from the tile centre; nothing is
#    tapped afterwards, so the sprint ends on its own clock.
if ejs("localStorage.getItem('brainRushLang')") != "zh":
    eclick(287, 30)
    wait(0.6)
eclick(85, 277)
wait(1.5)
mark("playing-1.5s")
print("[bgm chains]", bgm(), flush=True)
shot("03-playing")

# 3. The 60s sprint ends on its own clock. One BGM bar is <= 3.2s, so a quiet
#    4s window means the music stopped, which only a finished run does.
mark("run-started")
wait(30)
quiet = None
# Keep the tab in front: a background tab throttles rAF and the sim crawls,
# so the sprint would still be running long after its 60s clock.
for tick in range(40):
    if tick % 5 == 0:
        activate_tab(tab)
    quiet = ejs("(() => { const now = performance.now(); return window.__audioProbe.oscStarts.filter((o) => now - o.t < 4000).length; })()")
    if quiet == 0:
        break
    time.sleep(2.0)
print("[run] game over reached (no audio scheduled in 4s):", quiet == 0, flush=True)
if quiet != 0:
    raise SystemExit("run did not end; refusing to write misleading evidence")
wait(1.4)
mark("gameover-idle-1.4s")
print("[bgm chains]", bgm(), flush=True)
shot("04-gameover")

# 4. Play Again via keyboard (Space): the run entry path again, no coordinates.
ekey(" ", code="Space", key_code=32, text=" ")
wait(1.5)
mark("playagain-1.5s")
print("[bgm chains]", bgm(), flush=True)

# 5. Back arrow in the gameplay HUD -> goMenu(): menu BGM must come back.
eclick(29, 28)
wait(1.7)
mark("menu-bgm-restored")
print("[bgm chains]", bgm(), flush=True)
shot("05-menu-restored")

dump()
print("[done] tab:", tab, flush=True)
