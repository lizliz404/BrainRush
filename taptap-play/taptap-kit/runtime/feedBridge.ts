import type {
  FeedActivityAction,
  FeedBridge,
  FeedHooks,
  FeedMode,
  FeedRoundResult,
  FeedSafeArea,
  FeedStorage,
  FeedTakeoverInput,
} from './types';

export interface HostMessage {
  __h?: number;
  type?: string;
  mode?: FeedMode;
  safe?: Partial<FeedSafeArea>;
  muted?: boolean;
  on?: boolean;
  visit?: string | number | null;
  resume?: boolean;
  seed?: number;
  ev?: FeedTakeoverInput;
  lang?: string;
}

const FORWARD_ALWAYS = new Set(['PageUp', 'PageDown', 'Escape']);
const FORWARD_DEMO = new Set(['ArrowUp', 'ArrowDown']);

function readInitialFeedStore(): Record<string, string> {
  try {
    const raw = window.name || '{}';
    const parsed = JSON.parse(raw) as { feedStore?: Record<string, unknown> };
    if (!parsed || typeof parsed !== 'object' || !parsed.feedStore || typeof parsed.feedStore !== 'object') {
      return {};
    }
    const clean: Record<string, string> = {};
    for (const [k, v] of Object.entries(parsed.feedStore)) {
      if (v !== undefined && v !== null) clean[k] = String(v);
    }
    return clean;
  } catch {
    return {};
  }
}

function normalizeSafe(raw?: Partial<FeedSafeArea>): FeedSafeArea {
  return {
    top: Math.max(0, Number(raw?.top) || 0),
    right: Math.max(0, Number(raw?.right) || 0),
    bottom: Math.max(0, Number(raw?.bottom) || 0),
  };
}

function createMemoryStorage(
  backing: () => Record<string, string>,
  onWrite: () => void,
): FeedStorage {
  return {
    getItem(key) {
      const store = backing();
      return Object.prototype.hasOwnProperty.call(store, key) ? store[key] : null;
    },
    setItem(key, value) {
      backing()[key] = String(value);
      onWrite();
    },
    removeItem(key) {
      delete backing()[key];
      onWrite();
    },
  };
}

function createStandaloneStorage(): FeedStorage {
  const fallback: Record<string, string> = {};
  return {
    getItem(key) {
      try {
        return window.localStorage.getItem(key);
      } catch {
        return Object.prototype.hasOwnProperty.call(fallback, key) ? fallback[key] : null;
      }
    },
    setItem(key, value) {
      const str = String(value);
      try {
        window.localStorage.setItem(key, str);
      } catch {
        fallback[key] = str;
      }
    },
    removeItem(key) {
      try {
        window.localStorage.removeItem(key);
      } catch {
        delete fallback[key];
      }
    },
  };
}

export function createFeedBridge(options?: { heartbeatMs?: number }): FeedBridge {
  const host = typeof window !== 'undefined' && window.parent !== window ? window.parent : null;
  const inFeed = host !== null;
  const heartbeatMs = Math.max(250, Math.min(1000, options?.heartbeatMs ?? 800));

  let hooks: FeedHooks | null = null;
  let begun = !inFeed;
  let readySent = false;
  let mode: FeedMode = inFeed ? 'ai' : 'human';
  let running = !inFeed;
  let muted = false;
  let visit: string | number | null = null;
  let safe: FeedSafeArea = { top: 0, right: 0, bottom: 0 };
  let resumeFlag = false;
  let seed: number | undefined;
  let dotEl: HTMLDivElement | null = null;
  let dotTimer: number | null = null;
  let destroyed = false;

  const saved: Record<string, string> = inFeed ? readInitialFeedStore() : {};
  let scratch: Record<string, string> = {};

  const send = (type: string, data: Record<string, unknown> = {}) => {
    if (!host || destroyed) return;
    host.postMessage({ ...data, __g: 1, type }, '*');
  };

  const syncStore = () => {
    if (mode === 'human') send('store', { data: saved });
  };

  const storage: FeedStorage = inFeed
    ? createMemoryStorage(
        () => (mode === 'human' ? saved : scratch),
        syncStore,
      )
    : createStandaloneStorage();

  const startCurrent = () => {
    if (!hooks || !begun) return;
    if (mode === 'ai') scratch = {};
    hooks.start(mode === 'human' ? 'player' : 'demo', {
      resume: mode === 'human' ? resumeFlag : false,
      seed,
    });
    if (!running) hooks.pause();
  };

  const beat = () => {
    if (!hooks || !readySent || !running || destroyed) return;
    const snap = hooks.state();
    send('state', snap as unknown as Record<string, unknown>);
  };

  const timer = inFeed ? window.setInterval(beat, heartbeatMs) : null;

  const onMessage = (event: MessageEvent<HostMessage>) => {
    if (!host || event.source !== host || !event.data || event.data.__h !== 1) return;
    const m = event.data;
    if (m.safe) safe = normalizeSafe(m.safe);
    if (typeof m.muted === 'boolean') muted = m.muted;
    if (m.visit !== undefined) visit = m.visit;

    switch (m.type) {
      case 'init': {
        mode = m.mode ?? 'ai';
        resumeFlag = Boolean(m.resume);
        seed = m.seed;
        begun = true;
        hooks?.layout(safe);
        hooks?.mute(muted);
        startCurrent();
        break;
      }
      case 'run': {
        const nextRunning = Boolean(m.on);
        if (running !== nextRunning) {
          running = nextRunning;
          if (running) {
            hooks?.resume();
            beat();
          } else {
            hooks?.pause();
          }
        }
        break;
      }
      case 'mode': {
        const nextMode: FeedMode = m.mode ?? 'ai';
        if (mode !== nextMode) {
          mode = nextMode;
          resumeFlag = false;
          if (nextMode === 'ai') syncStore();
          startCurrent();
        }
        break;
      }
      case 'restart': {
        if (mode === 'ai') startCurrent();
        break;
      }
      case 'safe': {
        hooks?.layout(safe);
        break;
      }
      case 'mute': {
        hooks?.mute(muted);
        break;
      }
      case 'unlock': {
        hooks?.mute(muted);
        hooks?.unlock?.();
        break;
      }
      case 'input': {
        if (mode === 'human' && m.ev) hooks?.input?.(m.ev);
        break;
      }
      case 'locale': {
        if (typeof m.lang === 'string') hooks?.locale?.(m.lang);
        break;
      }
      default:
        break;
    }
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (!host) return;
    if (FORWARD_ALWAYS.has(event.key) || (mode === 'ai' && FORWARD_DEMO.has(event.key))) {
      event.preventDefault();
      send('key', { key: event.key });
    }
  };

  const blockDefault = (event: Event) => {
    event.preventDefault();
  };

  const blockedEvents = ['contextmenu', 'selectstart', 'dragstart', 'gesturestart'];
  if (typeof window !== 'undefined') {
    window.addEventListener('message', onMessage);
    window.addEventListener('keydown', onKeyDown);
    if (inFeed) {
      for (const evt of blockedEvents) {
        document.addEventListener(evt, blockDefault, { passive: false });
      }
    }
  }

  const showDemoDot = (clientX: number, clientY: number) => {
    if (mode !== 'ai' || typeof document === 'undefined') return;
    if (!dotEl) {
      dotEl = document.createElement('div');
      dotEl.setAttribute('aria-hidden', 'true');
      dotEl.style.cssText = [
        'position:fixed',
        'left:0',
        'top:0',
        'width:22px',
        'height:22px',
        'margin:-11px 0 0 -11px',
        'border-radius:999px',
        'background:rgba(255,255,255,0.92)',
        'box-shadow:0 0 0 4px rgba(255,255,255,0.28),0 2px 10px rgba(0,0,0,0.35)',
        'pointer-events:none',
        'z-index:9999',
        'transition:transform 260ms ease-out,opacity 260ms ease-out',
        'opacity:0',
      ].join(';');
      document.body.appendChild(dotEl);
    }
    dotEl.style.transition = 'none';
    dotEl.style.transform = `translate3d(${Math.round(clientX)}px, ${Math.round(clientY)}px, 0) scale(0.82)`;
    dotEl.style.opacity = '0.96';
    void dotEl.offsetWidth;
    dotEl.style.transition = 'transform 260ms ease-out, opacity 260ms ease-out';
    dotEl.style.transform = `translate3d(${Math.round(clientX)}px, ${Math.round(clientY)}px, 0) scale(1.45)`;
    dotEl.style.opacity = '0';
    if (dotTimer !== null) window.clearTimeout(dotTimer);
    dotTimer = window.setTimeout(() => {
      if (dotEl) dotEl.style.opacity = '0';
    }, 300);
  };

  return {
    inFeed,
    storage,
    get safe() {
      return safe;
    },
    get mode() {
      return mode;
    },
    get running() {
      return running;
    },
    get muted() {
      return muted;
    },
    get visit() {
      return visit;
    },
    connect(nextHooks: FeedHooks) {
      hooks = nextHooks;
      hooks.layout(safe);
      hooks.mute(muted);
      startCurrent();
    },
    ready() {
      if (readySent) return;
      readySent = true;
      if (hooks) send('ready', hooks.state() as unknown as Record<string, unknown>);
    },
    acted(action: FeedActivityAction = 'action', level?: number) {
      if (mode !== 'human') return;
      const payload: Record<string, unknown> = {
        visit,
        changed: true,
        input_action: action,
      };
      if (typeof level === 'number') payload.level = level;
      send('activity', payload);
    },
    ended(score: number, result?: FeedRoundResult) {
      if (mode !== 'human') return;
      const payload: Record<string, unknown> = { visit, score };
      if (result) payload.result = result;
      send('round', payload);
      beat();
    },
    hapticImpact(style: 'light' | 'medium' | 'heavy' | 'soft' | 'rigid' = 'light') {
      if (mode !== 'human' || !running) return;
      send('haptic', { kind: 'impact', style });
    },
    showDemoDot,
    destroy() {
      destroyed = true;
      if (timer !== null) window.clearInterval(timer);
      if (dotTimer !== null) window.clearTimeout(dotTimer);
      if (typeof window !== 'undefined') {
        window.removeEventListener('message', onMessage);
        window.removeEventListener('keydown', onKeyDown);
        if (inFeed) {
          for (const evt of blockedEvents) {
            document.removeEventListener(evt, blockDefault);
          }
        }
      }
      dotEl?.remove();
      dotEl = null;
    },
  };
}
