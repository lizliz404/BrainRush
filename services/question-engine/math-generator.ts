import type { QuestionOption } from './contracts';
import type {
  GeneratedMathQuestion,
  MathAnswer,
  MathOperation,
  MathSkillTag,
  MathTemplateId,
  MathUnknownSlot,
} from './math-model';
import {
  classifyMathSkillTags,
  resolveCompatibleMathSkill,
  type MathCompatibilityTuning,
  type MathDifficultyBand,
} from './math-skills';
import { shuffleArray } from '../../utils/random';

export type MathGeneratorTuning = MathCompatibilityTuning;

export interface MathGenerationInput {
  score: number;
  difficultyBand: MathDifficultyBand;
  baseDifficulty: number;
  optionCount: number;
  tuning: MathGeneratorTuning;
  random?: () => number;
  skillFocus?: MathSkillTag;
  inverseAlgebraEligible?: boolean;
  warmup?: boolean;
  randomRangeCap?: number;
}

const ABOVE_50_TABLE_6_9_PAIRS: ReadonlyArray<readonly [number, number]> = [
  [6, 9],
  [7, 8],
  [7, 9],
  [8, 7],
  [8, 8],
  [8, 9],
  [9, 6],
  [9, 7],
  [9, 8],
  [9, 9],
];

const clamp = (value: number, min: number, max: number): number => Math.max(min, Math.min(max, value));

const getOperationPool = (difficulty: number, difficultySetting: MathDifficultyBand, tuning: MathGeneratorTuning): string[] => {
  if (tuning.operationFocus === 'ADD_SUB') {
    return ['+', '-'];
  }

  if (tuning.operationFocus === 'MUL_DIV') {
    if (tuning.allowRemainder) {
      return ['/'];
    }
    return difficultySetting === 'EASY' ? ['*'] : ['*', '/'];
  }

  const operations = ['+', '-'];
  if (difficulty > 3) operations.push('*');
  if (difficultySetting === 'DEVIL' || difficulty > 10) operations.push('/');
  if (tuning.allowRemainder && !operations.includes('/')) operations.push('/');
  return operations;
};

const getRandomInt = (min: number, max: number, random: () => number): number =>
  Math.floor(random() * (max - min + 1)) + min;

const getRangePreset = (difficulty: number, rangeMode: MathGeneratorTuning['numberRange']) => {
  switch (rangeMode) {
    case 'WITHIN_10':
      return { min: 0, max: 10 };
    case 'WITHIN_20':
      return { min: 0, max: 20 };
    case 'ABOVE_50':
      return { min: 50, max: 120 + difficulty * 10 };
    case 'RANDOM':
    default:
      return { min: 0, max: 12 + difficulty * 6 };
  }
};

export const formatMathIntegerAnswer = (value: number): string => value.toString();

export const formatMathRemainderAnswer = (quotient: number, remainder: number): string => `${quotient}……${remainder}`;

const reverseDigits = (value: number): number | null => {
  if (!Number.isInteger(value) || value < 10 || value > 99) return null;
  const ones = value % 10;
  const tens = Math.floor(value / 10);
  if (ones === 0 || ones === tens) return null;
  return ones * 10 + tens;
};

const plausibleDigitSwap = (value: number): number | null => {
  const reversed = reverseDigits(value);
  if (reversed === null) return null;
  const ones = value % 10;
  const tens = Math.floor(value / 10);
  return Math.abs(tens - ones) <= 3 ? reversed : null;
};

export const generateMathQuestion = (input: MathGenerationInput): GeneratedMathQuestion => {
  const {
    score,
    difficultyBand: difficultySetting,
    baseDifficulty,
    optionCount,
    tuning,
    skillFocus,
    inverseAlgebraEligible = false,
    warmup = false,
    randomRangeCap,
  } = input;
  const random = input.random ?? Math.random;
  const difficulty = baseDifficulty;
  const rawRangePreset = getRangePreset(difficulty, tuning.numberRange);
  const rangePreset =
    randomRangeCap !== undefined && tuning.numberRange === 'RANDOM'
      ? { min: rawRangePreset.min, max: Math.min(rawRangePreset.max, randomRangeCap) }
      : rawRangePreset;

  const targetSkill = skillFocus
    ? resolveCompatibleMathSkill(skillFocus, tuning, difficultySetting, inverseAlgebraEligible || score >= 4)
    : undefined;

  let operator = '+';
  let operation: MathOperation = 'add';
  let template: MathTemplateId = 'standard.binary';
  let unknownSlot: MathUnknownSlot = 'result';
  let a = 0;
  let b = 0;
  let answerValue = 0;
  let remainderValue = 0;
  let answer = '';
  let text = '';
  const extraDistractors: number[] = [];

  const buildStandardOp = (chosenOp: string) => {
    operator = chosenOp;
    remainderValue = 0;
    template = 'standard.binary';
    switch (chosenOp) {
      case '+':
        operation = 'add';
        a = getRandomInt(Math.max(1, rangePreset.min || 1), Math.max(2, rangePreset.max), random);
        b = getRandomInt(Math.max(1, rangePreset.min || 1), Math.max(2, rangePreset.max), random);
        answerValue = a + b;
        answer = formatMathIntegerAnswer(answerValue);
        text = `${a} + ${b} = ?`;
        break;
      case '-':
        operation = 'subtract';
        if (tuning.allowNegative) {
          a = getRandomInt(
            Math.max(0, tuning.numberRange === 'ABOVE_50' ? 40 : 0),
            Math.max(10, rangePreset.max),
            random,
          );
          b = getRandomInt(
            Math.max(1, tuning.numberRange === 'ABOVE_50' ? 50 : 1),
            Math.max(a + 15, rangePreset.max + 20),
            random,
          );
        } else {
          a = getRandomInt(
            Math.max(5, tuning.numberRange === 'ABOVE_50' ? 50 : 5),
            Math.max(10, rangePreset.max + (tuning.numberRange === 'ABOVE_50' ? 20 : 5)),
            random,
          );
          b = getRandomInt(
            tuning.numberRange === 'ABOVE_50' ? 10 : 0,
            Math.max(tuning.numberRange === 'ABOVE_50' ? 20 : 1, a - 1),
            random,
          );
        }
        answerValue = a - b;
        answer = formatMathIntegerAnswer(answerValue);
        text = `${a} - ${b} = ?`;
        break;
      case '*': {
        operation = 'multiply';
        const factorMax =
          tuning.numberRange === 'WITHIN_10'
            ? 10
            : tuning.numberRange === 'WITHIN_20'
              ? 12
              : tuning.numberRange === 'ABOVE_50'
                ? 22
                : clamp(8 + difficulty, 10, 22);
        const factorMin = tuning.numberRange === 'ABOVE_50' ? 6 : difficultySetting === 'EASY' ? 2 : 4;
        let attempts = 0;
        do {
          a = getRandomInt(factorMin, factorMax, random);
          b = getRandomInt(factorMin, factorMax, random);
          answerValue = a * b;
          attempts += 1;
        } while (tuning.numberRange === 'ABOVE_50' && answerValue < 50 && attempts < 12);
        if (tuning.numberRange === 'ABOVE_50' && answerValue < 50) {
          const pair = ABOVE_50_TABLE_6_9_PAIRS[Math.floor(random() * ABOVE_50_TABLE_6_9_PAIRS.length)];
          a = pair[0];
          b = pair[1];
          answerValue = a * b;
        }
        answer = formatMathIntegerAnswer(answerValue);
        text = `${a} × ${b} = ?`;
        break;
      }
      case '/': {
        operation = 'divide';
        const divisorMax =
          tuning.numberRange === 'WITHIN_10'
            ? 10
            : tuning.numberRange === 'WITHIN_20'
              ? 12
              : 16;
        b = getRandomInt(2, divisorMax, random);
        const quotient =
          tuning.numberRange === 'WITHIN_10'
            ? getRandomInt(1, 10, random)
            : tuning.numberRange === 'WITHIN_20'
              ? getRandomInt(2, 20, random)
              : tuning.numberRange === 'ABOVE_50'
                ? getRandomInt(50, 120 + difficulty * 5, random)
                : getRandomInt(difficultySetting === 'EASY' ? 2 : 4, clamp(10 + difficulty, 12, 32), random);
        const remainder = tuning.allowRemainder ? getRandomInt(1, b - 1, random) : 0;
        remainderValue = remainder;
        answerValue = quotient;
        answer = tuning.allowRemainder
          ? formatMathRemainderAnswer(quotient, remainder)
          : formatMathIntegerAnswer(quotient);
        a = quotient * b + remainder;
        text = `${a} ÷ ${b} = ?`;
        if (tuning.allowRemainder) template = 'remainder.divide';
        break;
      }
    }
  };

  if (!targetSkill) {
    const operations = getOperationPool(difficulty, difficultySetting, tuning);
    buildStandardOp(operations[Math.floor(random() * operations.length)]);
  } else {
    switch (targetSkill) {
      case 'skill:complement100': {
        if (tuning.numberRange === 'ABOVE_50' || random() < 0.75) {
          operator = '-';
          operation = 'subtract';
          template = 'complement100.subtract';
          a = 100;
          if (warmup) {
            b =
              tuning.numberRange === 'ABOVE_50'
                ? getRandomInt(1, 4, random) * 10
                : getRandomInt(2, 8, random) * 10;
          } else {
            const bMax = tuning.numberRange === 'ABOVE_50' ? 49 : 88;
            b = getRandomInt(12, bMax, random);
            if (b % 10 === 0) {
              b = clamp(b + getRandomInt(1, 7, random), 12, bMax);
            }
          }
          answerValue = 100 - b;
          answer = formatMathIntegerAnswer(answerValue);
          text = `${a} - ${b} = ?`;
          extraDistractors.push(answerValue + 10, answerValue - 10, 100 - (b % 10));
        } else {
          operator = '+';
          operation = 'add';
          template = 'complement100.add';
          a = getRandomInt(14, 86, random);
          b = 100 - a;
          answerValue = 100;
          answer = '100';
          text = `${a} + ${b} = ?`;
          extraDistractors.push(90, 110, 99, 101, 80);
        }
        break;
      }
      case 'skill:carry': {
        operator = '+';
        operation = 'add';
        template = 'carry.add';
        if (tuning.numberRange === 'WITHIN_10') {
          a = getRandomInt(2, 9, random);
          b = getRandomInt(Math.max(2, 10 - a), 9, random);
        } else if (tuning.numberRange === 'WITHIN_20') {
          a = getRandomInt(4, 19, random);
          if (a % 10 < 2) a = Math.min(19, a + (2 - (a % 10)));
          const bOnes = getRandomInt(10 - (a % 10), 9, random);
          const bTens = a <= 10 && random() < 0.35 ? 1 : 0;
          b = bTens * 10 + bOnes;
        } else if (tuning.numberRange === 'ABOVE_50') {
          const maxBound = Math.max(69, rangePreset.max);
          a = getRandomInt(52, maxBound, random);
          if (a % 10 < 2) a += 2 - (a % 10);
          const bOnes = getRandomInt(10 - (a % 10), 9, random);
          const maxTens = Math.max(5, Math.floor(maxBound / 10));
          const bTens = getRandomInt(5, maxTens, random);
          b = bTens * 10 + bOnes;
        } else {
          const maxBound = Math.max(19, rangePreset.max);
          const minA = warmup ? 6 : 12;
          a = getRandomInt(minA, maxBound, random);
          if (a % 10 < 2) a += 2 - (a % 10);
          const bOnes = getRandomInt(10 - (a % 10), 9, random);
          const maxBTens =
            warmup
              ? Math.min(1, Math.floor(maxBound / 10))
              : Math.floor(maxBound / 10);
          const bTens = maxBTens > 0 ? getRandomInt(0, maxBTens, random) : 0;
          b = Math.max(2, bTens * 10 + bOnes);
        }
        answerValue = a + b;
        answer = formatMathIntegerAnswer(answerValue);
        text = `${a} + ${b} = ?`;
        extraDistractors.push(answerValue - 10, answerValue + 10);
        break;
      }
      case 'skill:borrow': {
        operator = '-';
        operation = 'subtract';
        template = 'borrow.subtract';
        if (tuning.numberRange === 'WITHIN_10') {
          a = 10;
          b = getRandomInt(1, 9, random);
        } else if (tuning.numberRange === 'WITHIN_20') {
          const useTwenty = random() < 0.25;
          const aOnes = useTwenty ? 0 : getRandomInt(0, 7, random);
          a = useTwenty ? 20 : 10 + aOnes;
          b = getRandomInt(aOnes + 1, 9, random);
        } else if (tuning.numberRange === 'ABOVE_50') {
          const maxTens = Math.max(7, Math.floor(Math.max(79, rangePreset.max) / 10));
          const aTens = getRandomInt(6, maxTens, random);
          const aOnes = getRandomInt(0, 7, random);
          a = aTens * 10 + aOnes;
          const bOnes = getRandomInt(aOnes + 1, 9, random);
          const bTens = getRandomInt(1, aTens - 1, random);
          b = bTens * 10 + bOnes;
        } else {
          const maxTens = Math.max(2, Math.floor(Math.max(28, rangePreset.max) / 10));
          const aTens = getRandomInt(1, maxTens, random);
          const aOnes = getRandomInt(0, 7, random);
          a = aTens * 10 + aOnes;
          const bOnes = getRandomInt(aOnes + 1, 9, random);
          const bTens = aTens > 1 ? getRandomInt(0, aTens - 1, random) : 0;
          b = bTens * 10 + bOnes;
        }
        answerValue = a - b;
        answer = formatMathIntegerAnswer(answerValue);
        text = `${a} - ${b} = ?`;
        extraDistractors.push(answerValue + 10, answerValue - 10);
        break;
      }
      case 'skill:table_6_9': {
        if (tuning.numberRange === 'ABOVE_50') {
          operator = '*';
          operation = 'multiply';
          template = 'table-6-9.multiply';
          const pair = ABOVE_50_TABLE_6_9_PAIRS[Math.floor(random() * ABOVE_50_TABLE_6_9_PAIRS.length)];
          a = pair[0];
          b = pair[1];
          answerValue = a * b;
          answer = formatMathIntegerAnswer(answerValue);
          text = `${a} × ${b} = ?`;
        } else if (
          tuning.allowRemainder ||
          difficultySetting === 'EASY' ||
          random() < 0.72
        ) {
          operator = '*';
          operation = 'multiply';
          template = 'table-6-9.multiply';
          const left = getRandomInt(6, 9, random);
          const right = getRandomInt(
            difficultySetting === 'EASY' || tuning.numberRange === 'WITHIN_10' ? 2 : 6,
            9,
            random,
          );
          if (random() < 0.5) {
            a = left;
            b = right;
          } else {
            a = right;
            b = left;
          }
          answerValue = a * b;
          answer = formatMathIntegerAnswer(answerValue);
          text = `${a} × ${b} = ?`;
        } else {
          operator = '/';
          operation = 'divide';
          template = 'table-6-9.divide';
          b = getRandomInt(6, 9, random);
          const quotient = getRandomInt(4, 9, random);
          answerValue = quotient;
          answer = formatMathIntegerAnswer(quotient);
          a = quotient * b;
          text = `${a} ÷ ${b} = ?`;
        }
        break;
      }
      case 'skill:remainder': {
        buildStandardOp('/');
        template = 'remainder.divide';
        break;
      }
      case 'skill:signed': {
        operator = '-';
        operation = 'subtract';
        template = 'signed.subtract';
        const minA = tuning.numberRange === 'ABOVE_50' ? 40 : 2;
        const maxA = Math.max(minA + 8, rangePreset.max);
        a = getRandomInt(minA, maxA, random);
        const gap = getRandomInt(2, Math.max(10, Math.min(35, Math.round(maxA * 0.5))), random);
        b = a + gap;
        answerValue = a - b;
        answer = formatMathIntegerAnswer(answerValue);
        text = `${a} - ${b} = ?`;
        extraDistractors.push(-answerValue, answerValue + 10, answerValue - 10);
        break;
      }
      case 'op:mul_div': {
        if (tuning.allowRemainder && tuning.operationFocus === 'MUL_DIV') {
          buildStandardOp('/');
        } else {
          const canDiv = difficultySetting !== 'EASY' && (difficulty > 6 || tuning.operationFocus === 'MUL_DIV') && !tuning.allowRemainder;
          buildStandardOp(canDiv && random() < 0.38 ? '/' : '*');
        }
        break;
      }
      case 'op:add_sub':
      default: {
        buildStandardOp(random() < 0.55 ? '+' : '-');
        break;
      }
    }
  }

  // Multi-template procedural algebra: on spike/clutch waves, invert a clean equation into a missing-operand prompt
  // (e.g., `? + 9 = 24`, `7 × ? = 56`, `43 - ? = 18`) — 0 bytes of stored questions, doubles mental-math depth!
  const allowInverseAlgebra =
    !tuning.allowRemainder &&
    targetSkill !== 'skill:signed' &&
    difficultySetting !== 'EASY' &&
    score >= 6 &&
    inverseAlgebraEligible &&
    (operator === '+' || operator === '-' || operator === '*') &&
    b > 0 &&
    a > 0 &&
    answerValue >= 0 &&
    random() < 0.3;

  if (allowInverseAlgebra) {
    const resultVal = answerValue;
    if (operator === '+') {
      if (random() < 0.5) {
        text = `${a} + ? = ${resultVal}`;
        answerValue = b;
        unknownSlot = 'right';
        template = 'inverse.add.right';
      } else {
        text = `? + ${b} = ${resultVal}`;
        answerValue = a;
        unknownSlot = 'left';
        template = 'inverse.add.left';
      }
      extraDistractors.push(answerValue + 10, answerValue - 10, resultVal);
    } else if (operator === '-') {
      text = `${a} - ? = ${resultVal}`;
      answerValue = b;
      unknownSlot = 'right';
      template = 'inverse.subtract.right';
      extraDistractors.push(answerValue + 10, answerValue - 10, a + resultVal);
    } else {
      text = `${a} × ? = ${resultVal}`;
      answerValue = b;
      unknownSlot = 'right';
      template = 'inverse.multiply.right';
      extraDistractors.push(b + 1, b - 1, b + 2, a);
    }
    answer = formatMathIntegerAnswer(answerValue);
  }

  // Generate sharp, plausible distractors (adjacent table traps, off-by-10, close slips)
  const options = new Set<string>();
  options.add(answer);

  const tryAddNumeric = (candidate: number) => {
    if (!Number.isFinite(candidate)) return;
    if (!tuning.allowNegative && candidate < 0) return;
    const formatted = formatMathIntegerAnswer(candidate);
    if (formatted !== answer) options.add(formatted);
  };

  if (!(operator === '/' && tuning.allowRemainder)) {
    const smartCandidates: number[] = [...extraDistractors];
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
    const swappedAnswer = plausibleDigitSwap(answerValue);
    if (operator !== '/' && swappedAnswer !== null && smartCandidates.length > 0) {
      smartCandidates[smartCandidates.length - 1] = swappedAnswer;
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
      const wrongAnswer = formatMathRemainderAnswer(wrongQuotient, wrongRemainder);
      if (wrongAnswer !== answer) options.add(wrongAnswer);
      continue;
    }

    const offsetRange =
      tuning.numberRange === 'ABOVE_50'
        ? 24
        : difficultySetting === 'DEVIL'
          ? 12
          : difficulty > 10
            ? 10
            : 6;
    const offset = Math.floor(random() * offsetRange) + 1;
    const direction = random() > 0.5 ? 1 : -1;
    tryAddNumeric(answerValue + offset * direction);
  }

  const shuffledOptions = shuffleArray(Array.from(options), random);
  const mathAnswer: MathAnswer =
    operator === '/' && tuning.allowRemainder
      ? { type: 'division-remainder', quotient: answerValue, remainder: remainderValue }
      : { type: 'integer', value: answerValue };
  const skills = classifyMathSkillTags({ operation, left: a, right: b, answer: mathAnswer });
  let distractorIndex = 0;
  const structuredOptions: QuestionOption[] = shuffledOptions.map((optionText) => {
    if (optionText === answer) {
      return { id: 'correct', text: optionText, role: 'correct' };
    }
    distractorIndex += 1;
    return {
      id: `distractor-${distractorIndex}`,
      text: optionText,
      role: 'distractor',
    };
  });

  const kind = unknownSlot === 'result' ? ('math.arithmetic' as const) : ('math.missing-operand' as const);
  const id = `math|${operation}|${a}|${b}|${unknownSlot}`;

  return {
    id,
    kind,
    prompt: { text },
    options: structuredOptions,
    correctOptionId: 'correct',
    skills: {
      primary: skills.primary,
      secondary: skills.secondary,
      attribution: 'explicit',
    },
    provenance: {
      source: 'generated-math',
      itemId: id,
      revision: 'math-generator-v1',
    },
    generator: {
      name: 'brainrush-question-engine/math',
      version: 1,
    },
    math: {
      operation,
      operands: { left: a, right: b },
      unknown: unknownSlot,
      answer: mathAnswer,
      template,
      intendedSkill: targetSkill,
    },
  };
};
