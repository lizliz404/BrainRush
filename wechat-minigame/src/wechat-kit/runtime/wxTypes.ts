export interface WxRect { left: number; top: number; right: number; bottom: number; width: number; height: number }
export interface WxSafeAreaRect { left: number; right: number; top: number; bottom: number; width: number; height: number }
export interface WxWindowInfo {
  pixelRatio?: number; screenWidth?: number; screenHeight?: number; windowWidth?: number; windowHeight?: number; statusBarHeight?: number;
  safeArea?: WxSafeAreaRect; platform?: string; language?: string; SDKVersion?: string;
}
export interface WxDeviceInfo { platform?: string; model?: string; system?: string; benchmark?: number }
export interface WxAppBaseInfo { language?: string; version?: string; SDKVersion?: string; theme?: string }
export interface WxLaunchOptions { scene?: number; query?: Record<string, string>; shareTicket?: string; path?: string }
export interface WxSharePayload { title: string; imageUrl?: string; query?: string }
export interface WxRewardedVideoAd {
  load(): Promise<void>; show(): Promise<void>; destroy?(): void;
  onClose(cb: (res?: { isEnded?: boolean }) => void): void; offClose?(cb: (res?: { isEnded?: boolean }) => void): void;
  onError(cb: (err?: unknown) => void): void; offError?(cb: (err?: unknown) => void): void;
}
export interface WxGameClubButton { show(): void; hide(): void; destroy(): void; style?: Record<string, string | number> }
export interface WxOpenDataContext { canvas?: unknown; postMessage(message: Record<string, unknown>): void }
export interface WxAudioContextLike { state?: string; resume?: () => Promise<void> | void; suspend?: () => Promise<void> | void; close?: () => Promise<void> | void }
export interface WxApi {
  getWindowInfo?: () => WxWindowInfo; getDeviceInfo?: () => WxDeviceInfo; getAppBaseInfo?: () => WxAppBaseInfo;
  getMenuButtonBoundingClientRect?: () => WxRect; getLaunchOptionsSync?: () => WxLaunchOptions;
  onShow?: (cb: (res?: WxLaunchOptions) => void) => void; offShow?: (cb: (res?: WxLaunchOptions) => void) => void; onHide?: (cb: () => void) => void; offHide?: (cb: () => void) => void;
  onAudioInterruptionBegin?: (cb: () => void) => void; offAudioInterruptionBegin?: (cb: () => void) => void;
  onAudioInterruptionEnd?: (cb: () => void) => void; offAudioInterruptionEnd?: (cb: () => void) => void;
  onWindowResize?: (cb: (res: { windowWidth: number; windowHeight: number }) => void) => void;
  offWindowResize?: (cb: (res: { windowWidth: number; windowHeight: number }) => void) => void;
  getStorageSync?: (key: string) => unknown; setStorageSync?: (key: string, value: string) => void; removeStorageSync?: (key: string) => void;
  showShareMenu?: (options: { withShareTicket?: boolean; menus?: string[] }) => void; updateShareMenu?: (options: { withShareTicket?: boolean }) => void;
  onShareAppMessage?: (cb: () => WxSharePayload) => void; onShareTimeline?: (cb: () => WxSharePayload) => void; shareAppMessage?: (options: WxSharePayload) => void;
  createRewardedVideoAd?: (options: { adUnitId: string }) => WxRewardedVideoAd; createGameClubButton?: (options: Record<string, unknown>) => WxGameClubButton;
  getOpenDataContext?: () => WxOpenDataContext;
  setUserCloudStorage?: (options: { KVDataList: Array<{ key: string; value: string }>; success?: () => void; fail?: (err?: unknown) => void }) => void;
  reportAnalytics?: (eventId: string, data?: Record<string, string | number>) => void; reportEvent?: (eventId: string, data?: Record<string, string | number>) => void;
  onError?: (cb: (message: string) => void) => void; offError?: (cb: (message: string) => void) => void;
  onUnhandledRejection?: (cb: (res: { reason?: unknown }) => void) => void; offUnhandledRejection?: (cb: (res: { reason?: unknown }) => void) => void;
}
declare const wx: WxApi;
export function getWx(): WxApi { return wx; }
