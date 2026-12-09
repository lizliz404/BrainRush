import { getWx, type WxApi } from './wxTypes.js';
export const DEFAULT_SAMPLE_RATE = 0.15;
export const FUNNEL_STAGES = [
  'wx_open', 'first_run_start', 'first_run_end', 'run_start', 'run_end', 'challenge_in', 'challenge_out', 'challenge_accept',
  'leaderboard_open', 'rescue_offer', 'rescue_click', 'rescue_complete', 'rescue_no_fill', 'share_card_click', 'favorite_prompt_shown', 'error_uncaught',
] as const;
export type FunnelStage = typeof FUNNEL_STAGES[number];
const SENSITIVE_KEYS = /token|ticket|openid|session|secret|password|mobile|phone|code/i;
export function fnv1a32(input: string): number { let hash = 0x811c9dc5; for (let i = 0; i < input.length; i += 1) { hash ^= input.charCodeAt(i); hash = Math.imul(hash, 0x01000193) } return hash >>> 0 }
export function deterministicSample(key: string, rate: number): boolean { const clamped = Math.max(0, Math.min(1, isFinite(rate) ? rate : DEFAULT_SAMPLE_RATE)); return (fnv1a32(key) % 10000) / 10000 < clamped }
function cleanEventData(data?: Record<string, unknown>): Record<string, string | number> | undefined {
  if (!data) return undefined;
  const out: Record<string, string | number> = {}; const keys = Object.keys(data).slice(0, 24);
  for (let i = 0; i < keys.length; i += 1) {
    const key = keys[i]; if (!/^[A-Za-z0-9_]{1,40}$/.test(key) || SENSITIVE_KEYS.test(key)) continue;
    const value = data[key];
    if (typeof value === 'number' && isFinite(value)) out[key] = Math.round(value * 1000) / 1000;
    else if (typeof value === 'boolean') out[key] = value ? 1 : 0;
    else if (typeof value === 'string' && !SENSITIVE_KEYS.test(value)) out[key] = value.slice(0, 128);
  }
  return out;
}
export class Telemetry {
  private readonly api: WxApi; private readonly key: string; readonly sampleRate: number; readonly sampledIn: boolean;
  private readonly recent: Array<{ eventId: string; at: number; ok: boolean }> = [];
  constructor(wxApi?: WxApi, options?: { samplingKey?: string; sampleRate?: number }) {
    const opts = options || {};
    this.api = wxApi || getWx(); this.key = opts.samplingKey || 'anonymous';
    this.sampleRate = opts.sampleRate === undefined ? DEFAULT_SAMPLE_RATE : Math.max(0, Math.min(1, opts.sampleRate));
    this.sampledIn = deterministicSample(this.key, this.sampleRate);
  }
  track(eventId: string, data?: Record<string, unknown>, force?: boolean): boolean {
    if (!/^[A-Za-z0-9_]{1,64}$/.test(eventId) || (!force && !this.sampledIn)) return false;
    let ok = false; const clean = cleanEventData(data);
    try {
      if (this.api.reportAnalytics) { this.api.reportAnalytics(eventId, clean); ok = true }
      else if (this.api.reportEvent) { this.api.reportEvent(eventId, clean); ok = true }
    } catch {
      try { if (this.api.reportEvent) { this.api.reportEvent(eventId, clean); ok = true } } catch { ok = false }
    }
    this.recent.push({ eventId, at: Date.now(), ok });
    if (this.recent.length > 32) this.recent.shift();
    return ok;
  }
  funnel(stage: FunnelStage, data?: Record<string, unknown>): boolean { return FUNNEL_STAGES.indexOf(stage) >= 0 ? this.track(stage, data) : false }
  recentEvents(): Array<{ eventId: string; at: number; ok: boolean }> { return this.recent.slice() }
}
