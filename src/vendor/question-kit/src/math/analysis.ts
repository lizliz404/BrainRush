import type { QuestionOption, Rng } from '../core/contracts.ts';
import { shuffleCopy } from '../core/rng.ts';
import { countAdditionCarries, countSubtractionBorrows } from './cost.ts';
import type {
  DistractorCandidate,
  MathDistractorTrap,
} from './model.ts';

/**
 * Brown & Burton (1978) BUGGY mal-rule: subtracting smaller digit from larger digit
 * in each column without borrowing (e.g., 52 - 18 -> |5-1|=4, |2-8|=6 -> 46).
 */
export function smallerFromLargerBug(left: number, right: number): number | null {
  if (!Number.isInteger(left) || !Number.isInteger(right) || left <= right || right < 0) {
    return null;
  }
  if (countSubtractionBorrows(left, right) === 0) return null;
  let a = left;
  let b = right;
  let result = 0;
  let place = 1;
  while (a > 0 || b > 0) {
    const da = a % 10;
    const db = b % 10;
    result += Math.abs(da - db) * place;
    place *= 10;
    a = Math.floor(a / 10);
    b = Math.floor(b / 10);
  }
  return result === left - right ? null : result;
}

/**
 * Brown & Burton (1978) BUGGY mal-rule: column addition without carry propagation
 * (e.g., 28 + 28 -> 46, or 47 + 38 -> 75).
 */
export function addWithoutCarryBug(left: number, right: number): number | null {
  if (!Number.isInteger(left) || !Number.isInteger(right) || left < 0 || right < 0) {
    return null;
  }
  if (countAdditionCarries(left, right) === 0) return null;
  let a = left;
  let b = right;
  let result = 0;
  let place = 1;
  while (a > 0 || b > 0) {
    const sumDigit = ((a % 10) + (b % 10)) % 10;
    result += sumDigit * place;
    place *= 10;
    a = Math.floor(a / 10);
    b = Math.floor(b / 10);
  }
  return result === left + right ? null : result;
}

/** Reverse digits of a two-digit positive integer (e.g., 56 -> 65) when digits differ. */
export function reverseTwoDigits(value: number): number | null {
  if (!Number.isInteger(value) || value < 10 || value > 99) return null;
  const ones = value % 10;
  const tens = Math.floor(value / 10);
  if (ones === 0 || ones === tens) return null;
  return ones * 10 + tens;
}

export interface BuildChoiceOptionsParams {
  readonly correctValue: string;
  readonly correctDisplay?: string;
  readonly optionCount: number;
  readonly rng: Rng;
  readonly structuredTraps: readonly DistractorCandidate[];
  readonly fallbackBuilder: (attempt: number) => DistractorCandidate | null;
  readonly isEquivalent?: (a: string, b: string) => boolean;
}

export function buildChoiceOptions(params: BuildChoiceOptionsParams): QuestionOption[] {
  const {
    correctValue,
    correctDisplay,
    optionCount,
    rng,
    structuredTraps,
    fallbackBuilder,
    isEquivalent,
  } = params;

  const chosen: QuestionOption[] = [
    {
      value: correctValue,
      display: correctDisplay ?? correctValue,
      isCorrect: true,
    },
  ];

  const isDuplicate = (candidateValue: string): boolean => {
    for (const existing of chosen) {
      if (existing.value === candidateValue) return true;
      if (isEquivalent && isEquivalent(existing.value, candidateValue)) return true;
    }
    return false;
  };

  const tryAdd = (candidate: DistractorCandidate | null | undefined): boolean => {
    if (!candidate || !candidate.value) return false;
    if (isDuplicate(candidate.value)) return false;
    chosen.push({
      value: candidate.value,
      display: candidate.value,
      isCorrect: false,
      trap: candidate.trap,
    });
    return true;
  };

  // Prioritize strongest mal-rules first, with slight deterministic variety via shuffled buckets
  const highTraps = shuffleCopy(
    rng,
    structuredTraps.filter((t) => (t.strength ?? 0.8) >= 0.85),
  );
  const mediumTraps = shuffleCopy(
    rng,
    structuredTraps.filter((t) => (t.strength ?? 0.8) < 0.85),
  );

  for (const trap of highTraps) {
    if (chosen.length >= optionCount) break;
    tryAdd(trap);
  }
  for (const trap of mediumTraps) {
    if (chosen.length >= optionCount) break;
    tryAdd(trap);
  }

  for (let attempt = 0; attempt < 200 && chosen.length < optionCount; attempt += 1) {
    tryAdd(fallbackBuilder(attempt));
  }

  return shuffleCopy(rng, chosen);
}

export function classifyFallbackNumericTrap(
  candidate: number,
  correct: number,
): MathDistractorTrap {
  if (candidate === -correct && correct !== 0) return 'sign-slip';
  if (reverseTwoDigits(correct) === candidate) return 'digit-swap';
  if (Math.abs(candidate - correct) === 10) return 'place-value-off-by-ten';
  if (Math.abs(candidate - correct) <= 3) return 'close-slip';
  return 'near-miss';
}
