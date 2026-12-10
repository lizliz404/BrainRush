import type { MathAnswer, MathOperation, MathSkillTag } from './math-model';

export type MathOperationFocus = 'RANDOM' | 'ADD_SUB' | 'MUL_DIV';
export type MathNumberRangeMode = 'RANDOM' | 'WITHIN_10' | 'WITHIN_20' | 'ABOVE_50';
export type MathDifficultyBand = 'EASY' | 'NORMAL' | 'HARD' | 'DEVIL';

export interface MathCompatibilityTuning {
  operationFocus: MathOperationFocus;
  numberRange: MathNumberRangeMode;
  allowRemainder: boolean;
  allowNegative: boolean;
}

export const classifyMathSkillTags = (input: {
  operation: MathOperation;
  left: number;
  right: number;
  answer: MathAnswer;
}): { primary: MathSkillTag; secondary: MathSkillTag[] } => {
  const { operation, left: a, right: b, answer } = input;
  if (answer.type === 'division-remainder') {
    return { primary: 'skill:remainder', secondary: ['op:mul_div'] };
  }
  const numericAnswer = answer.value;
  if (Number.isFinite(numericAnswer) && numericAnswer < 0) {
    return { primary: 'skill:signed', secondary: ['op:add_sub'] };
  }

  if (operation === 'add') {
    if (a + b === 100 && a >= 10 && b >= 10) {
      return { primary: 'skill:complement100', secondary: ['op:add_sub'] };
    }
    const onesSum = (a % 10) + (b % 10);
    const onesCarry = onesSum >= 10 ? 1 : 0;
    const tensSum = (Math.floor(a / 10) % 10) + (Math.floor(b / 10) % 10) + onesCarry;
    if (onesCarry > 0 || tensSum >= 10) {
      return { primary: 'skill:carry', secondary: ['op:add_sub'] };
    }
    return { primary: 'op:add_sub', secondary: [] };
  }

  if (operation === 'subtract') {
    if (a === 100 && b >= 10 && b <= 90) {
      return { primary: 'skill:complement100', secondary: ['op:add_sub'] };
    }
    const onesBorrow = (a % 10) < (b % 10);
    const tensBorrow = (Math.floor(a / 10) % 10) < (Math.floor(b / 10) % 10);
    if (onesBorrow || tensBorrow) {
      return { primary: 'skill:borrow', secondary: ['op:add_sub'] };
    }
    return { primary: 'op:add_sub', secondary: [] };
  }

  if (operation === 'multiply') {
    if ((a >= 6 && a <= 9 && b >= 2 && b <= 9) || (b >= 6 && b <= 9 && a >= 2 && a <= 9)) {
      return { primary: 'skill:table_6_9', secondary: ['op:mul_div'] };
    }
    return { primary: 'op:mul_div', secondary: [] };
  }

  if (operation === 'divide') {
    if (b >= 6 && b <= 9 && Number.isFinite(numericAnswer) && numericAnswer >= 2 && numericAnswer <= 9) {
      return { primary: 'skill:table_6_9', secondary: ['op:mul_div'] };
    }
    return { primary: 'op:mul_div', secondary: [] };
  }

  return { primary: 'op:add_sub', secondary: [] };
};

export const inferMathSkillTags = (
  questionText: string,
  answer: string,
): { primary: MathSkillTag; secondary: MathSkillTag[] } => {
  if (answer.includes('……')) {
    return { primary: 'skill:remainder', secondary: ['op:mul_div'] };
  }
  const numericAnswer = Number.parseInt(answer, 10);
  if (Number.isFinite(numericAnswer) && numericAnswer < 0) {
    return { primary: 'skill:signed', secondary: ['op:add_sub'] };
  }

  let a = 0;
  let op = '';
  let b = 0;
  const stdMatch = questionText.match(/^\s*(-?\d+)\s*([+\-×÷])\s*(-?\d+)/);
  if (stdMatch) {
    a = Number.parseInt(stdMatch[1], 10);
    op = stdMatch[2];
    b = Number.parseInt(stdMatch[3], 10);
  } else {
    const rightMissing = questionText.match(/^\s*(-?\d+)\s*([+\-×])\s*\?\s*=\s*(-?\d+)/);
    const leftMissing = questionText.match(/^\s*\?\s*([+\-×])\s*(-?\d+)\s*=\s*(-?\d+)/);
    if (rightMissing && Number.isFinite(numericAnswer)) {
      a = Number.parseInt(rightMissing[1], 10);
      op = rightMissing[2];
      b = numericAnswer;
    } else if (leftMissing && Number.isFinite(numericAnswer)) {
      a = numericAnswer;
      op = leftMissing[1];
      b = Number.parseInt(leftMissing[2], 10);
    } else {
      return { primary: 'op:add_sub', secondary: [] };
    }
  }

  if (op === '+') {
    if (a + b === 100 && a >= 10 && b >= 10) {
      return { primary: 'skill:complement100', secondary: ['op:add_sub'] };
    }
    const onesSum = (a % 10) + (b % 10);
    const onesCarry = onesSum >= 10 ? 1 : 0;
    const tensSum = (Math.floor(a / 10) % 10) + (Math.floor(b / 10) % 10) + onesCarry;
    if (onesCarry > 0 || tensSum >= 10) {
      return { primary: 'skill:carry', secondary: ['op:add_sub'] };
    }
    return { primary: 'op:add_sub', secondary: [] };
  }

  if (op === '-') {
    if (a === 100 && b >= 10 && b <= 90) {
      return { primary: 'skill:complement100', secondary: ['op:add_sub'] };
    }
    const onesBorrow = (a % 10) < (b % 10);
    const tensBorrow = (Math.floor(a / 10) % 10) < (Math.floor(b / 10) % 10);
    if (onesBorrow || tensBorrow) {
      return { primary: 'skill:borrow', secondary: ['op:add_sub'] };
    }
    return { primary: 'op:add_sub', secondary: [] };
  }

  if (op === '×') {
    if ((a >= 6 && a <= 9 && b >= 2 && b <= 9) || (b >= 6 && b <= 9 && a >= 2 && a <= 9)) {
      return { primary: 'skill:table_6_9', secondary: ['op:mul_div'] };
    }
    return { primary: 'op:mul_div', secondary: [] };
  }

  if (op === '÷') {
    if (b >= 6 && b <= 9 && Number.isFinite(numericAnswer) && numericAnswer >= 2 && numericAnswer <= 9) {
      return { primary: 'skill:table_6_9', secondary: ['op:mul_div'] };
    }
    return { primary: 'op:mul_div', secondary: [] };
  }

  return { primary: 'op:add_sub', secondary: [] };
};

export const inferMathSkillTag = (questionText: string, answer: string): MathSkillTag =>
  inferMathSkillTags(questionText, answer).primary;

export const isMathSkillCompatibleWithTuning = (
  skill: MathSkillTag,
  tuning: MathCompatibilityTuning,
  difficulty: MathDifficultyBand,
  allowEarlyMul = false,
): boolean => {
  if (skill === 'skill:remainder') {
    return tuning.allowRemainder && tuning.operationFocus !== 'ADD_SUB';
  }
  if (skill === 'skill:signed') {
    return tuning.allowNegative && tuning.operationFocus !== 'MUL_DIV';
  }
  if (skill === 'skill:complement100') {
    return (
      tuning.operationFocus !== 'MUL_DIV' &&
      (tuning.numberRange === 'RANDOM' || tuning.numberRange === 'ABOVE_50')
    );
  }
  if (skill === 'skill:table_6_9' || skill === 'op:mul_div') {
    if (tuning.operationFocus === 'ADD_SUB') return false;
    if (tuning.operationFocus === 'MUL_DIV') {
      return !tuning.allowRemainder;
    }
    return allowEarlyMul || difficulty !== 'EASY';
  }
  // op:add_sub, skill:carry, skill:borrow
  return tuning.operationFocus !== 'MUL_DIV';
};

export const resolveCompatibleMathSkill = (
  requested: MathSkillTag,
  tuning: MathCompatibilityTuning,
  difficulty: MathDifficultyBand,
  allowEarlyMul = false,
): MathSkillTag => {
  if (isMathSkillCompatibleWithTuning(requested, tuning, difficulty, allowEarlyMul)) {
    return requested;
  }
  if (tuning.operationFocus === 'MUL_DIV') {
    return tuning.allowRemainder ? 'skill:remainder' : 'op:mul_div';
  }
  if (requested === 'skill:complement100' && tuning.numberRange === 'WITHIN_20') {
    return 'skill:carry';
  }
  if (requested === 'skill:signed') {
    return 'skill:borrow';
  }
  return 'op:add_sub';
};
