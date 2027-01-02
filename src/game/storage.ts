import { AvatarConfig, GameFeelTuning, GameTuning, MistakeRecord, SubjectMode, TimedRunRecord, WordTuning } from '../../types';
import { DEFAULT_AVATAR, DEFAULT_FEEL_TUNING, DEFAULT_TUNING, DEFAULT_WORD_TUNING } from './constants';
import { loadPlayerProgress, PlayerProgress, PROGRESS_STORAGE_KEY, savePlayerProgress as saveProgressToStorage } from './progression';

export type Language = 'en' | 'zh';

export interface LocalDataSnapshot {
  highScores: Record<SubjectMode, number>;
  avatar: AvatarConfig;
  tuning: GameTuning;
  wordTuning: WordTuning;
  feelTuning: GameFeelTuning;
  mistakeBook: Record<SubjectMode, MistakeRecord[]>;
  timedRunHistory: Record<SubjectMode, TimedRunRecord[]>;
  progress: PlayerProgress;
  muted: boolean;
}

export const HIGH_SCORE_STORAGE_KEYS: Record<SubjectMode, string> = {
  [SubjectMode.MATH]: 'brainRushHighScore_MATH',
  [SubjectMode.WORD]: 'brainRushHighScore_WORD',
};

export const MISTAKE_STORAGE_KEYS: Record<SubjectMode, string> = {
  [SubjectMode.MATH]: 'brainRushMistakes_MATH',
  [SubjectMode.WORD]: 'brainRushMistakes_WORD',
};

export const TIMED_RUN_STORAGE_KEYS: Record<SubjectMode, string> = {
  [SubjectMode.MATH]: 'brainRushTimedRuns_MATH',
  [SubjectMode.WORD]: 'brainRushTimedRuns_WORD',
};

export const LEGACY_HIGH_SCORE_KEY = 'brainRushHighScore';
export const AVATAR_STORAGE_KEY = 'brainRushAvatar';
export const TUNING_STORAGE_KEY = 'brainRushTuning';
export const WORD_TUNING_STORAGE_KEY = 'brainRushWordTuning';
export const FEEL_TUNING_STORAGE_KEY = 'brainRushFeelTuning';
export const MUTED_STORAGE_KEY = 'brainRushMuted';
export const LANG_STORAGE_KEY = 'brainRushLang';

export const LOCAL_DATA_KEYS = [
  ...Object.values(HIGH_SCORE_STORAGE_KEYS),
  ...Object.values(MISTAKE_STORAGE_KEYS),
  ...Object.values(TIMED_RUN_STORAGE_KEYS),
  LEGACY_HIGH_SCORE_KEY,
  AVATAR_STORAGE_KEY,
  TUNING_STORAGE_KEY,
  WORD_TUNING_STORAGE_KEY,
  FEEL_TUNING_STORAGE_KEY,
  MUTED_STORAGE_KEY,
  PROGRESS_STORAGE_KEY,
];

// Opaque-origin iframes (sandbox without allow-same-origin) throw on merely
// accessing window.localStorage, so probe inside try/catch before exposing it.
const browserStorage = (() => {
  try {
    if (typeof localStorage === 'undefined' || !localStorage) return null;
    return {
      getItem: (k: string) => {
        try {
          return localStorage.getItem(k);
        } catch {
          return null;
        }
      },
      setItem: (k: string, v: string) => {
        try {
          localStorage.setItem(k, v);
        } catch {
          // ignore quota / security errors
        }
      },
    };
  } catch {
    return null;
  }
})();

export const saveBrowserProgress = (progress: PlayerProgress): void => {
  saveProgressToStorage(progress, browserStorage);
};

const readStoredInt = (key: string): number | null => {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const parsed = Number.parseInt(raw, 10);
    return Number.isFinite(parsed) ? parsed : null;
  } catch {
    return null;
  }
};

const parseJsonObject = <T extends object>(raw: string | null, fallback: T): T => {
  if (!raw) return fallback;
  try {
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
      ? { ...fallback, ...parsed }
      : fallback;
  } catch {
    return fallback;
  }
};

const parseJsonArray = <T,>(raw: string | null): T[] => {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
};

export const getMistakeKey = (mistake: MistakeRecord): string =>
  `${mistake.subjectMode}:${mistake.questionText}:${mistake.correctAnswer}`;

export const mergeMistakeRecords = (
  incoming: MistakeRecord[],
  existing: MistakeRecord[],
  limit = 60,
): MistakeRecord[] => {
  const seen = new Set<string>();
  const merged: MistakeRecord[] = [];
  for (const mistake of [...incoming, ...existing]) {
    const key = getMistakeKey(mistake);
    if (seen.has(key)) continue;
    seen.add(key);
    merged.push(mistake);
  }
  return merged.slice(0, limit);
};

export const loadInitialLanguage = (): Language => {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'en' || saved === 'zh') return saved;
    if (typeof navigator !== 'undefined' && navigator.language?.toLowerCase().startsWith('zh')) {
      return 'zh';
    }
  } catch {
    // ignore storage failures
  }
  return 'en';
};

export const loadLocalData = (): LocalDataSnapshot => {
  try {
    const legacy = readStoredInt(LEGACY_HIGH_SCORE_KEY) ?? 0;
    const mathBest = readStoredInt(HIGH_SCORE_STORAGE_KEYS[SubjectMode.MATH]) ?? legacy;
    const wordBest = readStoredInt(HIGH_SCORE_STORAGE_KEYS[SubjectMode.WORD]) ?? 0;
    const maxLegacyBest = Math.max(mathBest, wordBest);
    return {
      highScores: {
        [SubjectMode.MATH]: mathBest,
        [SubjectMode.WORD]: wordBest,
      },
      avatar: parseJsonObject(localStorage.getItem(AVATAR_STORAGE_KEY), DEFAULT_AVATAR),
      tuning: parseJsonObject(localStorage.getItem(TUNING_STORAGE_KEY), DEFAULT_TUNING),
      wordTuning: parseJsonObject(localStorage.getItem(WORD_TUNING_STORAGE_KEY), DEFAULT_WORD_TUNING),
      feelTuning: parseJsonObject(localStorage.getItem(FEEL_TUNING_STORAGE_KEY), DEFAULT_FEEL_TUNING),
      mistakeBook: {
        [SubjectMode.MATH]: parseJsonArray<MistakeRecord>(localStorage.getItem(MISTAKE_STORAGE_KEYS[SubjectMode.MATH])),
        [SubjectMode.WORD]: parseJsonArray<MistakeRecord>(localStorage.getItem(MISTAKE_STORAGE_KEYS[SubjectMode.WORD])),
      },
      timedRunHistory: {
        [SubjectMode.MATH]: parseJsonArray<TimedRunRecord>(localStorage.getItem(TIMED_RUN_STORAGE_KEYS[SubjectMode.MATH])),
        [SubjectMode.WORD]: parseJsonArray<TimedRunRecord>(localStorage.getItem(TIMED_RUN_STORAGE_KEYS[SubjectMode.WORD])),
      },
      progress: loadPlayerProgress(maxLegacyBest, browserStorage),
      muted: localStorage.getItem(MUTED_STORAGE_KEY) === '1',
    };
  } catch {
    return {
      highScores: { [SubjectMode.MATH]: 0, [SubjectMode.WORD]: 0 },
      avatar: DEFAULT_AVATAR,
      tuning: DEFAULT_TUNING,
      wordTuning: DEFAULT_WORD_TUNING,
      feelTuning: DEFAULT_FEEL_TUNING,
      mistakeBook: { [SubjectMode.MATH]: [], [SubjectMode.WORD]: [] },
      timedRunHistory: { [SubjectMode.MATH]: [], [SubjectMode.WORD]: [] },
      progress: loadPlayerProgress(0, null),
      muted: false,
    };
  }
};

export const saveLocalDataField = (key: string, value: string): void => {
  try {
    localStorage.setItem(key, value);
  } catch {
    // ignore quota errors
  }
};

export const clearStoredLocalData = (): void => {
  try {
    LOCAL_DATA_KEYS.forEach((key) => localStorage.removeItem(key));
  } catch {
    // ignore storage errors
  }
};

export const escapeCsvCell = (value: string): string => `"${value.replaceAll('"', '""')}"`;

export const downloadTextFile = (filename: string, content: string, mimeType: string): void => {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
};
