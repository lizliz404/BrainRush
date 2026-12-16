export type RatingValue = 0 | 1 | 2 | 3 | 4;
export type Grade = 1 | 2 | 3 | 4;

export declare const Rating: Readonly<{
  readonly Manual: 0;
  readonly Again: 1;
  readonly Hard: 2;
  readonly Good: 3;
  readonly Easy: 4;
}>;

export interface FSRSState {
  stability: number;
  difficulty: number;
}

export interface FSRSModelBounds {
  readonly sMin: number;
  readonly sMax: number;
  readonly dMin: number;
  readonly dMax: number;
}

export declare const FSRS6_DECAY: number;
export declare const FSRS6_MODEL_BOUNDS: FSRSModelBounds;
export declare const FSRS6_DEFAULT_WEIGHTS: readonly number[];

export declare function computeDecayFactor(decayOrParams: number | readonly number[]): {
  decay: number;
  factor: number;
};

export declare function forgettingCurve(
  decayOrParams: number | readonly number[],
  elapsed_days: number,
  stability: number,
): number;

export declare class FSRS6Algorithm {
  readonly forgetting_curve: (elapsed_days: number, stability: number) => number;
  constructor(weights: readonly number[], enableShortTerm: boolean, bounds: FSRSModelBounds);
  init_stability(g: Grade): number;
  init_difficulty(g: Grade): number;
  next_interval(s: number, desired_retention: number): number;
  linear_damping(delta_d: number, old_d: number): number;
  next_difficulty(d: number, g: Grade): number;
  mean_reversion(init: number, current: number): number;
  next_recall_stability(d: number, s: number, r: number, g: Grade): number;
  next_forget_stability(d: number, s: number, r: number): number;
  next_short_term_stability(s: number, g: Grade): number;
  next_state(memory_state: FSRSState | null, t: number, g: RatingValue, r?: number): FSRSState;
}
