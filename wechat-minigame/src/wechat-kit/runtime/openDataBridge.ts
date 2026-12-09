import { getWx, type WxApi } from './wxTypes.js';
export interface OpenDataMessage { type: string; [key: string]: unknown }
export interface OpenDataBridgeOptions { scoreKey?: string; now?: () => number }
function sanitize(value: unknown, depth: number): unknown {
  if (value === null || typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') return typeof value === 'string' ? value.slice(0, 1024) : value;
  if (depth >= 4 || !value || typeof value !== 'object') return undefined;
  if (Array.isArray(value)) {
    const arr: unknown[] = [];
    for (let i = 0; i < Math.min(value.length, 50); i += 1) {
      const item = sanitize(value[i], depth + 1);
      if (item !== undefined) arr.push(item);
    }
    return arr;
  }
  const out: Record<string, unknown> = {}; const keys = Object.keys(value as Record<string, unknown>).slice(0, 50);
  for (let i = 0; i < keys.length; i += 1) {
    const item = sanitize((value as Record<string, unknown>)[keys[i]], depth + 1);
    if (item !== undefined) out[keys[i]] = item;
  }
  return out;
}
export class OpenDataBridge {
  private readonly api: WxApi; private readonly options: OpenDataBridgeOptions;
  constructor(wxApi?: WxApi, options?: OpenDataBridgeOptions) { this.api = wxApi || getWx(); this.options = options || {} }
  post(message: OpenDataMessage): boolean {
    if (!message || typeof message.type !== 'string' || message.type.length === 0) return false;
    try {
      const ctx = this.api.getOpenDataContext ? this.api.getOpenDataContext() : null;
      if (!ctx || typeof ctx.postMessage !== 'function') return false;
      ctx.postMessage(sanitize(message, 0) as OpenDataMessage); return true;
    } catch { return false }
  }
  publishScore(score: number, key?: string, extra?: Record<string, unknown>): boolean {
    const scoreKey = key || this.options.scoreKey || 'score';
    if (!/^[A-Za-z0-9_]{1,64}$/.test(scoreKey) || !isFinite(score)) return false;
    const now = this.options.now ? this.options.now() : Date.now();
    const value: Record<string, unknown> = { wxgame: { score: Math.floor(score), update_time: Math.floor(now / 1000) } };
    if (extra) {
      const clean = sanitize(extra, 0) as Record<string, unknown>; const keys = Object.keys(clean);
      for (let i = 0; i < keys.length; i += 1) value[keys[i]] = clean[keys[i]];
    }
    try { if (this.api.setUserCloudStorage) this.api.setUserCloudStorage({ KVDataList: [{ key: scoreKey, value: JSON.stringify(value) }] }) } catch { }
    return this.post({ type: 'scorePublished', key: scoreKey, score: Math.floor(score) });
  }
  showFriendRank(width: number, height: number, dpr: number): boolean {
    return this.post({ type: 'friendRank', width, height, dpr, key: this.options.scoreKey || 'score' });
  }
  showGroupRank(shareTicket: string, width: number, height: number, dpr: number): boolean {
    return shareTicket ? this.post({ type: 'groupRank', shareTicket, width, height, dpr, key: this.options.scoreKey || 'score' }) : false;
  }
}
