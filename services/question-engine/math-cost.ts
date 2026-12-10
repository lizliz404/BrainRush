import type { MathAnswer, MathCostBreakdown, MathOperation, MathUnknownSlot } from './math-model';

export interface MathCostInput {
  operation: MathOperation;
  left: number;
  right: number;
  answer: MathAnswer;
  unknown: MathUnknownSlot;
}

const digitCount = (value: number): number => Math.max(1, Math.floor(Math.abs(value)).toString().length);

const round3 = (value: number): number => Math.round(value * 1000) / 1000;

export const countAdditionCarries = (left: number, right: number): number => {
  let a = Math.floor(Math.abs(left));
  let b = Math.floor(Math.abs(right));
  let carry = 0;
  let carries = 0;
  while (a > 0 || b > 0) {
    const sum = (a % 10) + (b % 10) + carry;
    carry = sum >= 10 ? 1 : 0;
    carries += carry;
    a = Math.floor(a / 10);
    b = Math.floor(b / 10);
  }
  return carries;
};

export const countSubtractionBorrows = (left: number, right: number): number => {
  let a = Math.floor(Math.abs(left));
  let b = Math.floor(Math.abs(right));
  let borrow = 0;
  let borrows = 0;
  while (a > 0 || b > 0) {
    const top = (a % 10) - borrow;
    const bottom = b % 10;
    if (top < bottom) {
      borrows += 1;
      borrow = 1;
    } else {
      borrow = 0;
    }
    a = Math.floor(a / 10);
    b = Math.floor(b / 10);
  }
  return borrows;
};

const tableFamiliarityCost = (factor: number): number => {
  const n = Math.abs(factor);
  if (n <= 1 || n === 10) return 0;
  if (n === 2 || n === 5) return 0.25;
  if (n === 3 || n === 4) return 0.55;
  if (n >= 6 && n <= 9) return 1;
  return 0.75 + 0.25 * Math.min(2, digitCount(n) - 1);
};

export const computeMathCost = (input: MathCostInput): MathCostBreakdown => {
  const answerMagnitude =
    input.answer.type === 'integer'
      ? Math.abs(input.answer.value)
      : Math.abs(input.answer.quotient) + input.answer.remainder / 10;
  const digitLoad =
    0.35 * (digitCount(input.left) + digitCount(input.right)) + 0.2 * digitCount(answerMagnitude);

  let operationLoad = 1;
  let carryLoad = 0;
  let borrowLoad = 0;
  let tableLoad = 0;
  let remainderLoad = 0;
  let signedLoad = 0;

  if (input.operation === 'add') {
    operationLoad = 1;
    carryLoad = 1.1 * countAdditionCarries(input.left, input.right);
  } else if (input.operation === 'subtract') {
    operationLoad = 1.15;
    borrowLoad = 1.25 * countSubtractionBorrows(input.left, input.right);
    if (input.answer.type === 'integer' && input.answer.value < 0) signedLoad = 0.8;
  } else if (input.operation === 'multiply') {
    const partialProducts = digitCount(input.left) * digitCount(input.right);
    operationLoad = 1.4 + 0.35 * Math.max(0, partialProducts - 1);
    const leftTable = tableFamiliarityCost(input.left);
    const rightTable = tableFamiliarityCost(input.right);
    tableLoad = Math.max(leftTable, rightTable) + 0.5 * Math.min(leftTable, rightTable);
  } else {
    const dividendDigits = digitCount(input.left);
    operationLoad = 1.55 + 0.25 * Math.max(0, dividendDigits - 1);
    const quotient = input.answer.type === 'integer' ? input.answer.value : input.answer.quotient;
    tableLoad = tableFamiliarityCost(input.right) + 0.5 * tableFamiliarityCost(quotient);
    if (input.answer.type === 'division-remainder') remainderLoad = 0.8;
  }

  const inverseLoad = input.unknown === 'result' ? 0 : 0.75;
  const total = digitLoad + operationLoad + carryLoad + borrowLoad + tableLoad + inverseLoad + remainderLoad + signedLoad;

  return {
    total: round3(total),
    digitLoad: round3(digitLoad),
    operationLoad: round3(operationLoad),
    carryLoad: round3(carryLoad),
    borrowLoad: round3(borrowLoad),
    tableLoad: round3(tableLoad),
    inverseLoad: round3(inverseLoad),
    remainderLoad: round3(remainderLoad),
    signedLoad: round3(signedLoad),
  };
};
