export const DEFAULT_RASCH_THETA = 4.0;
export const DEFAULT_RASCH_K = 0.35;
export const MIN_RASCH_COST = 1.0;
export const MAX_RASCH_COST = 10.0;
export const DEFAULT_MIN_THETA = 1.0;
export const DEFAULT_MAX_THETA = 12.5;
export const FLOW_HIT_PROB_LOW = 0.75;
export const FLOW_HIT_PROB_HIGH = 0.85;

export interface RaschUpdateOptions {
  readonly kFactor?: number;
  readonly minTheta?: number;
  readonly maxTheta?: number;
}

export interface TargetCostBandOptions {
  readonly minCost?: number;
  readonly maxCost?: number;
  readonly targetProbRange?: readonly [number, number];
}

const clamp = (value: number, min: number, max: number): number =>
  Math.max(min, Math.min(max, value));

const round2 = (value: number): number => Math.round(value * 100) / 100;
const round4 = (value: number): number => Math.round(value * 10000) / 10000;

/** 1PL-Rasch logistic probability: P(correct | theta, b) = 1 / (1 + exp(-(theta - b))). */
export function expectedCorrectProbability(theta: number, questionCost: number): number {
  return 1 / (1 + Math.exp(-(theta - questionCost)));
}

/** 5-line 1PL-Rasch / Elo continuous ability update using question.cost directly as difficulty b. */
export function updateRaschTheta(
  theta: number,
  questionCost: number,
  correct: boolean,
  options?: RaschUpdateOptions,
): number {
  const k = options?.kFactor ?? DEFAULT_RASCH_K;
  const minTheta = options?.minTheta ?? DEFAULT_MIN_THETA;
  const maxTheta = options?.maxTheta ?? DEFAULT_MAX_THETA;
  const expected = 1 / (1 + Math.exp(-(theta - questionCost)));
  return round4(clamp(theta + k * ((correct ? 1 : 0) - expected), minTheta, maxTheta));
}

/**
 * Invert p = 1 / (1 + exp(-(theta - b))) to anchor targetCostBand at 75%-85% flow hit rate:
 *   b = theta - ln(p / (1 - p)).
 */
export function getTargetCostBand(
  theta: number,
  options?: TargetCostBandOptions,
): readonly [number, number] {
  const minCost = options?.minCost ?? MIN_RASCH_COST;
  const maxCost = options?.maxCost ?? MAX_RASCH_COST;
  const pLow = options?.targetProbRange?.[0] ?? FLOW_HIT_PROB_LOW;
  const pHigh = options?.targetProbRange?.[1] ?? FLOW_HIT_PROB_HIGH;
  const logitLow = Math.log(pLow / (1 - pLow));
  const logitHigh = Math.log(pHigh / (1 - pHigh));

  let bMin = clamp(theta - logitHigh, minCost, maxCost);
  let bMax = clamp(theta - logitLow, minCost, maxCost);

  if (bMax - bMin < 0.5) {
    if (bMin <= minCost + 0.01) {
      bMax = Math.min(maxCost, minCost + 1.0);
    } else if (bMax >= maxCost - 0.01) {
      bMin = Math.max(minCost, maxCost - 1.0);
    }
  }

  return [round2(bMin), round2(Math.max(bMin, bMax))];
}
