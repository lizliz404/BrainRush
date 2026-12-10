import type { GeneratedQuestion, QuestionKind } from './contracts';

export type MathSkillTag =
  | 'op:add_sub'
  | 'op:mul_div'
  | 'skill:carry'
  | 'skill:borrow'
  | 'skill:complement100'
  | 'skill:table_6_9'
  | 'skill:remainder'
  | 'skill:signed';

export type MathOperation = 'add' | 'subtract' | 'multiply' | 'divide';
export type MathUnknownSlot = 'result' | 'left' | 'right';

export type MathTemplateId =
  | 'standard.binary'
  | 'complement100.subtract'
  | 'complement100.add'
  | 'carry.add'
  | 'borrow.subtract'
  | 'table-6-9.multiply'
  | 'table-6-9.divide'
  | 'remainder.divide'
  | 'signed.subtract'
  | 'inverse.add.left'
  | 'inverse.add.right'
  | 'inverse.subtract.right'
  | 'inverse.multiply.right';

export type MathAnswer =
  | { type: 'integer'; value: number }
  | { type: 'division-remainder'; quotient: number; remainder: number };

export interface MathCostBreakdown {
  total: number;
  digitLoad: number;
  operationLoad: number;
  carryLoad: number;
  borrowLoad: number;
  tableLoad: number;
  inverseLoad: number;
  remainderLoad: number;
  signedLoad: number;
}

export interface MathQuestionStructure {
  operation: MathOperation;
  operands: {
    left: number;
    right: number;
  };
  unknown: MathUnknownSlot;
  answer: MathAnswer;
  template: MathTemplateId;
  intendedSkill?: MathSkillTag;
  cost?: MathCostBreakdown;
}

export interface GeneratedMathQuestion extends GeneratedQuestion {
  kind: Extract<QuestionKind, 'math.arithmetic' | 'math.missing-operand'>;
  skills: {
    primary: MathSkillTag;
    secondary: MathSkillTag[];
    attribution: 'explicit' | 'inferred';
  };
  math: MathQuestionStructure;
}
