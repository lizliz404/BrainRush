import type { QuestionTrap } from './contracts';
import { computeMathCost, countAdditionCarries, countSubtractionBorrows } from './math-cost';
import type { GeneratedMathQuestion, MathCostBreakdown } from './math-model';

export interface AnalyzedMathQuestion extends GeneratedMathQuestion {
  math: GeneratedMathQuestion['math'] & {
    cost: MathCostBreakdown;
  };
}

const reverseDigits = (value: number): number | null => {
  if (!Number.isInteger(value) || value < 10 || value > 99) return null;
  const ones = value % 10;
  const tens = Math.floor(value / 10);
  if (ones === 0 || ones === tens) return null;
  return ones * 10 + tens;
};

const numericTrap = (
  candidate: number,
  correct: number,
  operation: GeneratedMathQuestion['math']['operation'],
  left: number,
  right: number,
  unknown: GeneratedMathQuestion['math']['unknown'],
): QuestionTrap => {
  if (candidate === -correct) return { kind: 'sign-slip', strength: 0.9 };

  if (operation === 'multiply') {
    const neighborProducts = [(left + 1) * right, (left - 1) * right, left * (right + 1), left * (right - 1)];
    if (neighborProducts.includes(candidate)) return { kind: 'times-table-neighbor', strength: 1 };
    if (unknown !== 'result' && candidate === left) return { kind: 'operand-confusion', strength: 0.85 };
  }

  if (operation === 'add' && correct - candidate === 10 && countAdditionCarries(left, right) > 0) {
    return { kind: 'forgot-carry', strength: 1 };
  }
  if (operation === 'subtract' && candidate - correct === 10 && countSubtractionBorrows(left, right) > 0) {
    return { kind: 'forgot-borrow', strength: 1 };
  }
  if (reverseDigits(correct) === candidate) {
    return { kind: 'digit-swap', strength: 0.85 };
  }
  if (Math.abs(candidate - correct) === 10) {
    return { kind: 'place-value-off-by-ten', strength: 0.8 };
  }
  if (Math.abs(candidate - correct) <= 3) {
    return { kind: 'close-slip', strength: 0.65 };
  }
  return { kind: 'near-miss', strength: 0.45 };
};

const remainderTrap = (candidate: string, correct: string): QuestionTrap => {
  const parse = (value: string) => value.match(/^(\d+)……(\d+)$/);
  const c = parse(candidate);
  const a = parse(correct);
  if (!c || !a) return { kind: 'format-confusion', strength: 0.7 };
  if (c[2] === a[2] && c[1] !== a[1]) return { kind: 'quotient-slip', strength: 0.9 };
  if (c[1] === a[1] && c[2] !== a[2]) return { kind: 'remainder-slip', strength: 0.9 };
  return { kind: 'division-slip', strength: 0.65 };
};

export const analyzeMathQuestion = (question: GeneratedMathQuestion): AnalyzedMathQuestion => {
  const correctOption = question.options.find((option) => option.id === question.correctOptionId);
  if (!correctOption) {
    throw new Error(`Generated math question ${question.id} has no correct option`);
  }

  const correctAnswer = question.math.answer;
  const options = question.options.map((option) => {
    if (option.role !== 'distractor') return option;
    const numericCandidate = Number.parseInt(option.text, 10);
    const trap =
      correctAnswer.type === 'integer' && Number.isFinite(numericCandidate)
        ? numericTrap(
            numericCandidate,
            correctAnswer.value,
            question.math.operation,
            question.math.operands.left,
            question.math.operands.right,
            question.math.unknown,
          )
        : remainderTrap(option.text, correctOption.text);
    return { ...option, trap };
  });

  return {
    ...question,
    options,
    math: {
      ...question.math,
      cost: computeMathCost({
        operation: question.math.operation,
        left: question.math.operands.left,
        right: question.math.operands.right,
        answer: question.math.answer,
        unknown: question.math.unknown,
      }),
    },
  };
};
