import {
  Difficulty,
  GameTuning,
  MathSkillTag,
  NumberRangeMode,
  OperationFocus,
  SkillTag,
  SubjectMode,
  WavePhase,
  WordDirectionMode,
  WordSkillTag,
  WordTuning,
} from '../../types';
import {
  inferMathSkillTag as coreInferMathSkillTag,
  inferMathSkillTags as coreInferMathSkillTags,
  isMathSkillCompatibleWithTuning as coreIsMathSkillCompatibleWithTuning,
  resolveCompatibleMathSkill as coreResolveCompatibleMathSkill,
} from '../../services/question-engine/math-skills';
import type { KeyValueStorage } from './progression';

export const MASTERY_STORAGE_KEY = 'brainRushMastery_v1';
export const MAX_STORED_ITEMS = 100;

export const MATH_SKILL_TAGS: readonly MathSkillTag[] = [
  'op:add_sub',
  'op:mul_div',
  'skill:carry',
  'skill:borrow',
  'skill:complement100',
  'skill:table_6_9',
  'skill:remainder',
  'skill:signed',
] as const;

export const WORD_SKILL_TAGS: readonly WordSkillTag[] = [
  'word:en2zh',
  'word:zh2en',
  'word:level_primary',
  'word:level_middle',
] as const;

export const ALL_SKILL_TAGS: readonly SkillTag[] = [...MATH_SKILL_TAGS, ...WORD_SKILL_TAGS] as const;

const MATH_SKILL_SET = new Set<string>(MATH_SKILL_TAGS);
const WORD_SKILL_SET = new Set<string>(WORD_SKILL_TAGS);

export const PACING_ARC_BANDS: Record<
  WavePhase,
  { minWave: number; maxWave: number; speedMultiplier: number; label: string }
> = {
  'warm-up': { minWave: 0, maxWave: 2, speedMultiplier: 0.92, label: 'Warm-Up' },
  ramp: { minWave: 3, maxWave: 8, speedMultiplier: 1.0, label: 'Ramp' },
  'pattern-spike': { minWave: 9, maxWave: 14, speedMultiplier: 1.04, label: 'Pattern Spike' },
  'review-clutch': { minWave: 15, maxWave: Infinity, speedMultiplier: 1.08, label: 'Review / Clutch' },
};

const INITIAL_HALF_LIFE_MS = 120_000;
const MIN_HALF_LIFE_MS = 30_000;
const MAX_INTERVAL_MS = 14 * 86_400_000;
const MISS_REQUEUE_MS = 15_000;

export interface MasteryEntry {
  hits: number;
  misses: number;
  streak: number;
  ease: number;
  intervalMs: number;
  halfLifeMs: number;
  lastSeenMs: number;
  dueAtMs: number;
  lastOutcome: 'hit' | 'miss';
}

export interface ItemMasteryEntry extends MasteryEntry {
  key: string;
  subjectMode: SubjectMode;
  questionText: string;
  correctAnswer: string;
  skillTag: SkillTag;
}

export interface MasteryState {
  version: 1;
  skills: Record<string, MasteryEntry>;
  items: Record<string, ItemMasteryEntry>;
}

export interface WavePacingPlan {
  waveIndex: number;
  phase: WavePhase;
  speedMultiplier: number;
  targetMathSkill: MathSkillTag;
  targetWordDirection: 'en2zh' | 'zh2en' | 'mixed';
  wordDifficultyBias: 'primary' | 'middle' | 'auto';
  weaknessInjected: boolean;
  injectedSource: 'none' | 'skill' | 'item';
  dueItem?: ItemMasteryEntry;
  familyLabel: string;
}

const clamp = (value: number, min: number, max: number): number => Math.max(min, Math.min(max, value));

export const createMemoryStorage = (): KeyValueStorage => {
  const map = new Map<string, string>();
  return {
    getItem: (key: string) => map.get(key) ?? null,
    setItem: (key: string, value: string) => {
      map.set(key, value);
    },
  };
};

export const createEmptyMasteryState = (): MasteryState => ({
  version: 1,
  skills: {},
  items: {},
});

const sanitizeEntry = (raw: unknown): MasteryEntry | null => {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  const hits = Number(r.hits);
  const misses = Number(r.misses);
  const streak = Number(r.streak);
  const ease = Number(r.ease);
  const intervalMs = Number(r.intervalMs);
  const halfLifeMs = Number(r.halfLifeMs);
  const lastSeenMs = Number(r.lastSeenMs);
  const dueAtMs = Number(r.dueAtMs);
  if (
    !Number.isFinite(hits) ||
    !Number.isFinite(misses) ||
    !Number.isFinite(streak) ||
    !Number.isFinite(ease) ||
    !Number.isFinite(intervalMs) ||
    !Number.isFinite(halfLifeMs) ||
    !Number.isFinite(lastSeenMs) ||
    !Number.isFinite(dueAtMs)
  ) {
    return null;
  }
  return {
    hits: Math.max(0, Math.round(hits)),
    misses: Math.max(0, Math.round(misses)),
    streak: Math.max(0, Math.round(streak)),
    ease: clamp(ease, 1.3, 3.0),
    intervalMs: Math.max(MISS_REQUEUE_MS, Math.round(intervalMs)),
    halfLifeMs: Math.max(MIN_HALF_LIFE_MS, Math.round(halfLifeMs)),
    lastSeenMs: Math.max(0, Math.round(lastSeenMs)),
    dueAtMs: Math.max(0, Math.round(dueAtMs)),
    lastOutcome: r.lastOutcome === 'miss' ? 'miss' : 'hit',
  };
};

export const loadMasteryState = (storage?: KeyValueStorage | null): MasteryState => {
  try {
    const raw = storage ? storage.getItem(MASTERY_STORAGE_KEY) : null;
    if (!raw) return createEmptyMasteryState();
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    if (!parsed || typeof parsed !== 'object') return createEmptyMasteryState();

    const skills: Record<string, MasteryEntry> = {};
    if (parsed.skills && typeof parsed.skills === 'object') {
      for (const [k, v] of Object.entries(parsed.skills as Record<string, unknown>)) {
        if (!MATH_SKILL_SET.has(k) && !WORD_SKILL_SET.has(k)) continue;
        const clean = sanitizeEntry(v);
        if (clean) skills[k] = clean;
      }
    }

    const items: Record<string, ItemMasteryEntry> = {};
    if (parsed.items && typeof parsed.items === 'object') {
      for (const [k, v] of Object.entries(parsed.items as Record<string, unknown>)) {
        if (!v || typeof v !== 'object') continue;
        const rec = v as Record<string, unknown>;
        const clean = sanitizeEntry(rec);
        if (!clean) continue;
        const subjectMode = rec.subjectMode === SubjectMode.WORD ? SubjectMode.WORD : SubjectMode.MATH;
        const questionText = typeof rec.questionText === 'string' ? rec.questionText : '';
        const correctAnswer = typeof rec.correctAnswer === 'string' ? rec.correctAnswer : '';
        const skillTag =
          typeof rec.skillTag === 'string' && (MATH_SKILL_SET.has(rec.skillTag) || WORD_SKILL_SET.has(rec.skillTag))
            ? (rec.skillTag as SkillTag)
            : subjectMode === SubjectMode.WORD
              ? 'word:en2zh'
              : 'op:add_sub';
        if (!questionText || !correctAnswer) continue;
        items[k] = {
          ...clean,
          key: k,
          subjectMode,
          questionText,
          correctAnswer,
          skillTag,
        };
      }
    }

    return { version: 1, skills, items };
  } catch {
    return createEmptyMasteryState();
  }
};

export const saveMasteryState = (state: MasteryState, storage?: KeyValueStorage | null): void => {
  try {
    storage?.setItem(MASTERY_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota errors
  }
};

export const canonicalItemKey = (subjectMode: SubjectMode, questionText: string): string => {
  const normalized = questionText.replace(/\s+/g, ' ').trim().toLowerCase();
  return `${subjectMode}:${normalized}`;
};

export const getWavePhase = (waveIndex: number): WavePhase => {
  if (waveIndex <= PACING_ARC_BANDS['warm-up'].maxWave) return 'warm-up';
  if (waveIndex <= PACING_ARC_BANDS.ramp.maxWave) return 'ramp';
  if (waveIndex <= PACING_ARC_BANDS['pattern-spike'].maxWave) return 'pattern-spike';
  return 'review-clutch';
};

export const inferMathSkillTags = coreInferMathSkillTags;
export const inferMathSkillTag = coreInferMathSkillTag;

export const inferWordSkillTags = (
  _questionText: string,
  answer: string,
  difficulty: Difficulty,
): { primary: WordSkillTag; secondary: WordSkillTag[] } => {
  const answerIsChinese = /[\u4e00-\u9fff]/.test(answer);
  const directionTag: WordSkillTag = answerIsChinese ? 'word:en2zh' : 'word:zh2en';
  const levelTag: WordSkillTag =
    difficulty === Difficulty.HARD || difficulty === Difficulty.DEVIL ? 'word:level_middle' : 'word:level_primary';
  return { primary: directionTag, secondary: [levelTag] };
};

export const inferWordSkillTag = (questionText: string, answer: string, difficulty: Difficulty): WordSkillTag =>
  inferWordSkillTags(questionText, answer, difficulty).primary;

export const computeEntryDueScore = (entry: MasteryEntry, nowMs: number): number => {
  const elapsedMs = Math.max(0, nowMs - entry.lastSeenMs);
  const retention = Math.pow(2, -(elapsedMs / Math.max(MIN_HALF_LIFE_MS, entry.halfLifeMs)));
  const totalAttempts = entry.hits + entry.misses;
  const errorPressure = (entry.misses + (entry.lastOutcome === 'miss' ? 1 : 0)) / (totalAttempts + 1);

  let overdueMultiplier = 1;
  if (nowMs >= entry.dueAtMs) {
    const overdueRatio = (nowMs - entry.dueAtMs) / Math.max(MISS_REQUEUE_MS, entry.intervalMs);
    overdueMultiplier = 1 + Math.min(2.0, overdueRatio);
  } else {
    const span = Math.max(1, entry.dueAtMs - entry.lastSeenMs);
    const progress = clamp((nowMs - entry.lastSeenMs) / span, 0, 1);
    overdueMultiplier = 0.35 + 0.65 * progress;
  }

  return ((1 - retention) + 1.25 * errorPressure) * overdueMultiplier;
};

const updateEntrySm2Lite = (
  prev: MasteryEntry | undefined,
  correct: boolean,
  nowMs: number,
): MasteryEntry => {
  const base: MasteryEntry = prev ?? {
    hits: 0,
    misses: 0,
    streak: 0,
    ease: 2.5,
    intervalMs: 60_000,
    halfLifeMs: INITIAL_HALF_LIFE_MS,
    lastSeenMs: nowMs,
    dueAtMs: nowMs + 60_000,
    lastOutcome: 'hit',
  };

  if (correct) {
    const streak = base.streak + 1;
    const ease = clamp(base.ease + (streak >= 3 ? 0.1 : 0.04), 1.3, 3.0);
    const halfLifeMs = Math.min(
      MAX_INTERVAL_MS,
      Math.round(
        streak === 1
          ? Math.max(INITIAL_HALF_LIFE_MS, base.halfLifeMs * 1.5)
          : base.halfLifeMs * ease,
      ),
    );
    const intervalMs =
      streak === 1
        ? base.misses > 0
          ? 60_000
          : 180_000
        : streak === 2
          ? 600_000
          : Math.min(MAX_INTERVAL_MS, Math.round(base.intervalMs * ease));

    return {
      hits: base.hits + 1,
      misses: base.misses,
      streak,
      ease,
      intervalMs,
      halfLifeMs,
      lastSeenMs: nowMs,
      dueAtMs: nowMs + intervalMs,
      lastOutcome: 'hit',
    };
  }

  const ease = clamp(base.ease - 0.25, 1.3, 3.0);
  const halfLifeMs = Math.max(MIN_HALF_LIFE_MS, Math.round(base.halfLifeMs * 0.4));
  const intervalMs = MISS_REQUEUE_MS;

  return {
    hits: base.hits,
    misses: base.misses + 1,
    streak: 0,
    ease,
    intervalMs,
    halfLifeMs,
    lastSeenMs: nowMs,
    dueAtMs: nowMs + intervalMs,
    lastOutcome: 'miss',
  };
};

export interface RecordMasteryInput {
  subjectMode: SubjectMode;
  questionText: string;
  correctAnswer: string;
  correct: boolean;
  skillTag?: SkillTag;
  secondaryTags?: SkillTag[];
  nowMs?: number;
}

export const recordMasteryOutcome = (state: MasteryState, input: RecordMasteryInput): MasteryState => {
  const nowMs = input.nowMs ?? Date.now();
  const inferred =
    input.subjectMode === SubjectMode.WORD
      ? inferWordSkillTags(input.questionText, input.correctAnswer, Difficulty.NORMAL)
      : inferMathSkillTags(input.questionText, input.correctAnswer);

  const primaryTag: SkillTag = input.skillTag ?? inferred.primary;
  const tagSet = new Set<SkillTag>([primaryTag, ...(input.secondaryTags ?? inferred.secondary)]);

  const nextSkills: Record<string, MasteryEntry> = { ...state.skills };
  for (const tag of tagSet) {
    nextSkills[tag] = updateEntrySm2Lite(nextSkills[tag], input.correct, nowMs);
  }

  const nextItems: Record<string, ItemMasteryEntry> = { ...state.items };
  const itemKey = canonicalItemKey(input.subjectMode, input.questionText);
  if (input.questionText.trim() && input.correctAnswer.trim()) {
    const prevItem = nextItems[itemKey];
    const updatedItem = updateEntrySm2Lite(prevItem, input.correct, nowMs);
    nextItems[itemKey] = {
      ...updatedItem,
      key: itemKey,
      subjectMode: input.subjectMode,
      questionText: input.questionText,
      correctAnswer: input.correctAnswer,
      skillTag: primaryTag,
    };
  }

  const itemKeys = Object.keys(nextItems);
  if (itemKeys.length > MAX_STORED_ITEMS) {
    itemKeys.sort((a, b) => {
      const ea = nextItems[a];
      const eb = nextItems[b];
      const scoreA = (ea.misses > 0 ? 10 : 0) + computeEntryDueScore(ea, nowMs);
      const scoreB = (eb.misses > 0 ? 10 : 0) + computeEntryDueScore(eb, nowMs);
      if (scoreA !== scoreB) return scoreA - scoreB;
      return ea.lastSeenMs - eb.lastSeenMs;
    });
    const excess = itemKeys.length - MAX_STORED_ITEMS;
    for (let i = 0; i < excess; i += 1) {
      delete nextItems[itemKeys[i]];
    }
  }

  return {
    version: 1,
    skills: nextSkills,
    items: nextItems,
  };
};

export const isMathSkillCompatibleWithTuning = coreIsMathSkillCompatibleWithTuning;
export const resolveCompatibleMathSkill = coreResolveCompatibleMathSkill;

export const isItemCompatibleWithTuning = (
  item: ItemMasteryEntry,
  tuning?: GameTuning,
  wordTuning?: WordTuning,
): boolean => {
  if (item.subjectMode === SubjectMode.WORD) {
    if (!wordTuning) return true;
    const isEnToZh = /[\u4e00-\u9fff]/.test(item.correctAnswer);
    if (wordTuning.directionMode === WordDirectionMode.EN_TO_ZH) return isEnToZh;
    if (wordTuning.directionMode === WordDirectionMode.ZH_TO_EN) return !isEnToZh;
    return true;
  }

  if (!tuning) return true;
  if ((item.skillTag === 'skill:remainder' || item.correctAnswer.includes('……')) && !tuning.allowRemainder) {
    return false;
  }
  const numericAnswer = Number.parseInt(item.correctAnswer, 10);
  if ((item.skillTag === 'skill:signed' || (Number.isFinite(numericAnswer) && numericAnswer < 0)) && !tuning.allowNegative) {
    return false;
  }
  const match = item.questionText.match(/^\s*(-?\d+)\s*([+\-×÷])\s*(-?\d+)/);
  if (!match) return false;
  const a = Number.parseInt(match[1], 10);
  const op = match[2];
  const b = Number.parseInt(match[3], 10);

  if (tuning.operationFocus === OperationFocus.ADD_SUB && (op === '×' || op === '÷')) return false;
  if (tuning.operationFocus === OperationFocus.MUL_DIV && (op === '+' || op === '-')) return false;

  if (tuning.numberRange === NumberRangeMode.WITHIN_10 && (a > 10 || b > 10)) return false;
  if (tuning.numberRange === NumberRangeMode.WITHIN_20 && (a > 20 || b > 20)) return false;
  if (tuning.numberRange === NumberRangeMode.ABOVE_50 && a < 50 && b < 50 && numericAnswer < 50) return false;

  return true;
};

export interface DueWeaknessResult {
  tag: SkillTag;
  entry: MasteryEntry;
  dueScore: number;
}

export const getTopDueWeaknesses = (
  state: MasteryState,
  opts: {
    subjectMode: SubjectMode;
    nowMs?: number;
    limit?: number;
    tuning?: GameTuning;
    wordTuning?: WordTuning;
    difficulty?: Difficulty;
  },
): DueWeaknessResult[] => {
  const nowMs = opts.nowMs ?? Date.now();
  const limit = opts.limit ?? 4;
  const validSet = opts.subjectMode === SubjectMode.WORD ? WORD_SKILL_SET : MATH_SKILL_SET;

  const list: DueWeaknessResult[] = [];
  for (const [tag, entry] of Object.entries(state.skills)) {
    if (!validSet.has(tag)) continue;
    if (entry.misses <= 0 && nowMs < entry.dueAtMs) continue;

    if (opts.subjectMode === SubjectMode.MATH && opts.tuning) {
      if (
        !isMathSkillCompatibleWithTuning(
          tag as MathSkillTag,
          opts.tuning,
          opts.difficulty ?? Difficulty.NORMAL,
          true,
        )
      ) {
        continue;
      }
    }
    if (opts.subjectMode === SubjectMode.WORD && opts.wordTuning) {
      if (opts.wordTuning.directionMode === WordDirectionMode.EN_TO_ZH && tag === 'word:zh2en') continue;
      if (opts.wordTuning.directionMode === WordDirectionMode.ZH_TO_EN && tag === 'word:en2zh') continue;
    }

    const dueScore = computeEntryDueScore(entry, nowMs);
    list.push({ tag: tag as SkillTag, entry, dueScore });
  }

  const tagSpecificity = (tag: string): number =>
    tag.startsWith('skill:') || tag === 'word:en2zh' || tag === 'word:zh2en' ? 1 : 0;

  list.sort((a, b) => {
    if (Math.abs(b.dueScore - a.dueScore) > 1e-9) return b.dueScore - a.dueScore;
    if (b.entry.misses !== a.entry.misses) return b.entry.misses - a.entry.misses;
    const specDiff = tagSpecificity(b.tag) - tagSpecificity(a.tag);
    if (specDiff !== 0) return specDiff;
    return a.tag.localeCompare(b.tag);
  });

  return list.slice(0, limit);
};

export interface DueItemResult {
  item: ItemMasteryEntry;
  dueScore: number;
}

export const getTopDueWeakItems = (
  state: MasteryState,
  opts: {
    subjectMode: SubjectMode;
    nowMs?: number;
    limit?: number;
    excludeKeys?: Set<string>;
    tuning?: GameTuning;
    wordTuning?: WordTuning;
  },
): DueItemResult[] => {
  const nowMs = opts.nowMs ?? Date.now();
  const limit = opts.limit ?? 5;
  const list: DueItemResult[] = [];

  for (const item of Object.values(state.items)) {
    if (item.subjectMode !== opts.subjectMode) continue;
    if (opts.excludeKeys?.has(item.key)) continue;
    if (item.misses <= 0 && item.lastOutcome !== 'miss') continue;
    if (!isItemCompatibleWithTuning(item, opts.tuning, opts.wordTuning)) continue;

    list.push({ item, dueScore: computeEntryDueScore(item, nowMs) });
  }

  list.sort((a, b) => {
    if (Math.abs(b.dueScore - a.dueScore) > 1e-9) return b.dueScore - a.dueScore;
    if (b.item.misses !== a.item.misses) return b.item.misses - a.item.misses;
    return a.item.key.localeCompare(b.item.key);
  });

  return list.slice(0, limit);
};

const MATH_ARC_SCRIPT: ReadonlyArray<{ skill: MathSkillTag; label: string }> = [
  // warm-up (0-2)
  { skill: 'op:add_sub', label: 'warmup-anchor' },
  { skill: 'op:add_sub', label: 'warmup-anchor' },
  { skill: 'skill:complement100', label: 'warmup-complement' },
  // ramp (3-8)
  { skill: 'skill:carry', label: 'ramp-carry' },
  { skill: 'skill:borrow', label: 'ramp-borrow' },
  { skill: 'op:mul_div', label: 'ramp-muldiv' },
  { skill: 'skill:complement100', label: 'ramp-complement' },
  { skill: 'op:mul_div', label: 'ramp-variety' },
  { skill: 'skill:borrow', label: 'ramp-step' },
  // pattern-spike (9-14)
  { skill: 'skill:complement100', label: 'spike-complement-100' },
  { skill: 'skill:complement100', label: 'spike-complement-100' },
  { skill: 'skill:table_6_9', label: 'spike-table-6-9' },
  { skill: 'skill:table_6_9', label: 'spike-table-6-9' },
  { skill: 'skill:carry', label: 'spike-carry-borrow' },
  { skill: 'skill:borrow', label: 'spike-carry-borrow' },
];

const MATH_CLUTCH_CYCLE: readonly MathSkillTag[] = [
  'skill:table_6_9',
  'skill:borrow',
  'skill:complement100',
  'op:mul_div',
  'skill:carry',
  'skill:table_6_9',
];

const WORD_ARC_SCRIPT: ReadonlyArray<{
  dir: 'en2zh' | 'zh2en' | 'mixed';
  bias: 'primary' | 'middle' | 'auto';
  label: string;
}> = [
  // warm-up (0-2)
  { dir: 'en2zh', bias: 'primary', label: 'warmup-word-en2zh' },
  { dir: 'en2zh', bias: 'primary', label: 'warmup-word-en2zh' },
  { dir: 'zh2en', bias: 'primary', label: 'warmup-word-zh2en' },
  // ramp (3-8)
  { dir: 'en2zh', bias: 'auto', label: 'ramp-word' },
  { dir: 'zh2en', bias: 'auto', label: 'ramp-word' },
  { dir: 'en2zh', bias: 'auto', label: 'ramp-word' },
  { dir: 'zh2en', bias: 'auto', label: 'ramp-word' },
  { dir: 'en2zh', bias: 'auto', label: 'ramp-word' },
  { dir: 'zh2en', bias: 'auto', label: 'ramp-word' },
  // pattern-spike (9-14)
  { dir: 'zh2en', bias: 'middle', label: 'spike-active-recall' },
  { dir: 'zh2en', bias: 'middle', label: 'spike-active-recall' },
  { dir: 'en2zh', bias: 'middle', label: 'spike-speed-decode' },
  { dir: 'en2zh', bias: 'middle', label: 'spike-speed-decode' },
  { dir: 'zh2en', bias: 'middle', label: 'spike-active-recall' },
  { dir: 'zh2en', bias: 'middle', label: 'spike-active-recall' },
];

const resolveWordDirection = (
  desired: 'en2zh' | 'zh2en' | 'mixed',
  wordTuning: WordTuning,
): 'en2zh' | 'zh2en' | 'mixed' => {
  if (wordTuning.directionMode === WordDirectionMode.EN_TO_ZH) return 'en2zh';
  if (wordTuning.directionMode === WordDirectionMode.ZH_TO_EN) return 'zh2en';
  return desired;
};

export interface WavePacingOptions {
  waveIndex: number;
  subjectMode: SubjectMode;
  difficulty: Difficulty;
  tuning: GameTuning;
  wordTuning: WordTuning;
  fairnessLocked: boolean;
  masteryState?: MasteryState;
  nowMs?: number;
  excludeItemKeys?: Set<string>;
}

export const getWavePacingPlan = (opts: WavePacingOptions): WavePacingPlan => {
  const { waveIndex, subjectMode, difficulty, tuning, wordTuning, fairnessLocked } = opts;
  const phase = getWavePhase(waveIndex);
  const speedMultiplier = PACING_ARC_BANDS[phase].speedMultiplier;

  // Baseline deterministic script (shared by seeded Daily/Rival & non-seeded runs)
  let rawMathSkill: MathSkillTag;
  let familyLabel: string;
  if (waveIndex < MATH_ARC_SCRIPT.length) {
    const slot = MATH_ARC_SCRIPT[waveIndex];
    rawMathSkill = slot.skill;
    familyLabel = slot.label;
    if (waveIndex === 7 && tuning.allowRemainder) rawMathSkill = 'skill:remainder';
    if (waveIndex === 8 && tuning.allowNegative) rawMathSkill = 'skill:signed';
    if (waveIndex === 12 && tuning.allowRemainder) rawMathSkill = 'skill:remainder';
    if (waveIndex === 14 && tuning.allowNegative) rawMathSkill = 'skill:signed';
  } else {
    const idx = (waveIndex - 15) % MATH_CLUTCH_CYCLE.length;
    rawMathSkill = MATH_CLUTCH_CYCLE[idx];
    if (idx === 3 && tuning.allowRemainder) rawMathSkill = 'skill:remainder';
    if (idx === 5 && tuning.allowNegative) rawMathSkill = 'skill:signed';
    familyLabel = 'clutch-composite';
  }

  let targetMathSkill = resolveCompatibleMathSkill(
    rawMathSkill,
    tuning,
    difficulty,
    phase === 'pattern-spike' || phase === 'review-clutch' || waveIndex >= 5,
  );

  let targetWordDirection: 'en2zh' | 'zh2en' | 'mixed';
  let wordDifficultyBias: 'primary' | 'middle' | 'auto';
  if (subjectMode === SubjectMode.WORD) {
    if (waveIndex < WORD_ARC_SCRIPT.length) {
      const slot = WORD_ARC_SCRIPT[waveIndex];
      targetWordDirection = resolveWordDirection(slot.dir, wordTuning);
      wordDifficultyBias = slot.bias;
      familyLabel = slot.label;
    } else {
      targetWordDirection = resolveWordDirection(waveIndex % 2 === 1 ? 'zh2en' : 'en2zh', wordTuning);
      wordDifficultyBias = 'middle';
      familyLabel = 'clutch-word-composite';
    }
  } else {
    targetWordDirection = resolveWordDirection('mixed', wordTuning);
    wordDifficultyBias = 'auto';
  }

  // Deterministic weakness injection hook (strictly disabled in Daily/Rival fairness-locked runs)
  if (!fairnessLocked && opts.masteryState) {
    const nowMs = opts.nowMs ?? Date.now();
    const minScoreThreshold =
      phase === 'warm-up'
        ? Infinity
        : phase === 'ramp'
          ? waveIndex === 5 || waveIndex === 8
            ? 0.45
            : Infinity
          : phase === 'pattern-spike'
            ? waveIndex === 12
              ? 0.65
              : Infinity
            : (waveIndex - 15) % 3 !== 2
              ? 0.05
              : Infinity;

    if (Number.isFinite(minScoreThreshold)) {
      const dueItems = getTopDueWeakItems(opts.masteryState, {
        subjectMode,
        nowMs,
        limit: 3,
        excludeKeys: opts.excludeItemKeys,
        tuning,
        wordTuning,
      });
      const dueSkills = getTopDueWeaknesses(opts.masteryState, {
        subjectMode,
        nowMs,
        limit: 3,
        tuning,
        wordTuning,
        difficulty,
      });

      const topItem = dueItems[0];
      const topSkill = dueSkills[0];

      const canUseItem =
        topItem &&
        topItem.dueScore >= minScoreThreshold &&
        (subjectMode === SubjectMode.WORD
          ? waveIndex % 2 === 1 || !topSkill
          : waveIndex % 2 === 0 && nowMs >= topItem.item.dueAtMs);

      if (canUseItem && topItem) {
        return {
          waveIndex,
          phase,
          speedMultiplier,
          targetMathSkill:
            subjectMode === SubjectMode.MATH && MATH_SKILL_SET.has(topItem.item.skillTag)
              ? (topItem.item.skillTag as MathSkillTag)
              : targetMathSkill,
          targetWordDirection:
            subjectMode === SubjectMode.WORD
              ? /[\u4e00-\u9fff]/.test(topItem.item.correctAnswer)
                ? 'en2zh'
                : 'zh2en'
              : targetWordDirection,
          wordDifficultyBias,
          weaknessInjected: true,
          injectedSource: 'item',
          dueItem: topItem.item,
          familyLabel: `${familyLabel}+weak-item`,
        };
      }

      if (topSkill && topSkill.dueScore >= minScoreThreshold) {
        if (subjectMode === SubjectMode.MATH) {
          targetMathSkill = resolveCompatibleMathSkill(
            topSkill.tag as MathSkillTag,
            tuning,
            difficulty,
            true,
          );
        } else {
          if (topSkill.tag === 'word:en2zh') targetWordDirection = resolveWordDirection('en2zh', wordTuning);
          else if (topSkill.tag === 'word:zh2en') targetWordDirection = resolveWordDirection('zh2en', wordTuning);
          else if (topSkill.tag === 'word:level_primary') wordDifficultyBias = 'primary';
          else if (topSkill.tag === 'word:level_middle') wordDifficultyBias = 'middle';
        }
        return {
          waveIndex,
          phase,
          speedMultiplier,
          targetMathSkill,
          targetWordDirection,
          wordDifficultyBias,
          weaknessInjected: true,
          injectedSource: 'skill',
          familyLabel: `${familyLabel}+weak-skill`,
        };
      }
    }
  }

  return {
    waveIndex,
    phase,
    speedMultiplier,
    targetMathSkill,
    targetWordDirection,
    wordDifficultyBias,
    weaknessInjected: false,
    injectedSource: 'none',
    familyLabel,
  };
};
