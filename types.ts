import type { MathSkillTag as CoreMathSkillTag } from '@question-kit/math';

export enum GameState {
  MENU = 'MENU',
  PLAYING = 'PLAYING',
  PAUSED = 'PAUSED',
  GAME_OVER = 'GAME_OVER',
  CUSTOMIZE = 'CUSTOMIZE',
}

export enum PlayMode {
  CLASSIC = 'CLASSIC',
  QUICK_60 = 'QUICK_60',
  DAILY_60 = 'DAILY_60',
  MISTAKE_DRILL = 'MISTAKE_DRILL',
}

export enum SubjectMode {
  MATH = 'MATH',
  WORD = 'WORD',
}

export enum Difficulty {
  EASY = 'EASY',
  NORMAL = 'NORMAL',
  HARD = 'HARD',
  DEVIL = 'DEVIL',
}

export enum OperationFocus {
  RANDOM = 'RANDOM',
  ADD_SUB = 'ADD_SUB',
  MUL_DIV = 'MUL_DIV',
}

export enum NumberRangeMode {
  RANDOM = 'RANDOM',
  WITHIN_10 = 'WITHIN_10',
  WITHIN_20 = 'WITHIN_20',
  ABOVE_50 = 'ABOVE_50',
}

export enum WordDirectionMode {
  MIXED = 'MIXED',
  EN_TO_ZH = 'EN_TO_ZH',
  ZH_TO_EN = 'ZH_TO_EN',
}

export type DropSpeedSetting = 'slow' | 'normal' | 'fast';
export type MoveSpeedSetting = 'slow' | 'normal' | 'fast';
export type BlockLoadSetting = 'low' | 'normal' | 'high';
export type WorldId = 'cosmic' | 'espresso' | 'paper' | 'neon';

export type MathSkillTag = CoreMathSkillTag;

export type WordSkillTag =
  | 'word:en2zh'
  | 'word:zh2en'
  | 'word:level_primary'
  | 'word:level_middle';

export type SkillTag = MathSkillTag | WordSkillTag;

export type WavePhase = 'warm-up' | 'ramp' | 'pattern-spike' | 'review-clutch';

export interface GameTuning {
  operationFocus: OperationFocus;
  numberRange: NumberRangeMode;
  allowRemainder: boolean;
  allowNegative: boolean;
}

export interface WordTuning {
  allowCloze: boolean;
  directionMode: WordDirectionMode;
}

export interface GameFeelTuning {
  dropSpeed: DropSpeedSetting;
  moveSpeed: MoveSpeedSetting;
  blockLoad: BlockLoadSetting;
}

export interface AvatarConfig {
  head: string;
  body: string;
  legs: string;
}

export interface Question {
  text: string;
  answer: string;
  options: string[];
  skillTag?: SkillTag;
  wavePhase?: WavePhase;
  questionId?: string;
  cost?: number;
  kind?: string;
  gradeBand?: string;
  secondarySkills?: readonly string[];
}

export interface MistakeRecord {
  id: string;
  subjectMode: SubjectMode;
  questionText: string;
  correctAnswer: string;
  selectedAnswer: string | null;
  timestamp: string;
  skillTag?: SkillTag;
}

export interface TimedRunRecord {
  id: string;
  subjectMode: SubjectMode;
  score: number;
  accuracy: number;
  correct: number;
  attempts: number;
  bestStreak?: number;
  isDaily?: boolean;
  dailyDate?: string;
  timestamp: string;
}

export interface VocabItem {
  en: string;
  zh: string;
  difficulty: Difficulty;
}

export interface ClozeItem {
  sentence: string;
  answer: string;
  zhHint: string;
  distractors: string[];
  difficulty: Difficulty;
}

export interface AnswerContainerLayout {
  widthMode: 'compact' | 'wide';
  maxLines: 1 | 2 | 3;
}

export interface BlockEntity {
  id: string;
  waveId: number;
  questionText: string;
  correctAnswer: string;
  x: number; // Percentage 0-100
  y: number; // Percentage 0-100
  laneIndex: number;
  value: string;
  isCorrect: boolean;
  speed: number;
  tileLayout?: AnswerContainerLayout;
}

export interface PlayerEntity {
  x: number;
  width: number;
}

export interface RivalChallenge {
  subjectMode: SubjectMode;
  seed: string;
  targetScore: number;
  targetAccuracy: number;
  rivalCharId: string;
}
