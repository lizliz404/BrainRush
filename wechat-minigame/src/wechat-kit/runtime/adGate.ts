import { getWx, type WxApi, type WxRewardedVideoAd } from './wxTypes.js';
export type AdGateState = 'idle' | 'loading' | 'showing' | 'cooldown' | 'unavailable';
export type AdGateOutcome = 'completed' | 'closed_early' | 'no_fill' | 'error' | 'cooldown' | 'cap_reached' | 'unavailable' | 'busy';
export interface AdGateResult { outcome: AdGateOutcome; rewarded: boolean; state: AdGateState; error?: string }
export interface AdGateOptions { adUnitId: string; cooldownMs?: number; perRunCap?: number; now?: () => number }
function errorText(err: unknown): string {
  if (!err) return ''; if (typeof err === 'string') return err;
  const e = err as { errMsg?: string; message?: string; errCode?: number };
  return String(e.errMsg || e.message || e.errCode || 'ad error');
}
function isNoFill(err: unknown): boolean {
  const e = err as { errCode?: number };
  return Boolean(e && e.errCode === 1004) || /no[\s_-]?fill|no suitable ad|fillrate/i.test(errorText(err));
}
export class RewardedAdGate {
  private readonly api: WxApi; private readonly options: AdGateOptions; private ad: WxRewardedVideoAd | null = null;
  private innerState: AdGateState = 'idle'; private unavailable = false; private attempts = 0; private completedCount = 0; private cooldownUntil = 0;
  constructor(wxApi: WxApi | undefined, options: AdGateOptions) {
    this.api = wxApi || getWx(); this.options = options;
    try { if (this.api.createRewardedVideoAd && options.adUnitId) this.ad = this.api.createRewardedVideoAd({ adUnitId: options.adUnitId }); } catch { this.ad = null }
    if (!this.ad) this.unavailable = true;
  }
  private now(): number { return this.options.now ? this.options.now() : Date.now() }
  get state(): AdGateState {
    if (this.unavailable || !this.ad) return 'unavailable';
    if (this.innerState === 'cooldown' && this.now() >= this.cooldownUntil) this.innerState = 'idle';
    return this.innerState;
  }
  get stats(): { attempts: number; completed: number; cooldownRemainingMs: number } {
    return { attempts: this.attempts, completed: this.completedCount, cooldownRemainingMs: Math.max(0, this.cooldownUntil - this.now()) };
  }
  resetRun(): void { this.attempts = 0; this.completedCount = 0; if (this.ad) this.unavailable = false }
  canOffer(): boolean { return this.state === 'idle' && this.attempts < (this.options.perRunCap === undefined ? 1 : this.options.perRunCap) }
  private finishState(outcome: AdGateOutcome): void {
    if (outcome === 'no_fill') { this.unavailable = true; this.innerState = 'idle'; return }
    if (outcome !== 'completed' && outcome !== 'closed_early') { this.innerState = 'idle'; return }
    const cooldownMs = this.options.cooldownMs === undefined ? 30000 : this.options.cooldownMs;
    this.cooldownUntil = this.now() + Math.max(0, cooldownMs);
    this.innerState = this.cooldownUntil > this.now() ? 'cooldown' : 'idle';
  }
  private result(outcome: AdGateOutcome, err?: unknown): AdGateResult {
    return { outcome, rewarded: outcome === 'completed', state: this.state, error: err ? errorText(err) : undefined };
  }
  private terminalOutcome(err: unknown): AdGateOutcome { return isNoFill(err) ? 'no_fill' : 'error' }
  async show(): Promise<AdGateResult> {
    const ad = this.ad;
    if (!ad || this.state === 'unavailable') return this.result('unavailable');
    if (this.state === 'loading' || this.state === 'showing') return this.result('busy');
    if (this.state === 'cooldown') return this.result('cooldown');
    if (!this.canOffer()) return this.result('cap_reached');
    this.attempts += 1; this.innerState = 'loading';
    try { await ad.load() } catch (loadErr) {
      const outcome = this.terminalOutcome(loadErr); this.finishState(outcome); return this.result(outcome, loadErr);
    }
    let closeCallback: ((res?: { isEnded?: boolean }) => void) | null = null;
    let errorCallback: ((err?: unknown) => void) | null = null;
    const settled = new Promise<{ closed?: { isEnded?: boolean }; err?: unknown }>(function (resolve) {
      closeCallback = function (res?: { isEnded?: boolean }): void { resolve({ closed: res }) };
      errorCallback = function (err?: unknown): void { resolve({ err }) };
      ad.onClose(closeCallback); ad.onError(errorCallback);
    });
    const cleanup = function (): void {
      if (closeCallback && ad.offClose) ad.offClose(closeCallback);
      if (errorCallback && ad.offError) ad.offError(errorCallback);
    };
    this.innerState = 'showing';
    try { await ad.show() } catch (showErr) {
      cleanup(); const outcome = this.terminalOutcome(showErr); this.finishState(outcome); return this.result(outcome, showErr);
    }
    const end = await settled; cleanup();
    if (end.err) {
      const outcome = this.terminalOutcome(end.err); this.finishState(outcome); return this.result(outcome, end.err);
    }
    const completed = Boolean(end.closed && end.closed.isEnded);
    if (completed) this.completedCount += 1;
    const outcome = completed ? 'completed' : 'closed_early';
    this.finishState(outcome);
    return this.result(outcome);
  }
  destroy(): void {
    try { if (this.ad && this.ad.destroy) this.ad.destroy() } catch { }
    this.ad = null; this.unavailable = true; this.innerState = 'idle';
  }
}
