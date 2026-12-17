#!/usr/bin/env python3
"""Build lean BrainRush bilingual UI font subsets (Alimama ShuHeiTi Bold, Free Commercial).

Emits BOTH:
- src/assets/fonts/alimama-shuheiti-ui.woff2 (Web runtime & OG cards)
- src/assets/fonts/alimama-shuheiti-ui.ttf   (WeChat Mini-Game wx.loadFont)
- src/assets/fonts/alimama-shuheiti-ui.coverage.json
"""

from __future__ import annotations

import hashlib
import json
import os
import shutil
import subprocess
import sys
import tempfile
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT_DIR = ROOT / "src/assets/fonts"
OUT_WOFF2 = OUT_DIR / "alimama-shuheiti-ui.woff2"
OUT_TTF = OUT_DIR / "alimama-shuheiti-ui.ttf"
OUT_COVERAGE = OUT_DIR / "alimama-shuheiti-ui.coverage.json"

FONT_URL = "https://cdn.jsdelivr.net/npm/@fontpkg/alimama-shu-hei-ti@latest/AlimamaShuHeiTi-Bold.ttf"
FONT_SHA256 = "3ef4ec3f5bac4b71cdee9190aabd5b20995016a59ffee60de87c9a204ac2a684"
FONT_FAMILY = "Alimama ShuHeiTi"

UI_FILES = [
    "src/rush-shell/copy.ts",
    "src/rush-shell/renderMenu.ts",
    "src/rush-shell/renderGameOver.ts",
    "src/rush-shell/renderDock.ts",
    "src/rush-shell/renderGameplay.ts",
    "src/rush-shell/renderTuning.ts",
    "src/rush-shell/runLifecycle.ts",
    "src/game/constants.ts",
    "src/game/progression.ts",
    "src/game/themes.ts",
    "src/web/main.ts",
    "src/web/nativeModals.ts",
    "src/web/infoPage.ts",
]

EXTRA_CHARS = (
    "速算狂飙头脑冲刺算得快接得更爽每日第期口算单词极速冲刺经典闯关"
    "简单普通困难地狱好友同题挑战排行关闭返回主页再来一局错题本设置"
    "音效静音中文像素角色场景皮肤主题世界外观新解锁已装备立即换上继续"
    "看视频加时满血复活再多答题就能超越最高纪录答对准确率最高连击破纪录"
    "宇宙星空手绘纸面像素咖啡复古粉彩霓虹竞速经典闯关复仇粉红仔冲刺鸡"
    "·—…，。！？：；（）「」×÷±−%0123456789"
)


def extract_ui_glyphs() -> str:
    chars = set(EXTRA_CHARS)
    chars.update(chr(c) for c in range(32, 127))
    for rel in UI_FILES:
        p = ROOT / rel
        if not p.exists():
            continue
        text = p.read_text(encoding="utf-8")
        for ch in text:
            code = ord(ch)
            if code >= 0x2000 or (32 <= code < 127):
                chars.add(ch)
    chars = {
        ch
        for ch in chars
        if (32 <= ord(ch) < 127)
        or (0x2000 <= ord(ch) <= 0x206F)
        or (0x3000 <= ord(ch) <= 0x303F)
        or (0x4E00 <= ord(ch) <= 0x9FFF)
        or (0xFF00 <= ord(ch) <= 0xFFEF)
        or ch in "×÷±−"
    }
    return "".join(sorted(chars, key=ord))


def sha256(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def ensure_source_ttf(work: Path) -> Path:
    local_override = os.environ.get("ALIMAMA_TTF_PATH")
    if local_override and Path(local_override).exists():
        src = Path(local_override)
        digest = sha256(src)
        if digest != FONT_SHA256:
            raise RuntimeError(f"SHA256 mismatch for {src}: got {digest}, expected {FONT_SHA256}")
        return src

    dst = work / "AlimamaShuHeiTi-Bold.ttf"
    urllib.request.urlretrieve(FONT_URL, dst)
    digest = sha256(dst)
    if digest != FONT_SHA256:
        raise RuntimeError(f"SHA256 mismatch for {FONT_URL}: got {digest}, expected {FONT_SHA256}")
    return dst


def main() -> int:
    pyftsubset = shutil.which("pyftsubset")
    if not pyftsubset:
        print("pyftsubset not found in PATH", file=sys.stderr)
        return 1

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    glyphs = extract_ui_glyphs()

    with tempfile.TemporaryDirectory() as tmp:
        work = Path(tmp)
        src_ttf = ensure_source_ttf(work)
        glyph_file = work / "glyphs.txt"
        glyph_file.write_text(glyphs, encoding="utf-8")

        common = [
            str(src_ttf),
            f"--text-file={glyph_file}",
            "--layout-features=kern,liga",
            "--no-hinting",
            "--desubroutinize",
        ]
        subprocess.run([pyftsubset, *common, f"--output-file={OUT_TTF}"], check=True)
        subprocess.run([pyftsubset, *common, "--flavor=woff2", f"--output-file={OUT_WOFF2}"], check=True)

    # Check actual glyph coverage using fontTools python if available
    ft_python = Path(pyftsubset).read_text(encoding="utf-8", errors="ignore").splitlines()[0].removeprefix("#!").strip()
    missing_cjk: list[str] = []
    if Path(ft_python).exists():
        out = subprocess.check_output(
            [
                ft_python,
                "-c",
                (
                    "import json, sys; from fontTools.ttLib import TTFont; "
                    f"cmap = TTFont({str(OUT_TTF)!r}).getBestCmap(); "
                    f"gs = {glyphs!r}; "
                    "miss = [c for c in gs if ord(c) not in cmap and (32 <= ord(c) < 127 or 0x4E00 <= ord(c) <= 0x9FFF)]; "
                    "print(json.dumps(miss, ensure_ascii=False))"
                ),
            ],
            text=True,
        ).strip()
        missing_cjk = json.loads(out)

    if missing_cjk:
        raise RuntimeError(f"Missing required ASCII/CJK glyphs in Alimama ShuHeiTi subset: {missing_cjk}")

    coverage = {
        "fontFamily": FONT_FAMILY,
        "source": FONT_URL,
        "sourceSha256": FONT_SHA256,
        "requestedGlyphs": len(glyphs),
        "missingRequiredGlyphs": len(missing_cjk),
        "woff2Bytes": OUT_WOFF2.stat().st_size,
        "ttfBytes": OUT_TTF.stat().st_size,
    }
    OUT_COVERAGE.write_text(json.dumps(coverage, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(
        f"Built {FONT_FAMILY}: woff2={coverage['woff2Bytes']/1024:.1f} KB, "
        f"ttf={coverage['ttfBytes']/1024:.1f} KB, requested={len(glyphs)}, missingRequired=0"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
