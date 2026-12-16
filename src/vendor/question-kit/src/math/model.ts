import type {
  GeneratedQuestion,
  GradeBand,
  MathQuestionKind,
  ResponseMode,
  Rng,
} from '../core/contracts.ts';

export type MathOperation = 'add' | 'subtract' | 'multiply' | 'divide';
export type MathUnknownSlot = 'result' | 'left' | 'right';

export type MathSkillTag =
  | 'op:add_sub'
  | 'op:mul_div'
  | 'skill:carry'
  | 'skill:borrow'
  | 'skill:complement100'
  | 'skill:table_6_9'
  | 'skill:remainder'
  | 'skill:inverse_add_sub'
  | 'skill:inverse_mul_div'
  | 'skill:twostep_order'
  | 'skill:parens'
  | 'skill:decimal_add_sub'
  | 'skill:decimal_mul_div'
  | 'skill:fraction_same_den'
  | 'skill:fraction_diff_den'
  | 'skill:fraction_mul_div'
  | 'skill:percent'
  | 'skill:mental_trick'
  | 'skill:signed'
  | 'skill:linear_eq';

export type MathDistractorTrap =
  | 'forgot-carry'
  | 'forgot-borrow'
  | 'smaller-from-larger'
  | 'borrow-across-zero-skip'
  | 'times-table-neighbor'
  | 'digit-swap'
  | 'place-value-off-by-ten'
  | 'quotient-slip'
  | 'remainder-slip'
  | 'remainder-swap'
  | 'inverse-op-confusion'
  | 'operand-confusion'
  | 'add-before-mul'
  | 'ignore-parens'
  | 'decimal-point-misalign'
  | 'decimal-mul-count-error'
  | 'decimal-div-shift-error'
  | 'frac-add-tops-bottoms'
  | 'frac-keep-first-den'
  | 'frac-div-no-invert'
  | 'frac-cross-mul'
  | 'pct-decimal-10x'
  | 'pct-complement'
  | 'mental-trick-carry-miss'
  | 'neg-mul-sign-flip'
  | 'sign-slip'
  | 'eq-move-term-no-sign-flip'
  | 'eq-div-before-sub'
  | 'eq-forgot-coef-div'
  | 'close-slip'
  | 'near-miss';

export interface MathCostBreakdown {
  readonly total: number;
  readonly digitLoad: number;
  readonly operationLoad: number;
  readonly carryLoad: number;
  readonly borrowLoad: number;
  readonly tableLoad: number;
  readonly inverseLoad: number;
  readonly remainderLoad: number;
  readonly bracketLoad: number;
  readonly decimalLoad: number;
  readonly fractionLoad: number;
  readonly signedLoad: number;
  readonly algebraLoad: number;
}

export interface MathCostInput {
  readonly kind: MathQuestionKind;
  readonly operations: readonly MathOperation[];
  readonly operands: readonly number[];
  readonly answerMagnitude: number;
  readonly unknownSlot?: MathUnknownSlot;
  readonly hasRemainder?: boolean;
  readonly hasParens?: boolean;
  readonly mixedPrecedence?: boolean;
  readonly decimalPlaces?: number;
  readonly decimalMisaligned?: boolean;
  readonly fractionUnlikeDen?: boolean;
  readonly fractionNeedsReduce?: boolean;
  readonly maxDenominator?: number;
  readonly hasNegative?: boolean;
  readonly doubleNegative?: boolean;
  readonly equationVariant?: 'one_step' | 'ax_b_c' | 'parens' | 'both_sides';
  readonly mentalTrickDiscount?: number;
}

export interface ScaledDecimal {
  readonly intVal: number;
  readonly scale: number;
}

export interface DistractorCandidate {
  readonly value: string;
  readonly trap: MathDistractorTrap;
  readonly strength?: number;
}

export interface MathGenerationSpec {
  readonly seed?: string | number;
  readonly rng?: Rng;
  readonly gradeBand?: GradeBand;
  readonly kind?: MathQuestionKind | readonly MathQuestionKind[];
  readonly targetCost?: readonly [number, number];
  readonly responseMode?: Exclude<ResponseMode, 'match'>;
  readonly optionCount?: number;
  readonly skillFocus?: MathSkillTag;
  readonly allowRemainder?: boolean;
  readonly allowNegative?: boolean;
}

export interface GeneratedMathQuestion extends GeneratedQuestion {
  readonly subject: 'math';
  readonly kind: MathQuestionKind;
  readonly responseMode: Exclude<ResponseMode, 'match'>;
  readonly skills: {
    readonly primary: MathSkillTag;
    readonly secondary: readonly MathSkillTag[];
  };
  readonly costBreakdown: MathCostBreakdown;
}
