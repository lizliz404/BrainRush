import { Question, Difficulty, GameTuning, NumberRangeMode, OperationFocus } from '../types';
import { shuffleArray } from '../utils/random';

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

const clamp = (value: number, min: number, max: number): number => Math.max(min, Math.min(max, value));

const getOperationPool = (difficulty: number, difficultySetting: Difficulty, tuning: GameTuning): string[] => {
  if (tuning.operationFocus === OperationFocus.ADD_SUB) {
    return ['+', '-'];
  }

  if (tuning.operationFocus === OperationFocus.MUL_DIV) {
    if (tuning.allowRemainder) {
      return ['/'];
    }
    return difficultySetting === Difficulty.EASY ? ['*'] : ['*', '/'];
  }

  const operations = ['+', '-'];
  if (difficulty > 3) operations.push('*');
  if (difficultySetting === Difficulty.DEVIL || difficulty > 10) operations.push('/');
  if (tuning.allowRemainder && !operations.includes('/')) operations.push('/');
  return operations;
};

const getRandomInt = (min: number, max: number, random: () => number): number =>
  Math.floor(random() * (max - min + 1)) + min;

const getRangePreset = (difficulty: number, rangeMode: NumberRangeMode) => {
  switch (rangeMode) {
    case NumberRangeMode.WITHIN_10:
      return { min: 0, max: 10 };
    case NumberRangeMode.WITHIN_20:
      return { min: 0, max: 20 };
    case NumberRangeMode.ABOVE_50:
      return { min: 50, max: 120 + difficulty * 10 };
    case NumberRangeMode.RANDOM:
    default:
      return { min: 0, max: 12 + difficulty * 6 };
  }
};

const formatAnswer = (value: number): string => value.toString();

const formatRemainderAnswer = (quotient: number, remainder: number): string => `${quotient}……${remainder}`;

export const getMathDifficultyShape = (score: number, difficultySetting: Difficulty): DifficultyShape =>
  DIFFICULTY_SHAPES[difficultySetting](score);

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
): Question => {
  const { baseDifficulty, optionCount } = getMathDifficultyShape(score, difficultySetting);
  const difficulty = baseDifficulty;
  const rangePreset = getRangePreset(difficulty, tuning.numberRange);
  const operations = getOperationPool(difficulty, difficultySetting, tuning);

  const operator = operations[Math.floor(random() * operations.length)];

  let a = 0;
  let b = 0;
  let answerValue = 0;
  let answer = '';
  let text = '';

  switch (operator) {
    case '+':
      a = getRandomInt(Math.max(1, rangePreset.min || 1), Math.max(2, rangePreset.max), random);
      b = getRandomInt(Math.max(1, rangePreset.min || 1), Math.max(2, rangePreset.max), random);
      answerValue = a + b;
      answer = formatAnswer(answerValue);
      text = `${a} + ${b} = ?`;
      break;
    case '-':
      if (tuning.allowNegative) {
        a = getRandomInt(
          Math.max(0, tuning.numberRange === NumberRangeMode.ABOVE_50 ? 40 : 0),
          Math.max(10, rangePreset.max),
          random,
        );
        b = getRandomInt(
          Math.max(1, tuning.numberRange === NumberRangeMode.ABOVE_50 ? 50 : 1),
          Math.max(a + 15, rangePreset.max + 20),
          random,
        );
      } else {
        a = getRandomInt(
          Math.max(5, tuning.numberRange === NumberRangeMode.ABOVE_50 ? 50 : 5),
          Math.max(10, rangePreset.max + (tuning.numberRange === NumberRangeMode.ABOVE_50 ? 20 : 5)),
          random,
        );
        b = getRandomInt(
          tuning.numberRange === NumberRangeMode.ABOVE_50 ? 10 : 0,
          Math.max(tuning.numberRange === NumberRangeMode.ABOVE_50 ? 20 : 1, a - 1),
          random,
        );
      }
      answerValue = a - b;
      answer = formatAnswer(answerValue);
      text = `${a} - ${b} = ?`;
      break;
    case '*': {
      const factorMax =
        tuning.numberRange === NumberRangeMode.WITHIN_10
          ? 10
          : tuning.numberRange === NumberRangeMode.WITHIN_20
            ? 12
            : tuning.numberRange === NumberRangeMode.ABOVE_50
              ? 22
              : clamp(8 + difficulty, 10, 22);
      const factorMin = tuning.numberRange === NumberRangeMode.ABOVE_50 ? 6 : difficultySetting === Difficulty.EASY ? 2 : 4;
      a = getRandomInt(factorMin, factorMax, random);
      b = getRandomInt(factorMin, factorMax, random);
      answerValue = a * b;
      if (tuning.numberRange === NumberRangeMode.ABOVE_50 && answerValue < 50) {
        answerValue = answerValue + 50;
        a = answerValue;
        b = 1;
      }
      answer = formatAnswer(answerValue);
      text = `${a} × ${b} = ?`;
      break;
    }
    case '/': {
      const divisorMax =
        tuning.numberRange === NumberRangeMode.WITHIN_10
          ? 10
          : tuning.numberRange === NumberRangeMode.WITHIN_20
            ? 12
            : 16;
      b = getRandomInt(2, divisorMax, random);
      const quotient =
        tuning.numberRange === NumberRangeMode.WITHIN_10
          ? getRandomInt(1, 10, random)
          : tuning.numberRange === NumberRangeMode.WITHIN_20
            ? getRandomInt(2, 20, random)
            : tuning.numberRange === NumberRangeMode.ABOVE_50
              ? getRandomInt(50, 120 + difficulty * 5, random)
              : getRandomInt(difficultySetting === Difficulty.EASY ? 2 : 4, clamp(10 + difficulty, 12, 32), random);
      const remainder = tuning.allowRemainder ? getRandomInt(1, b - 1, random) : 0;
      answerValue = quotient;
      answer = tuning.allowRemainder
        ? formatRemainderAnswer(quotient, remainder)
        : formatAnswer(quotient);
      a = quotient * b + remainder;
      text = `${a} ÷ ${b} = ?`;
      break;
    }
  }

  // Generate sharp, plausible distractors (adjacent table traps, off-by-10, close slips)
  const options = new Set<string>();
  options.add(answer);

  const tryAddNumeric = (candidate: number) => {
    if (!Number.isFinite(candidate)) return;
    if (!tuning.allowNegative && candidate < 0) return;
    const formatted = formatAnswer(candidate);
    if (formatted !== answer) options.add(formatted);
  };

  if (!(operator === '/' && tuning.allowRemainder)) {
    const smartCandidates: number[] = [];
    if (operator === '*') {
      smartCandidates.push((a + 1) * b, (a - 1) * b, a * (b + 1), a * (b - 1), answerValue + 10, answerValue - 10, answerValue + 2, answerValue - 2);
    } else if (operator === '+' || operator === '-') {
      if (Math.abs(answerValue) >= 12) {
        smartCandidates.push(answerValue + 10, answerValue - 10);
      }
      smartCandidates.push(answerValue + 1, answerValue - 1, answerValue + 2, answerValue - 2, answerValue + 3, answerValue - 3);
    } else {
      smartCandidates.push(answerValue + 1, answerValue - 1, answerValue + 2, answerValue - 2, answerValue + 3);
    }
    for (const candidate of shuffleArray(smartCandidates, random)) {
      if (options.size >= optionCount) break;
      tryAddNumeric(candidate);
    }
  }

  let guard = 0;
  while (options.size < optionCount && guard < 200) {
    guard += 1;
    if (operator === '/' && tuning.allowRemainder) {
      const quotientOffset = getRandomInt(0, 3, random);
      const remainderBase = getRandomInt(1, Math.max(2, b - 1), random);
      const quotientDirection = random() > 0.5 ? 1 : -1;
      const wrongQuotient = Math.max(0, answerValue + quotientOffset * quotientDirection);
      const wrongRemainder = Math.min(Math.max(1, remainderBase), Math.max(1, b - 1));
      const wrongAnswer = formatRemainderAnswer(wrongQuotient, wrongRemainder);
      if (wrongAnswer !== answer) options.add(wrongAnswer);
      continue;
    }

    const offsetRange =
      tuning.numberRange === NumberRangeMode.ABOVE_50
        ? 24
        : difficultySetting === Difficulty.DEVIL
          ? 12
          : difficulty > 10
            ? 10
            : 6;
    const offset = Math.floor(random() * offsetRange) + 1;
    const direction = random() > 0.5 ? 1 : -1;
    tryAddNumeric(answerValue + offset * direction);
  }

  const shuffledOptions = shuffleArray(Array.from(options), random);

  return {
    text,
    answer,
    options: shuffledOptions,
  };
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
    let guard = 0;
    while (options.size < optionCount && guard < 80) {
      guard += 1;
      const dq = getRandomInt(-2, 2, random);
      const nr = getRandomInt(1, Math.max(1, divisor - 1), random);
      const candidate = formatRemainderAnswer(Math.max(0, q + dq), nr);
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
        options.add(formatAnswer(c));
      }
    }
  }

  let pad = 1;
  while (options.size < optionCount) {
    options.add(String(pad++));
  }

  return {
    text: questionText,
    answer: correctAnswer,
    options: shuffleArray(Array.from(options), random),
  };
};
