import { getWx, type WxApi } from './wxTypes.js';
export interface RuntimeErrorRecord {
  kind: 'error' | 'unhandled_rejection' | 'manual'; message: string; stack: string; scene: number; version: string; sdkVersion: string; at: number;
}
export interface RuntimeErrorReporterOptions { version?: string; ringSize?: number; eventId?: string }
const QUERY_SECRET_RE = /([?&](?:token|access_token|session_key|openid|shareticket|ticket|secret|password|code)=)[^&\s"']+/gi;
const PROP_SECRET_RE = /(["']?(?:token|access_token|session_key|openid|shareticket|ticket|secret|password|code)["']?\s*[:=]\s*["'])[^"']+/gi;
export function sanitizeErrorText(input: unknown, maxLength?: number): string {
  let text = '';
  if (typeof input === 'string') text = input;
  else if (input instanceof Error) text = input.message + '\n' + String(input.stack || '');
  else { try { text = JSON.stringify(input) } catch { text = String(input) } }
  text = text.replace(QUERY_SECRET_RE, '$1[redacted]').replace(PROP_SECRET_RE, '$1[redacted]');
  text = text.replace(/\b[a-f0-9]{32,}\b/gi, '[redacted]');
  return text.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').slice(0, maxLength || 2048);
}
export class RuntimeErrorReporter {
  private readonly api: WxApi; private readonly options: RuntimeErrorReporterOptions; private readonly records: RuntimeErrorRecord[] = [];
  private readonly onErrorBound: (message: string) => void; private readonly onRejectionBound: (res: { reason?: unknown }) => void;
  constructor(wxApi?: WxApi, options?: RuntimeErrorReporterOptions) {
    this.api = wxApi || getWx(); this.options = options || {};
    const self = this;
    this.onErrorBound = function (message: string): void { self.capture('error', message) };
    this.onRejectionBound = function (res: { reason?: unknown }): void { self.capture('unhandled_rejection', res ? res.reason : '') };
    try {
      if (this.api.onError) this.api.onError(this.onErrorBound);
      if (this.api.onUnhandledRejection) this.api.onUnhandledRejection(this.onRejectionBound);
    } catch { }
  }
  private launchScene(): number {
    try {
      const launch = this.api.getLaunchOptionsSync ? this.api.getLaunchOptionsSync() : null;
      return launch && typeof launch.scene === 'number' ? launch.scene : 0;
    } catch { return 0 }
  }
  private sdkVersion(): string {
    try {
      const app = this.api.getAppBaseInfo ? this.api.getAppBaseInfo() : null;
      return app && app.SDKVersion ? String(app.SDKVersion) : '';
    } catch { return '' }
  }
  capture(kind: 'error' | 'unhandled_rejection' | 'manual', error: unknown): RuntimeErrorRecord {
    const record: RuntimeErrorRecord = {
      kind, message: sanitizeErrorText(error instanceof Error ? error.message : error, 512),
      stack: sanitizeErrorText(error instanceof Error ? error.stack : '', 2048), scene: this.launchScene(),
      version: this.options.version || '', sdkVersion: this.sdkVersion(), at: Date.now(),
    };
    this.records.push(record);
    const cap = Math.max(1, this.options.ringSize || 20);
    while (this.records.length > cap) this.records.shift();
    this.report(record); return record;
  }
  private report(record: RuntimeErrorRecord): void {
    const payload: Record<string, string | number> = {
      kind: record.kind, message: record.message.slice(0, 180), scene: record.scene, version: record.version, sdk_version: record.sdkVersion,
    };
    try {
      if (this.api.reportAnalytics) this.api.reportAnalytics(this.options.eventId || 'error_uncaught', payload);
      else if (this.api.reportEvent) this.api.reportEvent(this.options.eventId || 'error_uncaught', payload);
    } catch { }
  }
  recent(): RuntimeErrorRecord[] { return this.records.slice() }
  destroy(): void {
    try {
      if (this.api.offError) this.api.offError(this.onErrorBound);
      if (this.api.offUnhandledRejection) this.api.offUnhandledRejection(this.onRejectionBound);
    } catch { }
  }
}
