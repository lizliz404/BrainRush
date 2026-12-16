#!/usr/bin/env python3
"""Build lean BrainRush UI pixel font subset (TakWolf/fusion-pixel-font, OFL 1.1)."""

from __future__ import annotations

import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import urllib.request
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT_DIR = ROOT / "src/assets/fonts"
OUT_FONT = OUT_DIR / "rush-pixel-12.woff2"
OUT_LICENSE = OUT_DIR / "LICENSE-OFL.txt"
OUT_COVERAGE = OUT_DIR / "rush-pixel-12.coverage.json"

FONT_URL = "https://github.com/TakWolf/fusion-pixel-font/releases/download/2024.05.12/fusion-pixel-font-12px-proportional-woff2-v2024.05.12.zip"
FONT_SHA256 = "bf9abf05c822ce91cfc8d0d96c1c142edf3e817c1ab41a8f2ef24df6db343021"
SOURCE_MEMBER = "fusion-pixel-12px-proportional-zh_hans.woff2"
LICENSE_MEMBER = "OFL.txt"
FONT_FAMILY = "Rush Pixel 12"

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
    "宇宙星空手绘纸面像素咖啡复古粉彩霓虹竞速经典闯关复仇"
    "·—…，。！？：；（）「」『』×÷＋－＝•%0123456789"
)


def extract_ui_glyphs() -> str:
    chars = set(EXTRA_CHARS)
    chars.update(chr(c) for c in range(32, 127))
    # Scan every CJK + punctuation + symbol char present in UI source strings
    for rel in UI_FILES:
        p = ROOT / rel
        if not p.exists():
            continue
        text = p.read_text(encoding="utf-8")
        # Include all non-ASCII glyphs and standard ASCII from string literals/comments
        for ch in text:
            code = ord(ch)
            if code >= 0x2000 or (32 <= code < 127):
                chars.add(ch)
    # Also scan numbers/Chinese UI ranges only cleanly
    chars = {
        ch for ch in chars
        if (32 <= ord(ch) < 127)
        or (0x2000 <= ord(ch) <= 0x206F)
        or (0x2190 <= ord(ch) <= 0x21FF)
        or (0x2600 <= ord(ch) <= 0x27BF)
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


def fonttools_python() -> str:
    if subprocess.run([sys.executable, "-c", "import fontTools"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL).returncode == 0:
        return sys.executable
    pyft = shutil.which("pyftsubset")
    if pyft:
        first = Path(pyft).read_text(encoding="utf-8", errors="ignore").splitlines()[0]
        if first.startswith("#!"):
            cand = first[2:].strip()
            if os.path.exists(cand):
                return cand
    raise SystemExit("fontTools Python not found")


def main() -> int:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    inventory = extract_ui_glyphs()
    py = fonttools_python()

    with tempfile.TemporaryDirectory(prefix="brainrush-font-") as tmp:
        work = Path(tmp)
        archive = work / "fusion.zip"
        req = urllib.request.Request(FONT_URL, headers={"user-agent": "brainrush-font-builder"})
        with urllib.request.urlopen(req, timeout=60) as resp, archive.open("wb") as out:
            shutil.copyfileobj(resp, out)
        actual = sha256(archive)
        if actual != FONT_SHA256:
            raise SystemExit(f"sha256 mismatch: {actual}")
        with zipfile.ZipFile(archive) as zf:
            zf.extract(SOURCE_MEMBER, work)
            zf.extract(LICENSE_MEMBER, work)
            for member in zf.namelist():
                if member.startswith("LICENSE/") and member.endswith(".txt"):
                    zf.extract(member, work)

        src_woff2 = work / SOURCE_MEMBER
        subprocess.run(["woff2_decompress", str(src_woff2)], check=True, cwd=work, stdout=subprocess.DEVNULL)
        src_ttf = src_woff2.with_suffix(".ttf")

        glyph_file = work / "glyphs.txt"
        glyph_file.write_text(inventory, encoding="utf-8")
        sub_ttf = work / "rush-pixel-12.ttf"
        subprocess.run([
            "pyftsubset", str(src_ttf),
            f"--text-file={glyph_file}",
            "--no-hinting",
            "--layout-features=kern",
            f"--output-file={sub_ttf}",
        ], check=True, cwd=work)

        rename_py = work / "rename.py"
        rename_py.write_text(r'''
import json, sys
from fontTools.ttLib import TTFont
font_path, glyphs_path, report_path, family = sys.argv[1:5]
font = TTFont(font_path)
for rec in font["name"].names:
    if rec.nameID in (1, 4, 6, 16):
        rec.string = family.encode(rec.getEncoding())
    elif rec.nameID == 3:
        rec.string = "Rush-Pixel-12-Regular;2024.05.12".encode(rec.getEncoding())
font.save(font_path)
font = TTFont(font_path)
cmap = font.getBestCmap() or {}
text = open(glyphs_path, encoding="utf-8").read()
missing = [ch for ch in text if ord(ch) not in cmap]
json.dump({
    "fontFamily": family,
    "glyphCount": len(set(text)),
    "mappedCount": len(set(text)) - len(missing),
    "missing": missing,
}, open(report_path, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
''', encoding="utf-8")
        report_file = work / "report.json"
        subprocess.run([py, str(rename_py), str(sub_ttf), str(glyph_file), str(report_file), FONT_FAMILY], check=True, cwd=work)
        subprocess.run(["woff2_compress", str(sub_ttf)], check=True, cwd=work, stdout=subprocess.DEVNULL)

        shutil.copyfile(sub_ttf.with_suffix(".woff2"), OUT_FONT)
        shutil.copyfile(work / LICENSE_MEMBER, OUT_LICENSE)
        for lic in sorted((work / "LICENSE").glob("*.txt")):
            shutil.copyfile(lic, OUT_DIR / f"LICENSE-{lic.name}")

        report = json.loads(report_file.read_text(encoding="utf-8"))
        report["bytes"] = OUT_FONT.stat().st_size
        report["sha256"] = sha256(OUT_FONT)
        OUT_COVERAGE.write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        print(f"Built {OUT_FONT.relative_to(ROOT)}: {report['bytes']} B ({report['mappedCount']}/{report['glyphCount']} glyphs, missing={report['missing']})")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
