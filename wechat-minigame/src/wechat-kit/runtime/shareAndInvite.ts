import { getWx, type WxApi, type WxLaunchOptions, type WxSharePayload } from './wxTypes.js';
export const SHARE_CARD_ASPECT = 1.25;
export interface QueryRule { required?: boolean; maxLength?: number; pattern?: RegExp; oneOf?: readonly string[] }
export interface ParsedLaunch { ok: boolean; scene: number; shareTicket: string; query: Record<string, string>; errors: string[] }
export function isShareCardAspect(width: number, height: number, tolerance?: number): boolean {
  const t = typeof tolerance === 'number' ? tolerance : 0.03;
  return width > 0 && height > 0 && Math.abs(width / height - SHARE_CARD_ASPECT) <= t;
}
function cleanText(value: unknown, max: number): string { return typeof value === 'string' ? value.replace(/[\r\n\t]+/g, ' ').trim().slice(0, max) : '' }
export function validateLaunchQuery(input: Record<string, unknown>, rules: Record<string, QueryRule>): { ok: boolean; query: Record<string, string>; errors: string[] } {
  const query: Record<string, string> = {}; const errors: string[] = []; const keys = Object.keys(input || {});
  for (let i = 0; i < keys.length; i += 1) {
    const key = keys[i];
    if (!rules[key]) { errors.push('unknown:' + key); continue }
    const value = input[key];
    if (typeof value !== 'string') { errors.push('type:' + key); continue }
    const rule = rules[key]; const maxLength = rule.maxLength || 512;
    if (value.length > maxLength) errors.push('too_long:' + key);
    if (rule.pattern) { rule.pattern.lastIndex = 0; if (!rule.pattern.test(value)) errors.push('pattern:' + key) }
    if (rule.oneOf && rule.oneOf.indexOf(value) < 0) errors.push('enum:' + key);
    query[key] = value;
  }
  const ruleKeys = Object.keys(rules || {});
  for (let i = 0; i < ruleKeys.length; i += 1) if (rules[ruleKeys[i]].required && !(ruleKeys[i] in query)) errors.push('required:' + ruleKeys[i]);
  return { ok: errors.length === 0, query, errors };
}
export function parseLaunchOptions(api: WxApi, rules: Record<string, QueryRule>): ParsedLaunch {
  let launch: WxLaunchOptions = {};
  try { if (api.getLaunchOptionsSync) launch = api.getLaunchOptionsSync() || {} } catch { launch = {} }
  const checked = validateLaunchQuery(launch.query || {}, rules || {});
  return {
    ok: checked.ok, scene: typeof launch.scene === 'number' ? launch.scene : 0,
    shareTicket: typeof launch.shareTicket === 'string' ? launch.shareTicket : '', query: checked.query, errors: checked.errors,
  };
}
export class ShareAndInvite {
  private readonly api: WxApi; private payload: WxSharePayload;
  constructor(wxApi: WxApi | undefined, defaults: WxSharePayload, withShareTicket?: boolean) {
    this.api = wxApi || getWx(); this.payload = this.normalize(defaults);
    const ticket = withShareTicket !== false;
    try {
      if (this.api.showShareMenu) this.api.showShareMenu({ withShareTicket: ticket, menus: ['shareAppMessage', 'shareTimeline'] });
      if (this.api.updateShareMenu) this.api.updateShareMenu({ withShareTicket: ticket });
      if (this.api.onShareAppMessage) this.api.onShareAppMessage(() => this.current());
      if (this.api.onShareTimeline) this.api.onShareTimeline(() => this.current());
    } catch { }
  }
  private normalize(input: WxSharePayload): WxSharePayload {
    return { title: cleanText(input.title, 140) || '一起来玩', imageUrl: cleanText(input.imageUrl, 512), query: cleanText(input.query, 512) };
  }
  current(): WxSharePayload { return { title: this.payload.title, imageUrl: this.payload.imageUrl, query: this.payload.query } }
  update(payload: WxSharePayload): WxSharePayload { this.payload = this.normalize(payload); return this.current() }
  share(payload?: WxSharePayload): boolean {
    const next = payload ? this.update(payload) : this.current();
    try {
      if (!this.api.shareAppMessage) return false;
      this.api.shareAppMessage(next); return true;
    } catch { return false }
  }
}
