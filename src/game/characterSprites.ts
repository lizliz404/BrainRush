import { AvatarConfig } from '../../types';
import { CharacterId, resolveCharacter } from './constants';

export type CharacterMood = 'idle' | 'waiting' | 'run' | 'happy' | 'fever' | 'hurt' | 'miss';

export interface SpriteImageLike {
  width: number;
  height: number;
  naturalWidth?: number;
  complete?: boolean;
}

interface AnimStrip {
  startCol: number;
  frames: number;
}

interface CharacterAnimDef {
  row: number;
  idle: AnimStrip;
  run: AnimStrip;
  cheer: AnimStrip;
  hit: AnimStrip;
}

export const SPRITE_CELL_SIZE = 48;

/**
 * Exact frame coordinates in pixel-roster.png (1728x432, 48x48 cells, 19 KB PNG8 lossless).
 * Assets: Pixel Frog's Pixel Adventure 1 & 2 (CC0 1.0 Universal, zero generative AI).
 */
export const ROSTER_ANIM_META: Record<CharacterId, CharacterAnimDef> = {
  ninja: {
    row: 0,
    idle: { startCol: 0, frames: 11 },
    run: { startCol: 11, frames: 12 },
    cheer: { startCol: 23, frames: 6 },
    hit: { startCol: 29, frames: 7 },
  },
  runner: {
    row: 1,
    idle: { startCol: 0, frames: 11 },
    run: { startCol: 11, frames: 12 },
    cheer: { startCol: 23, frames: 6 },
    hit: { startCol: 29, frames: 7 },
  },
  hero: {
    row: 2,
    idle: { startCol: 0, frames: 11 },
    run: { startCol: 11, frames: 12 },
    cheer: { startCol: 23, frames: 6 },
    hit: { startCol: 29, frames: 7 },
  },
  skater: {
    row: 3,
    idle: { startCol: 0, frames: 11 },
    run: { startCol: 11, frames: 12 },
    cheer: { startCol: 23, frames: 6 },
    hit: { startCol: 29, frames: 7 },
  },
  astronaut: {
    row: 4,
    idle: { startCol: 0, frames: 13 },
    run: { startCol: 13, frames: 14 },
    cheer: { startCol: 13, frames: 14 },
    hit: { startCol: 27, frames: 5 },
  },
  scientist: {
    row: 5,
    idle: { startCol: 0, frames: 14 },
    run: { startCol: 14, frames: 16 },
    cheer: { startCol: 14, frames: 16 },
    hit: { startCol: 30, frames: 5 },
  },
  robot: {
    row: 6,
    idle: { startCol: 0, frames: 8 },
    run: { startCol: 8, frames: 12 },
    cheer: { startCol: 20, frames: 1 },
    hit: { startCol: 21, frames: 5 },
  },
  boss: {
    row: 7,
    idle: { startCol: 0, frames: 10 },
    run: { startCol: 0, frames: 10 },
    cheer: { startCol: 10, frames: 4 },
    hit: { startCol: 14, frames: 5 },
  },
};

const VFX_COLLECTED = { row: 8, startCol: 0, frames: 6 };

type SpriteLoaderFn = (onReady: (img: SpriteImageLike) => void, onError?: () => void) => SpriteImageLike | null;

let atlasImage: SpriteImageLike | null = null;
let atlasReady = false;
let atlasLoading = false;
let atlasFailed = false;
let loaderFn: SpriteLoaderFn | null = null;
const readyListeners: Array<() => void> = [];

const isImageReady = (img: SpriteImageLike | null): img is SpriteImageLike => {
  if (!img) return false;
  const w = img.naturalWidth ?? img.width;
  return w >= SPRITE_CELL_SIZE * 10 && img.complete !== false;
};

export const setSpriteImageLoader = (fn: SpriteLoaderFn): void => {
  loaderFn = fn;
  atlasLoading = false;
  atlasFailed = false;
};

export const setSpriteAtlasImage = (img: SpriteImageLike): void => {
  atlasImage = img;
  atlasLoading = false;
  atlasFailed = false;
  atlasReady = isImageReady(img);
  if (atlasReady) {
    while (readyListeners.length > 0) {
      readyListeners.shift()?.();
    }
  }
};

export const ensureCharactersAtlasLoaded = (onLoad?: () => void): SpriteImageLike | null => {
  if (atlasReady && atlasImage) {
    onLoad?.();
    return atlasImage;
  }
  if (onLoad) readyListeners.push(onLoad);
  if (!atlasImage && !atlasLoading && !atlasFailed && loaderFn) {
    atlasLoading = true;
    atlasImage = loaderFn(
      (loaded) => {
        atlasLoading = false;
        atlasFailed = false;
        atlasImage = loaded;
        atlasReady = isImageReady(loaded);
        if (atlasReady) {
          while (readyListeners.length > 0) {
            readyListeners.shift()?.();
          }
        }
      },
      () => {
        atlasLoading = false;
        atlasFailed = true;
        readyListeners.length = 0;
      },
    );
    if (isImageReady(atlasImage)) {
      atlasLoading = false;
      atlasFailed = false;
      atlasReady = true;
      while (readyListeners.length > 0) {
        readyListeners.shift()?.();
      }
    }
  }
  return atlasImage;
};

export interface DrawCharacterOptions {
  x: number;
  y: number;
  size: number;
  avatar: AvatarConfig;
  mood?: CharacterMood;
  timeMs?: number;
  vx?: number;
  facing?: 1 | -1;
  squashX?: number;
  squashY?: number;
  feverLevel?: 0 | 1 | 2;
  showShadow?: boolean;
  shadowColor?: string;
  feverColor?: string;
}

const drawFlatEllipse = (
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  mode: 'fill' | 'stroke',
) => {
  if (rx <= 0 || ry <= 0) return;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(1, ry / rx);
  ctx.beginPath();
  ctx.arc(0, 0, rx, 0, Math.PI * 2);
  if (mode === 'fill') ctx.fill();
  else ctx.stroke();
  ctx.restore();
};

const drawPixelStar = (ctx: CanvasRenderingContext2D, cx: number, cy: number, s: number, color: string) => {
  const p = Math.max(2, Math.round(s / 3));
  const rx = Math.round(cx);
  const ry = Math.round(cy);
  ctx.fillStyle = color;
  ctx.fillRect(rx - p, ry - p * 3, p * 2, p * 6);
  ctx.fillRect(rx - p * 3, ry - p, p * 6, p * 2);
};

export const drawPixelBurst = (
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  progress: number,
) => {
  const img = ensureCharactersAtlasLoaded();
  if (!isImageReady(img)) return;
  const frame = Math.min(VFX_COLLECTED.frames - 1, Math.max(0, Math.floor(progress * VFX_COLLECTED.frames)));
  const sx = (VFX_COLLECTED.startCol + frame) * SPRITE_CELL_SIZE;
  const sy = VFX_COLLECTED.row * SPRITE_CELL_SIZE;
  ctx.save();
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(
    img as unknown as CanvasImageSource,
    sx,
    sy,
    SPRITE_CELL_SIZE,
    SPRITE_CELL_SIZE,
    Math.round(x - size / 2),
    Math.round(y - size / 2),
    Math.round(size),
    Math.round(size),
  );
  ctx.restore();
};

export const drawStudioCharacter = (
  ctx: CanvasRenderingContext2D,
  {
    x,
    y,
    size,
    avatar,
    mood = 'waiting',
    timeMs = 0,
    vx = 0,
    facing = 1,
    squashX = 1,
    squashY = 1,
    feverLevel = 0,
    showShadow = true,
    shadowColor = 'rgba(0, 0, 0, 0.28)',
    feverColor = '#FACC15',
  }: DrawCharacterOptions,
) => {
  const charDef = resolveCharacter(avatar);
  const meta = ROSTER_ANIM_META[charDef.id];
  const img = ensureCharactersAtlasLoaded();
  const t = timeMs / 1000;
  const isRunning = Math.abs(vx) > 0.08;

  let strip = meta.idle;
  let fps = 15;
  let hopOffset = 0;

  if (mood === 'hurt' || mood === 'miss') {
    strip = meta.hit;
    fps = 16;
  } else if (mood === 'happy') {
    strip = meta.cheer;
    fps = 18;
    hopOffset = Math.abs(Math.sin(t * Math.PI * 3.8)) * size * 0.22;
  } else if (isRunning) {
    strip = meta.run;
    fps = 18 + Math.min(8, Math.abs(vx) * 8);
  } else {
    strip = meta.idle;
    fps = 14;
  }

  const frameIdx = Math.floor(t * fps) % strip.frames;
  const sx = (strip.startCol + frameIdx) * SPRITE_CELL_SIZE;
  const sy = meta.row * SPRITE_CELL_SIZE;

  const drawSize = Math.round(size * 1.45);
  const shakeX = mood === 'hurt' ? Math.round(Math.sin(t * 70) * 3) : 0;

  ctx.save();
  ctx.translate(Math.round(x + shakeX), Math.round(y));

  // 1. Grounded contact shadow (WeChat + Web universal arc scale)
  if (showShadow) {
    const heightScale = Math.max(0.6, 1 - hopOffset / (size * 0.65));
    ctx.fillStyle = shadowColor;
    drawFlatEllipse(ctx, 0, 2, size * 0.34 * heightScale, size * 0.09 * heightScale, 'fill');
  }

  // 2. Fever energy ring at feet
  if (feverLevel > 0 || mood === 'fever') {
    const pulse = 0.9 + Math.sin(t * 9) * 0.1;
    ctx.save();
    ctx.strokeStyle = feverColor;
    ctx.globalAlpha = feverLevel >= 2 ? 0.92 : 0.55;
    ctx.lineWidth = feverLevel >= 2 ? 2.5 : 2;
    drawFlatEllipse(ctx, 0, 2, size * 0.45 * pulse, size * 0.12 * pulse, 'stroke');
    ctx.restore();
  }

  // 3. Nearest-neighbor multi-frame pixel sprite
  ctx.translate(0, -Math.round(hopOffset));
  ctx.scale(facing * squashX, squashY);
  ctx.imageSmoothingEnabled = false;

  if (isImageReady(img)) {
    ctx.drawImage(
      img as unknown as CanvasImageSource,
      sx,
      sy,
      SPRITE_CELL_SIZE,
      SPRITE_CELL_SIZE,
      -Math.round(drawSize / 2),
      -drawSize + Math.round(drawSize * 0.03),
      drawSize,
      drawSize,
    );
  } else {
    ctx.fillStyle = charDef.accent;
    ctx.fillRect(-size * 0.25, -size * 0.7, size * 0.5, size * 0.7);
  }

  ctx.restore();

  // 4. Crisp 2D pixel sparkles
  if (mood === 'happy' || feverLevel >= 2) {
    const sp1 = (t * 2.6) % 1;
    const sp2 = (t * 2.6 + 0.5) % 1;
    ctx.save();
    ctx.globalAlpha = 1 - sp1 * 0.85;
    drawPixelStar(ctx, x - size * 0.44, y - size * (0.68 + sp1 * 0.32), 6, feverColor);
    ctx.globalAlpha = 1 - sp2 * 0.85;
    drawPixelStar(ctx, x + size * 0.46, y - size * (0.58 + sp2 * 0.36), 5, charDef.accent);
    ctx.restore();
  }
};
