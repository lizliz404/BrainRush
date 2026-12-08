import { AvatarConfig, Difficulty, GameFeelTuning, GameTuning, NumberRangeMode, OperationFocus, WordDirectionMode, WordTuning } from '../../types';

export type CharacterId =
  | 'runner'
  | 'ninja'
  | 'skater'
  | 'robot'
  | 'astronaut'
  | 'scientist'
  | 'hero'
  | 'boss';

export interface CharacterDef {
  id: CharacterId;
  atlasIndex: number;
  label: { en: string; zh: string };
  avatar: AvatarConfig;
  tintBg: string;
  accent: string;
}

/**
 * All 8 flagship characters are unlocked immediately from minute zero.
 * AvatarConfig emoji keys are preserved so legacy localStorage selections load seamlessly.
 */
export const CHARACTER_ROSTER: readonly CharacterDef[] = [
  {
    id: 'runner',
    atlasIndex: 0,
    label: { en: 'Runner', zh: '冲刺' },
    avatar: { head: '😄', body: '🎽', legs: '👟' },
    tintBg: '#E6EEFF',
    accent: '#2457F5',
  },
  {
    id: 'ninja',
    atlasIndex: 1,
    label: { en: 'Ninja', zh: '忍者' },
    avatar: { head: '🥷', body: '🥋', legs: '🥾' },
    tintBg: '#EAE8F5',
    accent: '#E03E36',
  },
  {
    id: 'skater',
    atlasIndex: 2,
    label: { en: 'Skater', zh: '滑板' },
    avatar: { head: '😎', body: '🧥', legs: '🛹' },
    tintBg: '#FDECE0',
    accent: '#EA580C',
  },
  {
    id: 'robot',
    atlasIndex: 3,
    label: { en: 'Robot', zh: '机器' },
    avatar: { head: '🤖', body: '🔋', legs: '🦿' },
    tintBg: '#E2F4FB',
    accent: '#0284C7',
  },
  {
    id: 'astronaut',
    atlasIndex: 4,
    label: { en: 'Astro', zh: '宇航' },
    avatar: { head: '👩‍🚀', body: '🛰️', legs: '🥾' },
    tintBg: '#FEF4DC',
    accent: '#D97706',
  },
  {
    id: 'scientist',
    atlasIndex: 5,
    label: { en: 'Doc', zh: '博士' },
    avatar: { head: '🧠', body: '🥼', legs: '🧪' },
    tintBg: '#E3F6F2',
    accent: '#0D9488',
  },
  {
    id: 'hero',
    atlasIndex: 6,
    label: { en: 'Hero', zh: '英雄' },
    avatar: { head: '🦸', body: '⚡', legs: '🥾' },
    tintBg: '#E8ECFF',
    accent: '#2457F5',
  },
  {
    id: 'boss',
    atlasIndex: 7,
    label: { en: 'Boss', zh: '魔王' },
    avatar: { head: '😈', body: '🛡️', legs: '🔥' },
    tintBg: '#F3E8FF',
    accent: '#9333EA',
  },
] as const;

export const DEFAULT_AVATAR: AvatarConfig = CHARACTER_ROSTER[0].avatar;

export const resolveCharacter = (avatar: AvatarConfig): CharacterDef => {
  const byHead = CHARACTER_ROSTER.find((c) => c.avatar.head === avatar.head);
  if (byHead) return byHead;
  if (avatar.body === '⚡') return CHARACTER_ROSTER[6];
  return CHARACTER_ROSTER[0];
};

export const DIFFICULTY_CONFIG: Record<Difficulty, { lives: number; label: { en: string; zh: string } }> = {
  [Difficulty.EASY]: { lives: 4, label: { en: 'Easy', zh: '简单' } },
  [Difficulty.NORMAL]: { lives: 3, label: { en: 'Normal', zh: '普通' } },
  [Difficulty.HARD]: { lives: 2, label: { en: 'Hard', zh: '困难' } },
  [Difficulty.DEVIL]: { lives: 1, label: { en: 'Devil', zh: '地狱' } },
};

export const DEFAULT_TUNING: GameTuning = {
  operationFocus: OperationFocus.RANDOM,
  numberRange: NumberRangeMode.RANDOM,
  allowRemainder: false,
  allowNegative: false,
};

export const QUICK_60_MATH_TUNING: GameTuning = {
  operationFocus: OperationFocus.RANDOM,
  numberRange: NumberRangeMode.RANDOM,
  allowRemainder: false,
  allowNegative: false,
};

export const DEFAULT_WORD_TUNING: WordTuning = {
  allowCloze: false,
  directionMode: WordDirectionMode.MIXED,
};

export const DEFAULT_FEEL_TUNING: GameFeelTuning = {
  dropSpeed: 'normal',
  moveSpeed: 'normal',
  blockLoad: 'normal',
};

export const PARTICLE_CONFIG = {
  maxParticles: 50,
  catchBurstCount: 14,
  feverBurstCount: 20,
  wrongBurstCount: 10,
  dustIntervalMs: 95,
  minLifeMs: 260,
  maxLifeMs: 620,
} as const;

export const INTERACTION_CONFIG = {
  catchHitstopMs: 28,
  hurtHitstopMs: 56,
  happyMoodMs: 420,
  hurtMoodMs: 520,
  missMoodMs: 480,
  answerToastMs: 1350,
  pointerDirectSnapMs: 180,
} as const;

export const STUDIO_PALETTE = {
  paper: '#F6F2E9',
  track: '#EDE7DA',
  trackActive: '#E5ECFA',
  trackDivider: '#DDD5C5',
  ink: '#151821',
  muted: '#5C6370',
  primary: '#2457F5',
  primaryDeep: '#183EB5',
  amber: '#F09A1A',
  amberGlow: 'rgba(240, 154, 26, 0.22)',
  emerald: '#12A16B',
  coral: '#E03E36',
  tileFace: '#FFFFFF',
  tilePlinth: '#CFC6B6',
  tilePlinthActive: '#1A44C8',
} as const;

export const PEP_WORDS_URL = 'https://pep-words.lizliz.xyz';
