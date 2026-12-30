export type FeedMode = 'ai' | 'human' | 'replay';

export type FeedAudioState = 'none' | 'suspended' | 'running';

export type FeedActivityAction =
  | 'move'
  | 'shot'
  | 'jump'
  | 'place'
  | 'match'
  | 'turn'
  | 'use'
  | 'hit'
  | 'select'
  | 'drag'
  | 'action';

export type FeedRoundResult = 'win' | 'loss' | 'draw' | 'completed';

export interface FeedSafeArea {
  top: number;
  right: number;
  bottom: number;
}

export interface FeedState {
  score: number;
  best: number;
  round: number;
  label: string;
  over: boolean;
  audio: FeedAudioState;
  inPlay?: boolean;
  personalScore?: number;
}

export interface FeedTakeoverInput {
  type: 'tap';
  x: number;
  y: number;
  second?: { x: number; y: number };
}

export interface FeedStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export interface FeedHooks {
  start(mode: 'player' | 'demo', opts?: { resume?: boolean; seed?: number }): void;
  pause(): void;
  resume(): void;
  mute(muted: boolean): void;
  unlock?(): void;
  layout(safe: FeedSafeArea): void;
  input?(ev: FeedTakeoverInput): void;
  locale?(lang: string): void;
  state(): FeedState;
}

export interface FeedBridge {
  readonly inFeed: boolean;
  readonly storage: FeedStorage;
  readonly safe: FeedSafeArea;
  readonly mode: FeedMode;
  readonly running: boolean;
  readonly muted: boolean;
  readonly visit: string | number | null;
  connect(hooks: FeedHooks): void;
  ready(): void;
  acted(action?: FeedActivityAction, level?: number): void;
  ended(score: number, result?: FeedRoundResult): void;
  hapticImpact(style?: 'light' | 'medium' | 'heavy' | 'soft' | 'rigid'): void;
  showDemoDot(clientX: number, clientY: number): void;
  destroy(): void;
}
