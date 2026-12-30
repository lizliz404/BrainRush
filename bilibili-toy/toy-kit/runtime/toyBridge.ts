import type { ToyBridge, ToyContainerState, ToySafeArea, ToySdkError, ToySdkGlobal } from './types';

const RATE_LIMIT_CODE = 307044;

function isRateLimitError(err: unknown): boolean {
  if (!err || typeof err !== 'object') return false;
  const e = err as ToySdkError;
  return e.type === 'http_error' && Number(e.code) === RATE_LIMIT_CODE;
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function withBackoff<T>(fn: () => Promise<T>, maxRetries = 3, baseMs = 500): Promise<T> {
  let attempt = 0;
  while (true) {
    try {
      return await fn();
    } catch (err) {
      if (!isRateLimitError(err) || attempt >= maxRetries) throw err;
      const delay = baseMs * Math.pow(2, attempt) + Math.floor(Math.random() * 120);
      attempt += 1;
      await sleep(delay);
    }
  }
}

function extractSafeArea(state?: ToyContainerState | null): ToySafeArea {
  const s = state?.safeArea;
  const capBottom = state?.capsule?.bottom ?? 0;
  return {
    top: Math.max(0, Number(s?.top) || 0, Number(capBottom) || 0),
    right: Math.max(0, Number(s?.right) || 0),
    bottom: Math.max(0, Number(s?.bottom) || 0),
    left: Math.max(0, Number(s?.left) || 0),
  };
}

function getToyGlobal(): ToySdkGlobal | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as { toy?: ToySdkGlobal };
  return w.toy && typeof w.toy === 'object' ? w.toy : null;
}

export function createToyBridge(options?: { flushDelayMs?: number }): ToyBridge {
  const flushDelayMs = Math.max(150, options?.flushDelayMs ?? 1200);
  let safe: ToySafeArea = { top: 0, right: 0, bottom: 0, left: 0 };
  const listeners = new Set<(next: ToySafeArea) => void>();
  const pendingCloud: Record<string, string> = {};
  const bestScores = new Map<number, number>();
  let flushTimer: ReturnType<typeof setTimeout> | null = null;
  let unsubscribeContainer: (() => void) | null = null;
  let flushInFlight: Promise<void> | null = null;

  const memoryFallback = new Map<string, string>();
  const getLocal = (key: string): string | null => {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return memoryFallback.get(key) ?? null;
    }
  };
  const setLocal = (key: string, value: string): void => {
    const str = String(value);
    memoryFallback.set(key, str);
    try {
      window.localStorage.setItem(key, str);
    } catch {
      // ignore private mode errors
    }
  };

  const emitSafe = (state?: ToyContainerState | null) => {
    const next = extractSafeArea(state);
    if (
      next.top === safe.top &&
      next.right === safe.right &&
      next.bottom === safe.bottom &&
      next.left === safe.left
    ) {
      return;
    }
    safe = next;
    for (const cb of listeners) cb(safe);
  };

  const sdk = getToyGlobal();
  if (sdk?.getContainerState) {
    void sdk.getContainerState().then(emitSafe).catch(() => {});
  }
  if (sdk?.onContainerStateChange) {
    const maybeUnsub = sdk.onContainerStateChange(emitSafe);
    if (typeof maybeUnsub === 'function') unsubscribeContainer = maybeUnsub;
  }

  const flushCloud = async (): Promise<void> => {
    if (flushTimer !== null) {
      clearTimeout(flushTimer);
      flushTimer = null;
    }
    const keys = Object.keys(pendingCloud);
    if (keys.length === 0) return;
    if (flushInFlight) {
      await flushInFlight;
      return flushCloud();
    }
    const batch: Record<string, string> = {};
    for (const k of keys) {
      batch[k] = pendingCloud[k];
      delete pendingCloud[k];
      setLocal(k, batch[k]);
    }
    const activeSdk = getToyGlobal();
    if (!activeSdk?.setCloudStorage) return;
    flushInFlight = withBackoff(() => activeSdk.setCloudStorage!(batch))
      .catch(() => {
        // Retain unsent keys only if nothing newer replaced them.
        for (const [k, v] of Object.entries(batch)) {
          if (!(k in pendingCloud)) pendingCloud[k] = v;
        }
      })
      .finally(() => {
        flushInFlight = null;
      });
    await flushInFlight;
  };

  const onPageHide = () => {
    void flushCloud();
  };
  if (typeof window !== 'undefined') {
    window.addEventListener('pagehide', onPageHide);
  }

  return {
    get available() {
      return getToyGlobal() !== null;
    },
    getSafeArea() {
      return safe;
    },
    onSafeAreaChange(cb) {
      listeners.add(cb);
      cb(safe);
      return () => {
        listeners.delete(cb);
      };
    },
    async setContainerMode(req) {
      const activeSdk = getToyGlobal();
      if (!activeSdk?.setContainerMode) return;
      try {
        await activeSdk.setContainerMode(req);
      } catch {
        // unsupported container version or desktop browser
      }
    },
    async loadCloud(keys) {
      const out: Record<string, string> = {};
      for (const key of keys) {
        const local = getLocal(key);
        if (local !== null) out[key] = local;
      }
      const activeSdk = getToyGlobal();
      if (!activeSdk?.getCloudStorage || keys.length === 0) return out;
      try {
        const remote = await withBackoff(() => activeSdk.getCloudStorage!(keys));
        if (remote && typeof remote === 'object') {
          for (const [k, v] of Object.entries(remote)) {
            if (v !== undefined && v !== null) {
              out[k] = String(v);
              setLocal(k, String(v));
            }
          }
        }
      } catch {
        // fallback to cached local values
      }
      return out;
    },
    async saveCloudBatch(items, opts) {
      for (const [k, v] of Object.entries(items)) {
        const str = String(v);
        pendingCloud[k] = str;
        setLocal(k, str);
      }
      if (opts?.immediate) {
        await flushCloud();
        return;
      }
      if (flushTimer === null) {
        flushTimer = setTimeout(() => {
          flushTimer = null;
          void flushCloud();
        }, flushDelayMs);
      }
    },
    flushCloud,
    async submitScore(rankId, score) {
      const safeScore = Number(score);
      if (!Number.isFinite(safeScore) || safeScore <= 0) return;
      const prev = bestScores.get(rankId) ?? -Infinity;
      if (safeScore <= prev) return;
      bestScores.set(rankId, safeScore);
      const activeSdk = getToyGlobal();
      if (!activeSdk?.submitScore) return;
      try {
        await withBackoff(() => activeSdk.submitScore!({ rankId, score: safeScore }));
      } catch {
        // Keep local best; do not tight-loop retry.
      }
    },
    getLocal,
    setLocal,
    destroy() {
      if (flushTimer !== null) clearTimeout(flushTimer);
      unsubscribeContainer?.();
      listeners.clear();
      if (typeof window !== 'undefined') {
        window.removeEventListener('pagehide', onPageHide);
      }
    },
  };
}
