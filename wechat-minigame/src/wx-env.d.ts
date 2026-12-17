export interface WxTouchPoint {
  identifier: number;
  clientX: number;
  clientY: number;
  pageX?: number;
  pageY?: number;
}

export interface WxTouchEvent {
  touches: readonly WxTouchPoint[];
  changedTouches: readonly WxTouchPoint[];
  timeStamp?: number;
}

export interface WxGradient {
  addColorStop(offset: number, color: string): void;
}

export interface WxCanvasContext2D {
  fillStyle: string | WxGradient;
  strokeStyle: string | WxGradient;
  lineWidth: number;
  lineCap?: 'butt' | 'round' | 'square';
  lineJoin?: 'bevel' | 'round' | 'miter';
  globalAlpha: number;
  imageSmoothingEnabled: boolean;
  font: string;
  textAlign: 'left' | 'right' | 'center' | 'start' | 'end';
  textBaseline: 'top' | 'hanging' | 'middle' | 'alphabetic' | 'ideographic' | 'bottom';
  save(): void;
  restore(): void;
  beginPath(): void;
  closePath(): void;
  moveTo(x: number, y: number): void;
  lineTo(x: number, y: number): void;
  arc(x: number, y: number, radius: number, startAngle: number, endAngle: number, ccw?: boolean): void;
  arcTo(x1: number, y1: number, x2: number, y2: number, radius: number): void;
  rect(x: number, y: number, w: number, h: number): void;
  roundRect?(x: number, y: number, w: number, h: number, r: number): void;
  setLineDash?(segments: number[]): void;
  fill(): void;
  stroke(): void;
  fillRect(x: number, y: number, w: number, h: number): void;
  strokeRect(x: number, y: number, w: number, h: number): void;
  clearRect(x: number, y: number, w: number, h: number): void;
  fillText(text: string, x: number, y: number, maxWidth?: number): void;
  strokeText?(text: string, x: number, y: number, maxWidth?: number): void;
  measureText(text: string): { width: number };
  translate(x: number, y: number): void;
  rotate(angle: number): void;
  scale(x: number, y: number): void;
  setTransform(a: number, b: number, c: number, d: number, e: number, f: number): void;
  clip(): void;
  drawImage(
    image: WxImage | WxCanvas,
    sx: number,
    sy: number,
    sw?: number,
    sh?: number,
    dx?: number,
    dy?: number,
    dw?: number,
    dh?: number,
  ): void;
  createRadialGradient(x0: number, y0: number, r0: number, x1: number, y1: number, r1: number): WxGradient;
  createLinearGradient(x0: number, y0: number, x1: number, y1: number): WxGradient;
}

export interface WxCanvas {
  width: number;
  height: number;
  getContext(type: '2d'): WxCanvasContext2D | null;
}

export interface WxImage {
  src: string;
  width: number;
  height: number;
  onload: (() => void) | null;
  onerror: ((err: unknown) => void) | null;
}

export interface WxAudioParam {
  value: number;
  setValueAtTime(value: number, startTime: number): void;
  linearRampToValueAtTime(value: number, endTime: number): void;
  exponentialRampToValueAtTime(value: number, endTime: number): void;
  cancelScheduledValues?(cancelTime: number): void;
}

export interface WxAudioNode {
  connect(destination: WxAudioNode): WxAudioNode | void;
  disconnect?(): void;
}

export interface WxGainNode extends WxAudioNode {
  gain: WxAudioParam;
}

export interface WxOscillatorNode extends WxAudioNode {
  type: 'sine' | 'square' | 'sawtooth' | 'triangle';
  frequency: WxAudioParam;
  onended: (() => void) | null;
  start(when?: number): void;
  stop(when?: number): void;
}

export interface WxAudioBuffer {
  readonly duration: number;
  readonly length: number;
  readonly numberOfChannels: number;
  readonly sampleRate: number;
  getChannelData(channel: number): Float32Array;
}

export interface WxBufferSourceNode extends WxAudioNode {
  buffer: WxAudioBuffer | null;
  loop: boolean;
  loopStart: number;
  loopEnd: number;
  onended: (() => void) | null;
  start(when?: number, offset?: number, duration?: number): void;
  stop(when?: number): void;
}

export interface WxBiquadFilterNode extends WxAudioNode {
  type: string;
  frequency: WxAudioParam;
}

export interface WxWebAudioContext {
  readonly currentTime: number;
  readonly sampleRate?: number;
  readonly state?: string;
  readonly destination: WxAudioNode;
  createGain(): WxGainNode;
  createOscillator(): WxOscillatorNode;
  createBiquadFilter?(): WxBiquadFilterNode;
  createBuffer?(numberOfChannels: number, length: number, sampleRate: number): WxAudioBuffer;
  createBufferSource?(): WxBufferSourceNode;
  decodeAudioData?(
    audioData: ArrayBuffer,
    successCallback?: (decodedData: WxAudioBuffer) => void,
    errorCallback?: (error: unknown) => void,
  ): Promise<WxAudioBuffer> | void;
  resume?: () => Promise<void> | void;
  suspend?: () => Promise<void> | void;
  close?: () => Promise<void> | void;
}

export interface WxFileSystemManager {
  readFile(options: {
    filePath: string;
    encoding?: string;
    success?: (res: { data: ArrayBuffer | string }) => void;
    fail?: (err: unknown) => void;
  }): void;
}

export interface WxInnerAudioContext {
  src: string;
  loop: boolean;
  volume: number;
  autoplay?: boolean;
  play(): void;
  pause?(): void;
  stop(): void;
  destroy?(): void;
  onError?(cb: (err: unknown) => void): void;
}

export interface WxSafeArea {
  left: number;
  right: number;
  top: number;
  bottom: number;
  width: number;
  height: number;
}

export interface WxWindowInfo {
  pixelRatio: number;
  screenWidth: number;
  screenHeight: number;
  windowWidth: number;
  windowHeight: number;
  statusBarHeight?: number;
  safeArea?: WxSafeArea;
}

export interface WxLaunchOptions {
  scene?: number;
  query?: Record<string, string>;
  shareTicket?: string;
}

export interface WxGameClubButton {
  show(): void;
  hide(): void;
  destroy(): void;
  style?: Record<string, number | string>;
}

export interface WxRewardedVideoAd {
  load(): Promise<void>;
  show(): Promise<void>;
  onClose(cb: (res?: { isEnded?: boolean }) => void): void;
  offClose?(cb: (res?: { isEnded?: boolean }) => void): void;
  onError(cb: (err: unknown) => void): void;
  offError?(cb: (err: unknown) => void): void;
  destroy?(): void;
}

export interface WxOpenDataContext {
  canvas: WxCanvas;
  postMessage(message: Record<string, unknown>): void;
}

export interface WxPageManager {
  load(options: { openlink: string }): Promise<void>;
  show(options: { openlink: string }): Promise<void>;
  on?(event: string, cb: (res?: Record<string, unknown>) => void): void;
}

export interface WxApi {
  createCanvas(): WxCanvas;
  createImage(): WxImage;
  loadFont?(path: string): string | null | undefined;
  getWindowInfo?(): WxWindowInfo;
  getDeviceInfo?(): { platform?: string; model?: string; system?: string; benchmark?: number };
  getAppBaseInfo?(): { language?: string; version?: string; SDKVersion?: string; theme?: string; isHighPerformanceMode?: boolean };
  getFileSystemManager?(): WxFileSystemManager;
  createInnerAudioContext?(options?: { useWebAudioImplement?: boolean }): WxInnerAudioContext;
  getMenuButtonBoundingClientRect?(): { left: number; top: number; right: number; bottom: number; width: number; height: number };
  getLaunchOptionsSync?(): WxLaunchOptions;
  onShow?(cb: (res: WxLaunchOptions) => void): void;
  offShow?(cb: (res: WxLaunchOptions) => void): void;
  onHide?(cb: () => void): void;
  offHide?(cb: () => void): void;
  onAudioInterruptionBegin?(cb: () => void): void;
  offAudioInterruptionBegin?(cb: () => void): void;
  onAudioInterruptionEnd?(cb: () => void): void;
  offAudioInterruptionEnd?(cb: () => void): void;
  onWindowResize?(cb: (res: { windowWidth: number; windowHeight: number }) => void): void;
  offWindowResize?(cb: (res: { windowWidth: number; windowHeight: number }) => void): void;
  onTouchStart(cb: (e: WxTouchEvent) => void): void;
  onTouchMove(cb: (e: WxTouchEvent) => void): void;
  onTouchEnd(cb: (e: WxTouchEvent) => void): void;
  onTouchCancel?(cb: (e: WxTouchEvent) => void): void;
  onKeyDown?(cb: (e: { key?: string; code?: string }) => void): void;
  onKeyUp?(cb: (e: { key?: string; code?: string }) => void): void;
  getStorageSync?(key: string): string;
  setStorageSync?(key: string, value: string): void;
  removeStorageSync?(key: string): void;
  vibrateShort?(options: { type?: 'heavy' | 'medium' | 'light' }): void;
  createWebAudioContext?(): WxWebAudioContext;
  showShareMenu?(options: { withShareTicket?: boolean; menus?: string[] }): void;
  updateShareMenu?(options: { withShareTicket?: boolean }): void;
  onShareAppMessage?(cb: () => { title: string; imageUrl?: string; query?: string }): void;
  onShareTimeline?(cb: () => { title: string; imageUrl?: string; query?: string }): void;
  shareAppMessage?(options: { title: string; imageUrl?: string; query?: string }): void;
  onAddToFavorites?(cb: () => { title: string; imageUrl?: string; query?: string }): void;
  checkIsAddedToMyMiniProgram?(options: { success?: (res: { added: boolean }) => void }): void;
  createGameClubButton?(options: Record<string, unknown>): WxGameClubButton;
  createRewardedVideoAd?(options: { adUnitId: string }): WxRewardedVideoAd;
  createPageManager?(): WxPageManager;
  setUserCloudStorage?(options: { KVDataList: Array<{ key: string; value: string }>; success?: () => void; fail?: (err: unknown) => void }): void;
  getOpenDataContext?(): WxOpenDataContext;
  reportEvent?(eventId: string, data?: Record<string, string | number>): void;
  reportAnalytics?(eventId: string, data?: Record<string, string | number>): void;
  onError?(cb: (message: string) => void): void;
  offError?(cb: (message: string) => void): void;
  onUnhandledRejection?(cb: (res: { reason?: unknown }) => void): void;
  offUnhandledRejection?(cb: (res: { reason?: unknown }) => void): void;
  showToast?(options: { title: string; icon?: 'none' | 'success'; duration?: number }): void;
}

declare global {
  const wx: WxApi;
  const __WX_CN_RELEASE__: boolean;
  const __WX_APP_TITLE__: string;
  const __WX_REWARDED_AD_ID__: string;
  const __WX_APP_VERSION__: string;
  const __WX_TELEMETRY_SAMPLE_RATE__: number;
  function requestAnimationFrame(cb: (ts: number) => void): number;
  function cancelAnimationFrame(id: number): void;
}
