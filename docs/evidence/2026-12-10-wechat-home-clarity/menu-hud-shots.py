"""Capture the home menu and the in-run HUD at 390x844 (and desktop 1280x800).

Run:  BR_LABEL=before browser-harness < menu-hud-shots.py

Two states per label, real compositor input, no synthetic events:
  menu      - the home card as a player first sees it
  gameplay  - a 60s sprint after one tap, so the HUD is the real one

The desktop pass exists to show the keyboard-only hint row that must never
appear on a phone.
"""

import json
import os
import pathlib
import subprocess

HOME = pathlib.Path("/home/liz/.paseo/worktrees/28cewmnr/brainrush-wechat-home-clarity-20261210/docs/evidence/2026-12-10-wechat-home-clarity")
LABEL = os.environ.get("BR_LABEL", "run")
APP = "http://127.0.0.1:3000/play/rush/"


def go(width, height, mobile):
    tab = mytab("about:blank")
    mytab()
    ecd("Network.enable")
    ecd("Network.setCacheDisabled", cacheDisabled=True)
    # Metrics BEFORE navigating: the app reads viewport/touch state at boot and
    # caches it, so a late override would fake a desktop-only code path.
    if mobile:
        eviewport(width, height, mobile=True, scale=1)
    else:
        ecd("Emulation.setDeviceMetricsOverride", width=width, height=height,
            deviceScaleFactor=1, mobile=False)
        ecd("Emulation.setTouchEmulationEnabled", enabled=False)
    for _ in range(3):
        ecd("Page.navigate", url=APP)
        wait(2.6)
        if ejs("!!document.getElementById('rush-canvas')"):
            return tab
    raise SystemExit("app did not boot")


def shot(name, width, height):
    # Screenshot to a temp PNG, then commit a small webp next to the other
    # evidence (review images, not build artifacts).
    raw = pathlib.Path(f"/tmp/{LABEL}-{name}-{width}x{height}.png")
    eshot(str(raw))
    out = HOME / f"{LABEL}-{name}-{width}x{height}.webp"
    subprocess.run(["cwebp", "-quiet", "-q", "88", str(raw), "-o", str(out)], check=True)
    raw.unlink()
    print(f"[shot] {out}", flush=True)


def info(label):
    print(f"[{label}]", json.dumps(einfo(), ensure_ascii=False), flush=True)


# --- phone: menu, then a live run -------------------------------------------------
tab = go(390, 844, True)
activate_tab(tab)
wait(0.8)
info("phone menu")
shot("menu", 390, 844)

eclick(85, 277)  # 60s sprint tile centre (icon + label, no sub-line)
wait(1.4)
info("phone gameplay")
shot("gameplay", 390, 844)

# --- desktop: the one HUD state that may still carry a keyboard hint ---------------
tab = go(1280, 800, False)
activate_tab(tab)
wait(0.8)
eclick(640, 400)  # inert: first gesture, keeps autoplay policy happy
wait(0.4)
info("desktop menu")
shot("menu-desktop", 1280, 800)

# Start via keyboard: Space on the menu starts the sprint, no coordinate guessing.
ekey(" ", code="Space", key_code=32, text=" ")
wait(1.4)
info("desktop gameplay")
shot("gameplay-desktop", 1280, 800)
