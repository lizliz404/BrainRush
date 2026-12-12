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
import type { ProceduralAudioCore } from '../canvas-kit/audioCore';
import type { CharacterId } from '../game/constants';
import type { KeyValueStorage, PlayerProgress } from '../game/progression';
import type { SimHudSnapshot, WordQuestionProvider } from '../game/simulation';

/**
 * Screens that no menu frame draws are kept out of the initial bundle.
 * Web emits them as separate chunks; WeChat inlines them into the single game.js.
 */
export interface ShellPlayRenderers {
  renderGameplayView: typeof import('./renderGameplay').renderGameplayView;
  renderGameOverModal: typeof import('./renderGameOver').renderGameOverModal;
}

export interface ShellDockRenderers {
  renderHeroWorldDock: typeof import('./renderDock').renderHeroWorldDock;
  renderRankModal: typeof import('./renderDock').renderRankModal;
}

/** Single-bundle platforms (WeChat) hand every screen over at boot instead of lazy-loading. */
export interface ShellEagerRunScreens {
  play: ShellPlayRenderers;
  dock: ShellDockRenderers;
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
  onSaveCard: () => void;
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

export interface ShellScoreCardPayload {
  score: number;
  accuracy: number;
  bestStreak: number;
  playMode: PlayMode;
  subjectMode: SubjectMode;
  avatar: AvatarConfig;
  worldId: WorldId;
  beatRival?: boolean;
  rivalScore?: number;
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
  audio: ProceduralAudioCore;
  nowMs: () => number;
  telemetry: ShellTelemetry;
  ensureWordProvider: () => Promise<WordQuestionProvider> | WordQuestionProvider;
  getWordProviderSync: () => WordQuestionProvider | null;
  eagerRunScreens?: ShellEagerRunScreens;
  shareRivalDuel: (payload: ShellSharePayload) => Promise<'shared' | 'copied' | 'cancelled'>;
  updateDefaultShare?: (payload: ShellSharePayload) => void;
  vibrate?: (level: 'light' | 'medium') => void;
  saveScoreCard?: (payload: ShellScoreCardPayload) => void;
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
  difficultyDrag: { startX: number; startIndex: number; position: number } | null;
  toast: ShellToast | null;
  loadingWordPack: boolean;
}
