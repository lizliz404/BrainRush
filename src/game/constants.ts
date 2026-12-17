import {
  AvatarConfig,
  Difficulty,
  GameFeelTuning,
  GameTuning,
  NumberRangeMode,
  OperationFocus,
  WordDirectionMode,
  WordTuning,
} from '../../types';

declare const __WX_CN_RELEASE__: boolean | undefined;

export type CharacterId =
  | 'ninja'
  | 'runner'
  | 'hero'
  | 'skater'
  | 'astronaut'
  | 'scientist'
  | 'robot'
  | 'boss';

export interface CharacterDef {
  id: CharacterId;
  label: { en: string; zh: string };
  avatar: AvatarConfig;
  accent: string;
}

/**
 * 8 genuine multi-frame 2D pixel characters from Pixel Frog's CC0 1.0
 * Pixel Adventure 1 & 2 packs (260+ real animation frames packed into 16 KB lossless WebP).
 * Legacy AvatarConfig emoji keys are preserved so returning players keep their saved character.
 */
export const CHARACTER_ROSTER: readonly CharacterDef[] = [
  {
    id: 'ninja',
    label: { en: typeof __WX_CN_RELEASE__ !== 'undefined' && __WX_CN_RELEASE__ ? '' : 'Ninja Frog', zh: '忍者蛙' },
    avatar: { head: '🥷', body: '🥋', legs: '🥾' },
    accent: '#4ADE80',
  },
  {
    id: 'runner',
    label: { en: typeof __WX_CN_RELEASE__ !== 'undefined' && __WX_CN_RELEASE__ ? '' : 'Virtual Guy', zh: '赛博小子' },
    avatar: { head: '😄', body: '🎽', legs: '👟' },
    accent: '#38BDF8',
  },
  {
    id: 'hero',
    label: { en: typeof __WX_CN_RELEASE__ !== 'undefined' && __WX_CN_RELEASE__ ? '' : 'Mask Dude', zh: '面具侠' },
    avatar: { head: '🦸', body: '⚡', legs: '🥾' },
    accent: '#F59E0B',
  },
  {
    id: 'skater',
    label: { en: typeof __WX_CN_RELEASE__ !== 'undefined' && __WX_CN_RELEASE__ ? '' : 'Pink Man', zh: '粉红仔' },
    avatar: { head: '😎', body: '🧥', legs: '🛹' },
    accent: '#F472B6',
  },
  {
    id: 'astronaut',
    label: { en: typeof __WX_CN_RELEASE__ !== 'undefined' && __WX_CN_RELEASE__ ? '' : 'Turbo Chick', zh: '冲刺鸡' },
    avatar: { head: '👩‍🚀', body: '🛰️', legs: '🥾' },
    accent: '#FACC15',
  },
  {
    id: 'scientist',
    label: { en: typeof __WX_CN_RELEASE__ !== 'undefined' && __WX_CN_RELEASE__ ? '' : 'Shroomy', zh: '蘑菇仔' },
    avatar: { head: '🧠', body: '🥼', legs: '🧪' },
    accent: '#FB7185',
  },
  {
    id: 'robot',
    label: { en: typeof __WX_CN_RELEASE__ !== 'undefined' && __WX_CN_RELEASE__ ? '' : 'Hop Bunny', zh: '跳跳兔' },
    avatar: { head: '🤖', body: '🔋', legs: '🦿' },
    accent: '#E879F9',
  },
  {
    id: 'boss',
    label: { en: typeof __WX_CN_RELEASE__ !== 'undefined' && __WX_CN_RELEASE__ ? '' : 'Phantom', zh: '小幽灵' },
    avatar: { head: '😈', body: '🛡️', legs: '🔥' },
    accent: '#67E8F9',
  },
] as const;

export const DEFAULT_AVATAR: AvatarConfig = CHARACTER_ROSTER[0].avatar;

export const resolveCharacter = (avatar: AvatarConfig): CharacterDef => {
  const byHead = CHARACTER_ROSTER.find((c) => c.avatar.head === avatar.head);
  if (byHead) return byHead;
  if (avatar.body === '⚡') return CHARACTER_ROSTER[2];
  return CHARACTER_ROSTER[0];
};

export const getCharacterById = (id: string): CharacterDef =>
  CHARACTER_ROSTER.find((c) => c.id === id) ?? CHARACTER_ROSTER[0];

export const DIFFICULTY_CONFIG: Record<Difficulty, { lives: number; label: { en: string; zh: string } }> = {
  [Difficulty.EASY]: { lives: 4, label: { en: typeof __WX_CN_RELEASE__ !== 'undefined' && __WX_CN_RELEASE__ ? '' : 'Easy', zh: '简单' } },
  [Difficulty.NORMAL]: { lives: 3, label: { en: typeof __WX_CN_RELEASE__ !== 'undefined' && __WX_CN_RELEASE__ ? '' : 'Normal', zh: '普通' } },
  [Difficulty.HARD]: { lives: 2, label: { en: typeof __WX_CN_RELEASE__ !== 'undefined' && __WX_CN_RELEASE__ ? '' : 'Hard', zh: '困难' } },
  [Difficulty.DEVIL]: { lives: 1, label: { en: typeof __WX_CN_RELEASE__ !== 'undefined' && __WX_CN_RELEASE__ ? '' : 'Devil', zh: '地狱' } },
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
  catchBurstCount: 16,
  feverBurstCount: 22,
  wrongBurstCount: 10,
  dustIntervalMs: 85,
  minLifeMs: 240,
  maxLifeMs: 580,
} as const;

export const INTERACTION_CONFIG = {
  catchHitstopMs: 24,
  hurtHitstopMs: 54,
  happyMoodMs: 380,
  hurtMoodMs: 460,
  missMoodMs: 440,
  answerToastMs: 1350,
  pointerDirectSnapMs: 170,
} as const;

export const PEP_WORDS_URL = 'https://pep-words.lizliz.xyz';
