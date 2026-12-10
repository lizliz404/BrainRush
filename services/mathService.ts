import {
  Difficulty,
  GameTuning,
  MathSkillTag,
  NumberRangeMode,
  OperationFocus,
  Question,
  WavePhase,
} from '../types';
import {
  formatMathIntegerAnswer,
  formatMathRemainderAnswer,
  generateMathQuestion,
} from './question-engine/math-generator';
import type { GeneratedMathQuestion } from './question-engine/math-model';
import { inferMathSkillTag } from './question-engine/math-skills';
import { shuffleArray } from '../utils/random';

export interface MathQuestionOptions {
  skillFocus?: MathSkillTag;
  wavePhase?: WavePhase;
}

type DifficultyShape = {
  baseDifficulty: number;
  optionCount: number;
};

const DIFFICULTY_SHAPES: Record<Difficulty, (score: number) => DifficultyShape> = {
  [Difficulty.EASY]: (score) => ({ baseDifficulty: Math.min(Math.floor(score / 8), 5), optionCount: 3 }),
  [Difficulty.NORMAL]: (score) => ({ baseDifficulty: Math.min(Math.floor(score / 5) + 1, 10), optionCount: 4 }),
  [Difficulty.HARD]: (score) => ({ baseDifficulty: Math.min(Math.floor(score / 3) + 5, 16), optionCount: 5 }),
  [Difficulty.DEVIL]: (score) => ({ baseDifficulty: Math.min(Math.floor(score / 2) + 9, 21), optionCount: 5 }),
};

const getRandomInt = (min: number, max: number, random: () => number): number =>
  Math.floor(random() * (max - min + 1)) + min;

export const getMathDifficultyShape = (score: number, difficultySetting: Difficulty): DifficultyShape =>
  DIFFICULTY_SHAPES[difficultySetting](score);

export const toLegacyMathQuestion = (question: GeneratedMathQuestion, wavePhase?: WavePhase): Question => {
  const correct = question.options.find((option) => option.id === question.correctOptionId);
  if (!correct) {
    throw new Error(`Generated math question ${question.id} has no correct option`);
  }
  return {
    text: question.prompt.text,
    answer: correct.text,
    options: question.options.map((option) => option.text),
    skillTag: question.skills.primary,
    wavePhase,
  };
};

export const generateQuestion = (
  score: number,
  difficultySetting: Difficulty = Difficulty.NORMAL,
  tuning: GameTuning = {
    operationFocus: OperationFocus.RANDOM,
    numberRange: NumberRangeMode.RANDOM,
    allowRemainder: false,
    allowNegative: false,
  },
  random: () => number = Math.random,
  extra?: MathQuestionOptions,
): Question => {
  const { baseDifficulty, optionCount } = getMathDifficultyShape(score, difficultySetting);
  const wavePhase = extra?.wavePhase;
  const question = generateMathQuestion({
    score,
    difficultyBand: difficultySetting,
    baseDifficulty,
    optionCount,
    tuning,
    random,
    skillFocus: extra?.skillFocus,
    inverseAlgebraEligible: wavePhase === 'pattern-spike' || wavePhase === 'review-clutch',
    warmup: wavePhase === 'warm-up',
    randomRangeCap:
      wavePhase === 'warm-up' && tuning.numberRange === NumberRangeMode.RANDOM
        ? difficultySetting === Difficulty.EASY
          ? 12
          : 24
        : undefined,
  });
  return toLegacyMathQuestion(question, wavePhase);
};

export const generateMathDistractorsForMistake = (
  questionText: string,
  correctAnswer: string,
  optionCount = 4,
  random: () => number = Math.random,
): Question => {
  const options = new Set<string>([correctAnswer]);
  const remainderMatch = correctAnswer.match(/^(\d+)……(\d+)$/);

  if (remainderMatch) {
    const q = Number(remainderMatch[1]);
    const r = Number(remainderMatch[2]);
    const divisor = Number(questionText.match(/÷\s*(\d+)/)?.[1] ?? Math.max(r + 1, 3));
    if (q > 0 && q < divisor && q !== r) {
      options.add(formatMathRemainderAnswer(r, q));
    }
    let guard = 0;
    while (options.size < optionCount && guard < 80) {
      guard += 1;
      const dq = getRandomInt(-2, 2, random);
      const nr = getRandomInt(1, Math.max(1, divisor - 1), random);
      const candidate = formatMathRemainderAnswer(Math.max(0, q + dq), nr);
      if (candidate !== correctAnswer) options.add(candidate);
    }
  } else {
    const num = Number.parseInt(correctAnswer, 10);
    if (Number.isFinite(num)) {
      const allowNeg = num < 0;
      const candidates = shuffleArray([num + 1, num - 1, num + 2, num - 2, num + 10, num - 10, num + 3, num - 3, num + 5, num - 5], random);
      for (const c of candidates) {
        if (options.size >= optionCount) break;
        if (!allowNeg && c < 0) continue;
        options.add(formatMathIntegerAnswer(c));
      }
    }
  }

  let pad = 1;
  while (options.size < optionCount) {
    if (remainderMatch) {
      const q = Number(remainderMatch[1]);
      const r = Number(remainderMatch[2]);
      options.add(formatMathRemainderAnswer(q + pad + 2, r));
    } else {
      options.add(String(pad));
    }
    pad += 1;
  }

  return {
    text: questionText,
    answer: correctAnswer,
    options: shuffleArray(Array.from(options), random),
    skillTag: inferMathSkillTag(questionText, correctAnswer),
  };
};
