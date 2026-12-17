import {
  AvatarConfig,
  GameFeelTuning,
  GameTuning,
  MistakeRecord,
  NumberRangeMode,
  OperationFocus,
  SubjectMode,
  TimedRunRecord,
  WordDirectionMode,
  WordTuning,
} from '../../types';
import {
  DEFAULT_AVATAR,
  DEFAULT_FEEL_TUNING,
  DEFAULT_TUNING,
  DEFAULT_WORD_TUNING,
} from '../game/constants';
import {
  DEFAULT_PROGRESS,
  loadPlayerProgress,
  PlayerProgress,
  savePlayerProgress,
} from '../game/progression';
import type { ShellDataExport, ShellPlatformAdapter, ShellViewState } from './types';

function readJsonObj<T extends object>(raw: string | null | undefined, fallback: T): T {
  if (!raw) return fallback;
  try {
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
      ? { ...fallback, ...parsed }
      : fallback;
  } catch {
    return fallback;
  }
}

function readJsonArr<T>(raw: string | null | undefined): T[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

const pick = <T>(val: unknown, valid: readonly T[], fallback: T): T =>
  valid.includes(val as T) ? (val as T) : fallback;
const str = (val: unknown, fallback: string): string => (typeof val === 'string' && val ? val : fallback);
const bool = (val: unknown, fallback: boolean): boolean => (typeof val === 'boolean' ? val : fallback);

const FEELS = ['slow', 'normal', 'fast'] as const;
const LOADS = ['low', 'normal', 'high'] as const;
const OPS = [OperationFocus.RANDOM, OperationFocus.ADD_SUB, OperationFocus.MUL_DIV] as const;
const RANGES = [NumberRangeMode.RANDOM, NumberRangeMode.WITHIN_10, NumberRangeMode.WITHIN_20, NumberRangeMode.ABOVE_50] as const;
const WDIRS = [WordDirectionMode.MIXED, WordDirectionMode.EN_TO_ZH, WordDirectionMode.ZH_TO_EN] as const;

const isSub = (v: unknown): v is SubjectMode => v === SubjectMode.MATH || v === SubjectMode.WORD;
const isValidMistake = (m: unknown): m is MistakeRecord => {
  const r = m as Partial<MistakeRecord> | null;
  return Boolean(r && typeof r === 'object' && isSub(r.subjectMode) && typeof r.questionText === 'string' && r.questionText && typeof r.correctAnswer === 'string' && r.correctAnswer);
};
const isValidTimedRun = (rec: unknown): rec is TimedRunRecord => {
  const r = rec as Partial<TimedRunRecord> | null;
  return Boolean(r && typeof r === 'object' && isSub(r.subjectMode) && typeof r.score === 'number' && Number.isFinite(r.score) && r.score >= 0);
};

export function mergeMistakes(
  incoming: MistakeRecord[],
  existing: MistakeRecord[],
  limit = 60,
): MistakeRecord[] {
  const seen = new Set<string>();
  const out: MistakeRecord[] = [];
  for (const m of [...incoming, ...existing]) {
    if (!isValidMistake(m)) continue;
    const k = `${m.subjectMode}:${m.questionText}:${m.correctAnswer}`;
    if (seen.has(k)) continue;
    seen.add(k);
    out.push(m);
  }
  return out.slice(0, limit);
}

export interface LoadedShellData {
  bestScores: Record<SubjectMode, number>;
  avatar: AvatarConfig;
  tuning: GameTuning;
  wordTuning: WordTuning;
  feelTuning: GameFeelTuning;
  mistakeBook: Record<SubjectMode, MistakeRecord[]>;
  timedRunHistory: Record<SubjectMode, TimedRunRecord[]>;
  progress: PlayerProgress;
  muted: boolean;
}

export function loadShellData(platform: ShellPlatformAdapter): LoadedShellData {
  const st = platform.storage;
  const k = platform.storageKeys;
  const legacy = k.legacyBest ? Math.max(0, Number.parseInt(st.getItem(k.legacyBest) || '0', 10) || 0) : 0;
  const bestMath = Math.max(0, Number.parseInt(st.getItem(k.bestMath) || '', 10) || legacy);
  const bestWord = Math.max(0, Number.parseInt(st.getItem(k.bestWord) || '0', 10) || 0);
  const av = readJsonObj<AvatarConfig>(st.getItem(k.avatar), DEFAULT_AVATAR);
  const tn = readJsonObj<GameTuning>(st.getItem(k.tuning), DEFAULT_TUNING);
  const wt = readJsonObj<WordTuning>(st.getItem(k.wordTuning), DEFAULT_WORD_TUNING);
  const ft = readJsonObj<GameFeelTuning>(st.getItem(k.feelTuning), DEFAULT_FEEL_TUNING);
  return {
    bestScores: { [SubjectMode.MATH]: bestMath, [SubjectMode.WORD]: bestWord },
    avatar: { head: str(av.head, DEFAULT_AVATAR.head), body: str(av.body, DEFAULT_AVATAR.body), legs: str(av.legs, DEFAULT_AVATAR.legs) },
    tuning: {
      operationFocus: pick(tn.operationFocus, OPS, DEFAULT_TUNING.operationFocus),
      numberRange: pick(tn.numberRange, RANGES, DEFAULT_TUNING.numberRange),
      allowRemainder: bool(tn.allowRemainder, DEFAULT_TUNING.allowRemainder),
      allowNegative: bool(tn.allowNegative, DEFAULT_TUNING.allowNegative),
    },
    wordTuning: { allowCloze: bool(wt.allowCloze, DEFAULT_WORD_TUNING.allowCloze), directionMode: pick(wt.directionMode, WDIRS, DEFAULT_WORD_TUNING.directionMode) },
    feelTuning: {
      dropSpeed: pick(ft.dropSpeed, FEELS, DEFAULT_FEEL_TUNING.dropSpeed),
      moveSpeed: pick(ft.moveSpeed, FEELS, DEFAULT_FEEL_TUNING.moveSpeed),
      blockLoad: pick(ft.blockLoad, LOADS, DEFAULT_FEEL_TUNING.blockLoad),
    },
    mistakeBook: {
      [SubjectMode.MATH]: readJsonArr<unknown>(st.getItem(k.mistakesMath)).filter(isValidMistake),
      [SubjectMode.WORD]: readJsonArr<unknown>(st.getItem(k.mistakesWord)).filter(isValidMistake),
    },
    timedRunHistory: {
      [SubjectMode.MATH]: readJsonArr<unknown>(st.getItem(k.timedRunsMath)).filter(isValidTimedRun),
      [SubjectMode.WORD]: readJsonArr<unknown>(st.getItem(k.timedRunsWord)).filter(isValidTimedRun),
    },
    progress: loadPlayerProgress(Math.max(bestMath, bestWord), st),
    muted: st.getItem(k.muted) === '1',
  };
}

export function buildDataExport(state: ShellViewState): ShellDataExport {
  return {
    exportedAt: new Date().toISOString(),
    bestScores: { ...state.bestScores },
    avatar: { ...state.avatar },
    tuning: { ...state.tuning },
    wordTuning: { ...state.wordTuning },
    feelTuning: { ...state.feelTuning },
    mistakeBook: {
      [SubjectMode.MATH]: [...state.mistakeBook[SubjectMode.MATH]],
      [SubjectMode.WORD]: [...state.mistakeBook[SubjectMode.WORD]],
    },
    timedRunHistory: {
      [SubjectMode.MATH]: [...state.timedRunHistory[SubjectMode.MATH]],
      [SubjectMode.WORD]: [...state.timedRunHistory[SubjectMode.WORD]],
    },
    progress: { ...state.progress, completedDailyDates: [...state.progress.completedDailyDates] },
  };
}

export function persistAllShellData(platform: ShellPlatformAdapter, state: ShellViewState): void {
  const st = platform.storage;
  const k = platform.storageKeys;
  st.setItem(k.bestMath, String(state.bestScores[SubjectMode.MATH]));
  st.setItem(k.bestWord, String(state.bestScores[SubjectMode.WORD]));
  st.setItem(k.avatar, JSON.stringify(state.avatar));
  st.setItem(k.tuning, JSON.stringify(state.tuning));
  st.setItem(k.wordTuning, JSON.stringify(state.wordTuning));
  st.setItem(k.feelTuning, JSON.stringify(state.feelTuning));
  st.setItem(k.mistakesMath, JSON.stringify(state.mistakeBook[SubjectMode.MATH]));
  st.setItem(k.mistakesWord, JSON.stringify(state.mistakeBook[SubjectMode.WORD]));
  st.setItem(k.timedRunsMath, JSON.stringify(state.timedRunHistory[SubjectMode.MATH]));
  st.setItem(k.timedRunsWord, JSON.stringify(state.timedRunHistory[SubjectMode.WORD]));
  savePlayerProgress(state.progress, st);
}

export function resetStateToDefaults(state: ShellViewState): void {
  state.bestScores = { [SubjectMode.MATH]: 0, [SubjectMode.WORD]: 0 };
  state.avatar = DEFAULT_AVATAR;
  state.tuning = DEFAULT_TUNING;
  state.wordTuning = DEFAULT_WORD_TUNING;
  state.feelTuning = DEFAULT_FEEL_TUNING;
  state.mistakeBook = { [SubjectMode.MATH]: [], [SubjectMode.WORD]: [] };
  state.timedRunHistory = { [SubjectMode.MATH]: [], [SubjectMode.WORD]: [] };
  state.progress = { ...DEFAULT_PROGRESS, completedDailyDates: [] };
}

export function restoreStateFromExport(state: ShellViewState, snap: ShellDataExport): void {
  state.bestScores = snap.bestScores;
  state.avatar = snap.avatar;
  state.tuning = snap.tuning;
  state.wordTuning = snap.wordTuning;
  state.feelTuning = snap.feelTuning;
  state.mistakeBook = snap.mistakeBook;
  state.timedRunHistory = snap.timedRunHistory;
  state.progress = snap.progress;
}
