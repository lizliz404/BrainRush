import type { MathCostBreakdown, MathCostInput } from './model.ts';

const round3 = (value: number): number => Math.round(value * 1000) / 1000;
const clamp = (value: number, min: number, max: number): number =>
  Math.max(min, Math.min(max, value));

export function digitCount(value: number): number {
  const abs = Math.abs(value);
  if (abs === 0) return 1;
  const intPart = Math.floor(abs);
  return Math.max(1, intPart === 0 ? 1 : intPart.toString().length);
}

export function countAdditionCarries(left: number, right: number): number {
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
}

export function countSubtractionBorrows(left: number, right: number): number {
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
}

export function hasBorrowAcrossZero(left: number, right: number): boolean {
  let a = Math.floor(Math.abs(left));
  let b = Math.floor(Math.abs(right));
  let borrow = 0;
  while (a > 0 || b > 0) {
    const digitA = a % 10;
    const digitB = b % 10;
    if (borrow > 0 && digitA === 0) {
      return true;
    }
    if (digitA - borrow < digitB) {
      borrow = 1;
    } else {
      borrow = 0;
    }
    a = Math.floor(a / 10);
    b = Math.floor(b / 10);
  }
  return false;
}

export function tableFamiliarityCost(factor: number): number {
  const n = Math.abs(Math.trunc(factor));
  if (n <= 1 || n === 10) return 0;
  if (n === 2 || n === 5) return 0.25;
  if (n === 3 || n === 4) return 0.55;
  if (n >= 6 && n <= 9) return 1.0;
  return 0.85 + 0.25 * Math.min(2, digitCount(n) - 1);
}

export function computeMathCost(input: MathCostInput): MathCostBreakdown {
  const ops = input.operations.length > 0 ? input.operations : ['add'];
  const primaryOp = ops[0]!;
  const op0 = Math.abs(input.operands[0] ?? 0);
  const op1 = Math.abs(input.operands[1] ?? 0);
  const totalOperandDigits = input.operands.reduce((acc, v) => acc + digitCount(v), 0);

  const digitLoad = 0.22 * totalOperandDigits + 0.12 * digitCount(input.answerMagnitude);

  let operationLoad = 0.55;
  let carryLoad = 0;
  let borrowLoad = 0;
  let tableLoad = 0;

  if (primaryOp === 'add') {
    operationLoad = 0.55;
    if (input.operands.length >= 2 && input.kind !== 'math.fraction' && input.kind !== 'math.linear_eq') {
      carryLoad = 0.65 * countAdditionCarries(op0, op1);
    }
  } else if (primaryOp === 'subtract') {
    operationLoad = 0.7;
    if (input.operands.length >= 2 && input.kind !== 'math.fraction' && input.kind !== 'math.linear_eq') {
      const top = Math.max(op0, op1);
      const bot = Math.min(op0, op1);
      borrowLoad = 0.75 * countSubtractionBorrows(top, bot);
      if (hasBorrowAcrossZero(top, bot)) borrowLoad += 0.35;
    }
  } else if (primaryOp === 'multiply') {
    const partialProducts = digitCount(op0) * digitCount(op1);
    operationLoad = 0.95 + 0.35 * Math.max(0, partialProducts - 1);
    const t0 = tableFamiliarityCost(op0);
    const t1 = tableFamiliarityCost(op1);
    tableLoad = 0.85 * (Math.max(t0, t1) + 0.45 * Math.min(t0, t1));
  } else {
    operationLoad = 1.1 + 0.3 * Math.max(0, digitCount(op0) - 1);
    const quotientMag = Math.max(1, Math.round(Math.abs(input.answerMagnitude)));
    tableLoad = 0.75 * (tableFamiliarityCost(op1) + 0.45 * tableFamiliarityCost(quotientMag));
  }

  const inverseLoad =
    input.unknownSlot === 'left' ? 0.85 : input.unknownSlot === 'right' ? 0.65 : 0;
  const remainderLoad = input.hasRemainder ? 0.7 : 0;

  let bracketLoad = 0;
  if (input.kind === 'math.twostep' || ops.length > 1) {
    bracketLoad += 0.85 * Math.max(1, ops.length - 1);
    if (input.hasParens) bracketLoad += 0.65;
    if (input.mixedPrecedence) bracketLoad += 0.45;
  }

  let decimalLoad = 0;
  if (input.decimalPlaces && input.decimalPlaces > 0) {
    decimalLoad += 0.85 * input.decimalPlaces;
    if (input.decimalMisaligned) decimalLoad += 0.65;
    if (primaryOp === 'multiply' || primaryOp === 'divide') decimalLoad += 0.9;
  }

  let fractionLoad = 0;
  if (input.kind === 'math.fraction') {
    if (primaryOp === 'multiply' || primaryOp === 'divide') {
      fractionLoad += 2.35 + (primaryOp === 'divide' ? 0.5 : 0);
    } else if (input.fractionUnlikeDen) {
      fractionLoad += 2.15 + 0.25 * Math.max(0, digitCount(input.maxDenominator ?? 6) - 1);
    } else {
      fractionLoad += 1.45;
    }
    if (input.fractionNeedsReduce) fractionLoad += 0.3;
  } else if (input.kind === 'math.percent') {
    fractionLoad += 2.15 + (input.decimalPlaces ? 0.65 : 0);
  }

  let signedLoad = 0;
  if (input.hasNegative) {
    const isMulDiv = primaryOp === 'multiply' || primaryOp === 'divide';
    signedLoad += isMulDiv ? 3.35 : 2.95;
    if (input.doubleNegative) signedLoad += 0.45;
    if (ops.length > 1) signedLoad += 0.65;
  }

  let algebraLoad = 0;
  if (input.kind === 'math.linear_eq') {
    if (input.equationVariant === 'both_sides') algebraLoad = 5.1;
    else if (input.equationVariant === 'parens') algebraLoad = 4.35;
    else if (input.equationVariant === 'ax_b_c') algebraLoad = 3.7;
    else algebraLoad = 3.1;
    if (input.hasNegative) algebraLoad += 0.45;
  }

  const rawTotal =
    digitLoad +
    operationLoad +
    carryLoad +
    borrowLoad +
    tableLoad +
    inverseLoad +
    remainderLoad +
    bracketLoad +
    decimalLoad +
    fractionLoad +
    signedLoad +
    algebraLoad -
    (input.mentalTrickDiscount ?? 0);

  const total = clamp(round3(rawTotal), 1.0, 10.0);

  return {
    total,
    digitLoad: round3(digitLoad),
    operationLoad: round3(operationLoad),
    carryLoad: round3(carryLoad),
    borrowLoad: round3(borrowLoad),
    tableLoad: round3(tableLoad),
    inverseLoad: round3(inverseLoad),
    remainderLoad: round3(remainderLoad),
    bracketLoad: round3(bracketLoad),
    decimalLoad: round3(decimalLoad),
    fractionLoad: round3(fractionLoad),
    signedLoad: round3(signedLoad),
    algebraLoad: round3(algebraLoad),
  };
}
