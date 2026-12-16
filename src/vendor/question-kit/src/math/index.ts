export { Rational, gcd, lcm } from './rational.ts';

export type {
  DistractorCandidate,
  GeneratedMathQuestion,
  MathCostBreakdown,
  MathCostInput,
  MathDistractorTrap,
  MathGenerationSpec,
  MathOperation,
  MathSkillTag,
  MathUnknownSlot,
  ScaledDecimal,
} from './model.ts';

export {
  ALL_MATH_SKILLS,
  DEFAULT_KIND_GRADE_BAND,
  GRADE_BAND_COST_RANGES,
  GRADE_BAND_KINDS,
  classifyMathSkills,
  isKindCompatibleWithGradeBand,
  type ClassifyMathSkillsInput,
} from './skills.ts';

export {
  computeMathCost,
  countAdditionCarries,
  countSubtractionBorrows,
  digitCount,
  hasBorrowAcrossZero,
  tableFamiliarityCost,
} from './cost.ts';

export {
  addWithoutCarryBug,
  buildChoiceOptions,
  classifyFallbackNumericTrap,
  reverseTwoDigits,
  smallerFromLargerBug,
  type BuildChoiceOptionsParams,
} from './analysis.ts';

export { generateMathBatch, generateMathQuestion } from './generator.ts';
