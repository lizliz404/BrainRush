import type {
  AvatarConfig,
  Difficulty,
  GameFeelTuning,
  GameState,
  GameTuning,
  MistakeRecord,
  PlayMode,
  RivalChallenge,
  SubjectMode,
  TimedRunRecord,
  WordTuning,
  WorldId,
} from '../../types';
import type { Canvas2DLike, HitRegistry } from '../canvas-kit/primitives';
import type { AudioCoreApi } from '../canvas-kit/audioTypes';
import type { CharacterId } from '../game/constants';
import type { KeyValueStorage, PlayerProgress } from '../game/progression';
import type { WordQuestionProvider } from '../game/simulation';

/**
 * Screens that no menu frame draws are kept out of the initial bundle.
 * Web emits them as separate chunks; WeChat inlines them into the single game.js.
 */
export interface ShellPlayRenderers {
  renderGameplayView: typeof import('./renderGameplay').renderGameplayView;
  renderGameOverModal: typeof import('./renderGameOver').renderGameOverModal;
  RushSimulation: typeof import('../game/simulation').RushSimulation;
  buildShellSharePayload: typeof import('./runLifecycle').buildShellSharePayload;
  executeShareDuel: typeof import('./runLifecycle').executeShareDuel;
  finalizeRunOutcome: typeof import('./runLifecycle').finalizeRunOutcome;
}

export interface ShellDockRenderers {
  renderHeroWorldDock: typeof import('./renderDock').renderHeroWorldDock;
  renderRankModal: typeof import('./renderDock').renderRankModal;
  renderMenu3DStage: typeof import('./stage3d').renderMenu3DStage;
}

/** Single-bundle platforms (WeChat) hand every screen over at boot instead of lazy-loading. */
export interface ShellEagerRunScreens {
  play: ShellPlayRenderers;
  dock?: ShellDockRenderers;
}

export type ShellLang = 'en' | 'zh';
export type ShellInputDevice = 'touch' | 'pointer' | 'wasd' | 'arrows';

export interface ShellViewport {
  width: number;
  height: number;
  dpr: number;
  safeTop: number;
  safeBottom: number;
  capsuleBottom: number;
  capsuleLeft: number;
  /** Optional left/right safe insets (notches, landscape host chrome). */
  safeLeft?: number;
  safeRight?: number;
  isDesktop: boolean;
  isTouch: boolean;
}

export type ShellTelemetryEvent =
  | 'br_run_start'
  | 'br_run_end'
  | 'br_share'
  | 'br_copy_link'
  | 'br_invite_open'
  | 'br_rematch'
  | 'br_rescue_ad'
  | 'br_unlock';

export type ShellTelemetry = (
  event: ShellTelemetryEvent,
  params?: Record<string, string | number | boolean>,
) => void;

export interface GameOverModalActions {
  onPlayAgain: () => void;
  onShareDuel: () => void;
  onPracticeMistakes: () => void;
  onEquipWorld: (wid: WorldId) => void;
  onEquipChar: (cid: CharacterId) => void;
  onRescueAd: () => void;
  onMainMenu: () => void;
}

export interface ShellSharePayload {
  subjectMode: SubjectMode;
  playMode: PlayMode;
  seed: string;
  score: number;
  accuracy: number;
  bestStreak: number;
  grade: string;
  charId: string;
  appTitle: string;
  lang: ShellLang;
}

export interface ShellStorageKeys {
  bestMath: string;
  bestWord: string;
  legacyBest?: string;
  avatar: string;
  tuning: string;
  wordTuning: string;
  feelTuning: string;
  mistakesMath: string;
  mistakesWord: string;
  timedRunsMath: string;
  timedRunsWord: string;
  muted: string;
  lang: string;
}

export interface ShellDataExport {
  exportedAt: string;
  bestScores: Record<SubjectMode, number>;
  avatar: AvatarConfig;
  tuning: GameTuning;
  wordTuning: WordTuning;
  feelTuning: GameFeelTuning;
  mistakeBook: Record<SubjectMode, MistakeRecord[]>;
  timedRunHistory: Record<SubjectMode, TimedRunRecord[]>;
  progress: PlayerProgress;
}

export interface ShellPlatformAdapter {
  platform: 'web' | 'wechat';
  appTitle: (lang: ShellLang) => string;
  allowLangToggle: boolean;
  initialLang: ShellLang;
  storage: KeyValueStorage;
  storageKeys: ShellStorageKeys;
  audio: AudioCoreApi;
  nowMs: () => number;
  telemetry: ShellTelemetry;
  ensureWordProvider: () => Promise<WordQuestionProvider> | WordQuestionProvider;
  getWordProviderSync: () => WordQuestionProvider | null;
  eagerRunScreens?: ShellEagerRunScreens;
  loadPlayScreens?: () => Promise<ShellPlayRenderers>;
  shareRivalDuel: (payload: ShellSharePayload) => Promise<'shared' | 'copied' | 'cancelled'>;
  updateDefaultShare?: (payload: ShellSharePayload) => void;
  vibrate?: (level: 'light' | 'medium') => void;
  openNativeModal?: (kind: 'mistakes' | 'data' | 'feedback') => void;
  setScreenReaderStatus?: (text: string) => void;
  onLangChange?: (lang: ShellLang) => void;
  onWorldChange?: (worldId: WorldId) => void;
  onCursorChange?: (pointer: boolean) => void;
  renderTuningOverlay?: (
    ctx: Canvas2DLike,
    registry: HitRegistry,
    state: ShellViewState,
    actions: {
      muted?: boolean;
      allowLangToggle?: boolean;
      onToggleMute?: () => void;
      onToggleLang?: () => void;
      onOpenNativeModal?: (kind: 'mistakes' | 'data' | 'feedback') => void;
      onChangeTuning: (next: GameTuning) => void;
      onChangeWordTuning: (next: WordTuning) => void;
      onChangeFeelTuning: (next: GameFeelTuning) => void;
      onToggleAdvanced: () => void;
      onClose: () => void;
    },
  ) => void;
  renderRankOverlay?: (
    ctx: Canvas2DLike,
    registry: HitRegistry,
    state: ShellViewState,
    platform: ShellPlatformAdapter,
    actions: {
      onCloseRankModal: () => void;
      onShareGroupRank: () => void;
    },
  ) => void;
  prepareTuningOverlay?: () => void;
  // Optional WeChat social / monetization hooks (zero wx imports in rush-shell)
  canShowLeaderboard?: boolean;
  openLeaderboard?: (w: number, h: number, dpr: number, selfScore: number, shareTicket?: string) => void;
  closeLeaderboard?: () => void;
  requestSurpassBanner?: (w: number, h: number, dpr: number, selfScore: number) => boolean;
  getSharedOverlayCanvas?: () => { width: number; height: number } | null;
  publishCloudScore?: (bestScore: number, dailyScore: number, dailyIssue: number, bestStreak: number) => void;
  canOfferRescueAd?: () => boolean;
  showRescueRewardedAd?: () => Promise<boolean>;
  shouldShowFavoritesHint?: (completedRuns: number) => boolean;
  markFavoritesHintShown?: () => void;
}

export interface Stage3dMotion {
  yaw: number;
  pitch: number;
  vyaw: number;
  vpitch: number;
  bounce: number;
  vbounce: number;
  lastMs: number;
  drag: { startX: number; startY: number; lastX: number; lastY: number; moved: boolean } | null;
}

export interface ShellToast {
  text: string;
  untilMs: number;
  canUndo?: boolean;
}

export interface ShellViewState {
  viewport: ShellViewport;
  lang: ShellLang;
  gameState: GameState;
  subjectMode: SubjectMode;
  playMode: PlayMode;
  difficulty: Difficulty;
  avatar: AvatarConfig;
  progress: PlayerProgress;
  bestScores: Record<SubjectMode, number>;
  tuning: GameTuning;
  wordTuning: WordTuning;
  feelTuning: GameFeelTuning;
  mistakeBook: Record<SubjectMode, MistakeRecord[]>;
  timedRunHistory: Record<SubjectMode, TimedRunRecord[]>;
  sessionMistakes: MistakeRecord[];
  rivalChallenge: RivalChallenge | null;
  activeRivalRun: RivalChallenge | null;
  newlyUnlockedWorlds: WorldId[];
  newlyUnlockedChars: CharacterId[];
  equippedUnlockKeys: Record<string, boolean>;
  dockTab: 'heroes' | 'worlds';
  dockOpen: boolean;
  tuningOpen: boolean;
  /** The arithmetic rows behind "More" in the settings panel; collapsed until asked for. */
  tuningAdvancedOpen: boolean;
  rankModalOpen: boolean;
  surpassBannerActive: boolean;
  rescueUsedThisRun: boolean;
  isNewRecord: boolean;
  endReason: 'time' | 'lives' | 'drill';
  gameOverAtMs: number;
  menuCheerUntil: number;
  inputDevice: ShellInputDevice;
  hoverHitId: string | null;
  pressedHitId: string | null;
  stage3d: Stage3dMotion;
  toast: ShellToast | null;
  loadingWordPack: boolean;
}
