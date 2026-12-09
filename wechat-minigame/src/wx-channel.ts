import type { RivalChallenge, SubjectMode } from '../../types';
import { encodeChallengeParam, KeyValueStorage } from '../../src/game/progression';
import type { WxApi, WxGameClubButton, WxRewardedVideoAd } from './wx-env';

const SHARE_IMAGE_5X4 = 'assets/share-5x4.png';
const PLAYER_ID_KEY = 'br_wx_pid';
const FAVORITE_NUDGE_KEY = 'br_wx_fav_nudged';

function fnv1aHash(str: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

export interface SharePayloadInput {
  subjectMode: SubjectMode;
  seed: string;
  score: number;
  accuracy: number;
  grade: string;
  charId: string;
  appTitle: string;
}

export class WxChannelManager {
  private readonly pid: string;
  private readonly sampledIn: boolean;
  private gameClubBtn: WxGameClubButton | null = null;
  private rewardedAd: WxRewardedVideoAd | null = null;
  private latestSharePayload: { title: string; imageUrl: string; query: string };
  private addedToMyMiniProgram = false;

  constructor(
    private readonly wxApi: WxApi,
    private readonly storage: KeyValueStorage,
    private readonly appTitle: string,
    private readonly rewardedAdUnitId: string,
    sampleRate = 1.0,
  ) {
    const savedPid = storage.getItem(PLAYER_ID_KEY);
    if (savedPid) {
      this.pid = savedPid;
    } else {
      this.pid = `p${Date.now().toString(36)}${Math.floor(Math.random() * 1e6).toString(36)}`;
      storage.setItem(PLAYER_ID_KEY, this.pid);
    }
    this.sampledIn = (fnv1aHash(this.pid) % 1000) / 1000 < sampleRate;

    this.latestSharePayload = {
      title: `${this.appTitle} · 60秒口算极速PK，你能冲到多少分？`,
      imageUrl: SHARE_IMAGE_5X4,
      query: '',
    };

    this.setupShareAndFavorites();
    this.setupRewardedAd();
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

  private setupRewardedAd(): void {
    if (!this.rewardedAdUnitId) return;
    try {
      if (typeof this.wxApi.createRewardedVideoAd === 'function') {
        this.rewardedAd = this.wxApi.createRewardedVideoAd({ adUnitId: this.rewardedAdUnitId });
        this.rewardedAd.onError(() => {
          // graceful silent error handling
        });
      }
    } catch {
      this.rewardedAd = null;
    }
  }

  public canOfferRescueAd(): boolean {
    return Boolean(this.rewardedAd && this.rewardedAdUnitId);
  }

  public async showRescueRewardedAd(): Promise<boolean> {
    if (!this.rewardedAd) return false;
    return new Promise<boolean>((resolve) => {
      const ad = this.rewardedAd!;
      let settled = false;
      const done = (rewarded: boolean) => {
        if (settled) return;
        settled = true;
        ad.offClose?.(onClose);
        ad.offError?.(onError);
        resolve(rewarded);
      };
      const onClose = (res?: { isEnded?: boolean }) => {
        done(Boolean(res?.isEnded));
      };
      const onError = () => {
        done(false);
      };
      ad.onClose(onClose);
      ad.onError(onError);
      ad.show().catch(() => {
        ad.load()
          .then(() => ad.show())
          .catch(() => done(false));
      });
    });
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

  public mountGameClub(left: number, top: number): void {
    try {
      this.gameClubBtn?.destroy();
      if (typeof this.wxApi.createGameClubButton === 'function') {
        this.gameClubBtn = this.wxApi.createGameClubButton({
          type: 'text',
          text: '游戏圈',
          style: {
            left: Math.round(left),
            top: Math.round(top),
            width: 64,
            height: 28,
            lineHeight: 28,
            backgroundColor: '#1E293B',
            color: '#F8FAFC',
            textAlign: 'center',
            fontSize: 12,
            borderRadius: 8,
            borderColor: '#38BDF8',
            borderWidth: 1,
          },
        });
      }
    } catch {
      this.gameClubBtn = null;
    }
  }

  public setGameClubVisible(visible: boolean): void {
    try {
      if (visible) this.gameClubBtn?.show();
      else this.gameClubBtn?.hide();
    } catch {
      // ignore
    }
  }

  public shouldShowAddToFavoritesHint(completedRuns: number): boolean {
    if (this.addedToMyMiniProgram) return false;
    if (completedRuns < 2) return false;
    if (this.storage.getItem(FAVORITE_NUDGE_KEY) === '1') return false;
    return true;
  }

  public markFavoritesHintShown(): void {
    this.storage.setItem(FAVORITE_NUDGE_KEY, '1');
  }

  /**
   * Deterministic sampled WeAnalysis event reporting (avoids blowing 5,000/day free cap).
   */
  public trackEvent(eventId: string, data?: Record<string, string | number | boolean>): void {
    if (!this.sampledIn) return;
    try {
      const normalized: Record<string, string | number> | undefined = data
        ? Object.fromEntries(
            Object.entries(data).map(([k, v]) => [k, typeof v === 'boolean' ? (v ? 1 : 0) : v]),
          )
        : undefined;
      this.wxApi.reportEvent?.(eventId, normalized);
    } catch {
      // ignore
    }
  }
}
