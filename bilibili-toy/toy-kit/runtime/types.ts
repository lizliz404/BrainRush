export type ToyAbility =
  | 'cloudStorage'
  | 'sharedStorage'
  | 'rank'
  | 'container'
  | 'user'
  | 'share'
  | 'input';

export interface ToyContainerState {
  deviceType?: string;
  orientation?: 'portrait' | 'landscape' | string;
  immersive?: boolean;
  width?: number;
  height?: number;
  safeArea?: {
    top?: number;
    right?: number;
    bottom?: number;
    left?: number;
  };
  capsule?: {
    top?: number;
    right?: number;
    bottom?: number;
    left?: number;
    width?: number;
    height?: number;
  };
}

export interface ToySdkError {
  type?: string;
  code?: number;
  message?: string;
}

export interface ToySdkGlobal {
  isSupport?(ability: string): boolean;
  getCloudStorage?(keys: string[]): Promise<Record<string, string>>;
  setCloudStorage?(items: Record<string, string>): Promise<void>;
  removeCloudStorage?(keys: string[]): Promise<void>;
  submitScore?(req: { rankId: number; score: number }): Promise<void>;
  getContainerState?(): Promise<ToyContainerState>;
  setContainerMode?(req: { orientation?: 'portrait' | 'landscape'; immersive?: boolean }): Promise<void>;
  onContainerStateChange?(cb: (state: ToyContainerState) => void): (() => void) | void;
}

export interface ToySafeArea {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

export interface ToyBridge {
  readonly available: boolean;
  getSafeArea(): ToySafeArea;
  onSafeAreaChange(cb: (safe: ToySafeArea) => void): () => void;
  setContainerMode(req: { orientation?: 'portrait' | 'landscape'; immersive?: boolean }): Promise<void>;
  loadCloud(keys: string[]): Promise<Record<string, string>>;
  saveCloudBatch(items: Record<string, string>, opts?: { immediate?: boolean }): Promise<void>;
  flushCloud(): Promise<void>;
  submitScore(rankId: number, score: number): Promise<void>;
  getLocal(key: string): string | null;
  setLocal(key: string, value: string): void;
  destroy(): void;
}
