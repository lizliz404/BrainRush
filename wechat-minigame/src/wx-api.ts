import type { KeyValueStorage } from '../../src/game/progression';
import {
  readSafeArea,
  VersionedStorage,
  wxKeyValueStorage,
  type WxApi as KitWxApi,
} from './wechat-kit/runtime/index.js';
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

function versionedStorageKey(key: string): string {
  return `br_wxv1_${key}`;
}

export function createWxStorage(wxApi: WxApi): KeyValueStorage {
  const rawStorage = wxKeyValueStorage(wxApi as unknown as KitWxApi);
  const stores = new Map<string, VersionedStorage<string>>();
  const storeFor = (key: string): VersionedStorage<string> => {
    const existing = stores.get(key);
    if (existing) return existing;
    const store = new VersionedStorage<string>(rawStorage, versionedStorageKey(key), {
      version: 1,
      defaultValue: '',
      legacyKeys: [key],
      legacyReader: (_legacyKey, raw) => raw,
    });
    stores.set(key, store);
    return store;
  };

  return {
    getItem: (key: string) => {
      const value = storeFor(key).read();
      return typeof value === 'string' && value.length > 0 ? value : null;
    },
    setItem: (key: string, value: string) => {
      try {
        storeFor(key).write(value);
      } catch {
        // ignore quota errors
      }
    },
  };
}

export function getWxViewport(wxApi: WxApi): WxViewport {
  const snap = readSafeArea(wxApi as unknown as KitWxApi);
  return {
    width: snap.width,
    height: snap.height,
    dpr: snap.dpr,
    safeTop: snap.safeTop,
    safeBottom: snap.safeBottom,
    capsuleBottom: snap.capsuleBottom,
    capsuleLeft: snap.capsuleLeft,
    isDesktop: snap.isDesktop,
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
