import type { ReviewRating } from '../core/contracts.ts';
import {
  FSRS6Algorithm,
  FSRS6_DEFAULT_WEIGHTS,
  FSRS6_MODEL_BOUNDS,
  Rating,
  forgettingCurve,
  type Grade,
} from './_vendor/fsrs6.js';

export const DAY_MS = 86_400_000;
export const FIRST_MISS_COOLDOWN_MS = 15_000;
export const REPEAT_MISS_COOLDOWN_MS = 60_000;
export const DEFAULT_DESIRED_RETENTION = 0.9;
const SHORT_TERM_WINDOW_DAYS = 1 / 24;

export interface FsrsCard {
  readonly stability: number;
  readonly difficulty: number;
  readonly lastReviewedMs: number;
  readonly dueAtMs: number;
  readonly intervalDays: number;
  readonly reps: number;
  readonly lapses: number;
  readonly consecutiveLapses: number;
  readonly lastRating?: ReviewRating;
}

export interface ScheduleFsrsOptions {
  readonly nowMs?: number;
  readonly desiredRetention?: number;
  readonly enableShortTerm?: boolean;
  readonly weights?: readonly number[];
}

export interface CooldownEntry {
  readonly id: string;
  readonly missCount: number;
  readonly cooldownMs: number;
  readonly enqueuedAtMs: number;
  readonly readyAtMs: number;
}

const DEFAULT_ALGO = new FSRS6Algorithm(FSRS6_DEFAULT_WEIGHTS, true, FSRS6_MODEL_BOUNDS);

const getAlgorithm = (weights?: readonly number[], enableShortTerm = true): FSRS6Algorithm => {
  if (!weights && enableShortTerm) {
    return DEFAULT_ALGO;
  }
  return new FSRS6Algorithm(weights ?? FSRS6_DEFAULT_WEIGHTS, enableShortTerm, FSRS6_MODEL_BOUNDS);
};

export function createFsrsCard(nowMs = 0): FsrsCard {
  const safeNow = Number.isFinite(nowMs) ? Math.max(0, nowMs) : 0;
  return {
    stability: 0,
    difficulty: 0,
    lastReviewedMs: safeNow,
    dueAtMs: safeNow,
    intervalDays: 0,
    reps: 0,
    lapses: 0,
    consecutiveLapses: 0,
  };
}

export function getCooldownMsForLapseCount(consecutiveLapses: number): number {
  return consecutiveLapses <= 1 ? FIRST_MISS_COOLDOWN_MS : REPEAT_MISS_COOLDOWN_MS;
}

export function scheduleFsrsCard(
  card: FsrsCard,
  rating: ReviewRating,
  elapsedDays: number,
  options?: ScheduleFsrsOptions,
): FsrsCard {
  const safeElapsed = Number.isFinite(elapsedDays) ? Math.max(0, elapsedDays) : 0;
  const nowMs = options?.nowMs ?? card.lastReviewedMs + Math.round(safeElapsed * DAY_MS);
  const desiredRetention = options?.desiredRetention ?? DEFAULT_DESIRED_RETENTION;
  const enableShortTerm = options?.enableShortTerm ?? true;
  const algo = getAlgorithm(options?.weights, enableShortTerm);

  const isBrandNew = card.stability <= 0 || card.difficulty <= 0;
  const prevMemory = isBrandNew
    ? null
    : { stability: card.stability, difficulty: card.difficulty };
  const effectiveElapsed =
    isBrandNew || (enableShortTerm && safeElapsed < SHORT_TERM_WINDOW_DAYS) ? 0 : safeElapsed;

  const nextState = algo.next_state(prevMemory, effectiveElapsed, rating as Grade);
  const intervalDays = algo.next_interval(nextState.stability, desiredRetention);

  if (rating === Rating.Again) {
    const consecutiveLapses = card.consecutiveLapses + 1;
    const cooldownMs = getCooldownMsForLapseCount(consecutiveLapses);
    return {
      stability: nextState.stability,
      difficulty: nextState.difficulty,
      lastReviewedMs: nowMs,
      dueAtMs: nowMs + cooldownMs,
      intervalDays,
      reps: card.reps + 1,
      lapses: card.lapses + 1,
      consecutiveLapses,
      lastRating: rating,
    };
  }

  return {
    stability: nextState.stability,
    difficulty: nextState.difficulty,
    lastReviewedMs: nowMs,
    dueAtMs: nowMs + intervalDays * DAY_MS,
    intervalDays,
    reps: card.reps + 1,
    lapses: card.lapses,
    consecutiveLapses: 0,
    lastRating: rating,
  };
}

export function getCardRetrievability(
  card: FsrsCard,
  nowMs: number,
  weights: readonly number[] = FSRS6_DEFAULT_WEIGHTS,
): number {
  if (card.stability <= 0) return 0;
  const elapsedDays = Math.max(0, (nowMs - card.lastReviewedMs) / DAY_MS);
  return forgettingCurve(weights, elapsedDays, card.stability);
}

/**
 * In-session short-term cooldown queue:
 * Again (1st miss) -> 15s cooldown; consecutive miss (2nd+) -> 60s cooldown;
 * Hard/Good/Easy clears the item back into long-term FSRS scheduling.
 */
export class ShortTermCooldownQueue {
  private readonly map = new Map<string, CooldownEntry>();

  static fromEntries(entries: readonly CooldownEntry[]): ShortTermCooldownQueue {
    const queue = new ShortTermCooldownQueue();
    for (const entry of entries) {
      if (entry && typeof entry.id === 'string' && Number.isFinite(entry.readyAtMs)) {
        queue.map.set(entry.id, { ...entry });
      }
    }
    return queue;
  }

  record(id: string, rating: ReviewRating, nowMs: number): CooldownEntry | null {
    if (rating !== Rating.Again) {
      this.map.delete(id);
      return null;
    }
    const prev = this.map.get(id);
    const missCount = (prev?.missCount ?? 0) + 1;
    const cooldownMs = getCooldownMsForLapseCount(missCount);
    const entry: CooldownEntry = {
      id,
      missCount,
      cooldownMs,
      enqueuedAtMs: nowMs,
      readyAtMs: nowMs + cooldownMs,
    };
    this.map.set(id, entry);
    return entry;
  }

  isCoolingDown(id: string, nowMs: number): boolean {
    const entry = this.map.get(id);
    return entry !== undefined && nowMs < entry.readyAtMs;
  }

  getCooldownRemainingMs(id: string, nowMs: number): number {
    const entry = this.map.get(id);
    if (!entry) return 0;
    return Math.max(0, entry.readyAtMs - nowMs);
  }

  getReadyIds(nowMs: number): string[] {
    const ready: CooldownEntry[] = [];
    for (const entry of this.map.values()) {
      if (nowMs >= entry.readyAtMs) ready.push(entry);
    }
    ready.sort((a, b) => {
      if (a.readyAtMs !== b.readyAtMs) return a.readyAtMs - b.readyAtMs;
      if (b.missCount !== a.missCount) return b.missCount - a.missCount;
      return a.id.localeCompare(b.id);
    });
    return ready.map((entry) => entry.id);
  }

  getEntry(id: string): CooldownEntry | undefined {
    return this.map.get(id);
  }

  clear(id: string): void {
    this.map.delete(id);
  }

  entries(): CooldownEntry[] {
    return Array.from(this.map.values());
  }
}
