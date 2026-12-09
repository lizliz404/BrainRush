import { getWx, type WxApi, type WxRect } from './wxTypes.js';
export interface SafeAreaSnapshot {
  width: number; height: number; dpr: number; safeTop: number; safeBottom: number; safeLeft: number; safeRight: number;
  capsule: WxRect; capsuleBottom: number; capsuleLeft: number; platform: string; language: string; sdkVersion: string; isDesktop: boolean; hasNotch: boolean;
}
type RawInfo = Record<string, unknown>;
function positive(value: unknown): number { return typeof value === 'number' && isFinite(value) && value > 0 ? value : 0 }
function rawCalls(api: WxApi): { win?: RawInfo; device?: RawInfo; app?: RawInfo; legacy?: RawInfo } {
  const out: { win?: RawInfo; device?: RawInfo; app?: RawInfo; legacy?: RawInfo } = {};
  try { if (api.getWindowInfo) out.win = api.getWindowInfo() as RawInfo } catch { }
  try { if (api.getDeviceInfo) out.device = api.getDeviceInfo() as RawInfo } catch { }
  try { if (api.getAppBaseInfo) out.app = api.getAppBaseInfo() as RawInfo } catch { }
  if (!out.win || !out.device || !out.app) { try { const legacyApi = api as WxApi & { getSystemInfoSync?: () => RawInfo }; if (legacyApi.getSystemInfoSync) out.legacy = legacyApi.getSystemInfoSync() as RawInfo } catch { } }
  return out;
}
function fallbackCapsule(width: number, safeTop: number): WxRect {
  const right = width - 7; const top = safeTop + 4;
  return { left: right - 87, top, right, bottom: top + 32, width: 87, height: 32 };
}
export function readSafeArea(wxApi?: WxApi): SafeAreaSnapshot {
  const api = wxApi || getWx(); const raw = rawCalls(api);
  const win = (raw.win || raw.legacy || {}) as RawInfo;
  const device = (raw.device || raw.legacy || {}) as RawInfo;
  const app = (raw.app || raw.legacy || {}) as RawInfo;
  const width = Math.max(320, positive(win.windowWidth) || positive(win.screenWidth) || 390);
  const height = Math.max(480, positive(win.windowHeight) || positive(win.screenHeight) || 844);
  const dpr = Math.max(1, Math.min(positive(win.pixelRatio) || 2, 3));
  const area = win.safeArea as { left: number; right: number; top: number; bottom: number } | undefined;
  const hasArea = Boolean(area && isFinite(area.top) && isFinite(area.bottom) && area.bottom >= area.top);
  const safeTop = Math.max(0, hasArea ? Number(area && area.top) : positive(win.statusBarHeight));
  let capsule = fallbackCapsule(width, safeTop);
  try {
    const rect = api.getMenuButtonBoundingClientRect ? api.getMenuButtonBoundingClientRect() : null;
    if (rect && positive(rect.width) && positive(rect.height)) capsule = rect;
  } catch { }
  const platform = String(device.platform || win.platform || '').toLowerCase();
  return {
    width, height, dpr, safeTop,
    safeBottom: hasArea ? Math.max(0, height - Number(area && area.bottom)) : 0, safeLeft: hasArea ? Math.max(0, Number(area && area.left)) : 0,
    safeRight: hasArea ? Math.max(0, width - Number(area && area.right)) : 0,
    capsule, capsuleBottom: Math.max(safeTop, capsule.bottom), capsuleLeft: capsule.left, platform,
    language: String(app.language || win.language || ''), sdkVersion: String(app.SDKVersion || win.SDKVersion || ''),
    isDesktop: platform === 'windows' || platform === 'mac' || platform === 'devtools', hasNotch: safeTop > 20,
  };
}
export function capsuleAwareLeft(width: number, desiredLeft: number, capsuleLeft: number, margin: number): number {
  return desiredLeft + width < capsuleLeft - margin ? desiredLeft : Math.max(margin, capsuleLeft - width - margin);
}
