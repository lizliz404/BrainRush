import {
  AnswerContainerLayout,
  BlockEntity,
  Difficulty,
  GameFeelTuning,
  GameTuning,
  MistakeRecord,
  PlayMode,
  Question,
  SkillTag,
  SubjectMode,
  WavePhase,
  WordDirectionMode,
  WordTuning,
} from '../../types';
import {
  generateMathDistractorsForMistake,
  generateQuestion,
  getMathDifficultyShape,
} from '../../services/mathService';
import { pickAnswerBlockCount } from '../../services/feelTuningService';
import { createSeededRng, getLocalDateSeed, shuffleArray } from '../../utils/random';
import { INTERACTION_CONFIG, PARTICLE_CONFIG } from './constants';
import type { CharacterMood } from './characterSprites';
import {
  createEmptyMasteryState,
  createMemoryStorage,
  getWavePacingPlan,
  getWavePhase,
  inferMathSkillTag,
  inferMathSkillTags,
  inferWordSkillTag,
  inferWordSkillTags,
  loadMasteryState,
  MasteryState,
  recordMasteryOutcome,
  saveMasteryState,
  WavePacingPlan,
} from './mastery';
import type { KeyValueStorage } from './progression';

export interface WordQuestionProvider {
  generateWordQuestionWithTuning: (
    difficulty: Difficulty,
    tuning: WordTuning,
    random?: () => number,
    extra?: { score?: number; wavePhase?: WavePhase },
  ) => Question;
  generateWordDistractorsForMistake: (
    questionText: string,
    correctAnswer: string,
    optionCount?: number,
    random?: () => number,
  ) => Question;
}

export interface SimParticle {
  x: number; // viewport % (0-100)
  y: number; // viewport % (0-100)
  vx: number;
  vy: number;
  sizePx: number;
  color: string;
  lifeMs: number;
  maxLifeMs: number;
  kind: 'shard' | 'dust' | 'spark';
  rot: number;
  vrot: number;
}

export interface SimBurst {
  x: number; // viewport % (0-100)
  y: number; // viewport % (0-100)
  lifeMs: number;
  maxLifeMs: number;
  sizePx: number;
}

export interface SimPopup {
  x: number;
  y: number;
  vy: number;
  text: string;
  subtext?: string;
  color: string;
  lifeMs: number;
  maxLifeMs: number;
}

export interface SimAfterimage {
  x: number;
  y: number;
  facing: 1 | -1;
  alpha: number;
}

export interface SimHudSnapshot {
  score: number;
  lives: number;
  maxLives: number;
  streak: number;
  bestStreak: number;
  feverLevel: 0 | 1 | 2;
  correct: number;
  attempts: number;
  accuracy: number;
  timeLeftMs: number;
  timeLeftSec: number;
  questionText: string;
  drillRemaining: number;
  drillTotal: number;
  runSeed: string;
  wavePhase?: WavePhase;
  skillTag?: SkillTag;
}

export type SimEvent =
  | { type: 'catch'; streak: number; score: number; feverLevel: 0 | 1 | 2 }
  | { type: 'wrong'; mistake: MistakeRecord }
  | { type: 'miss'; mistake: MistakeRecord }
  | { type: 'slam' }
  | { type: 'laneSnap' }
  | { type: 'gameover'; finalScore: number; reason: 'time' | 'lives' | 'drill' };

export interface SimConfig {
  difficulty: Difficulty;
  playMode: PlayMode;
  subjectMode: SubjectMode;
  tuning: GameTuning;
  wordTuning: WordTuning;
  feelTuning: GameFeelTuning;
  initialLives: number;
  dailyDate?: string;
  seedOverride?: string;
  mistakeQueue?: MistakeRecord[];
  wordProvider?: WordQuestionProvider;
  masteryStorage?: KeyValueStorage | null;
  masteryNowMs?: () => number;
  chromeInsets?: ArenaChromeInsets;
}

/**
 * Chrome insets the band contract must clear. Web supplies the real viewport numbers;
 * the simulation falls back to the same defaults so spawn geometry never depends on
 * a second, divergent copy of the chrome stack.
 */
export interface ArenaChromeInsets {
  safeTop: number;
  safeBottom: number;
  capsuleBottom: number;
  /** Optional host side insets so artwork/hit targets stay out of notches and side rails. */
  safeLeft?: number;
  safeRight?: number;
}

export const DEFAULT_ARENA_INSETS: ArenaChromeInsets = {
  safeTop: 8,
  safeBottom: 8,
  capsuleBottom: 42,
};

/** Supported viewport floor. Percent geometry must use the real height, not a guess. */
export const arenaSafeHeight = (h: number): number => Math.max(320, h);
export const arenaSafeWidth = (w: number): number => Math.max(320, w);

/** 4/8 spacing scale used by every band below. No ad-hoc values in the arena. */
export const ARENA_SPACE_PX = { hairline: 4, tight: 8, related: 12, block: 16 } as const;
export const HUD_BAND_HEIGHT_PX = 32;
/** Portrait stacks the question board under the HUD row; landscape shares one chrome row. */
export const QUESTION_BOARD_HEIGHT_PX = { portrait: 44, wide: 48 } as const;
/** The bottom instruction/legend band. Deliberately quiet, never in the fall path. */
export const CUE_BAND_HEIGHT_PX = 14;
/** Air between the arena frame and the tile's spawn row, inside the frame. */
export const ARENA_TILE_TOP_PAD_PX = 14;
/**
 * The tuned spawn row (viewport percentage of the tile's bottom baseline). It is a comfort
 * target, not a contract: the arena band's minimum wins whenever the chrome stack is taller
 * than this row would allow, so a tile can never be born in the HUD or question band.
 */
export const ARENA_SPAWN_COMFORT_Y_PCT = { portrait: 19.5, wide: 16.2 } as const;

/**
 * Arena composition contract. Four named bands, top to bottom:
 * hud -> question board -> arena (play field + clip) -> bottom cue.
 * Everything that draws chrome reads its y from here, and the tile layer is clipped
 * to `arenaTop .. arenaBottom`, so a tile can never enter the chrome or the cue.
 */
export interface ArenaBands {
  hudTop: number;
  hudBottom: number;
  questionTop: number;
  questionBottom: number;
  /** First y that may contain a falling tile. */
  arenaTop: number;
  /** The arena frame's bottom edge; the tile clip ends here. */
  arenaBottom: number;
  /** Recessed lane frame top; always >= arenaTop. */
  trackTop: number;
  /** Player floor line in logical px; always clears the bottom cue/safe inset. */
  floorY: number;
  cueTop: number;
  cueBottom: number;
  /** Baseline the cue text sits on (textBaseline: 'bottom'). */
  cueBaseline: number;
  /** Shared left/right content edge for the top chrome and the play field. */
  contentInset: number;
}

export const resolveArenaBands = (
  w: number,
  h: number,
  insets: ArenaChromeInsets = DEFAULT_ARENA_INSETS,
): ArenaBands => {
  const safeW = arenaSafeWidth(w);
  const safeH = arenaSafeHeight(h);
  const isPortrait = safeH > safeW;
  const sideSafe = Math.max(insets.safeLeft ?? 0, insets.safeRight ?? 0);
  const contentInset = Math.max(isPortrait ? ARENA_SPACE_PX.related : 20, sideSafe);

  const hudTop = insets.safeTop + ARENA_SPACE_PX.hairline;
  const hudBottom = hudTop + HUD_BAND_HEIGHT_PX;
  const questionHeight = isPortrait
    ? QUESTION_BOARD_HEIGHT_PX.portrait
    : QUESTION_BOARD_HEIGHT_PX.wide;
  // Landscape keeps one compact chrome row; portrait stacks under the WeChat capsule.
  const questionTop = isPortrait
    ? Math.max(hudBottom + ARENA_SPACE_PX.tight, insets.capsuleBottom + ARENA_SPACE_PX.tight)
    : hudTop;
  const questionBottom = questionTop + questionHeight;

  const cueBottom = safeH - insets.safeBottom - ARENA_SPACE_PX.hairline;
  const cueTop = cueBottom - CUE_BAND_HEIGHT_PX;

  const arenaTop = Math.max(hudBottom, questionBottom) + ARENA_SPACE_PX.tight;
  const trackTop = Math.max(arenaTop + ARENA_SPACE_PX.tight, safeH * 0.14);
  const preferredFloorY = ((isPortrait ? 89.5 : 90.5) / 100) * safeH;
  // Never let the player floor slip under host chrome / bottom cue (short viewports
  // and Douyin Feed's safe area reserve): clamp it just above the cue band.
  const floorY = Math.max(trackTop + 40, Math.min(preferredFloorY, cueTop - 12));
  const arenaBottom = Math.min(floorY + ARENA_SPACE_PX.tight, cueTop - ARENA_SPACE_PX.tight);

  return {
    hudTop,
    hudBottom,
    questionTop,
    questionBottom,
    arenaTop,
    arenaBottom,
    trackTop,
    floorY,
    cueTop,
    cueBottom,
    cueBaseline: cueBottom - 2,
    contentInset,
  };
};

export interface ArenaMetrics {
  isPortrait: boolean;
  laneCount: number;
  horizontalPaddingPct: number;
  laneWidthPct: number;
  blockWidthPct: number;
  blockHeightPct: number;
  playerSizePx: number;
  playerHalfPct: number;
  playerFeetYPct: number;
  playerHeadYPct: number;
  bands: ArenaBands;
}

export const computeArenaMetrics = (
  w: number,
  h: number,
  laneCount: number,
  insets: ArenaChromeInsets = DEFAULT_ARENA_INSETS,
): ArenaMetrics => {
  const safeW = arenaSafeWidth(w);
  const safeH = arenaSafeHeight(h);
  const shortSide = Math.min(safeW, safeH);
  const isPortrait = safeH > safeW;
  const lanes = Math.max(2, laneCount);
  const bands = resolveArenaBands(w, h, insets);

  // One ruler: the play field shares the top chrome's content edge on portrait.
  // Landscape keeps a centred max-width track (registered chrome exception).
  const maxRunwayPx = isPortrait
    ? safeW - bands.contentInset * 2
    : Math.min(safeW - bands.contentInset * 2, 860);
  const horizontalPaddingPct = ((safeW - maxRunwayPx) / 2 / safeW) * 100;
  const availablePct = 100 - horizontalPaddingPct * 2;
  const laneWidthPct = availablePct / lanes;

  const laneGapPct = (ANSWER_TILE_MIN_LANE_GAP_PX / safeW) * 100;
  const preferredWidthPct = Math.min(
    laneWidthPct * (isPortrait ? 0.86 : 0.78),
    isPortrait ? 27 : 15.8,
  );
  const blockWidthPct = Math.min(preferredWidthPct, laneWidthPct - laneGapPct);
  const blockWidthPx = (blockWidthPct / 100) * safeW;
  const blockHeightPx = Math.max(54, Math.min(isPortrait ? 78 : 82, blockWidthPx * (isPortrait ? 0.64 : 0.5)));
  const blockHeightPct = (blockHeightPx / safeH) * 100;

  const playerSizePx = Math.max(56, Math.min(92, shortSide * (isPortrait ? 0.165 : 0.125)));
  const playerHalfPct = Math.max(4.2, ((playerSizePx * 0.45) / safeW) * 100);
  const playerFeetYPct = (bands.floorY / safeH) * 100;
  const playerHeadYPct = playerFeetYPct - (playerSizePx / safeH) * 100 * 0.9;

  return {
    isPortrait,
    laneCount: lanes,
    horizontalPaddingPct,
    laneWidthPct,
    blockWidthPct,
    blockHeightPct,
    playerSizePx,
    playerHalfPct,
    playerFeetYPct,
    playerHeadYPct,
    bands,
  };
};

/**
 * Minimum horizontal air between two adjacent answer tiles, measured edge to edge on
 * the widest and tallest real tile shape (wide container, three wrapped lines).
 */
export const ANSWER_TILE_MIN_LANE_GAP_PX = 12;
export const ANSWER_TILE_TEXT_INSET_PX = 8;
/** Mobile readability floor for regular answer labels. Nothing may render below this. */
export const ANSWER_TILE_MIN_FONT_PX = 12;
/**
 * Lane planning budgets lane width at one pixel above the readability floor. That ~8%
 * headroom absorbs canvas font-stack differences (bold weight, CJK fallbacks) so real
 * measurement never has to shrink a production label below the floor.
 */
export const ANSWER_TILE_PLAN_FONT_PX = ANSWER_TILE_MIN_FONT_PX + 1;

export interface AnswerContainerPlan {
  layout: AnswerContainerLayout;
  /**
   * Conservative, viewport-independent lane cap. The viewport-aware gate is
   * `answerLaneTextCapacityUnits`, which spawn applies before committing to a lane count.
   */
  laneCap: number;
  requiredUnits: number;
}

export const normalizeAnswerLabelText = (label: string): string => {
  const normalized = label.trim().replace(/\s+/g, ' ');
  return normalized || label;
};

export const answerTextVisualUnits = (label: string): number => {
  let units = 0;
  for (const ch of label) {
    const code = ch.charCodeAt(0);
    if (code >= 0x2e80) units += 1;
    else if (/\s/.test(ch)) units += 0.25;
    else if (ch === '-') units += 0.37;
    else if (ch === "'" || ch === '’') units += 0.33;
    else if (ch >= 'a' && ch <= 'z') {
      if ('ilj'.includes(ch)) units += 0.31;
      else if ('frt'.includes(ch)) units += 0.44;
      else if ('mw'.includes(ch)) units += 0.91;
      else units += 0.6;
    } else if (ch === 'M' || ch === 'W') units += 0.9;
    else if (ch >= 'A' && ch <= 'Z') units += 0.68;
    else units += 0.6;
  }
  return units;
};

const splitHyphenatedAnswerParts = (text: string): string[] => text.match(/[^-]+-?/g) ?? [text];

export const answerBreakParts = (
  label: string,
): { parts: string[]; joiner: ' ' | '' } | null => {
  const clean = normalizeAnswerLabelText(label);
  const words = clean.split(' ');
  if (words.length > 1) return { parts: words, joiner: ' ' };
  const hyphenated = splitHyphenatedAnswerParts(clean);
  if (hyphenated.length > 1) return { parts: hyphenated, joiner: '' };
  if (!/[\u2e80-\u9fff]/u.test(clean)) return null;
  const chars = Array.from(clean);
  return chars.length > 1 ? { parts: chars, joiner: '' } : null;
};

export const hasNaturalAnswerBreak = (label: string): boolean => answerBreakParts(label) !== null;

export const splitAnswerPartsBalanced = (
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
    const widths = partition.map((line) => answerTextVisualUnits(line.join(joiner)));
    const widest = Math.max(...widths);
    const average = widths.reduce((sum, width) => sum + width, 0) / widths.length;
    const imbalance = widths.reduce((sum, width) => sum + Math.abs(width - average), 0);
    const score = widest * 100 + imbalance;
    if (score < bestScore) {
      bestScore = score;
      best = partition;
    }
  }
  return best ? best.map((line) => line.join(joiner)) : null;
};

export const splitAnswerLabelLines = (label: string, lineCount: number): string[] | null => {
  const breakParts = answerBreakParts(label);
  if (!breakParts || breakParts.parts.length < 2) return null;
  return splitAnswerPartsBalanced(breakParts.parts, breakParts.joiner, lineCount);
};

const ANSWER_TWO_LINE_UNITS = 5.4;
const ANSWER_THREE_LINE_UNITS = 12;
const ANSWER_WIDE_UNITS = 4.8;
const ANSWER_THREE_LANE_UNITS = 5.6;
const ANSWER_TWO_LANE_UNITS = 8.1;

const plannedAnswerLineCount = (label: string): 1 | 2 | 3 => {
  if (!hasNaturalAnswerBreak(label)) return 1;
  const units = answerTextVisualUnits(normalizeAnswerLabelText(label));
  return units >= ANSWER_THREE_LINE_UNITS ? 3 : units >= ANSWER_TWO_LINE_UNITS ? 2 : 1;
};

const widestPlannedAnswerLineUnits = (label: string, lineCount: 1 | 2 | 3): number => {
  const clean = normalizeAnswerLabelText(label);
  const breakParts = answerBreakParts(clean);
  if (!breakParts) return answerTextVisualUnits(clean);
  const lines = splitAnswerPartsBalanced(breakParts.parts, breakParts.joiner, lineCount);
  return lines
    ? Math.max(...lines.map(answerTextVisualUnits))
    : answerTextVisualUnits(clean);
};

/**
 * Chooses the wave container (tile width class, line count) and the lane cap that keeps
 * every visible label legible at `ANSWER_TILE_PLAN_FONT_PX` on the narrowest lane count
 * the wave would spawn with. Readability outranks option count: a wide label costs lanes.
 */
export const planAnswerContainerLayout = (labels: string[], isMath: boolean): AnswerContainerPlan => {
  if (isMath || labels.length === 0) {
    return { layout: { widthMode: 'compact', maxLines: 1 }, laneCap: 5, requiredUnits: 0 };
  }
  let maxLines: 1 | 2 | 3 = 1;
  let widestRequiredUnits = 0;
  for (const label of labels) {
    const lineCount = plannedAnswerLineCount(label);
    maxLines = Math.max(maxLines, lineCount) as 1 | 2 | 3;
    widestRequiredUnits = Math.max(
      widestRequiredUnits,
      widestPlannedAnswerLineUnits(label, lineCount),
    );
  }
  return {
    layout: {
      widthMode: widestRequiredUnits > ANSWER_WIDE_UNITS ? 'wide' : 'compact',
      maxLines,
    },
    laneCap:
      widestRequiredUnits > ANSWER_TWO_LANE_UNITS
        ? 2
        : widestRequiredUnits > ANSWER_THREE_LANE_UNITS
          ? 3
          : 5,
    requiredUnits: widestRequiredUnits,
  };
};

export interface AnswerTileBoundsPct {
  widthPct: number;
  heightPct: number;
  topPct: number;
  bottomPct: number;
}

const resolveWideAnswerWidthPct = (metrics: ArenaMetrics, viewportW: number): number => {
  const laneGapPct = (ANSWER_TILE_MIN_LANE_GAP_PX / Math.max(320, viewportW)) * 100;
  // `blockWidthPct` is already gap-clamped, so the wide face can only grow into the
  // leftover lane air and never past `laneWidth - minimum gap`.
  return Math.min(metrics.blockWidthPct * 1.4, metrics.laneWidthPct - laneGapPct);
};

/** Extra tile height per wrapped line. Shared by render, tap, catch and spawn. */
export const answerTileHeightRatio = (maxLines: number): number =>
  maxLines === 3 ? 1.24 : maxLines === 2 ? 1.12 : 1;

export const answerLaneTextCapacityUnits = (
  laneCount: number,
  viewportW: number,
  viewportH: number,
  wide: boolean,
): number => {
  const metrics = computeArenaMetrics(viewportW, viewportH, laneCount);
  const widthPct = wide ? resolveWideAnswerWidthPct(metrics, viewportW) : metrics.blockWidthPct;
  return Math.max(
    1,
    ((widthPct / 100) * viewportW - ANSWER_TILE_TEXT_INSET_PX) / ANSWER_TILE_PLAN_FONT_PX,
  );
};

export const resolveAnswerTileBounds = (
  block: BlockEntity,
  metrics: ArenaMetrics,
  viewportW: number,
): AnswerTileBoundsPct => {
  const laneSafeWidthPct = resolveWideAnswerWidthPct(metrics, viewportW);
  const widthPct = block.tileLayout?.widthMode === 'wide' ? laneSafeWidthPct : metrics.blockWidthPct;
  const maxLines = block.tileLayout?.maxLines ?? 1;
  const heightRatio = answerTileHeightRatio(maxLines);
  const heightPct = metrics.blockHeightPct * heightRatio;
  const bottomPct = block.y + metrics.blockHeightPct;
  return {
    widthPct,
    heightPct,
    topPct: bottomPct - heightPct,
    bottomPct,
  };
};

const DROP_MULTIPLIERS = { slow: 0.78, normal: 1.0, fast: 1.28 } as const;
const MOVE_MULTIPLIERS = { slow: 0.82, normal: 1.0, fast: 1.28 } as const;

const createRandomRunSeed = (): string =>
  `${Date.now().toString(36).slice(-4)}${Math.random().toString(36).slice(2, 6)}`;

export class RushSimulation {
  public config: SimConfig;
  public rng: () => number = Math.random;
  public runSeed = '';

  public score = 0;
  public lives = 3;
  public maxLives = 3;
  public streak = 0;
  public bestStreak = 0;
  public correct = 0;
  public attempts = 0;
  public timeLeftMs = 60000;
  public elapsedMs = 0;
  public ended = false;
  public endReason: 'time' | 'lives' | 'drill' | null = null;

  public currentQuestion: Question | null = null;
  public currentPacingPlan: WavePacingPlan | null = null;
  public blocks: BlockEntity[] = [];
  public laneCount = 3;
  public waveId = 0;
  public slamActive = false;

  public playerX = 50; // 0-100 %
  public playerVx = 0;
  public facing: 1 | -1 = 1;
  public targetPointerX: number | null = null;
  public moveLeft = false;
  public moveRight = false;

  // Game Feel state
  public hitstopMs = 0;
  private chromeInsets?: ArenaChromeInsets;
  public trauma = 0;
  public squashX = 1;
  public squashY = 1;
  public mood: CharacterMood = 'waiting';
  public moodUntilMs = 0;
  public lastDustMs = 0;
  public lastAfterimageMs = 0;

  public particles: SimParticle[] = [];
  public bursts: SimBurst[] = [];
  public popups: SimPopup[] = [];
  public afterimages: SimAfterimage[] = [];

  private drillRemaining: MistakeRecord[] = [];
  private drillTotal = 0;
  private masteryStorage: KeyValueStorage = createMemoryStorage();
  private masteryState: MasteryState = createEmptyMasteryState();
  private masteryBaseNowMs = 0;
  private masteryDirty = false;
  private injectedItemKeysThisRun = new Set<string>();
  private currentWordDifficulty: Difficulty = Difficulty.NORMAL;

  constructor(config: SimConfig, viewportW = 1280, viewportH = 720) {
    this.config = config;
    this.reset(config, viewportW, viewportH);
  }

  public reset(config: SimConfig, viewportW = 1280, viewportH = 720): void {
    this.flushMastery();
    this.config = config;
    this.score = 0;
    this.lives = config.initialLives;
    this.maxLives = config.initialLives;
    this.streak = 0;
    this.bestStreak = 0;
    this.correct = 0;
    this.attempts = 0;
    this.timeLeftMs = 60000;
    this.elapsedMs = 0;
    this.ended = false;
    this.endReason = null;

    this.blocks = [];
    this.waveId = 0;
    this.slamActive = false;
    this.playerX = 50;
    this.playerVx = 0;
    this.facing = 1;
    this.targetPointerX = null;
    this.moveLeft = false;
    this.moveRight = false;

    this.hitstopMs = 0;
    this.chromeInsets = config.chromeInsets;
    this.trauma = 0;
    this.squashX = 1;
    this.squashY = 1;
    this.mood = 'waiting';
    this.moodUntilMs = 0;
    this.lastDustMs = 0;
    this.lastAfterimageMs = 0;

    this.particles = [];
    this.bursts = [];
    this.popups = [];
    this.afterimages = [];

    if (config.seedOverride) {
      this.runSeed = config.seedOverride;
      this.rng = createSeededRng(`brainrush-ch-${config.seedOverride}-${config.subjectMode}`);
    } else if (config.playMode === PlayMode.DAILY_60) {
      const dateStr = config.dailyDate || getLocalDateSeed();
      this.runSeed = dateStr.replace(/-/g, '');
      this.rng = createSeededRng(`brainrush-daily-${dateStr}-${config.subjectMode}`);
    } else {
      this.runSeed = createRandomRunSeed();
      this.rng = createSeededRng(`brainrush-run-${this.runSeed}-${config.subjectMode}`);
    }

    if (config.playMode === PlayMode.MISTAKE_DRILL) {
      this.drillRemaining = [...(config.mistakeQueue ?? [])];
      this.drillTotal = this.drillRemaining.length;
    } else {
      this.drillRemaining = [];
      this.drillTotal = 0;
    }

    if (config.masteryStorage !== undefined) {
      this.masteryStorage = config.masteryStorage ?? createMemoryStorage();
    }
    this.masteryBaseNowMs = config.masteryNowMs ? config.masteryNowMs() : Date.now();
    this.masteryState = loadMasteryState(this.masteryStorage);
    this.masteryDirty = false;
    this.injectedItemKeysThisRun.clear();
    this.currentPacingPlan = null;
    this.currentWordDifficulty = config.difficulty;

    this.spawnNextWave(viewportW, viewportH);
  }

  public rescueGrant(extraLives = 1, extraTimeMs = 15000, viewportW = 1280, viewportH = 720): boolean {
    if (!this.ended) return false;
    const isTimed =
      this.config.playMode === PlayMode.QUICK_60 || this.config.playMode === PlayMode.DAILY_60;
    this.ended = false;
    this.endReason = null;
    if (isTimed) {
      this.timeLeftMs = extraTimeMs;
    } else {
      this.lives = Math.max(1, extraLives);
    }
    this.mood = 'happy';
    this.moodUntilMs = this.elapsedMs + 500;
    this.spawnNextWave(viewportW, viewportH);
    return true;
  }

  /** Live host chrome insets so spawn rows and hit bands clear notches/capsules. */
  public setChromeInsets(insets: ArenaChromeInsets): void {
    this.chromeInsets = insets;
  }

  public get feverLevel(): 0 | 1 | 2 {
    if (this.streak >= 10) return 2;
    if (this.streak >= 5) return 1;
    return 0;
  }

  public get activeLaneIndex(): number {
    if (this.blocks.length === 0) return -1;
    let bestIdx = 0;
    let bestDist = Infinity;
    for (const blk of this.blocks) {
      const dist = Math.abs(blk.x - this.playerX);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = blk.laneIndex;
      }
    }
    return bestIdx;
  }

  public getHudSnapshot(): SimHudSnapshot {
    const accuracy = this.attempts > 0 ? Math.round((this.correct / this.attempts) * 100) : 100;

    return {
      score: this.score,
      lives: this.lives,
      maxLives: this.maxLives,
      streak: this.streak,
      bestStreak: this.bestStreak,
      feverLevel: this.feverLevel,
      correct: this.correct,
      attempts: this.attempts,
      accuracy,
      timeLeftMs: this.timeLeftMs,
      timeLeftSec: Math.max(0, Math.ceil(this.timeLeftMs / 1000)),
      questionText: this.currentQuestion?.text ?? '',
      drillRemaining: this.drillRemaining.length,
      drillTotal: this.drillTotal,
      runSeed: this.runSeed,
      wavePhase: this.currentPacingPlan?.phase ?? this.currentQuestion?.wavePhase,
      skillTag: this.currentQuestion?.skillTag,
    };
  }

  public getMasteryState(): MasteryState {
    return this.masteryState;
  }

  public flushMastery(): void {
    if (!this.masteryDirty) return;
    this.masteryDirty = false;
    saveMasteryState(this.masteryState, this.masteryStorage);
  }

  private get isFairnessSeeded(): boolean {
    return this.config.playMode === PlayMode.DAILY_60 || Boolean(this.config.seedOverride);
  }

  private getMasteryClockMs(): number {
    return this.masteryBaseNowMs + Math.round(this.elapsedMs);
  }

  private resolveWordDifficulty(bias: WavePacingPlan['wordDifficultyBias']): Difficulty {
    if (this.config.difficulty === Difficulty.DEVIL) return Difficulty.DEVIL;
    if (this.config.difficulty === Difficulty.HARD) return Difficulty.HARD;
    if (bias === 'primary') {
      return this.config.difficulty === Difficulty.EASY ? Difficulty.EASY : Difficulty.NORMAL;
    }
    if (bias === 'middle') {
      return this.config.difficulty === Difficulty.EASY ? Difficulty.NORMAL : Difficulty.HARD;
    }
    return this.config.difficulty;
  }

  private recordWaveMasteryOutcome(correct: boolean): void {
    if (!this.currentQuestion) return;
    const { text, answer, skillTag, questionId, cost, kind, gradeBand, secondarySkills } =
      this.currentQuestion;
    const inferred =
      this.config.subjectMode === SubjectMode.WORD
        ? inferWordSkillTags(text, answer, this.currentWordDifficulty)
        : inferMathSkillTags(text, answer);
    const extraSecondary = (secondarySkills ?? []) as SkillTag[];

    this.masteryState = recordMasteryOutcome(this.masteryState, {
      subjectMode: this.config.subjectMode,
      questionText: text,
      correctAnswer: answer,
      correct,
      skillTag: skillTag ?? inferred.primary,
      secondaryTags: [...inferred.secondary, ...extraSecondary],
      nowMs: this.getMasteryClockMs(),
      questionId,
      cost,
      kind,
      gradeBand,
    });
    this.masteryDirty = true;
  }

  private getBaseDropSpeedPctPerSec(): number {
    const { difficulty, playMode, subjectMode, feelTuning } = this.config;
    const isTimed = playMode === PlayMode.QUICK_60 || playMode === PlayMode.DAILY_60;

    let base = 17.8;
    if (difficulty === Difficulty.EASY) base = 14.2;
    else if (difficulty === Difficulty.HARD) base = 22.8;
    else if (difficulty === Difficulty.DEVIL) base = 27.5;

    if (isTimed) {
      base = Math.max(base, 19.8);
    }
    if (subjectMode === SubjectMode.WORD) {
      base *= 0.88;
    }

    const ramp = Math.min(11.5, this.score * 0.25) + this.feverLevel * 1.1;
    const arcSpeedMultiplier = this.currentPacingPlan?.speedMultiplier ?? 1;
    return (base + ramp) * DROP_MULTIPLIERS[feelTuning.dropSpeed] * arcSpeedMultiplier;
  }

  private buildNextQuestion(waveIndex: number): Question | null {
    const { difficulty, playMode, subjectMode, tuning, wordTuning } = this.config;

    if (playMode === PlayMode.MISTAKE_DRILL) {
      this.currentPacingPlan = null;
      const nextMistake = this.drillRemaining[0];
      if (!nextMistake) return null;
      const phase = getWavePhase(waveIndex, difficulty);
      if (nextMistake.subjectMode === SubjectMode.WORD && this.config.wordProvider) {
        this.currentWordDifficulty = difficulty;
        const q = this.config.wordProvider.generateWordDistractorsForMistake(
          nextMistake.questionText,
          nextMistake.correctAnswer,
          4,
          this.rng,
        );
        return {
          ...q,
          skillTag: nextMistake.skillTag ?? q.skillTag ?? inferWordSkillTag(q.text, q.answer, difficulty),
          wavePhase: phase,
        };
      }
      const q = generateMathDistractorsForMistake(nextMistake.questionText, nextMistake.correctAnswer, 4, this.rng);
      return {
        ...q,
        skillTag: nextMistake.skillTag ?? q.skillTag ?? inferMathSkillTag(q.text, q.answer),
        wavePhase: phase,
      };
    }

    const plan = getWavePacingPlan({
      waveIndex,
      subjectMode,
      difficulty,
      tuning,
      wordTuning,
      fairnessLocked: this.isFairnessSeeded,
      masteryState: this.isFairnessSeeded ? undefined : this.masteryState,
      nowMs: this.getMasteryClockMs(),
      excludeItemKeys: this.injectedItemKeysThisRun,
    });
    this.currentPacingPlan = plan;

    if (plan.injectedSource === 'item' && plan.dueItem) {
      this.injectedItemKeysThisRun.add(plan.dueItem.key);
      if (subjectMode === SubjectMode.WORD && this.config.wordProvider) {
        this.currentWordDifficulty = this.resolveWordDifficulty(plan.wordDifficultyBias);
        const wordOptCount = difficulty === Difficulty.EASY ? 3 : difficulty === Difficulty.NORMAL ? 4 : 5;
        const q = this.config.wordProvider.generateWordDistractorsForMistake(
          plan.dueItem.questionText,
          plan.dueItem.correctAnswer,
          wordOptCount,
          this.rng,
        );
        return { ...q, skillTag: plan.dueItem.skillTag, wavePhase: plan.phase };
      }
      if (subjectMode === SubjectMode.MATH) {
        const { optionCount } = getMathDifficultyShape(this.score, difficulty);
        const q = generateMathDistractorsForMistake(
          plan.dueItem.questionText,
          plan.dueItem.correctAnswer,
          optionCount,
          this.rng,
        );
        return { ...q, skillTag: plan.dueItem.skillTag, wavePhase: plan.phase };
      }
    }

    if (subjectMode === SubjectMode.WORD && this.config.wordProvider) {
      const effectiveDifficulty = this.resolveWordDifficulty(plan.wordDifficultyBias);
      this.currentWordDifficulty = effectiveDifficulty;
      const effectiveWordTuning: WordTuning = {
        ...wordTuning,
        directionMode:
          plan.targetWordDirection === 'en2zh'
            ? WordDirectionMode.EN_TO_ZH
            : plan.targetWordDirection === 'zh2en'
              ? WordDirectionMode.ZH_TO_EN
              : wordTuning.directionMode,
      };
      const q = this.config.wordProvider.generateWordQuestionWithTuning(
        effectiveDifficulty,
        effectiveWordTuning,
        this.rng,
        { score: this.score, wavePhase: plan.phase },
      );
      return {
        ...q,
        skillTag: q.skillTag ?? inferWordSkillTag(q.text, q.answer, effectiveDifficulty),
        wavePhase: plan.phase,
      };
    }

    return generateQuestion(this.score, difficulty, tuning, this.rng, {
      skillFocus: plan.targetMathSkill,
      wavePhase: plan.phase,
    });
  }

  public spawnNextWave(viewportW = 1280, viewportH = 720): boolean {
    const waveIndex = this.waveId;
    const q = this.buildNextQuestion(waveIndex);
    if (!q) {
      this.ended = true;
      this.endReason = 'drill';
      this.blocks = [];
      return false;
    }

    this.currentQuestion = q;
    this.waveId += 1;
    this.slamActive = false;

    const isPortrait = viewportH > viewportW;
    const isMath = this.config.subjectMode === SubjectMode.MATH;
    const rawCount = pickAnswerBlockCount(this.config.feelTuning.blockLoad, this.rng);
    const maxAllowed = Math.min(isPortrait ? 4 : 5, q.options.length);
    const wrongOptions = q.options.filter((opt) => opt !== q.answer);
    const uncappedCount = Math.max(2, Math.min(rawCount, maxAllowed));
    let blockCount = 2;
    let containerPlan = planAnswerContainerLayout(isMath ? [] : [q.answer], isMath);
    for (let count = uncappedCount; count >= 2; count -= 1) {
      const visibleLabels = [q.answer, ...wrongOptions.slice(0, count - 1)];
      const plan = planAnswerContainerLayout(isMath ? [] : visibleLabels, isMath);
      const capacityUnits = answerLaneTextCapacityUnits(
        count,
        viewportW,
        viewportH,
        plan.layout.widthMode === 'wide',
      );
      if (capacityUnits >= plan.requiredUnits) {
        blockCount = count;
        containerPlan = plan;
        break;
      }
    }
    this.laneCount = blockCount;

    const chosenOptions = shuffleArray([q.answer, ...wrongOptions.slice(0, blockCount - 1)], this.rng);
    const tileLayout = isMath ? undefined : containerPlan.layout;

    const metrics = computeArenaMetrics(viewportW, viewportH, blockCount, this.chromeInsets);
    const dropSpeed = this.getBaseDropSpeedPctPerSec();

    // Spawn is clamped into the arena band: the tile's top edge may never sit above
    // trackTop + ARENA_TILE_TOP_PAD_PX, whatever the chrome stack or viewport height is.
    // On tall viewports the tuned comfort row wins, so pacing is unchanged.
    const tileHeightRatio = answerTileHeightRatio(tileLayout?.maxLines ?? 1);
    const safeH = arenaSafeHeight(viewportH);
    const bandMinBaseY =
      ((metrics.bands.trackTop + ARENA_TILE_TOP_PAD_PX) / safeH) * 100 +
      metrics.blockHeightPct * (tileHeightRatio - 1);
    const comfortY = metrics.isPortrait
      ? ARENA_SPAWN_COMFORT_Y_PCT.portrait
      : ARENA_SPAWN_COMFORT_Y_PCT.wide;
    const spawnBaseY = Math.max(comfortY, bandMinBaseY);

    const waveId = this.waveId;
    this.blocks = chosenOptions.map((val, idx) => {
      const laneCenter =
        metrics.horizontalPaddingPct + metrics.laneWidthPct * (idx + 0.5);
      const yStagger = (idx % 2 === 0 ? 0 : 0.9) + this.rng() * 0.9;
      return {
        id: `${waveId}-${idx}`,
        waveId,
        questionText: q.text,
        correctAnswer: q.answer,
        x: laneCenter,
        y: spawnBaseY + yStagger,
        value: val,
        isCorrect: val === q.answer,
        speed: dropSpeed,
        laneIndex: idx,
        ...(tileLayout ? { tileLayout } : {}),
      };
    });

    return true;
  }

  public triggerSlam(events?: SimEvent[]): boolean {
    if (this.ended || this.blocks.length === 0 || this.slamActive) return false;
    this.slamActive = true;
    events?.push({ type: 'slam' });
    return true;
  }

  public snapToLane(laneIndex: number, viewportW: number, viewportH: number, events?: SimEvent[]): void {
    if (this.ended || laneIndex < 0 || laneIndex >= this.laneCount) return;
    const metrics = computeArenaMetrics(viewportW, viewportH, this.laneCount, this.chromeInsets);
    const targetX = metrics.horizontalPaddingPct + metrics.laneWidthPct * (laneIndex + 0.5);
    this.targetPointerX = targetX;
    events?.push({ type: 'laneSnap' });
  }

  public setPointerTarget(xPct: number, immediate: boolean, viewportW: number, viewportH: number): void {
    if (this.ended) return;
    const metrics = computeArenaMetrics(viewportW, viewportH, this.laneCount, this.chromeInsets);
    const minX = metrics.horizontalPaddingPct + metrics.playerHalfPct;
    const maxX = 100 - metrics.horizontalPaddingPct - metrics.playerHalfPct;
    const clamped = Math.max(minX, Math.min(maxX, xPct));

    if (immediate) {
      const delta = clamped - this.playerX;
      if (Math.abs(delta) > 0.35) {
        this.facing = delta > 0 ? 1 : -1;
        this.playerVx = Math.max(-130, Math.min(130, delta * 14));
      }
      this.playerX = clamped;
      this.targetPointerX = null;
    } else {
      this.targetPointerX = clamped;
    }
  }

  public handleArenaTap(
    xPct: number,
    yPct: number,
    viewportW: number,
    viewportH: number,
    events: SimEvent[],
  ): void {
    if (this.ended) return;
    const metrics = computeArenaMetrics(viewportW, viewportH, this.laneCount, this.chromeInsets);

    const tappedBlock = this.blocks.find((b) => {
      const bounds = resolveAnswerTileBounds(b, metrics, viewportW);
      return (
        Math.abs(xPct - b.x) <= bounds.widthPct * 0.62 &&
        yPct >= bounds.topPct - 3 &&
        yPct <= bounds.bottomPct + 5
      );
    });

    if (tappedBlock) {
      const alreadyAligned = Math.abs(this.playerX - tappedBlock.x) <= metrics.laneWidthPct * 0.45;
      this.targetPointerX = tappedBlock.x;
      if (alreadyAligned) {
        this.triggerSlam(events);
      } else {
        this.triggerSlam(events);
        events.push({ type: 'laneSnap' });
      }
      return;
    }

    this.setPointerTarget(xPct, true, viewportW, viewportH);
  }

  private emitBurst(
    x: number,
    y: number,
    colors: string[],
    count: number,
    kind: 'shard' | 'dust' | 'spark',
  ): void {
    for (let i = 0; i < count; i += 1) {
      if (this.particles.length >= PARTICLE_CONFIG.maxParticles) {
        this.particles.shift();
      }
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.55;
      const speed = kind === 'dust' ? 8 + Math.random() * 14 : 18 + Math.random() * 38;
      const maxLifeMs =
        kind === 'dust'
          ? 200 + Math.random() * 140
          : PARTICLE_CONFIG.minLifeMs +
            Math.random() * (PARTICLE_CONFIG.maxLifeMs - PARTICLE_CONFIG.minLifeMs);
      this.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (kind === 'dust' ? 4 : 12),
        sizePx: kind === 'dust' ? 3 + Math.random() * 2.5 : 4 + Math.random() * 5,
        color: colors[i % colors.length],
        lifeMs: maxLifeMs,
        maxLifeMs,
        kind,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 11,
      });
    }
  }

  /**
   * Advances only the cosmetic/juice state (mood, springs, burst particles,
   * popups, afterimages) plus elapsed time. Shared by the full game step and
   * by preview surfaces (Douyin Feed) that answer frozen waves without physics.
   */
  public stepEffects(rawDtMs: number): void {
    const dtMs = Math.min(Math.max(rawDtMs, 0), 50);
    const dtSec = dtMs / 1000;
    this.elapsedMs += dtMs;

    // Decay secondary juice springs
    const springDecay = Math.min(1, dtSec * 16);
    this.squashX += (1 - this.squashX) * springDecay;
    this.squashY += (1 - this.squashY) * springDecay;
    this.trauma = Math.max(0, this.trauma - dtSec * 2.4);

    if (this.elapsedMs >= this.moodUntilMs) {
      this.mood = Math.abs(this.playerVx) > 8 ? 'run' : this.feverLevel >= 2 ? 'fever' : 'waiting';
    }

    // Update particles, bursts, popups, afterimages
    for (let i = this.particles.length - 1; i >= 0; i -= 1) {
      const p = this.particles[i];
      p.lifeMs -= dtMs;
      if (p.lifeMs <= 0) {
        this.particles.splice(i, 1);
        continue;
      }
      p.x += p.vx * dtSec;
      p.y += p.vy * dtSec;
      p.vy += (p.kind === 'dust' ? 12 : 68) * dtSec;
      p.rot += p.vrot * dtSec;
    }

    for (let i = this.bursts.length - 1; i >= 0; i -= 1) {
      const b = this.bursts[i];
      b.lifeMs -= dtMs;
      if (b.lifeMs <= 0) this.bursts.splice(i, 1);
    }

    for (let i = this.popups.length - 1; i >= 0; i -= 1) {
      const pop = this.popups[i];
      pop.lifeMs -= dtMs;
      if (pop.lifeMs <= 0) {
        this.popups.splice(i, 1);
        continue;
      }
      pop.y += pop.vy * dtSec;
      pop.vy *= 0.94;
    }

    for (let i = this.afterimages.length - 1; i >= 0; i -= 1) {
      this.afterimages[i].alpha -= dtSec * 4.5;
      if (this.afterimages[i].alpha <= 0) this.afterimages.splice(i, 1);
    }
  }

  /**
   * Quick-answer feedback for frozen preview surfaces (Douyin Feed). Applies the
   * same score/streak/juice rules as a live catch or mistake without spawning
   * the next wave or writing mastery (the Feed owns wave turnover and audio).
   */
  public resolveQuickAnswer(block: Pick<BlockEntity, 'x' | 'y' | 'isCorrect'>): boolean {
    if (this.ended) return false;
    const bx = block.x;
    const by = Math.max(12, Math.min(92, block.y));
    this.attempts += 1;

    if (block.isCorrect) {
      this.score += 1;
      this.correct += 1;
      this.streak += 1;
      if (this.streak > this.bestStreak) this.bestStreak = this.streak;

      this.hitstopMs = INTERACTION_CONFIG.catchHitstopMs;
      this.trauma = Math.min(1, this.trauma + (this.feverLevel >= 2 ? 0.24 : 0.14));
      this.squashX = 1.16;
      this.squashY = 0.86;
      this.mood = 'happy';
      this.moodUntilMs = this.elapsedMs + INTERACTION_CONFIG.happyMoodMs;

      const burstPalette =
        this.feverLevel >= 2
          ? ['#FACC15', '#38BDF8', '#34D399', '#FFFFFF']
          : ['#34D399', '#38BDF8', '#FACC15'];
      this.emitBurst(
        bx,
        by,
        burstPalette,
        this.feverLevel >= 2 ? PARTICLE_CONFIG.feverBurstCount : PARTICLE_CONFIG.catchBurstCount,
        'shard',
      );
      this.bursts.push({
        x: bx,
        y: by,
        lifeMs: 280,
        maxLifeMs: 280,
        sizePx: this.feverLevel >= 2 ? 72 : 58,
      });

      const subtext =
        this.streak >= 15
          ? `UNSTOPPABLE ×${this.streak}`
          : this.streak >= 10
            ? `FEVER ×${this.streak}`
            : this.streak >= 5
              ? `FLOW ×${this.streak}`
              : this.streak >= 3
                ? `NICE ×${this.streak}`
                : undefined;

      this.popups.push({
        x: bx,
        y: Math.max(24, by - 3),
        vy: -15,
        text: '+1',
        subtext,
        color: this.feverLevel >= 2 ? '#FACC15' : '#34D399',
        lifeMs: 700,
        maxLifeMs: 700,
      });
      return true;
    }

    this.streak = 0;
    this.hitstopMs = INTERACTION_CONFIG.hurtHitstopMs;
    this.trauma = Math.min(1, this.trauma + 0.6);
    this.squashX = 1.22;
    this.squashY = 0.8;
    this.mood = 'hurt';
    this.moodUntilMs = this.elapsedMs + INTERACTION_CONFIG.hurtMoodMs;

    this.emitBurst(bx, by, ['#FB7185', '#FACC15', '#FFFFFF'], PARTICLE_CONFIG.wrongBurstCount, 'shard');
    this.popups.push({
      x: bx,
      y: Math.max(24, by - 3),
      vy: -11,
      text: 'MISS',
      color: '#FB7185',
      lifeMs: 740,
      maxLifeMs: 740,
    });
    return false;
  }

  public step(rawDtMs: number, viewportW: number, viewportH: number): SimEvent[] {
    const events: SimEvent[] = [];
    if (this.ended) return events;

    const dtMs = Math.min(Math.max(rawDtMs, 0), 50);
    const dtSec = dtMs / 1000;

    const isTimed =
      this.config.playMode === PlayMode.QUICK_60 || this.config.playMode === PlayMode.DAILY_60;

    if (isTimed) {
      this.timeLeftMs = Math.max(0, this.timeLeftMs - dtMs);
      if (this.timeLeftMs <= 0) {
        this.ended = true;
        this.endReason = 'time';
        this.blocks = [];
        this.flushMastery();
        events.push({ type: 'gameover', finalScore: this.score, reason: 'time' });
        return events;
      }
    }

    const metrics = computeArenaMetrics(viewportW, viewportH, this.laneCount, this.chromeInsets);

    this.stepEffects(dtMs);

    if (this.hitstopMs > 0) {
      this.hitstopMs = Math.max(0, this.hitstopMs - dtMs);
      return events;
    }

    // Player horizontal physics
    const minX = metrics.horizontalPaddingPct + metrics.playerHalfPct;
    const maxX = 100 - metrics.horizontalPaddingPct - metrics.playerHalfPct;
    const maxMoveSpeedPctPerSec = 86 * MOVE_MULTIPLIERS[this.config.feelTuning.moveSpeed];

    const keyDir = (this.moveRight ? 1 : 0) - (this.moveLeft ? 1 : 0);
    if (keyDir !== 0) {
      this.targetPointerX = null;
      const targetVx = keyDir * maxMoveSpeedPctPerSec;
      this.playerVx += (targetVx - this.playerVx) * Math.min(1, dtSec * 22);
      this.facing = keyDir > 0 ? 1 : -1;
      this.playerX = Math.max(minX, Math.min(maxX, this.playerX + this.playerVx * dtSec));
    } else if (this.targetPointerX !== null) {
      const diff = this.targetPointerX - this.playerX;
      if (Math.abs(diff) < 0.7) {
        this.playerX = Math.max(minX, Math.min(maxX, this.targetPointerX));
        this.playerVx = 0;
        this.targetPointerX = null;
      } else {
        const slamBoost = this.slamActive ? 2.8 : 1.0;
        const glideSpeed = Math.min(Math.abs(diff) * 20 * slamBoost, maxMoveSpeedPctPerSec * 1.55 * slamBoost);
        this.playerVx = Math.sign(diff) * glideSpeed;
        this.facing = diff > 0 ? 1 : -1;
        this.playerX = Math.max(minX, Math.min(maxX, this.playerX + this.playerVx * dtSec));
      }
    } else {
      this.playerVx *= Math.pow(0.001, dtSec);
      if (Math.abs(this.playerVx) < 0.8) this.playerVx = 0;
      this.playerX = Math.max(minX, Math.min(maxX, this.playerX + this.playerVx * dtSec));
    }

    // Foot dust & Fever motion afterimages
    if (Math.abs(this.playerVx) > 22 && this.elapsedMs - this.lastDustMs >= PARTICLE_CONFIG.dustIntervalMs) {
      this.lastDustMs = this.elapsedMs;
      this.emitBurst(this.playerX, metrics.playerFeetYPct, ['rgba(203, 213, 225, 0.75)'], 2, 'dust');
    }

    if (
      this.feverLevel >= 1 &&
      Math.abs(this.playerVx) > 26 &&
      this.elapsedMs - this.lastAfterimageMs >= 55
    ) {
      this.lastAfterimageMs = this.elapsedMs;
      if (this.afterimages.length >= 4) this.afterimages.shift();
      this.afterimages.push({
        x: this.playerX,
        y: metrics.playerFeetYPct,
        facing: this.facing,
        alpha: 0.32,
      });
    }

    // Advance blocks
    const slamSpeedBoost = this.slamActive ? 4.4 : 1.0;
    const hitTopY = metrics.playerHeadYPct + 0.5;
    const hitBottomY = metrics.playerFeetYPct + 1.5;

    let hitBlock: BlockEntity | null = null;
    let bestCenterDist = Infinity;

    for (let i = this.blocks.length - 1; i >= 0; i -= 1) {
      const b = this.blocks[i];
      b.y += b.speed * slamSpeedBoost * dtSec;

      const tileBounds = resolveAnswerTileBounds(b, metrics, viewportW);
      const verticalOverlap = tileBounds.bottomPct >= hitTopY && tileBounds.topPct <= hitBottomY;
      const horizontalOverlap =
        Math.abs(b.x - this.playerX) <= tileBounds.widthPct * 0.48 + metrics.playerHalfPct * 0.82;

      if (verticalOverlap && horizontalOverlap) {
        const dist = Math.abs(b.x - this.playerX);
        if (dist < bestCenterDist) {
          bestCenterDist = dist;
          hitBlock = b;
        }
      }

      if (b.y > 102) {
        this.blocks.splice(i, 1);
      }
    }

    // Resolve Catch Collision
    if (hitBlock) {
      const bx = hitBlock.x;
      const hitBounds = resolveAnswerTileBounds(hitBlock, metrics, viewportW);
      const by = hitBounds.topPct + hitBounds.heightPct * 0.5;

      if (hitBlock.isCorrect) {
        this.score += 1;
        this.correct += 1;
        this.attempts += 1;
        this.streak += 1;
        if (this.streak > this.bestStreak) this.bestStreak = this.streak;

        this.hitstopMs = INTERACTION_CONFIG.catchHitstopMs;
        this.trauma = Math.min(1, this.trauma + (this.feverLevel >= 2 ? 0.24 : 0.14));
        this.squashX = 1.16;
        this.squashY = 0.86;
        this.mood = 'happy';
        this.moodUntilMs = this.elapsedMs + INTERACTION_CONFIG.happyMoodMs;

        const burstPalette =
          this.feverLevel >= 2
            ? ['#FACC15', '#38BDF8', '#34D399', '#FFFFFF']
            : ['#34D399', '#38BDF8', '#FACC15'];
        this.emitBurst(
          bx,
          by,
          burstPalette,
          this.feverLevel >= 2 ? PARTICLE_CONFIG.feverBurstCount : PARTICLE_CONFIG.catchBurstCount,
          'shard',
        );
        this.bursts.push({
          x: bx,
          y: by,
          lifeMs: 280,
          maxLifeMs: 280,
          sizePx: this.feverLevel >= 2 ? 72 : 58,
        });

        const subtext =
          this.streak >= 15
            ? `UNSTOPPABLE ×${this.streak}`
            : this.streak >= 10
              ? `FEVER ×${this.streak}`
              : this.streak >= 5
                ? `FLOW ×${this.streak}`
                : this.streak >= 3
                  ? `NICE ×${this.streak}`
                  : undefined;

        this.popups.push({
          x: bx,
          y: Math.max(24, by - 3),
          vy: -15,
          text: '+1',
          subtext,
          color: this.feverLevel >= 2 ? '#FACC15' : '#34D399',
          lifeMs: 700,
          maxLifeMs: 700,
        });

        this.recordWaveMasteryOutcome(true);

        if (this.config.playMode === PlayMode.MISTAKE_DRILL && this.drillRemaining.length > 0) {
          this.drillRemaining.shift();
        }

        events.push({
          type: 'catch',
          streak: this.streak,
          score: this.score,
          feverLevel: this.feverLevel,
        });

        this.blocks = [];
        const spawned = this.spawnNextWave(viewportW, viewportH);
        if (!spawned) {
          this.flushMastery();
          events.push({ type: 'gameover', finalScore: this.score, reason: 'drill' });
        }
      } else {
        this.attempts += 1;
        this.streak = 0;
        this.hitstopMs = INTERACTION_CONFIG.hurtHitstopMs;
        this.trauma = Math.min(1, this.trauma + 0.6);
        this.squashX = 1.22;
        this.squashY = 0.8;
        this.mood = 'hurt';
        this.moodUntilMs = this.elapsedMs + INTERACTION_CONFIG.hurtMoodMs;

        const mistake: MistakeRecord = {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          subjectMode: this.config.subjectMode,
          questionText: hitBlock.questionText,
          correctAnswer: hitBlock.correctAnswer,
          selectedAnswer: hitBlock.value,
          timestamp: new Date().toISOString(),
          skillTag: this.currentQuestion?.skillTag,
        };

        this.recordWaveMasteryOutcome(false);

        this.emitBurst(bx, by, ['#FB7185', '#FACC15', '#FFFFFF'], PARTICLE_CONFIG.wrongBurstCount, 'shard');
        this.popups.push({
          x: bx,
          y: Math.max(24, by - 3),
          vy: -11,
          text: isTimed || this.config.playMode === PlayMode.MISTAKE_DRILL ? 'MISS' : '−1 ♥',
          color: '#FB7185',
          lifeMs: 740,
          maxLifeMs: 740,
        });

        if (this.config.playMode === PlayMode.MISTAKE_DRILL && this.drillRemaining.length > 1) {
          const failed = this.drillRemaining.shift()!;
          this.drillRemaining.push(failed);
        }

        events.push({ type: 'wrong', mistake });

        if (!isTimed && this.config.playMode !== PlayMode.MISTAKE_DRILL) {
          this.lives -= 1;
          if (this.lives <= 0) {
            this.ended = true;
            this.endReason = 'lives';
            this.blocks = [];
            this.flushMastery();
            events.push({ type: 'gameover', finalScore: this.score, reason: 'lives' });
            return events;
          }
        }

        this.blocks = [];
        this.spawnNextWave(viewportW, viewportH);
      }
      return events;
    }

    // Wave missed completely
    if (this.blocks.length === 0 && !this.ended) {
      this.attempts += 1;
      this.streak = 0;
      this.trauma = Math.min(1, this.trauma + 0.42);
      this.mood = 'miss';
      this.moodUntilMs = this.elapsedMs + INTERACTION_CONFIG.missMoodMs;

      const qText = this.currentQuestion?.text ?? '';
      const qAns = this.currentQuestion?.answer ?? '';
      const mistake: MistakeRecord = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        subjectMode: this.config.subjectMode,
        questionText: qText,
        correctAnswer: qAns,
        selectedAnswer: null,
        timestamp: new Date().toISOString(),
        skillTag: this.currentQuestion?.skillTag,
      };

      this.recordWaveMasteryOutcome(false);

      if (this.config.playMode === PlayMode.MISTAKE_DRILL && this.drillRemaining.length > 1) {
        const failed = this.drillRemaining.shift()!;
        this.drillRemaining.push(failed);
      }

      events.push({ type: 'miss', mistake });

      if (!isTimed && this.config.playMode !== PlayMode.MISTAKE_DRILL) {
        this.lives -= 1;
        if (this.lives <= 0) {
          this.ended = true;
          this.endReason = 'lives';
          this.flushMastery();
          events.push({ type: 'gameover', finalScore: this.score, reason: 'lives' });
          return events;
        }
      }

      this.spawnNextWave(viewportW, viewportH);
    }

    return events;
  }
}
