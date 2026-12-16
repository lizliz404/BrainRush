import type { GeneratedMathQuestion } from '@question-kit/math';
import { Difficulty, GameTuning, MathSkillTag, Question, WavePhase } from '../types';

export interface MathQuestionOptions {
  skillFocus?: MathSkillTag;
  wavePhase?: WavePhase;
}

export interface MathCoreEngine {
  l(q: GeneratedMathQuestion, w?: WavePhase): Question;
  g(s: number, d: Difficulty, t: GameTuning, r: () => number, e?: MathQuestionOptions): GeneratedMathQuestion;
  m(q: string, a: string, o?: number, r?: () => number): Question;
}

const BANDS: Record<Difficulty, readonly [number, number, number, number, number]> = {
  [Difficulty.EASY]: [1.2, 2.2, 2.4, 3.6, 30],
  [Difficulty.NORMAL]: [2.5, 3.5, 4.2, 5.6, 24],
  [Difficulty.HARD]: [4.8, 6.2, 6.4, 7.8, 18],
  [Difficulty.DEVIL]: [6.8, 8.6, 8.0, 9.8, 12],
};

export const isHardPlus = (d: Difficulty): boolean => d === Difficulty.HARD || d === Difficulty.DEVIL;
export const diffIdx = (d: Difficulty): number => (d === Difficulty.EASY ? 0 : d === Difficulty.NORMAL ? 1 : d === Difficulty.HARD ? 2 : 3);

export const getMathDifficultyShape = (score: number, d: Difficulty): { baseDifficulty: number; optionCount: number } => {
  const i = diffIdx(d);
  return { baseDifficulty: Math.min(Math.floor(score / [6, 4, 3, 2][i]!) + [0, 5, 11, 17][i]!, [5, 11, 17, 23][i]!), optionCount: i === 0 ? 3 : i === 1 ? 4 : 5 };
};

export const getTargetMathCostBand = (score: number, d: Difficulty): readonly [number, number] => {
  const [s0, s1, e0, e1, m] = BANDS[d], t = Math.max(0, Math.min(1, score / m)), lo = Math.round((s0 + (e0 - s0) * t) * 100) / 100;
  return [lo, Math.max(lo + 0.8, Math.round((s1 + (e1 - s1) * t) * 100) / 100)];
};

let activeCore: MathCoreEngine | null = null;
export const registerMathCore = (core: MathCoreEngine): void => { activeCore = core; };
export const getMathCore = (): MathCoreEngine => activeCore!;
