import type { RivalChallenge, SubjectMode } from '../../types';
import { encodeChallengeParam, KeyValueStorage, parseChallengeParam } from '../../src/game/progression';
import {
  fnv1a32,
  GameClubManager,
  RewardedAdGate,
  Telemetry,
  type AdGateOutcome,
  type WxApi as KitWxApi,
} from './wechat-kit/runtime/index.js';
import type { WxApi, WxLaunchOptions } from './wx-env';

const SHARE_IMAGE_5X4 = 'assets/share-5x4.png';
const PLAYER_ID_KEY = 'br_wx_pid';
const FAVORITE_NUDGE_KEY = 'br_wx_fav_nudged';
const FIRST_RUN_KEY = 'br_wx_first_run';

export interface SharePayloadInput {
  subjectMode: SubjectMode;
  seed: string;
  score: number;
  accuracy: number;
  grade: string;
  charId: string;
  appTitle: string;
}

type TelemetryParams = Record<string, string | number | boolean>;

export class WxChannelManager {
  private readonly pid: string;
  private readonly telemetry: Telemetry;
  private readonly adGate: RewardedAdGate;
  private readonly gameClub: GameClubManager;
  private latestSharePayload: { title: string; imageUrl: string; query: string };
  private addedToMyMiniProgram = false;
  private rescueOfferedThisRun = false;
  private rescueUnavailableNoticeShown = false;

  constructor(
    private readonly wxApi: WxApi,
    private readonly storage: KeyValueStorage,
    private readonly appTitle: string,
    private readonly rewardedAdUnitId: string,
    sampleRate?: number,
  ) {
    const savedPid = storage.getItem(PLAYER_ID_KEY);
    if (savedPid) {
      this.pid = savedPid;
    } else {
      this.pid = `p${Date.now().toString(36)}${Math.floor(Math.random() * 1e6).toString(36)}`;
      storage.setItem(PLAYER_ID_KEY, this.pid);
    }

    const kitWx = wxApi as unknown as KitWxApi;
    this.telemetry = new Telemetry(kitWx, { samplingKey: this.pid, sampleRate });
    this.adGate = new RewardedAdGate(kitWx, {
      adUnitId: this.rewardedAdUnitId,
      cooldownMs: 30000,
      perRunCap: 1,
    });
    this.gameClub = new GameClubManager(kitWx, {
      text: '游戏圈',
      width: 64,
      height: 28,
      margin: 10,
    });

    this.latestSharePayload = {
      title: `${this.appTitle} · 60秒口算极速PK，你能冲到多少分？`,
      imageUrl: SHARE_IMAGE_5X4,
      query: '',
    };

    this.setupShareAndFavorites();
  }

  private setupShareAndFavorites(): void {
    try {
      this.wxApi.showShareMenu?.({
        withShareTicket: true,
        menus: ['shareAppMessage', 'shareTimeline'],
      });
      this.wxApi.updateShareMenu?.({ withShareTicket: true });

      this.wxApi.onShareAppMessage?.(() => this.latestSharePayload);
      this.wxApi.onShareTimeline?.(() => ({
        title: this.latestSharePayload.title,
        imageUrl: this.latestSharePayload.imageUrl,
        query: this.latestSharePayload.query,
      }));
      this.wxApi.onAddToFavorites?.(() => ({
        title: `${this.appTitle} · 每日60秒口算冲刺`,
        imageUrl: SHARE_IMAGE_5X4,
        query: '',
      }));

      this.wxApi.checkIsAddedToMyMiniProgram?.({
        success: (res) => {
          this.addedToMyMiniProgram = Boolean(res?.added);
        },
      });
    } catch {
      // ignore unsupported share APIs in simulator
    }
  }

  private firstRunState(): string {
    return this.storage.getItem(FIRST_RUN_KEY) || '';
  }

  private markFirstRunStart(): void {
    const state = this.firstRunState();
    if (state === 'done') return;
    if (state !== 'started') this.telemetry.funnel('first_run_start');
    this.storage.setItem(FIRST_RUN_KEY, 'started');
  }

  private markFirstRunEnd(): void {
    if (this.firstRunState() !== 'started') return;
    this.telemetry.funnel('first_run_end');
    this.storage.setItem(FIRST_RUN_KEY, 'done');
  }

  private handleRunStart(data?: TelemetryParams): void {
    this.adGate.resetRun();
    this.rescueOfferedThisRun = false;
    this.rescueUnavailableNoticeShown = false;
    this.markFirstRunStart();
    this.telemetry.funnel('run_start', data);
    if (data?.is_rival) this.telemetry.funnel('challenge_accept', { subject: data.subject });
  }

  private handleRunEnd(data?: TelemetryParams): void {
    this.telemetry.funnel('run_end', data);
    this.markFirstRunEnd();
  }

  public trackWxOpen(options: WxLaunchOptions | undefined, openType: 'cold' | 'warm'): void {
    const query = options?.query || {};
    const canonicalQuery = Object.keys(query)
      .sort()
      .map((key) => `${key}=${query[key]}`)
      .join('&');
    this.telemetry.funnel('wx_open', {
      scene: options?.scene || 0,
      open_type: openType,
      query_hash: canonicalQuery ? fnv1a32(canonicalQuery) : 0,
      has_challenge: query.ch ? 1 : 0,
    });
  }

  public trackChallengeLaunch(rawChallenge: string | null | undefined): void {
    if (!rawChallenge) return;
    const challenge = parseChallengeParam(rawChallenge);
    if (!challenge) {
      this.telemetry.funnel('challenge_out', { reason: 'invalid_challenge' });
      return;
    }
    this.telemetry.funnel('challenge_in', {
      subject: challenge.subjectMode,
      target_score: challenge.targetScore,
      seed_hash: fnv1a32(challenge.seed),
    });
  }

  public trackLeaderboardOpen(): void {
    this.telemetry.funnel('leaderboard_open');
  }

  public canOfferRescueAd(): boolean {
    const canOffer = this.adGate.canOffer();
    if (canOffer && !this.rescueOfferedThisRun) {
      this.rescueOfferedThisRun = true;
      this.telemetry.funnel('rescue_offer');
    }
    if (!canOffer && this.rewardedAdUnitId && this.adGate.state === 'unavailable' && !this.rescueUnavailableNoticeShown) {
      this.rescueUnavailableNoticeShown = true;
      this.showUserNotice('复活广告暂时不可用');
    }
    return canOffer;
  }

  private trackRescueOutcome(outcome: AdGateOutcome): void {
    if (outcome === 'completed') {
      this.telemetry.funnel('rescue_complete');
    } else if (outcome === 'no_fill') {
      this.telemetry.funnel('rescue_no_fill');
    } else {
      this.telemetry.track(`rescue_${outcome}`);
    }
  }

  private showUserNotice(text: string): void {
    try {
      this.wxApi.showToast?.({ title: text, icon: 'none', duration: 2200 });
    } catch {
      // ignore toast failures in simulator
    }
  }

  public async showRescueRewardedAd(): Promise<boolean> {
    this.telemetry.funnel('rescue_click');
    const result = await this.adGate.show();
    this.trackRescueOutcome(result.outcome);
    if (result.outcome === 'closed_early') this.showUserNotice('提前关闭无法复活');
    else if (result.outcome === 'no_fill') {
      this.rescueUnavailableNoticeShown = true;
      this.showUserNotice('暂时没有可播放的广告，稍后再试');
    } else if (result.outcome === 'unavailable') {
      this.rescueUnavailableNoticeShown = true;
      this.showUserNotice('复活广告暂时不可用');
    }
    else if (result.outcome === 'cooldown') this.showUserNotice('复活冷却中，请稍后再试');
    else if (result.outcome === 'cap_reached') this.showUserNotice('本局复活次数已用完');
    else if (result.outcome === 'error') this.showUserNotice('广告加载失败，请稍后再试');
    return result.rewarded;
  }

  public updateDefaultShare(input: SharePayloadInput): void {
    const ch: RivalChallenge = {
      subjectMode: input.subjectMode,
      seed: input.seed,
      targetScore: Math.max(1, input.score),
      targetAccuracy: input.accuracy,
      rivalCharId: input.charId,
    };
    const encoded = encodeChallengeParam(ch);
    const title =
      input.score > 0
        ? `我60秒答对${input.score}题(${input.grade}级)！敢来同题反超吗？`
        : `${input.appTitle} · 60秒口算极速PK，点开和我比一比`;
    this.latestSharePayload = {
      title,
      imageUrl: SHARE_IMAGE_5X4,
      query: `ch=${encoded}`,
    };
  }

  /**
   * Pure competitive viral share — strictly NO 3-second share-reward violation.
   */
  public shareRivalDuel(input: SharePayloadInput): void {
    this.updateDefaultShare(input);
    try {
      this.wxApi.shareAppMessage?.(this.latestSharePayload);
    } catch {
      // ignore in simulator
    }
  }

  public publishCloudScore(bestScore: number, dailyScore: number, dailyIssue: number, bestStreak: number): void {
    try {
      this.wxApi.setUserCloudStorage?.({
        KVDataList: [
          {
            key: 'br_best',
            value: JSON.stringify({
              wxgame: { score: bestScore, update_time: Math.floor(Date.now() / 1000) },
              streak: bestStreak,
            }),
          },
          {
            key: 'br_daily',
            value: JSON.stringify({
              wxgame: { score: dailyScore, update_time: Math.floor(Date.now() / 1000) },
              issue: dailyIssue,
            }),
          },
        ],
      });
    } catch {
      // safe fallback when user declined social auth or offline
    }
  }

  public postOpenData(message: Record<string, unknown>): void {
    try {
      const ctx = this.wxApi.getOpenDataContext?.();
      ctx?.postMessage(message);
    } catch {
      // safe no-op when openDataContext is unavailable
    }
  }

  public getSharedCanvas() {
    try {
      return this.wxApi.getOpenDataContext?.()?.canvas ?? null;
    } catch {
      return null;
    }
  }

  public setGameClubVisible(visible: boolean): void {
    if (visible) this.gameClub.showForMenu();
    else this.gameClub.hideForGameplay();
  }

  public shouldShowAddToFavoritesHint(completedRuns: number): boolean {
    if (this.addedToMyMiniProgram) return false;
    if (completedRuns < 2) return false;
    if (this.storage.getItem(FAVORITE_NUDGE_KEY) === '1') return false;
    return true;
  }

  public markFavoritesHintShown(): void {
    this.telemetry.funnel('favorite_prompt_shown');
    this.storage.setItem(FAVORITE_NUDGE_KEY, '1');
  }

  /**
   * Deterministic sampled WeAnalysis event reporting (avoids blowing 5,000/day free cap).
   */
  public trackEvent(eventId: string, data?: TelemetryParams): void {
    if (eventId === 'br_run_start') {
      this.handleRunStart(data);
      return;
    }
    if (eventId === 'br_run_end') {
      this.handleRunEnd(data);
      return;
    }
    if (eventId === 'br_share') {
      this.telemetry.funnel('share_card_click', data);
      return;
    }
    if (eventId === 'br_invite_open' || eventId === 'br_rescue_ad') return;
    this.telemetry.track(eventId, data);
  }

  public destroy(): void {
    this.gameClub.destroy();
    this.adGate.destroy();
  }
}
