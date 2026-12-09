import type { KeyValueStorage } from '../../src/game/progression';
import type { WxApi } from './wx-env';

export interface WxViewport {
  width: number;
  height: number;
  dpr: number;
  safeTop: number;
  safeBottom: number;
  capsuleBottom: number;
  capsuleLeft: number;
  isDesktop: boolean;
}

export function getWx(): WxApi {
  return wx;
}

export function nowMs(): number {
  return Date.now();
}

export function createWxStorage(wxApi: WxApi): KeyValueStorage {
  return {
    getItem: (key: string) => {
      try {
        const val = wxApi.getStorageSync?.(key);
        return typeof val === 'string' && val.length > 0 ? val : null;
      } catch {
        return null;
      }
    },
    setItem: (key: string, value: string) => {
      try {
        wxApi.setStorageSync?.(key, value);
      } catch {
        // ignore quota errors
      }
    },
  };
}

export function getWxViewport(wxApi: WxApi): WxViewport {
  let info: ReturnType<NonNullable<WxApi['getWindowInfo']>> | undefined;
  let platform = '';
  try {
    info = wxApi.getWindowInfo?.() ?? wxApi.getSystemInfoSync?.();
    platform = (wxApi.getSystemInfoSync?.()?.platform ?? '').toLowerCase();
  } catch {
    info = undefined;
  }

  const width = Math.max(320, info?.windowWidth || info?.screenWidth || 390);
  const height = Math.max(480, info?.windowHeight || info?.screenHeight || 844);
  const dpr = Math.max(1, Math.min(info?.pixelRatio || 2, 2));
  const safeTop = Math.max(12, info?.safeArea?.top ?? info?.statusBarHeight ?? 24);
  const safeBottom = info?.safeArea ? Math.max(12, height - info.safeArea.bottom) : 20;

  let capsuleBottom = safeTop + 32;
  let capsuleLeft = width - 96;
  try {
    const rect = wxApi.getMenuButtonBoundingClientRect?.();
    if (rect && rect.height > 0 && rect.left > 0) {
      capsuleBottom = Math.max(safeTop, rect.bottom);
      capsuleLeft = rect.left;
    }
  } catch {
    // fallback capsule bounds
  }

  const isDesktop =
    platform === 'windows' || platform === 'mac' || width > height;

  return {
    width,
    height,
    dpr,
    safeTop,
    safeBottom,
    capsuleBottom,
    capsuleLeft,
    isDesktop,
  };
}

export function vibrateLight(wxApi: WxApi): void {
  try {
    wxApi.vibrateShort?.({ type: 'light' });
  } catch {
    // ignore unsupported vibration
  }
}

export function vibrateMedium(wxApi: WxApi): void {
  try {
    wxApi.vibrateShort?.({ type: 'medium' });
  } catch {
    // ignore unsupported vibration
  }
}
