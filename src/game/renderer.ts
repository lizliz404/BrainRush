import { AvatarConfig, SubjectMode, WorldId } from '../../types';
import { CharacterMood, drawPixelBurst, drawStudioCharacter } from './characterSprites';
import { computeArenaMetrics, resolveAnswerTileBounds, RushSimulation } from './simulation';
import { ArenaTheme, getArenaTheme } from './themes';

const MONO_STACK =
  '"JetBrains Mono Variable", "PingFang SC", "Hiragino Sans GB", "Noto Sans CJK SC", "Noto Sans SC", "Microsoft YaHei", ui-monospace, monospace';
const SANS_STACK =
  '"PingFang SC", "Hiragino Sans GB", "Noto Sans CJK SC", "Noto Sans SC", "HarmonyOS Sans SC", "Microsoft YaHei", system-ui, -apple-system, sans-serif';
const DISPLAY_STACK =
  '"Silkscreen", "PingFang SC", "Hiragino Sans GB", "Noto Sans CJK SC", "Noto Sans SC", "Microsoft YaHei", system-ui, sans-serif';

export interface RenderArenaOptions {
  ctx: CanvasRenderingContext2D;
  sim: RushSimulation;
  width: number;
  height: number;
  avatar: AvatarConfig;
  subjectMode: SubjectMode;
  worldId: WorldId;
  showLaneKeys: boolean;
  timeMs: number;
  /** 1.0 during active play; decays 1 -> 0 over 3s after GameOver so hit FX never freeze. */
  impactFade?: number;
}

export interface RenderMenuBackdropOptions {
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
  avatar: AvatarConfig;
  subjectMode: SubjectMode;
  worldId: WorldId;
  mood: CharacterMood;
  timeMs: number;
}

interface StarSeed {
  x: number;
  y: number;
  layer: 0 | 1 | 2;
  phase: number;
  size: number;
}

// Deterministic parallax ambient field (zero allocations per frame!)
const AMBIENT_SEEDS: readonly StarSeed[] = Array.from({ length: 64 }, (_, i) => {
  const s1 = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  const s2 = Math.sin(i * 269.5 + 183.3) * 43758.5453;
  const s3 = Math.sin(i * 419.2 + 74.1) * 43758.5453;
  const layer = (i % 3) as 0 | 1 | 2;
  return {
    x: s1 - Math.floor(s1),
    y: s2 - Math.floor(s2),
    layer,
    phase: (s3 - Math.floor(s3)) * Math.PI * 2,
    size: layer === 2 ? 3 : layer === 1 ? 2 : 1.5,
  };
});

const drawRoundedRect = (
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) => {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  if (typeof ctx.roundRect === 'function') {
    ctx.roundRect(x, y, w, h, radius);
  } else {
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }
};

export interface AnswerTileTextLayout {
  lines: string[];
  fontPx: number;
  lineHeightPx: number;
  textScaleX: number;
}

const TILE_TEXT_INSET_PX = 8;
const TILE_LINE_HEIGHT_RATIO = 1.12;
const TILE_WORD_MIN_FONT_PX = 12;
const TILE_WORD_EMERGENCY_MIN_FONT_PX = 10;

const normalizeAnswerLabel = (label: string): string => {
  const normalized = label.trim().replace(/\s+/g, ' ');
  return normalized || label;
};

const splitPartsBalanced = (
  parts: string[],
  joiner: ' ' | '',
  lineCount: number,
): string[] | null => {
  const count = Math.min(lineCount, parts.length);
  if (count <= 1) return [parts.join(joiner)];
  const partitions: string[][][] = [];
  if (count === 2) {
    for (let first = 1; first < parts.length; first += 1) {
      partitions.push([parts.slice(0, first), parts.slice(first)]);
    }
  } else {
    for (let first = 1; first < parts.length - 1; first += 1) {
      for (let second = first + 1; second < parts.length; second += 1) {
        partitions.push([parts.slice(0, first), parts.slice(first, second), parts.slice(second)]);
      }
    }
  }

  let best: string[][] | null = null;
  let bestScore = Infinity;
  for (const partition of partitions) {
    const lengths = partition.map((line) => line.join(joiner).length);
    const widest = Math.max(...lengths);
    const average = lengths.reduce((sum, length) => sum + length, 0) / lengths.length;
    const imbalance = lengths.reduce((sum, length) => sum + Math.abs(length - average), 0);
    const score = widest * 100 + imbalance;
    if (score < bestScore) {
      bestScore = score;
      best = partition;
    }
  }
  return best ? best.map((line) => line.join(joiner)) : null;
};

const hasCjkGlyphs = (text: string): boolean => /[\u2e80-\u9fff]/u.test(text);
const splitHyphenatedParts = (text: string): string[] => text.match(/[^-]+-?/g) ?? [text];

const hasNaturalLineBreak = (label: string): boolean => {
  const clean = normalizeAnswerLabel(label);
  return clean.includes(' ') || hasCjkGlyphs(clean) || splitHyphenatedParts(clean).length > 1;
};

const splitAnswerLabelLines = (label: string, lineCount: number): string[] | null => {
  const clean = normalizeAnswerLabel(label);
  const words = clean.split(' ');
  if (words.length > 1) return splitPartsBalanced(words, ' ', lineCount);
  const hyphenated = splitHyphenatedParts(clean);
  if (hyphenated.length > 1) return splitPartsBalanced(hyphenated, '', lineCount);
  if (!hasCjkGlyphs(clean)) return null;
  const chars = Array.from(clean);
  return chars.length > 1 ? splitPartsBalanced(chars, '', lineCount) : null;
};

const measureWidestLineWidth = (
  ctx: CanvasRenderingContext2D,
  lines: string[],
  family: string,
  fontPx: number,
): number => {
  ctx.font = `700 ${fontPx}px ${family}`;
  return lines.reduce((widest, line) => Math.max(widest, ctx.measureText(line).width), 0);
};

const fitLinesFontPx = (
  ctx: CanvasRenderingContext2D,
  lines: string[],
  family: string,
  maxWidth: number,
  maxContentHeight: number,
  maxPx: number,
  minPx: number,
): number => {
  let size = Math.max(1, Math.floor(maxPx));
  const floor = Math.max(1, Math.floor(minPx));
  while (size > floor) {
    const widest = measureWidestLineWidth(ctx, lines, family, size);
    const contentHeight = size * TILE_LINE_HEIGHT_RATIO * lines.length;
    if (widest <= maxWidth && contentHeight <= maxContentHeight) return size;
    size -= 1;
  }
  return floor;
};

interface EvaluatedAnswerTileLines {
  lines: string[];
  fontPx: number;
  overflowPx: number;
}

const answerTileTextCache = new Map<string, AnswerTileTextLayout>();

export const layoutAnswerTileText = (
  ctx: CanvasRenderingContext2D,
  labelValue: string,
  isMath: boolean,
  widthPx: number,
  heightPx: number,
  baseHeightPx: number,
  maxLines: 1 | 2 | 3,
): AnswerTileTextLayout => {
  const cacheKey = [
    labelValue,
    isMath ? 'm' : 'w',
    widthPx.toFixed(1),
    heightPx.toFixed(1),
    baseHeightPx.toFixed(1),
    maxLines,
  ].join('|');
  const cached = isMath ? undefined : answerTileTextCache.get(cacheKey);
  if (cached) return cached;

  const label = normalizeAnswerLabel(labelValue);
  const family = isMath ? MONO_STACK : SANS_STACK;
  const maxFontPx = isMath ? baseHeightPx * 0.56 : baseHeightPx * 0.44;
  const normalMinFontPx = isMath ? 15 : TILE_WORD_MIN_FONT_PX;
  const maxTextWidthPx = isMath ? widthPx * 0.84 : Math.max(12, widthPx - TILE_TEXT_INSET_PX);
  const maxContentHeightPx = heightPx - 10;
  const lineCandidates: string[][] = [[label]];

  if (!isMath && maxLines > 1 && hasNaturalLineBreak(label)) {
    for (let lineCount = 2; lineCount <= maxLines; lineCount += 1) {
      const lines = splitAnswerLabelLines(label, lineCount);
      if (lines) lineCandidates.push(lines);
    }
  }

  const evaluate = (lines: string[], minFontPx: number): EvaluatedAnswerTileLines => {
    const fontPx = fitLinesFontPx(
      ctx,
      lines,
      family,
      maxTextWidthPx,
      maxContentHeightPx,
      maxFontPx,
      minFontPx,
    );
    const measuredWidthPx = measureWidestLineWidth(ctx, lines, family, fontPx);
    return { lines, fontPx, overflowPx: Math.max(0, measuredWidthPx - maxTextWidthPx) };
  };

  let best = evaluate(lineCandidates[0], normalMinFontPx);
  for (const lines of lineCandidates.slice(1)) {
    const candidate = evaluate(lines, normalMinFontPx);
    if (
      candidate.overflowPx < best.overflowPx ||
      (candidate.overflowPx === best.overflowPx && candidate.fontPx > best.fontPx)
    ) {
      best = candidate;
    }
  }

  if (best.overflowPx > 0 && !isMath) {
    const emergency = evaluate(best.lines, TILE_WORD_EMERGENCY_MIN_FONT_PX);
    if (emergency.overflowPx < best.overflowPx) best = emergency;
  }

  const fontPx = best.fontPx;
  const measuredWidthPx = measureWidestLineWidth(ctx, best.lines, family, fontPx);
  const textScaleX =
    measuredWidthPx > maxTextWidthPx ? Math.max(0.72, maxTextWidthPx / measuredWidthPx) : 1;
  const layout = {
    lines: best.lines,
    fontPx,
    lineHeightPx: fontPx * TILE_LINE_HEIGHT_RATIO,
    textScaleX,
  };
  if (!isMath) {
    if (answerTileTextCache.size >= 64) answerTileTextCache.clear();
    answerTileTextCache.set(cacheKey, layout);
  }
  return layout;
};

/**
 * Shared living World Atmosphere renderer (used by BOTH active gameplay & live Menu stage!).
 */
const drawWorldBackdrop = (
  ctx: CanvasRenderingContext2D,
  theme: ArenaTheme,
  width: number,
  height: number,
  floorY: number,
  timeMs: number,
  fever: 0 | 1 | 2,
) => {
  const t = timeMs / 1000;

  // 1. Multi-stop Sky Gradient
  const sky = ctx.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, theme.skyTop);
  sky.addColorStop(0.55, theme.skyMid);
  sky.addColorStop(1, theme.skyBottom);
  ctx.fillStyle = sky;
  ctx.fillRect(-16, -16, width + 32, height + 32);

  // 2. Soft horizon glow band behind floor line
  const glow = ctx.createRadialGradient(
    width * 0.5,
    floorY,
    20,
    width * 0.5,
    floorY,
    Math.max(width, height) * 0.55,
  );
  glow.addColorStop(0, theme.horizonGlow);
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  // 3. Theme-specific architectural texture & parallax atmosphere
  if (theme.id === 'cosmic') {
    // 3-layer parallax twinkling pixel starfield
    const driftSpeeds = [4, 11, 22];
    const feverMul = fever >= 2 ? 2.6 : fever >= 1 ? 1.5 : 1;
    for (const s of AMBIENT_SEEDS) {
      const sy = ((s.y * height + t * driftSpeeds[s.layer] * feverMul) % (height - 10));
      const sx = s.x * width;
      const twinkle = 0.35 + 0.65 * Math.abs(Math.sin(t * (1.2 + s.layer * 0.8) + s.phase));
      ctx.fillStyle = s.layer === 2 ? '#93C5FD' : theme.ambientDotColor;
      ctx.globalAlpha = twinkle * (0.28 + s.layer * 0.24);
      const sz = Math.round(s.size);
      ctx.fillRect(Math.round(sx), Math.round(sy), sz, fever >= 2 && s.layer === 2 ? sz * 4 : sz);
    }
    ctx.globalAlpha = 1;
  } else if (theme.id === 'espresso') {
    // Cozy warm pixel wood-grain strips + drifting golden dust motes
    ctx.fillStyle = 'rgba(245, 197, 66, 0.025)';
    for (let y = 0; y < height; y += 24) {
      ctx.fillRect(0, y, width, 1);
    }
    for (const s of AMBIENT_SEEDS) {
      if (s.layer === 0) continue;
      const sx = (s.x * width + Math.sin(t * 0.5 + s.phase) * 18 + width) % width;
      const sy = ((s.y * height - t * (5 + s.layer * 4)) % height + height) % height;
      ctx.fillStyle = theme.ambientDotColor;
      ctx.globalAlpha = 0.14 + 0.16 * Math.abs(Math.sin(t + s.phase));
      ctx.fillRect(Math.round(sx), Math.round(sy), 2, 2);
    }
    ctx.globalAlpha = 1;
  } else if (theme.id === 'paper') {
    // Quiet sunlit classroom graph-paper texture (subtle sky-blue drafting grid)
    ctx.strokeStyle = 'rgba(37, 99, 235, 0.055)';
    ctx.lineWidth = 1;
    const step = 32;
    ctx.beginPath();
    for (let x = (width % step) / 2; x < width; x += step) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
    }
    for (let y = 0; y < height; y += step) {
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
    }
    ctx.stroke();

    // Soft floating sunlight pollen motes
    for (const s of AMBIENT_SEEDS) {
      if (s.layer !== 2) continue;
      const sx = (s.x * width + t * 8) % width;
      const sy = (s.y * floorY + Math.sin(t * 0.8 + s.phase) * 10);
      ctx.fillStyle = 'rgba(37, 99, 235, 0.13)';
      ctx.beginPath();
      ctx.arc(sx, sy, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (theme.id === 'neon') {
    // Perspective synth grid beneath floor + vertical laser motes
    ctx.save();
    ctx.strokeStyle = 'rgba(244, 63, 94, 0.14)';
    ctx.lineWidth = 1;
    const horizonY = floorY - 6;
    const vanishX = width * 0.5;
    for (let i = -8; i <= 8; i++) {
      ctx.beginPath();
      ctx.moveTo(vanishX + i * 38, horizonY);
      ctx.lineTo(vanishX + i * 165, height + 20);
      ctx.stroke();
    }
    for (let j = 1; j <= 4; j++) {
      const gy = horizonY + ((j / 4) ** 1.6) * (height - horizonY + 12);
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.lineTo(width, gy);
      ctx.stroke();
    }
    ctx.restore();

    for (const s of AMBIENT_SEEDS) {
      const sy = ((s.y * floorY + t * (16 + s.layer * 18) * (fever >= 2 ? 2 : 1)) % floorY);
      ctx.fillStyle = s.layer === 2 ? '#22D3EE' : '#F472B6';
      ctx.globalAlpha = 0.22 + s.layer * 0.14;
      ctx.fillRect(Math.round(s.x * width), Math.round(sy), 2, fever >= 2 ? 12 : 4);
    }
    ctx.globalAlpha = 1;
  }
};

/**
 * Draw a sculpted tactile arcade tile (used in both gameplay and subtle live menu preview).
 */
const drawArcadeTile = (
  ctx: CanvasRenderingContext2D,
  theme: ArenaTheme,
  {
    x,
    y,
    w,
    h,
    label,
    isMath,
    isTargeted,
    inDanger,
    laneNum,
    showLaneKey,
    dangerPulse,
    textLines,
    fontPxOverride,
    lineHeightPxOverride,
    textScaleXOverride,
  }: {
    x: number;
    y: number;
    w: number;
    h: number;
    label: string;
    isMath: boolean;
    isTargeted: boolean;
    inDanger: boolean;
    laneNum: number;
    showLaneKey: boolean;
    dangerPulse: number;
    textLines?: string[];
    fontPxOverride?: number;
    lineHeightPxOverride?: number;
    textScaleXOverride?: number;
  },
) => {
  const left = x - w / 2;
  const radius = 11;
  const plinth = isTargeted ? 7 : 6;
  const fontFamily = isMath ? MONO_STACK : SANS_STACK;

  // Soft diffused drop shadow
  ctx.save();
  ctx.fillStyle = theme.isLight ? 'rgba(15, 23, 42, 0.08)' : 'rgba(0, 0, 0, 0.34)';
  drawRoundedRect(ctx, left + 1, y + plinth + 4, w - 2, h, radius);
  ctx.fill();
  ctx.restore();

  // Tactile bottom 3D bevel plinth
  drawRoundedRect(ctx, left, y + plinth, w, h, radius);
  ctx.fillStyle = inDanger
    ? theme.coral
    : isTargeted
      ? theme.tilePlinthActive
      : theme.tilePlinth;
  ctx.fill();

  // Main Tile Face
  drawRoundedRect(ctx, left, y, w, h, radius);
  ctx.fillStyle = isTargeted ? theme.tileFaceActive : theme.tileFace;
  ctx.fill();

  // Subtle top bevel sheen inside tile
  ctx.save();
  drawRoundedRect(ctx, left + 2, y + 2, w - 4, h - 4, Math.max(4, radius - 2));
  ctx.strokeStyle = isTargeted ? `${theme.accent}44` : theme.tileSheen;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.restore();

  // Outer rim highlight (glows with theme accent when targeted, pulses coral in danger zone)
  drawRoundedRect(ctx, left, y, w, h, radius);
  ctx.strokeStyle = inDanger
    ? theme.coral
    : isTargeted
      ? theme.tileBorderActive
      : theme.tileBorder;
  ctx.lineWidth = isTargeted ? 2.5 : inDanger ? 2 + dangerPulse : 1.5;
  ctx.stroke();

  // Desktop lane shortcut pip (1..5) — cleanly suppressed on touch/mobile
  if (showLaneKey) {
    ctx.save();
    ctx.font = `700 10px ${MONO_STACK}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillStyle = isTargeted ? theme.tileKeyPipActive : theme.tileKeyPip;
    ctx.fillText(String(laneNum), left + 9, y + 7);
    ctx.restore();
  }

  // Crisp optically centered answer text
  const maxTextW = w * 0.84;
  const maxFont = isMath ? h * 0.56 : h * 0.44;
  const minFont = isMath ? 15 : 12;
  const fontPx = fontPxOverride ??
    fitLinesFontPx(ctx, [label], fontFamily, maxTextW, h - 10, maxFont, minFont);
  const lines = textLines ?? [label];
  const lineHeightPx = lineHeightPxOverride ?? fontPx * TILE_LINE_HEIGHT_RATIO;
  const centerY = y + h / 2 + (isMath ? 1 : 0.5);
  const firstLineY = centerY - ((lines.length - 1) * lineHeightPx) / 2;
  const textScaleX = Math.max(0.5, Math.min(1, textScaleXOverride ?? 1));

  ctx.font = `700 ${fontPx}px ${fontFamily}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = isTargeted ? theme.tileTextActive : theme.tileText;
  lines.forEach((line, index) => {
    const lineY = firstLineY + index * lineHeightPx;
    if (textScaleX < 0.999) {
      ctx.save();
      ctx.translate(x, lineY);
      ctx.scale(textScaleX, 1);
      ctx.fillText(line, 0, 0);
      ctx.restore();
    } else {
      ctx.fillText(line, x, lineY);
    }
  });
};

/**
 * Living full-bleed arcade backdrop for the Start Screen — zero sterile AI-HTML vibe!
 */
export const renderMenuBackdrop = ({
  ctx,
  width,
  height,
  avatar,
  subjectMode,
  worldId,
  mood,
  timeMs,
}: RenderMenuBackdropOptions): void => {
  const theme = getArenaTheme(worldId);
  const t = timeMs / 1000;
  const isPortrait = height > width;
  const floorY = isPortrait ? height * 0.635 : height * 0.775;

  drawWorldBackdrop(ctx, theme, width, height, floorY, timeMs, 0);

  // Subtle decorative arcade runway floor rail across the bottom band
  ctx.save();
  ctx.strokeStyle = theme.floorGlow;
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(0, floorY);
  ctx.lineTo(width, floorY);
  ctx.stroke();

  ctx.strokeStyle = theme.floorLine;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(0, floorY);
  ctx.lineTo(width, floorY);
  ctx.stroke();
  ctx.restore();

  // Ambient gently floating sample tiles in the far corners on wide desktop only (never cluttering center!)
  if (!isPortrait && width >= 980) {
    const samples =
      subjectMode === SubjectMode.MATH
        ? [
            { label: '84', x: width * 0.13, baseY: height * 0.28, target: true },
            { label: '72', x: width * 0.87, baseY: height * 0.34, target: false },
            { label: '56', x: width * 0.16, baseY: height * 0.6, target: false },
            { label: '96', x: width * 0.84, baseY: height * 0.62, target: true },
          ]
        : [
            { label: '敏捷', x: width * 0.13, baseY: height * 0.28, target: true },
            { label: 'swift', x: width * 0.87, baseY: height * 0.34, target: false },
            { label: 'spark', x: width * 0.16, baseY: height * 0.6, target: false },
            { label: '清晰', x: width * 0.84, baseY: height * 0.62, target: true },
          ];

    ctx.save();
    ctx.globalAlpha = theme.isLight ? 0.52 : 0.34;
    samples.forEach((s, i) => {
      const bob = Math.sin(t * 1.15 + i * 1.7) * 9;
      drawArcadeTile(ctx, theme, {
        x: s.x,
        y: s.baseY + bob,
        w: 96,
        h: 50,
        label: s.label,
        isMath: subjectMode === SubjectMode.MATH,
        isTargeted: s.target,
        inDanger: false,
        laneNum: i + 1,
        showLaneKey: false,
        dangerPulse: 0,
      });
    });
    ctx.restore();
  }

  // Live animated Pixel Character patrolling or standing proudly on the world floor!
  const charSize = isPortrait ? 52 : 66;
  const patrolSpan = isPortrait ? width * 0.22 : Math.min(260, width * 0.2);
  // Smooth cycle: patrol smoothly for 2.2s, pause & idle-breathe for 2.2s!
  const cycle = t % 6.4;
  let charX = width * 0.5;
  let vx = 0;
  let facing: 1 | -1 = 1;
  if (mood === 'happy') {
    charX = width * 0.5;
    vx = 0;
  } else if (cycle < 1.8) {
    const p = cycle / 1.8;
    const ease = 0.5 - 0.5 * Math.cos(p * Math.PI);
    charX = width * 0.5 - patrolSpan * 0.5 + ease * patrolSpan;
    vx = 0.55;
    facing = 1;
  } else if (cycle < 3.2) {
    charX = width * 0.5 + patrolSpan * 0.5;
    vx = 0;
    facing = -1;
  } else if (cycle < 5.0) {
    const p = (cycle - 3.2) / 1.8;
    const ease = 0.5 - 0.5 * Math.cos(p * Math.PI);
    charX = width * 0.5 + patrolSpan * 0.5 - ease * patrolSpan;
    vx = -0.55;
    facing = -1;
  } else {
    charX = width * 0.5 - patrolSpan * 0.5;
    vx = 0;
    facing = 1;
  }

  drawStudioCharacter(ctx, {
    x: charX,
    y: floorY,
    size: charSize,
    avatar,
    mood: mood === 'happy' ? 'happy' : Math.abs(vx) > 0.1 ? 'run' : 'waiting',
    timeMs,
    vx,
    facing,
    showShadow: true,
    shadowColor: theme.isLight ? 'rgba(15, 23, 42, 0.16)' : 'rgba(0, 0, 0, 0.45)',
    feverColor: theme.gold,
  });
};

export const renderArena = ({
  ctx,
  sim,
  width,
  height,
  avatar,
  subjectMode,
  worldId,
  showLaneKeys,
  timeMs,
  impactFade = 1,
}: RenderArenaOptions): void => {
  const theme = getArenaTheme(worldId);
  const metrics = computeArenaMetrics(width, height, sim.laneCount);
  const fxFade = Math.max(0, Math.min(1, impactFade));
  const fever = fxFade < 0.5 ? 0 : sim.feverLevel;
  const t = timeMs / 1000;

  let shakeX = 0;
  let shakeY = 0;
  if (sim.trauma > 0.01 && fxFade > 0.01) {
    const mag = sim.trauma * sim.trauma * 8 * fxFade;
    shakeX = (Math.sin(t * 77) * 0.7 + Math.cos(t * 113) * 0.3) * mag;
    shakeY = (Math.cos(t * 89) * 0.7 + Math.sin(t * 61) * 0.3) * mag;
  }

  ctx.save();
  ctx.translate(shakeX, shakeY);

  const runwayX = (metrics.horizontalPaddingPct / 100) * width;
  const runwayW = ((100 - metrics.horizontalPaddingPct * 2) / 100) * width;
  const laneW = runwayW / metrics.laneCount;
  const trackTop = metrics.isPortrait ? 128 : Math.max(98, height * 0.14);
  const floorY = (metrics.playerFeetYPct / 100) * height;

  // 1. Living World Backdrop
  drawWorldBackdrop(ctx, theme, width, height, floorY, timeMs, fever);

  // 2. Fever periphery energy glow (never obscures tiles!)
  if (fever >= 1) {
    const glowAlpha = fever >= 2 ? 0.16 + Math.sin(t * 8) * 0.04 : 0.09;
    const leftGrad = ctx.createLinearGradient(runwayX - 40, 0, runwayX + 24, 0);
    leftGrad.addColorStop(0, 'rgba(250, 204, 21, 0)');
    leftGrad.addColorStop(0.6, `rgba(250, 204, 21, ${glowAlpha})`);
    leftGrad.addColorStop(1, 'rgba(250, 204, 21, 0)');
    ctx.fillStyle = leftGrad;
    ctx.fillRect(runwayX - 40, trackTop, 64, floorY - trackTop);

    const rightGrad = ctx.createLinearGradient(runwayX + runwayW - 24, 0, runwayX + runwayW + 40, 0);
    rightGrad.addColorStop(0, 'rgba(250, 204, 21, 0)');
    rightGrad.addColorStop(0.4, `rgba(250, 204, 21, ${glowAlpha})`);
    rightGrad.addColorStop(1, 'rgba(250, 204, 21, 0)');
    ctx.fillStyle = rightGrad;
    ctx.fillRect(runwayX + runwayW - 24, trackTop, 64, floorY - trackTop);
  }

  // 3. Recessed Architectural Runway
  drawRoundedRect(ctx, runwayX, trackTop, runwayW, floorY - trackTop + 8, 16);
  ctx.fillStyle = theme.runwayBg;
  ctx.fill();
  ctx.strokeStyle = fever >= 2 ? theme.gold : theme.runwayBorder;
  ctx.lineWidth = fever >= 2 ? 1.8 : 1;
  ctx.stroke();

  // Active Lane Highlight + Subtle Dividers
  const activeLane = sim.activeLaneIndex;
  if (activeLane >= 0 && activeLane < metrics.laneCount) {
    const lx = runwayX + activeLane * laneW;
    ctx.save();
    drawRoundedRect(ctx, runwayX, trackTop, runwayW, floorY - trackTop + 8, 16);
    ctx.clip();
    const laneGrad = ctx.createLinearGradient(0, trackTop, 0, floorY);
    laneGrad.addColorStop(0, 'rgba(0,0,0,0)');
    laneGrad.addColorStop(1, theme.laneActiveBg);
    ctx.fillStyle = laneGrad;
    ctx.fillRect(lx, trackTop, laneW, floorY - trackTop + 8);
    ctx.restore();
  }

  ctx.save();
  ctx.strokeStyle = theme.laneDivider;
  ctx.lineWidth = 1;
  ctx.setLineDash?.([4, 7]);
  for (let i = 1; i < metrics.laneCount; i += 1) {
    const x = runwayX + i * laneW;
    ctx.beginPath();
    ctx.moveTo(x, trackTop + 12);
    ctx.lineTo(x, floorY - 8);
    ctx.stroke();
  }
  ctx.restore();

  // 4. Glowing Horizon Floor Rail + Active Catch Reticle
  ctx.save();
  ctx.strokeStyle = theme.floorGlow;
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(runwayX, floorY);
  ctx.lineTo(runwayX + runwayW, floorY);
  ctx.stroke();

  ctx.strokeStyle = theme.floorLine;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(runwayX, floorY);
  ctx.lineTo(runwayX + runwayW, floorY);
  ctx.stroke();

  const reticleX = (sim.playerX / 100) * width;
  const reticleHalf = Math.max(26, metrics.playerSizePx * 0.55);
  ctx.strokeStyle = fever >= 2 ? theme.gold : theme.reticleColor;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(Math.max(runwayX, reticleX - reticleHalf), floorY);
  ctx.lineTo(Math.min(runwayX + runwayW, reticleX + reticleHalf), floorY);
  ctx.stroke();
  ctx.restore();

  // 5. Falling Tactile Arcade Tiles
  const isMath = subjectMode === SubjectMode.MATH;
  const baseBH = (metrics.blockHeightPct / 100) * height;

  for (const block of sim.blocks) {
    const bx = (block.x / 100) * width;
    const tileBounds = resolveAnswerTileBounds(block, metrics, width);
    const bW = (tileBounds.widthPct / 100) * width;
    const bH = (tileBounds.heightPct / 100) * height;
    const tileY = (tileBounds.topPct / 100) * height;
    const textLayout = layoutAnswerTileText(
      ctx,
      block.value.toString(),
      isMath,
      bW,
      bH,
      baseBH,
      block.tileLayout?.maxLines ?? 1,
    );
    const isTargeted = block.laneIndex === activeLane;
    const inDanger = block.y > 66;
    const dangerPulse = inDanger ? 0.6 + 0.4 * Math.sin(t * 20) : 0;

    // Slam velocity trail
    if (sim.slamActive) {
      const trailGrad = ctx.createLinearGradient(0, tileY - 44, 0, tileY);
      trailGrad.addColorStop(0, 'rgba(56, 189, 248, 0)');
      trailGrad.addColorStop(1, isTargeted ? `${theme.accent}44` : 'rgba(148, 163, 184, 0.14)');
      ctx.fillStyle = trailGrad;
      ctx.fillRect(bx - bW / 2 + 6, tileY - 44, bW - 12, 44);
    }

    drawArcadeTile(ctx, theme, {
      x: bx,
      y: tileY,
      w: bW,
      h: bH,
      label: block.value.toString(),
      isMath,
      isTargeted,
      inDanger,
      laneNum: block.laneIndex + 1,
      showLaneKey: showLaneKeys,
      dangerPulse,
      textLines: textLayout.lines,
      fontPxOverride: textLayout.fontPx,
      lineHeightPxOverride: textLayout.lineHeightPx,
      textScaleXOverride: textLayout.textScaleX,
    });
  }

  // 6. Fever Afterimages
  if (fxFade > 0.02) {
    for (const ghost of sim.afterimages) {
      ctx.save();
      ctx.globalAlpha = ghost.alpha * 0.48 * fxFade;
      drawStudioCharacter(ctx, {
        x: (ghost.x / 100) * width,
        y: (ghost.y / 100) * height,
        size: metrics.playerSizePx,
        avatar,
        mood: 'run',
        timeMs,
        vx: ghost.facing * 0.8,
        facing: ghost.facing,
        showShadow: false,
      });
      ctx.restore();
    }
  }

  // 7. Authentic Multi-Frame 2D Pixel Character (settles smoothly from hit/hurt -> calm idle on GameOver!)
  const playerPxX = (sim.playerX / 100) * width;
  const normVx = Math.max(-1, Math.min(1, sim.playerVx / 72)) * fxFade;
  const settledMood: CharacterMood =
    fxFade < 0.72 && (sim.mood === 'hurt' || sim.mood === 'miss' || sim.mood === 'happy' || sim.mood === 'fever')
      ? 'waiting'
      : sim.mood;
  drawStudioCharacter(ctx, {
    x: playerPxX,
    y: floorY,
    size: metrics.playerSizePx,
    avatar,
    mood: settledMood,
    timeMs,
    vx: normVx,
    facing: sim.facing,
    squashX: 1 + (sim.squashX - 1) * fxFade,
    squashY: 1 + (sim.squashY - 1) * fxFade,
    feverLevel: fever,
    showShadow: true,
    shadowColor: theme.isLight ? 'rgba(15, 23, 42, 0.16)' : 'rgba(0, 0, 0, 0.45)',
    feverColor: theme.gold,
  });

  // 8. 6-frame Pixel Frog `Collected` Catch Bursts!
  if (fxFade > 0.02) {
    ctx.save();
    ctx.globalAlpha = fxFade;
    for (const burst of sim.bursts) {
      const progress = 1 - burst.lifeMs / burst.maxLifeMs;
      drawPixelBurst(ctx, (burst.x / 100) * width, (burst.y / 100) * height, burst.sizePx, progress);
    }
    ctx.restore();
  }

  // 9. Bounded Crisp Pixel Particles
  if (fxFade > 0.02) {
    for (const p of sim.particles) {
      const alpha = Math.max(0, (p.lifeMs / p.maxLifeMs) * fxFade);
      const px = (p.x / 100) * width;
      const py = (p.y / 100) * height;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(Math.round(px), Math.round(py));
      ctx.fillStyle = p.color;
      const s = Math.max(2, Math.round(p.sizePx * (0.55 + alpha * 0.45)));
      ctx.fillRect(-Math.round(s / 2), -Math.round(s / 2), s, s);
      ctx.restore();
    }
  }

  // 10. Arcade Floating Popups
  if (fxFade > 0.02) {
    for (const pop of sim.popups) {
      const progress = 1 - pop.lifeMs / pop.maxLifeMs;
      const alpha = (progress < 0.7 ? 1 : (1 - progress) / 0.3) * fxFade;
      const scale = progress < 0.16 ? 0.75 + (progress / 0.16) * 0.35 : 1.05 - progress * 0.1;
      const px = (pop.x / 100) * width;
      const py = (pop.y / 100) * height;

      ctx.save();
      ctx.globalAlpha = Math.max(0, alpha);
      ctx.translate(px, py);
      ctx.scale(scale, scale);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      ctx.font = `700 22px ${DISPLAY_STACK}`;
      ctx.lineWidth = 4;
      ctx.strokeStyle = theme.isLight ? '#FFFFFF' : '#090E1C';
      ctx.strokeText(pop.text, 0, 0);
      ctx.fillStyle = pop.color;
      ctx.fillText(pop.text, 0, 0);

      if (pop.subtext) {
        ctx.font = `700 11px ${DISPLAY_STACK}`;
        ctx.strokeText(pop.subtext, 0, -22);
        ctx.fillStyle = theme.gold;
        ctx.fillText(pop.subtext, 0, -22);
      }
      ctx.restore();
    }
  }

  ctx.restore();
};
