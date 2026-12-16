import type { GradeBand, MathQuestionKind } from '../core/contracts.ts';
import type { MathOperation, MathSkillTag, MathUnknownSlot } from './model.ts';

const SK = {
  addSub: 'op:add_sub',
  mulDiv: 'op:mul_div',
  carry: 'skill:carry',
  borrow: 'skill:borrow',
  comp100: 'skill:complement100',
  t69: 'skill:table_6_9',
  rem: 'skill:remainder',
  invAdd: 'skill:inverse_add_sub',
  invMul: 'skill:inverse_mul_div',
  two: 'skill:twostep_order',
  paren: 'skill:parens',
  decAdd: 'skill:decimal_add_sub',
  decMul: 'skill:decimal_mul_div',
  fracSame: 'skill:fraction_same_den',
  fracDiff: 'skill:fraction_diff_den',
  fracMul: 'skill:fraction_mul_div',
  pct: 'skill:percent',
  trick: 'skill:mental_trick',
  signed: 'skill:signed',
  eq: 'skill:linear_eq',
} as const;

export const ALL_MATH_SKILLS: readonly MathSkillTag[] = Object.values(SK);

export const GRADE_BAND_KINDS: Readonly<Record<GradeBand, readonly MathQuestionKind[]>> = {
  'G1-3': ['math.arithmetic', 'math.inverse', 'math.twostep', 'math.mental_trick'],
  'G4-6': [
    'math.arithmetic',
    'math.inverse',
    'math.twostep',
    'math.decimal',
    'math.fraction',
    'math.percent',
    'math.mental_trick',
  ],
  'G7-9': [
    'math.twostep',
    'math.decimal',
    'math.fraction',
    'math.percent',
    'math.mental_trick',
    'math.signed',
    'math.linear_eq',
  ],
};

export const GRADE_BAND_COST_RANGES: Readonly<Record<GradeBand, readonly [number, number]>> = {
  'G1-3': [1.2, 3.6],
  'G4-6': [3.7, 6.7],
  'G7-9': [6.8, 9.8],
};

export const DEFAULT_KIND_GRADE_BAND: Readonly<Record<MathQuestionKind, GradeBand>> = {
  'math.arithmetic': 'G1-3',
  'math.inverse': 'G1-3',
  'math.twostep': 'G4-6',
  'math.decimal': 'G4-6',
  'math.fraction': 'G4-6',
  'math.percent': 'G4-6',
  'math.mental_trick': 'G4-6',
  'math.signed': 'G7-9',
  'math.linear_eq': 'G7-9',
};

export function isKindCompatibleWithGradeBand(
  kind: MathQuestionKind,
  gradeBand: GradeBand,
): boolean {
  return GRADE_BAND_KINDS[gradeBand].includes(kind);
}

export interface ClassifyMathSkillsInput {
  readonly kind: MathQuestionKind;
  readonly operation: MathOperation;
  readonly left?: number;
  readonly right?: number;
  readonly answerValue?: number;
  readonly unknownSlot?: MathUnknownSlot;
  readonly hasRemainder?: boolean;
  readonly hasCarry?: boolean;
  readonly hasBorrow?: boolean;
  readonly hasParens?: boolean;
  readonly unlikeDen?: boolean;
}

export function classifyMathSkills(input: ClassifyMathSkillsInput): {
  readonly primary: MathSkillTag;
  readonly secondary: readonly MathSkillTag[];
} {
  const isMulDiv = input.operation === 'multiply' || input.operation === 'divide';
  const baseOp = isMulDiv ? SK.mulDiv : SK.addSub;

  switch (input.kind) {
    case 'math.linear_eq':
      return { primary: SK.eq, secondary: [input.hasParens ? SK.paren : SK.invMul] };
    case 'math.signed':
      return { primary: SK.signed, secondary: [baseOp] };
    case 'math.mental_trick':
      return { primary: SK.trick, secondary: [isMulDiv ? SK.mulDiv : SK.comp100] };
    case 'math.percent':
      return { primary: SK.pct, secondary: [SK.mulDiv] };
    case 'math.fraction':
      return isMulDiv
        ? { primary: SK.fracMul, secondary: [SK.mulDiv] }
        : { primary: input.unlikeDen ? SK.fracDiff : SK.fracSame, secondary: [SK.addSub] };
    case 'math.decimal':
      return { primary: isMulDiv ? SK.decMul : SK.decAdd, secondary: [baseOp] };
    case 'math.twostep':
      return input.hasParens
        ? { primary: SK.paren, secondary: [SK.two] }
        : { primary: SK.two, secondary: [SK.mulDiv, SK.addSub] };
    case 'math.inverse': {
      const sec: MathSkillTag[] = [baseOp];
      if (input.hasCarry) sec.push(SK.carry);
      if (input.hasBorrow) sec.push(SK.borrow);
      return { primary: isMulDiv ? SK.invMul : SK.invAdd, secondary: sec };
    }
    case 'math.arithmetic':
    default: {
      if (input.hasRemainder) return { primary: SK.rem, secondary: [SK.mulDiv] };
      if ((input.answerValue ?? 0) < 0) return { primary: SK.signed, secondary: [SK.addSub] };
      const a = input.left ?? 0;
      const b = input.right ?? 0;
      if (input.operation === 'add') {
        if (a + b === 100 && a >= 10 && b >= 10) return { primary: SK.comp100, secondary: [SK.addSub] };
        return input.hasCarry ? { primary: SK.carry, secondary: [SK.addSub] } : { primary: SK.addSub, secondary: [] };
      }
      if (input.operation === 'subtract') {
        if (a === 100 && b >= 10 && b <= 90) return { primary: SK.comp100, secondary: [SK.addSub] };
        return input.hasBorrow ? { primary: SK.borrow, secondary: [SK.addSub] } : { primary: SK.addSub, secondary: [] };
      }
      const in69 =
        input.operation === 'multiply'
          ? (a >= 6 && a <= 9 && b >= 2 && b <= 9) || (b >= 6 && b <= 9 && a >= 2 && a <= 9)
          : b >= 6 && b <= 9 && (input.answerValue ?? 0) >= 2 && (input.answerValue ?? 0) <= 9;
      return in69 ? { primary: SK.t69, secondary: [SK.mulDiv] } : { primary: SK.mulDiv, secondary: [] };
    }
  }
}
