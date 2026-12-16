import type { Rng } from './contracts.ts';

/**
 * FNV-1a 32-bit string hash -> unsigned 32-bit integer seed.
 * Deterministic across Web V8, JSCore, SpiderMonkey, and WeChat Mini-Game VMs.
 */
export function hashSeed(seed: string | number): number {
  if (typeof seed === 'number' && Number.isFinite(seed)) {
    return (seed >>> 0) || 0x9e3779b9;
  }
  const str = String(seed);
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h || 0x9e3779b9;
}

/**
 * Mulberry32 deterministic PRNG returning floats in [0, 1).
 * Zero global state, zero Math.random usage.
 */
export function createSeededRng(seed: string | number): Rng {
  let state = hashSeed(seed);
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Random integer in inclusive [min, max]. */
export function randomInt(rng: Rng, min: number, max: number): number {
  const lo = Math.ceil(min);
  const hi = Math.floor(max);
  if (hi <= lo) return lo;
  return lo + Math.floor(rng() * (hi - lo + 1));
}

/** Pick one element from a non-empty array. */
export function pickOne<T>(rng: Rng, items: readonly T[]): T {
  const idx = Math.floor(rng() * items.length);
  return items[idx]!;
}

/** In-place Fisher-Yates shuffle returning the same array. */
export function shuffleInPlace<T>(rng: Rng, items: T[]): T[] {
  for (let i = items.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = items[i]!;
    items[i] = items[j]!;
    items[j] = tmp;
  }
  return items;
}

/** Non-mutating shuffle returning a new array. */
export function shuffleCopy<T>(rng: Rng, items: readonly T[]): T[] {
  return shuffleInPlace(rng, items.slice());
}

/**
 * O(k) partial Fisher-Yates sampling of `k` distinct indices in [0, n)
 * without allocating a length-n array when k << n.
 */
export function sampleDistinctIndices(rng: Rng, n: number, k: number): number[] {
  const count = Math.max(0, Math.min(n, k));
  if (count === 0) return [];
  const chosen: number[] = [];
  const swapped = new Map<number, number>();
  for (let i = 0; i < count; i += 1) {
    const j = i + Math.floor(rng() * (n - i));
    const valJ = swapped.has(j) ? swapped.get(j)! : j;
    const valI = swapped.has(i) ? swapped.get(i)! : i;
    swapped.set(j, valI);
    chosen.push(valJ);
  }
  return chosen;
}
