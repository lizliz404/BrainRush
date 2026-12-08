export enum GameState {
  MENU = 'MENU',
  PLAYING = 'PLAYING',
  PAUSED = 'PAUSED',
  GAME_OVER = 'GAME_OVER',
  CUSTOMIZE = 'CUSTOMIZE'
}

export enum PlayMode {
  CLASSIC = 'CLASSIC',
  QUICK_60 = 'QUICK_60',
  DAILY_60 = 'DAILY_60',
  MISTAKE_DRILL = 'MISTAKE_DRILL'
}

export enum SubjectMode {
  MATH = 'MATH',
  WORD = 'WORD'
}

export enum Difficulty {
  EASY = 'EASY',
  NORMAL = 'NORMAL',
  HARD = 'HARD',
  DEVIL = 'DEVIL'
}

export enum OperationFocus {
  RANDOM = 'RANDOM',
  ADD_SUB = 'ADD_SUB',
  MUL_DIV = 'MUL_DIV'
}

export enum NumberRangeMode {
  RANDOM = 'RANDOM',
  WITHIN_10 = 'WITHIN_10',
  WITHIN_20 = 'WITHIN_20',
  ABOVE_50 = 'ABOVE_50'
}

export enum WordDirectionMode {
  MIXED = 'MIXED',
  EN_TO_ZH = 'EN_TO_ZH',
  ZH_TO_EN = 'ZH_TO_EN'
}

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

export interface AvatarConfig {
  head: string;
  body: string;
  legs: string;
}

export interface Question {
  text: string;
  answer: string;
  options: string[]; // The values displayed on falling blocks
}

export interface MistakeRecord {
  id: string;
  subjectMode: SubjectMode;
  questionText: string;
  correctAnswer: string;
  selectedAnswer: string | null;
  timestamp: string;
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

export interface BlockEntity {
  id: string;
  waveId: string;
  questionText: string;
  correctAnswer: string;
  x: number; // Percentage 0-100
  y: number; // Percentage 0-100
  laneIndex: number;
  value: string;
  width: number; // Percentage
  height: number; // Percentage (relative to screen aspect)
  isCorrect: boolean;
}

export interface PlayerEntity {
  x: number; // Percentage 0-100 (center point)
  width: number; // Percentage
}

export interface GameFeelTuning {
  dropSpeed: 'slow' | 'normal' | 'fast';
  moveSpeed: 'slow' | 'normal' | 'fast';
  blockLoad: 'low' | 'normal' | 'high';
}
