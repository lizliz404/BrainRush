import { Canvas2DLike } from './primitives';

// Icon geometry from pixelarticons 2.4.2 (MIT License, Copyright (c) 2019 Gerrit Halfmann).
// https://github.com/halfmage/pixelarticons
// Each icon is a list of solid pixel rects on a 24×24 grid, packed as base-36
// quadruples [x, y, w, h] (0-9 → 0-9, a-o → 10-24).
// Rasterized with fillRect only: zero DOM, zero Path2D, zero external images.

export type CanvasIconName =
  | 'speaker-on'
  | 'speaker-off'
  | 'math'
  | 'word'
  | 'rank'
  | 'tune'
  | 'info'
  | 'timer'
  | 'daily'
  | 'flag'
  | 'pause'
  | 'play'
  | 'heart'
  | 'fire'
  | 'lock'
  | 'star'
  | 'close'
  | 'chevron-left'
  | 'chevron-right';

const ICON_GRID = 24;

const ICON_DATA: Record<CanvasIconName, string> = {
  tune: '5426b422h42a9662ba2a2c625e26gg62hi22',
  'speaker-on': 'b22294427622b62cf6423842j8283a24fa243e427g22fg429i42bk22',
  'speaker-off': 'b22294427622b62c3842f922j9223a24hb22fd22jd223e427g229i42bk22',
  info: '42g2242gk42gb722bb264kg2',
  math: '52e2342gj42g76a47c22bc22fc227g22bg22fg225ke2',
  word: '2392d392052eb52em52ef752fb52ff220jo2bl22',
  timer: '4222i2222422k42285826722g7224928b924i928dd226h22gh224j228j82ij22',
  daily: '7222f22254e23622j62238i23a2aja2a7c22bc22fc227g22bg225ke2',
  flag: '422244g24626g622e822ga224cg24e28',
  rank: '63c22562g56227246724g724k7244b42gb426d22gd228f82bh229j62',
  pause: '446gc46g',
  play: '73227542772ab722d922fb22dd22bf227h427j22',
  heart: '5242f24234229422d422j4221626b622l6263c22jc225e22he227g22fg229i22di22bk22',
  fire: '92247622b6245822f8223a28da22ha22jc26be229g645i22hi227ka2',
  lock: '92627424f42458e23a2aja2a5ke2',
  star: 'b1229324d3241782f7821922l9223b22jb225d23hd233g24ag42jg248i22ei223k52gk52',
  close: '5522h5227722f7229922d922bb229d22dd227f22ff225h22hh22',
  'chevron-left': 'e522c722a9228b22ad22cf22eh22',
  'chevron-right': '8522a722c922eb22cd22af228h22',
};

type PixelRect = readonly [number, number, number, number];

const decodeRects = (data: string): PixelRect[] => {
  const rects: PixelRect[] = [];
  for (let i = 0; i + 3 < data.length; i += 4) {
    rects.push([
      parseInt(data[i], 36),
      parseInt(data[i + 1], 36),
      parseInt(data[i + 2], 36),
      parseInt(data[i + 3], 36),
    ]);
  }
  return rects;
};

const ICON_RECTS = Object.fromEntries(
  (Object.keys(ICON_DATA) as CanvasIconName[]).map((name) => [name, decodeRects(ICON_DATA[name])]),
) as Record<CanvasIconName, PixelRect[]>;

/**
 * Draw a 24×24 pixel-grid icon with pure fillRect calls.
 * Each rect edge snaps independently to an integer CSS pixel so adjacent
 * pixel blocks never show a subpixel seam at small sizes.
 */
export function drawCanvasIcon(
  ctx: Canvas2DLike,
  name: CanvasIconName,
  x: number,
  y: number,
  size: number,
  color: string,
): void {
  const u = size / ICON_GRID;
  ctx.save();
  ctx.fillStyle = color;
  for (const [gx, gy, gw, gh] of ICON_RECTS[name]) {
    const x0 = Math.round(x + gx * u);
    const y0 = Math.round(y + gy * u);
    const x1 = Math.round(x + (gx + gw) * u);
    const y1 = Math.round(y + (gy + gh) * u);
    ctx.fillRect(x0, y0, Math.max(1, x1 - x0), Math.max(1, y1 - y0));
  }
  ctx.restore();
}
