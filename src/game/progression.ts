import { RivalChallenge, SubjectMode, WorldId } from '../../types';
import { CharacterId, CHARACTER_ROSTER } from './constants';
import { WORLD_ORDER } from './themes';

declare const __WX_CN_RELEASE__: boolean | undefined;

export interface PlayerProgress {
  totalSolved: number;
  totalMathSolved: number;
  totalWordSolved: number;
  bestSingleScore: number;
  bestStreak: number;
  completedTimedRuns: number;
  completedDailyDates: string[];
  dailyStreak: number;
  lastDailyDate: string | null;
  rivalsBeaten: number;
  selectedWorld: WorldId;
}

export interface UnlockStatus {
  unlocked: boolean;
  progress: number;
  target: number;
  requirement: { en: string; zh: string };
}

export interface RunRank {
  grade: 'S+' | 'S' | 'A' | 'B' | 'C';
  color: string;
  label: { en: string; zh: string };
  nextGrade: 'S+' | 'S' | 'A' | 'B' | null;
  gapToNext: number;
}

export const PROGRESS_STORAGE_KEY = 'brainRushProgress_v2';

export const DEFAULT_PROGRESS: PlayerProgress = {
  totalSolved: 0,
  totalMathSolved: 0,
  totalWordSolved: 0,
  bestSingleScore: 0,
  bestStreak: 0,
  completedTimedRuns: 0,
  completedDailyDates: [],
  dailyStreak: 0,
  lastDailyDate: null,
  rivalsBeaten: 0,
  selectedWorld: 'cosmic',
};

export interface KeyValueStorage {
  getItem: (key: string) => string | null | undefined;
  setItem: (key: string, value: string) => void;
}

export const loadPlayerProgress = (
  legacyBestScore = 0,
  storage?: KeyValueStorage | null,
): PlayerProgress => {
  try {
    const raw = storage ? storage.getItem(PROGRESS_STORAGE_KEY) : null;
    if (!raw) {
      return {
        ...DEFAULT_PROGRESS,
        bestSingleScore: Math.max(0, legacyBestScore),
        totalSolved: Math.max(0, legacyBestScore),
      };
    }
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return DEFAULT_PROGRESS;
    const world: WorldId = WORLD_ORDER.includes(parsed.selectedWorld) ? parsed.selectedWorld : 'cosmic';
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      bestSingleScore: Math.max(Number(parsed.bestSingleScore) || 0, legacyBestScore),
      totalSolved: Math.max(Number(parsed.totalSolved) || 0, legacyBestScore),
      completedDailyDates: Array.isArray(parsed.completedDailyDates) ? parsed.completedDailyDates : [],
      selectedWorld: world,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
};

export const savePlayerProgress = (
  progress: PlayerProgress,
  storage?: KeyValueStorage | null,
): void => {
  try {
    storage?.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // ignore storage errors
  }
};

export const getWorldUnlockStatus = (worldId: WorldId, p: PlayerProgress): UnlockStatus => {
  switch (worldId) {
    case 'cosmic':
      return { unlocked: true, progress: 1, target: 1, requirement: { en: typeof __WX_CN_RELEASE__ !== 'undefined' && __WX_CN_RELEASE__ ? '' : 'Starter world', zh: '默认解锁' } };
    case 'espresso':
      return { unlocked: true, progress: 1, target: 1, requirement: { en: typeof __WX_CN_RELEASE__ !== 'undefined' && __WX_CN_RELEASE__ ? '' : 'Starter world', zh: '默认解锁' } };
    case 'paper': {
      const target = 10;
      const prog = Math.min(target, p.totalSolved);
      return {
        unlocked: p.totalSolved >= target,
        progress: prog,
        target,
        requirement: { en: typeof __WX_CN_RELEASE__ !== 'undefined' && __WX_CN_RELEASE__ ? '' : 'Solve 10 questions', zh: '累计答对 10 题' },
      };
    }
    case 'neon': {
      const unlocked = p.bestStreak >= 8 || p.bestSingleScore >= 25;
      return {
        unlocked,
        progress: Math.min(8, p.bestStreak),
        target: 8,
        requirement: { en: typeof __WX_CN_RELEASE__ !== 'undefined' && __WX_CN_RELEASE__ ? '' : 'Reach 8× streak or 25 score', zh: '达成 8 连击或单局 25 分' },
      };
    }
  }
};

export const getCharacterUnlockStatus = (charId: CharacterId, p: PlayerProgress): UnlockStatus => {
  switch (charId) {
    case 'ninja':
      return { unlocked: true, progress: 1, target: 1, requirement: { en: typeof __WX_CN_RELEASE__ !== 'undefined' && __WX_CN_RELEASE__ ? '' : 'Starter hero', zh: '初始角色' } };
    case 'runner':
      return { unlocked: true, progress: 1, target: 1, requirement: { en: typeof __WX_CN_RELEASE__ !== 'undefined' && __WX_CN_RELEASE__ ? '' : 'Starter hero', zh: '初始角色' } };
    case 'hero': {
      const target = 5;
      return {
        unlocked: p.bestStreak >= target,
        progress: Math.min(target, p.bestStreak),
        target,
        requirement: { en: typeof __WX_CN_RELEASE__ !== 'undefined' && __WX_CN_RELEASE__ ? '' : 'Reach 5× streak', zh: '达成 5 连击' },
      };
    }
    case 'skater': {
      const target = 15;
      return {
        unlocked: p.totalSolved >= target,
        progress: Math.min(target, p.totalSolved),
        target,
        requirement: { en: typeof __WX_CN_RELEASE__ !== 'undefined' && __WX_CN_RELEASE__ ? '' : 'Solve 15 questions', zh: '累计答对 15 题' },
      };
    }
    case 'astronaut': {
      const target = 1;
      return {
        unlocked: p.completedTimedRuns >= target,
        progress: Math.min(target, p.completedTimedRuns),
        target,
        requirement: { en: typeof __WX_CN_RELEASE__ !== 'undefined' && __WX_CN_RELEASE__ ? '' : 'Finish a 60s Sprint', zh: '完成 1 局 60 秒冲刺' },
      };
    }
    case 'scientist': {
      const target = 5;
      return {
        unlocked: p.totalWordSolved >= target,
        progress: Math.min(target, p.totalWordSolved),
        target,
        requirement: { en: typeof __WX_CN_RELEASE__ !== 'undefined' && __WX_CN_RELEASE__ ? '' : 'Solve 5 Word Sprint questions', zh: '单词模式答对 5 题' },
      };
    }
    case 'robot': {
      const target = 10;
      return {
        unlocked: p.bestStreak >= target,
        progress: Math.min(target, p.bestStreak),
        target,
        requirement: { en: typeof __WX_CN_RELEASE__ !== 'undefined' && __WX_CN_RELEASE__ ? '' : 'Trigger 10× FEVER', zh: '触发 10 连击狂热' },
      };
    }
    case 'boss': {
      const unlocked = p.completedDailyDates.length >= 1 || p.rivalsBeaten >= 1;
      return {
        unlocked,
        progress: unlocked ? 1 : 0,
        target: 1,
        requirement: { en: typeof __WX_CN_RELEASE__ !== 'undefined' && __WX_CN_RELEASE__ ? '' : 'Finish Daily 60s or beat a rival', zh: '完成每日挑战或击败好友' },
      };
    }
  }
};

const isConsecutiveDay = (prevDate: string | null, today: string): boolean => {
  if (!prevDate) return false;
  const a = new Date(`${prevDate}T00:00:00Z`).getTime();
  const b = new Date(`${today}T00:00:00Z`).getTime();
  return Math.round((b - a) / 86400000) === 1;
};

export interface RunOutcomeMeta {
  subjectMode: SubjectMode;
  solved: number;
  bestStreak: number;
  isTimed: boolean;
  dailyDate?: string;
  beatRival?: boolean;
}

export const applyRunToProgress = (
  prev: PlayerProgress,
  outcome: RunOutcomeMeta,
): {
  next: PlayerProgress;
  unlockedWorlds: WorldId[];
  unlockedChars: CharacterId[];
} => {
  const next: PlayerProgress = {
    ...prev,
    totalSolved: prev.totalSolved + outcome.solved,
    totalMathSolved:
      prev.totalMathSolved + (outcome.subjectMode === SubjectMode.MATH ? outcome.solved : 0),
    totalWordSolved:
      prev.totalWordSolved + (outcome.subjectMode === SubjectMode.WORD ? outcome.solved : 0),
    bestSingleScore: Math.max(prev.bestSingleScore, outcome.solved),
    bestStreak: Math.max(prev.bestStreak, outcome.bestStreak),
    completedTimedRuns: prev.completedTimedRuns + (outcome.isTimed && outcome.solved > 0 ? 1 : 0),
    rivalsBeaten: prev.rivalsBeaten + (outcome.beatRival ? 1 : 0),
    completedDailyDates: [...prev.completedDailyDates],
  };

  if (outcome.dailyDate && outcome.solved > 0) {
    if (!next.completedDailyDates.includes(outcome.dailyDate)) {
      next.completedDailyDates.push(outcome.dailyDate);
      if (prev.lastDailyDate === outcome.dailyDate) {
        next.dailyStreak = Math.max(1, prev.dailyStreak);
      } else if (isConsecutiveDay(prev.lastDailyDate, outcome.dailyDate)) {
        next.dailyStreak = prev.dailyStreak + 1;
      } else {
        next.dailyStreak = 1;
      }
      next.lastDailyDate = outcome.dailyDate;
    }
  }

  const unlockedWorlds = WORLD_ORDER.filter(
    (w) => !getWorldUnlockStatus(w, prev).unlocked && getWorldUnlockStatus(w, next).unlocked,
  );
  const unlockedChars = CHARACTER_ROSTER.map((c) => c.id).filter(
    (cid) => !getCharacterUnlockStatus(cid, prev).unlocked && getCharacterUnlockStatus(cid, next).unlocked,
  );

  return { next, unlockedWorlds, unlockedChars };
};

/**
 * Deterministic Daily Issue # (inspired by Ant Pixel Puzzle's "每日一关 · 第 N 期").
 * Epoch: 2026-11-01 = Issue #1.
 */
export const getDailyIssueNumber = (dateStr: string): number => {
  const epochMs = Date.UTC(2026, 10, 1); // 2026-11-01
  const parts = dateStr.split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => !Number.isFinite(n))) return 1;
  const curMs = Date.UTC(parts[0], parts[1] - 1, parts[2]);
  return Math.max(1, Math.floor((curMs - epochMs) / 86400000) + 1);
};

export const computeRunRank = (score: number, accuracy: number): RunRank => {
  if (score >= 40 && accuracy >= 88) {
    return {
      grade: 'S+',
      color: '#FACC15',
      label: { en: typeof __WX_CN_RELEASE__ !== 'undefined' && __WX_CN_RELEASE__ ? '' : 'GRANDMASTER', zh: '超神手速' },
      nextGrade: null,
      gapToNext: 0,
    };
  }
  if (score >= 30) {
    return {
      grade: 'S',
      color: '#38BDF8',
      label: { en: typeof __WX_CN_RELEASE__ !== 'undefined' && __WX_CN_RELEASE__ ? '' : 'SPEED DEMON', zh: '闪电大脑' },
      nextGrade: 'S+',
      gapToNext: Math.max(1, 40 - score),
    };
  }
  if (score >= 20) {
    return {
      grade: 'A',
      color: '#34D399',
      label: { en: typeof __WX_CN_RELEASE__ !== 'undefined' && __WX_CN_RELEASE__ ? '' : 'SHARP RUNNER', zh: '极速新星' },
      nextGrade: 'S',
      gapToNext: 30 - score,
    };
  }
  if (score >= 10) {
    return {
      grade: 'B',
      color: '#A78BFA',
      label: { en: typeof __WX_CN_RELEASE__ !== 'undefined' && __WX_CN_RELEASE__ ? '' : 'WARMING UP', zh: '渐入佳境' },
      nextGrade: 'A',
      gapToNext: 20 - score,
    };
  }
  return {
    grade: 'C',
    color: '#94A3B8',
    label: { en: typeof __WX_CN_RELEASE__ !== 'undefined' && __WX_CN_RELEASE__ ? '' : 'FIRST SPRINT', zh: '热身起步' },
    nextGrade: 'B',
    gapToNext: Math.max(1, 10 - score),
  };
};

const VALID_CHAR_IDS = new Set<string>(CHARACTER_ROSTER.map((c) => c.id));

/**
 * Zero-backend viral Friend Challenge URL codec (`?ch=1.m.<seed>.<score>.<acc>.<charId>`).
 * Both players face the exact same deterministic question sequence!
 */
export const encodeChallengeParam = (ch: RivalChallenge): string => {
  const sub = ch.subjectMode === SubjectMode.WORD ? 'w' : 'm';
  const safeSeed = ch.seed.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 24) || 'daily';
  const score = Math.max(1, Math.min(999, Math.round(ch.targetScore)));
  const acc = Math.max(0, Math.min(100, Math.round(ch.targetAccuracy)));
  const cid = VALID_CHAR_IDS.has(ch.rivalCharId) ? ch.rivalCharId : 'ninja';
  return `1.${sub}.${safeSeed}.${score}.${acc}.${cid}`;
};

export const parseChallengeParam = (raw: string | null | undefined): RivalChallenge | null => {
  if (!raw || typeof raw !== 'string') return null;
  const parts = raw.trim().split('.');
  if (parts.length !== 6 || parts[0] !== '1') return null;
  const [, sub, seed, scoreStr, accStr, cid] = parts;
  if (sub !== 'm' && sub !== 'w') return null;
  if (!/^[a-zA-Z0-9_-]{2,24}$/.test(seed)) return null;
  const targetScore = Number.parseInt(scoreStr, 10);
  const targetAccuracy = Number.parseInt(accStr, 10);
  if (!Number.isFinite(targetScore) || targetScore < 1 || targetScore > 999) return null;
  if (!Number.isFinite(targetAccuracy) || targetAccuracy < 0 || targetAccuracy > 100) return null;
  return {
    subjectMode: sub === 'w' ? SubjectMode.WORD : SubjectMode.MATH,
    seed,
    targetScore,
    targetAccuracy,
    rivalCharId: VALID_CHAR_IDS.has(cid) ? cid : 'ninja',
  };
};
