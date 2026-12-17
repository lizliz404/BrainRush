/**
 * Zero-DOM Canvas 2D UI primitives shared identically by Web & WeChat Mini-Game.
 * Pure Canvas2D calls only — strictly zero DOM/BOM/eval globals.
 */

export interface Canvas2DLike {
  fillStyle: string | unknown;
  strokeStyle: string | unknown;
  lineWidth: number;
  lineCap: 'butt' | 'round' | 'square';
  lineJoin: 'miter' | 'round' | 'bevel';
  globalAlpha: number;
  imageSmoothingEnabled: boolean;
  font: string;
  textAlign: 'left' | 'right' | 'center' | 'start' | 'end';
  textBaseline: 'top' | 'hanging' | 'middle' | 'alphabetic' | 'ideographic' | 'bottom';
  save(): void;
  restore(): void;
  beginPath(): void;
  closePath(): void;
  moveTo(x: number, y: number): void;
  lineTo(x: number, y: number): void;
  arc(x: number, y: number, radius: number, startAngle: number, endAngle: number, ccw?: boolean): void;
  arcTo(x1: number, y1: number, x2: number, y2: number, radius: number): void;
  quadraticCurveTo(cpx: number, cpy: number, x: number, y: number): void;
  bezierCurveTo(c1x: number, c1y: number, c2x: number, c2y: number, x: number, y: number): void;
  rect(x: number, y: number, w: number, h: number): void;
  roundRect?(x: number, y: number, w: number, h: number, r: number): void;
  fill(): void;
  stroke(): void;
  fillRect(x: number, y: number, w: number, h: number): void;
  strokeRect(x: number, y: number, w: number, h: number): void;
  clearRect(x: number, y: number, w: number, h: number): void;
  fillText(text: string, x: number, y: number, maxWidth?: number): void;
  strokeText?(text: string, x: number, y: number, maxWidth?: number): void;
  measureText(text: string): { width: number };
  translate(x: number, y: number): void;
  rotate(angle: number): void;
  scale(x: number, y: number): void;
  setTransform(a: number, b: number, c: number, d: number, e: number, f: number): void;
  transform(a: number, b: number, c: number, d: number, e: number, f: number): void;
  clip(): void;
  drawImage(...args: unknown[]): void;
}

const CJK_FALLBACK =
  '"PingFang SC", "Hiragino Sans GB", "Noto Sans CJK SC", "Noto Sans SC", "HarmonyOS Sans SC", "Microsoft YaHei", system-ui, -apple-system, sans-serif';
export let DISPLAY_FONT = `"Alimama ShuHeiTi", ${CJK_FALLBACK}`;
export let ARCADE_FONT = `"Alimama ShuHeiTi", "JetBrains Mono Variable", ${CJK_FALLBACK}`;
export let MONO_FONT = `"JetBrains Mono Variable", "Alimama ShuHeiTi", ${CJK_FALLBACK}`;
export const SANS_FONT = CJK_FALLBACK;

/**
 * Registers the platform-loaded UI font family (e.g. WeChat `wx.loadFont('assets/alimama-shuheiti-ui.ttf')`)
 * so Canvas2D calls resolve the bundled TrueType face identically on Web and WeChat Mini-Game.
 */
export function registerPlatformUiFont(family: string | null | undefined): void {
  const clean = typeof family === 'string' ? family.trim().replaceAll('"', '') : '';
  if (!clean) return;
  DISPLAY_FONT = `"${clean}", "Alimama ShuHeiTi", ${CJK_FALLBACK}`;
  ARCADE_FONT = `"${clean}", "Alimama ShuHeiTi", "JetBrains Mono Variable", ${CJK_FALLBACK}`;
  MONO_FONT = `"JetBrains Mono Variable", "${clean}", "Alimama ShuHeiTi", ${CJK_FALLBACK}`;
}

export interface HitRect {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  onTap: () => void;
  onPress?: (x: number, y: number) => void;
  onDrag?: (x: number, y: number) => void;
  onRelease?: (x: number, y: number) => void;
}

export class HitRegistry {
  private rects: HitRect[] = [];

  public clear(): void {
    this.rects.length = 0;
  }

  public add(rect: HitRect): void {
    this.rects.push(rect);
  }

  public findAt(x: number, y: number): HitRect | null {
    for (let i = this.rects.length - 1; i >= 0; i -= 1) {
      const r = this.rects[i];
      if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) {
        return r;
      }
    }
    return null;
  }

  public findById(id: string): HitRect | null {
    for (let i = this.rects.length - 1; i >= 0; i -= 1) {
      if (this.rects[i].id === id) return this.rects[i];
    }
    return null;
  }

  public getCount(): number {
    return this.rects.length;
  }
}

export function applyDprTransform(ctx: Canvas2DLike, dpr: number): void {
  const safeDpr = Math.max(1, Math.min(3, dpr || 1));
  ctx.setTransform(safeDpr, 0, 0, safeDpr, 0, 0);
}

export function drawRoundRect(
  ctx: Canvas2DLike,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  const rad = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath();
  if (typeof ctx.roundRect === 'function') {
    ctx.roundRect(x, y, w, h, rad);
  } else {
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }
}

export function fitFontPx(
  ctx: Canvas2DLike,
  text: string,
  family: string,
  maxWidth: number,
  maxPx: number,
  minPx: number,
  weight = 700,
): number {
  let size = Math.floor(maxPx);
  while (size > minPx) {
    ctx.font = `${weight} ${size}px ${family}`;
    if (ctx.measureText(text).width <= maxWidth) return size;
    size -= 1;
  }
  return minPx;
}

export interface PanelOptions {
  fill: string;
  border?: string;
  lineWidth?: number;
  radius?: number;
}

export function drawPanel(
  ctx: Canvas2DLike,
  x: number,
  y: number,
  w: number,
  h: number,
  opts: PanelOptions,
): void {
  const r = opts.radius ?? 14;
  drawRoundRect(ctx, x, y, w, h, r);
  ctx.fillStyle = opts.fill;
  ctx.fill();
  if (opts.border) {
    ctx.strokeStyle = opts.border;
    ctx.lineWidth = opts.lineWidth ?? 1;
    ctx.stroke();
  }
}

export interface ArcadeButtonOptions {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  sublabel?: string;
  kbdHint?: string;
  fill: string;
  textColor: string;
  subColor?: string;
  border?: string;
  depthColor?: string;
  radius?: number;
  fontSize?: number;
  fontFamily?: string;
  hovered?: boolean;
  pressed?: boolean;
  align?: 'center' | 'left';
  onTap: () => void;
}

export function drawArcadeButton(
  ctx: Canvas2DLike,
  registry: HitRegistry,
  opts: ArcadeButtonOptions,
): void {
  const r = opts.radius ?? 11;
  const depth = opts.depthColor ? 3 : 0;
  const pressShift = opts.pressed ? Math.min(2, depth || 1) : 0;
  const drawY = opts.y + pressShift;

  if (opts.depthColor && depth > 0) {
    drawRoundRect(ctx, opts.x, opts.y + depth, opts.w, opts.h, r);
    ctx.fillStyle = opts.depthColor;
    ctx.fill();
  }

  drawRoundRect(ctx, opts.x, drawY, opts.w, opts.h, r);
  ctx.fillStyle = opts.fill;
  ctx.fill();

  if (opts.hovered && !opts.pressed) {
    ctx.save();
    drawRoundRect(ctx, opts.x, drawY, opts.w, opts.h, r);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.fill();
    ctx.restore();
  }

  if (opts.border) {
    ctx.strokeStyle = opts.border;
    ctx.lineWidth = 1.4;
    ctx.stroke();
  }

  const fontFamily = opts.fontFamily ?? ARCADE_FONT;
  const fontSize = opts.fontSize ?? 14;
  ctx.fillStyle = opts.textColor;
  ctx.font = `700 ${fontSize}px ${fontFamily}`;

  const padX = opts.w <= 36 ? 4 : 12;
  const hasKbd = Boolean(opts.kbdHint);
  let kbdW = 0;
  if (hasKbd && opts.kbdHint) {
    ctx.save();
    ctx.font = `700 10px ${MONO_FONT}`;
    kbdW = Math.max(24, ctx.measureText(opts.kbdHint).width + 12);
    const kx = opts.x + opts.w - padX - kbdW;
    const ky = drawY + (opts.h - 20) / 2;
    drawRoundRect(ctx, kx, ky, kbdW, 20, 5);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
    ctx.fill();
    ctx.strokeStyle = opts.textColor;
    ctx.globalAlpha = 0.45;
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.globalAlpha = 0.92;
    ctx.fillStyle = opts.textColor;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(opts.kbdHint, kx + kbdW / 2, ky + 10.5);
    ctx.restore();
  }

  ctx.fillStyle = opts.textColor;
  ctx.font = `700 ${fontSize}px ${fontFamily}`;
  const availW = opts.w - padX * 2 - (hasKbd ? kbdW + 8 : 0);

  if (opts.sublabel) {
    ctx.textAlign = opts.align === 'left' ? 'left' : 'center';
    ctx.textBaseline = 'middle';
    const cx = opts.align === 'left' ? opts.x + padX : opts.x + opts.w / 2;
    ctx.fillText(opts.label, cx, drawY + opts.h * 0.36, availW);
    ctx.fillStyle = opts.subColor ?? opts.textColor;
    ctx.globalAlpha = 0.78;
    ctx.font = `700 ${Math.max(10, fontSize - 3)}px ${MONO_FONT}`;
    ctx.fillText(opts.sublabel, cx, drawY + opts.h * 0.72, availW);
    ctx.globalAlpha = 1;
  } else {
    const isLeft = opts.align === 'left' || hasKbd;
    ctx.textAlign = isLeft ? 'left' : 'center';
    ctx.textBaseline = 'middle';
    const tx = isLeft ? opts.x + padX : opts.x + opts.w / 2;
    ctx.fillText(opts.label, tx, drawY + opts.h / 2 + 0.5, availW);
  }

  registry.add({
    id: opts.id,
    x: opts.x,
    y: opts.y,
    w: opts.w,
    h: opts.h + depth,
    onTap: opts.onTap,
  });
}

export function drawModalScrim(
  ctx: Canvas2DLike,
  width: number,
  height: number,
  alpha = 0.64,
  registry?: HitRegistry,
  onDismiss?: () => void,
): void {
  ctx.fillStyle = `rgba(0, 0, 0, ${alpha})`;
  ctx.fillRect(0, 0, width, height);
  if (registry && onDismiss) {
    registry.add({
      id: 'modal-scrim',
      x: 0,
      y: 0,
      w: width,
      h: height,
      onTap: onDismiss,
    });
  }
}

export function drawToastBanner(
  ctx: Canvas2DLike,
  width: number,
  height: number,
  safeBottom: number,
  text: string,
  accentColor: string,
  action?: { label: string; onTap: () => void; registry: HitRegistry },
): void {
  const tw = Math.min(360, width - 32);
  const th = 38;
  const tx = (width - tw) / 2;
  const ty = height - safeBottom - th - 10;

  drawPanel(ctx, tx, ty, tw, th, {
    fill: 'rgba(15, 23, 42, 0.94)',
    border: accentColor,
    lineWidth: 1.25,
    radius: 11,
  });

  if (action) {
    const btnW = 64;
    ctx.fillStyle = '#F8FAFC';
    ctx.font = `700 12px ${SANS_FONT}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, tx + 14, ty + th / 2 + 0.5, tw - btnW - 28);
    drawArcadeButton(ctx, action.registry, {
      id: 'toast-action',
      x: tx + tw - btnW - 6,
      y: ty + 6,
      w: btnW,
      h: th - 12,
      label: action.label,
      fill: accentColor,
      textColor: '#1A1204',
      radius: 7,
      fontSize: 11,
      onTap: action.onTap,
    });
  } else {
    ctx.fillStyle = '#F8FAFC';
    ctx.font = `700 12px ${SANS_FONT}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, width / 2, ty + th / 2 + 0.5, tw - 20);
  }
}
