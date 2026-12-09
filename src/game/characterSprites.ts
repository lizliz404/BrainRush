import rosterUrl from '../assets/pixel-roster.webp';
import { AvatarConfig } from '../../types';
import { CharacterId, resolveCharacter } from './constants';

export type CharacterMood = 'idle' | 'waiting' | 'run' | 'happy' | 'fever' | 'hurt' | 'miss';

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

const CELL = 48;

/**
 * Exact frame coordinates in src/assets/pixel-roster.webp (1728x432, 48x48 cells).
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

let atlasImage: HTMLImageElement | null = null;
let atlasLoaded = false;

export const getPixelRosterUrl = (): string => rosterUrl;

export const ensureCharactersAtlasLoaded = (onLoad?: () => void): HTMLImageElement | null => {
  if (typeof Image === 'undefined') return null;
  if (!atlasImage) {
    atlasImage = new Image();
    atlasImage.decoding = 'async';
    atlasImage.onload = () => {
      atlasLoaded = true;
      onLoad?.();
    };
    atlasImage.src = rosterUrl;
  } else if (atlasLoaded) {
    onLoad?.();
  } else if (onLoad) {
    atlasImage.addEventListener('load', onLoad, { once: true });
  }
  return atlasImage;
};

export interface DrawCharacterOptions {
  x: number;
  y: number; // Exact feet floor baseline Y
  size: number; // Target visual scale in CSS px
  avatar: AvatarConfig;
  mood?: CharacterMood;
  timeMs?: number;
  vx?: number; // Horizontal velocity (-1..1 normalized)
  facing?: 1 | -1;
  squashX?: number;
  squashY?: number;
  feverLevel?: 0 | 1 | 2;
  showShadow?: boolean;
  shadowColor?: string;
  feverColor?: string;
}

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
  progress: number, // 0..1
) => {
  const img = ensureCharactersAtlasLoaded();
  if (!img || !img.complete || img.naturalWidth < CELL * 6) return;
  const frame = Math.min(VFX_COLLECTED.frames - 1, Math.max(0, Math.floor(progress * VFX_COLLECTED.frames)));
  const sx = (VFX_COLLECTED.startCol + frame) * CELL;
  const sy = VFX_COLLECTED.row * CELL;
  ctx.save();
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(img, sx, sy, CELL, CELL, Math.round(x - size / 2), Math.round(y - size / 2), Math.round(size), Math.round(size));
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

  // Select authentic multi-frame animation strip (NO fake static sticker tilting!)
  let strip = meta.idle;
  let fps = 15;
  let hopOffset = 0;

  if (mood === 'hurt' || mood === 'miss') {
    strip = meta.hit;
    fps = 16;
  } else if (mood === 'happy') {
    strip = meta.cheer;
    fps = 18;
    // Crisp celebratory arc during Double Jump / cheer
    hopOffset = Math.abs(Math.sin(t * Math.PI * 3.8)) * size * 0.22;
  } else if (isRunning) {
    strip = meta.run;
    fps = 18 + Math.min(8, Math.abs(vx) * 8);
  } else {
    strip = meta.idle;
    fps = 14;
  }

  const frameIdx = Math.floor(t * fps) % strip.frames;
  const sx = (strip.startCol + frameIdx) * CELL;
  const sy = meta.row * CELL;

  // Compute crisp pixel scale (prefer integer/half-step scale for ultra-sharp edges)
  const drawSize = Math.round(size * 1.45);
  const shakeX = mood === 'hurt' ? Math.round(Math.sin(t * 70) * 3) : 0;

  ctx.save();
  ctx.translate(Math.round(x + shakeX), Math.round(y));

  // 1. Grounded contact shadow
  if (showShadow) {
    const heightScale = Math.max(0.6, 1 - hopOffset / (size * 0.65));
    ctx.fillStyle = shadowColor;
    ctx.beginPath();
    ctx.ellipse(0, 2, size * 0.34 * heightScale, size * 0.09 * heightScale, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // 2. Fever aura ring at feet
  if (feverLevel > 0 || mood === 'fever') {
    const pulse = 0.9 + Math.sin(t * 9) * 0.1;
    ctx.save();
    ctx.strokeStyle = feverColor;
    ctx.globalAlpha = feverLevel >= 2 ? 0.92 : 0.55;
    ctx.lineWidth = feverLevel >= 2 ? 2.5 : 2;
    ctx.beginPath();
    ctx.ellipse(0, 2, size * 0.45 * pulse, size * 0.12 * pulse, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // 3. Draw authentic pixel-art frame with nearest-neighbor scaling & subtle impact squash only
  ctx.translate(0, -Math.round(hopOffset));
  ctx.scale(facing * squashX, squashY);
  ctx.imageSmoothingEnabled = false;

  if (img && img.complete && img.naturalWidth >= CELL * 10) {
    ctx.drawImage(
      img,
      sx,
      sy,
      CELL,
      CELL,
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

  // 4. Crisp 2D pixel mood sparkles (upright, never blurred)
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
