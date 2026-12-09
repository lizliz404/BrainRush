import {
  AvatarConfig,
  GameFeelTuning,
  GameTuning,
  MistakeRecord,
  SubjectMode,
  TimedRunRecord,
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

export function mergeMistakes(
  incoming: MistakeRecord[],
  existing: MistakeRecord[],
  limit = 60,
): MistakeRecord[] {
  const seen = new Set<string>();
  const out: MistakeRecord[] = [];
  for (const m of [...incoming, ...existing]) {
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
  const legacy = k.legacyBest ? Number.parseInt(st.getItem(k.legacyBest) || '0', 10) || 0 : 0;
  const bestMath = Number.parseInt(st.getItem(k.bestMath) || '', 10) || legacy;
  const bestWord = Number.parseInt(st.getItem(k.bestWord) || '0', 10) || 0;
  return {
    bestScores: { [SubjectMode.MATH]: bestMath, [SubjectMode.WORD]: bestWord },
    avatar: readJsonObj<AvatarConfig>(st.getItem(k.avatar), DEFAULT_AVATAR),
    tuning: readJsonObj<GameTuning>(st.getItem(k.tuning), DEFAULT_TUNING),
    wordTuning: readJsonObj<WordTuning>(st.getItem(k.wordTuning), DEFAULT_WORD_TUNING),
    feelTuning: readJsonObj<GameFeelTuning>(st.getItem(k.feelTuning), DEFAULT_FEEL_TUNING),
    mistakeBook: {
      [SubjectMode.MATH]: readJsonArr<MistakeRecord>(st.getItem(k.mistakesMath)),
      [SubjectMode.WORD]: readJsonArr<MistakeRecord>(st.getItem(k.mistakesWord)),
    },
    timedRunHistory: {
      [SubjectMode.MATH]: readJsonArr<TimedRunRecord>(st.getItem(k.timedRunsMath)),
      [SubjectMode.WORD]: readJsonArr<TimedRunRecord>(st.getItem(k.timedRunsWord)),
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
