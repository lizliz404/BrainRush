import { getWx, type WxApi, type WxRewardedVideoAd } from './wxTypes.js';
export type AdGateState = 'idle' | 'loading' | 'showing' | 'cooldown' | 'unavailable';
export type AdGateOutcome = 'completed' | 'closed_early' | 'no_fill' | 'error' | 'cooldown' | 'cap_reached' | 'unavailable' | 'busy';
export interface AdGateResult { outcome: AdGateOutcome; rewarded: boolean; state: AdGateState; error?: string }
export interface AdGateOptions { adUnitId: string; cooldownMs?: number; perRunCap?: number; timeoutMs?: number; showTimeoutMs?: number; now?: () => number }
function errorText(err: unknown): string {
  if (!err) return ''; if (typeof err === 'string') return err;
  const e = err as { errMsg?: string; message?: string; errCode?: number };
  return String(e.errMsg || e.message || e.errCode || 'ad error');
}
function isNoFill(err: unknown): boolean {
  const e = err as { errCode?: number };
  return Boolean(e && e.errCode === 1004) || /no[\s_-]?fill|no suitable ad|fillrate/i.test(errorText(err));
}
const raceMs = <T>(p: Promise<T>, ms: number): Promise<T> => new Promise<T>((resolve, reject) => {
  const timer = setTimeout(() => reject(new Error('ad timeout')), ms);
  p.then((v) => { clearTimeout(timer); resolve(v); }, (e) => { clearTimeout(timer); reject(e); });
});
export class RewardedAdGate {
  private readonly api: WxApi; private readonly options: AdGateOptions; private ad: WxRewardedVideoAd | null = null;
  private innerState: AdGateState = 'idle'; private unavailable = false; private attempts = 0; private completedCount = 0; private cooldownUntil = 0; private showSeq = 0;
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
  resetRun(): void {
    this.showSeq += 1; this.attempts = 0; this.completedCount = 0;
    if (this.innerState === 'loading' || this.innerState === 'showing') this.innerState = 'idle';
    if (this.ad) this.unavailable = false;
  }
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
    const seq = ++this.showSeq;
    const loadMs = Math.max(10, this.options.timeoutMs ?? 15000);
    const showMs = Math.max(loadMs, this.options.showTimeoutMs ?? (this.options.timeoutMs ?? 60000));
    this.attempts += 1; this.innerState = 'loading';
    try { await raceMs(ad.load(), loadMs) } catch (loadErr) {
      if (seq !== this.showSeq) return this.result('error', loadErr);
      const outcome = this.terminalOutcome(loadErr); this.finishState(outcome); return this.result(outcome, loadErr);
    }
    if (seq !== this.showSeq) return this.result('error');
    let closeCb: ((res?: { isEnded?: boolean }) => void) | null = null;
    let errCb: ((err?: unknown) => void) | null = null;
    let timer: ReturnType<typeof setTimeout> | null = null;
    const settled = new Promise<{ closed?: { isEnded?: boolean }; err?: unknown }>((resolve) => {
      const done = (v: { closed?: { isEnded?: boolean }; err?: unknown }) => { if (timer) { clearTimeout(timer); timer = null; resolve(v); } };
      closeCb = (res) => done({ closed: res });
      errCb = (err) => done({ err });
      ad.onClose(closeCb); ad.onError(errCb);
      timer = setTimeout(() => done({ err: new Error('ad timeout') }), showMs);
    });
    const cleanup = () => {
      if (timer) { clearTimeout(timer); timer = null; }
      if (closeCb && ad.offClose) ad.offClose(closeCb);
      if (errCb && ad.offError) ad.offError(errCb);
    };
    this.innerState = 'showing';
    try { await raceMs(ad.show(), loadMs) } catch (showErr) {
      cleanup();
      if (seq !== this.showSeq) return this.result('error', showErr);
      const outcome = this.terminalOutcome(showErr); this.finishState(outcome); return this.result(outcome, showErr);
    }
    const end = await settled; cleanup();
    if (seq !== this.showSeq) return this.result('error');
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
    this.showSeq += 1;
    try { if (this.ad && this.ad.destroy) this.ad.destroy() } catch { }
    this.ad = null; this.unavailable = true; this.innerState = 'idle';
  }
}
