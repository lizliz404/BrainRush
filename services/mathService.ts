import type { GeneratedMathQuestion } from '@question-kit/math';
import { Difficulty, GameTuning, NumberRangeMode, OperationFocus, Question, WavePhase } from '../types';
import './mathCoreAuto';
import {
  getMathCore,
  getMathDifficultyShape,
  getTargetMathCostBand,
  type MathQuestionOptions,
} from './mathCoreBridge';

export { getMathDifficultyShape, getTargetMathCostBand, type MathQuestionOptions };

export const toLegacyMathQuestion = (q: GeneratedMathQuestion, wavePhase?: WavePhase): Question =>
  getMathCore().l(q, wavePhase);

export const generateCoreMathQuestion = (
  score: number,
  d: Difficulty = Difficulty.NORMAL,
  t: GameTuning = { operationFocus: OperationFocus.RANDOM, numberRange: NumberRangeMode.RANDOM, allowRemainder: false, allowNegative: false },
  rng: () => number = Math.random,
  extra?: MathQuestionOptions,
): GeneratedMathQuestion => getMathCore().g(score, d, t, rng, extra);

export const generateQuestion = (
  score: number,
  d: Difficulty = Difficulty.NORMAL,
  t: GameTuning = { operationFocus: OperationFocus.RANDOM, numberRange: NumberRangeMode.RANDOM, allowRemainder: false, allowNegative: false },
  rng: () => number = Math.random,
  extra?: MathQuestionOptions,
): Question => {
  const c = getMathCore();
  return c.l(c.g(score, d, t, rng, extra), extra ? extra.wavePhase : undefined);
};

export const generateMathDistractorsForMistake = (
  qText: string,
  ans: string,
  optCount = 4,
  rng: () => number = Math.random,
): Question => getMathCore().m(qText, ans, optCount, rng);
