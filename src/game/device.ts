export type DeviceMode = 'Touch' | 'PointerFine' | 'KeyboardWASD' | 'KeyboardArrows';
export type KeyboardFamily = 'wasd' | 'arrows';

export interface DeviceState {
  mode: DeviceMode;
  family: KeyboardFamily;
  isTouchDevice: boolean;
}

export function detectInitialTouchEnvironment(): boolean {
  if (typeof window === 'undefined') return false;
  const ua = navigator.userAgent || '';
  const isMiniProgramOrMobileUa = /MicroMessenger|miniProgram|Android|iPhone|iPad|iPod|Mobile/i.test(ua);
  const coarsePointer = window.matchMedia?.('(pointer: coarse)')?.matches ?? false;
  const hasFinePointer = window.matchMedia?.('(any-pointer: fine)')?.matches ?? false;
  const narrowTouch = (navigator.maxTouchPoints ?? 0) > 0 && window.innerWidth <= 1024;
  return isMiniProgramOrMobileUa || (coarsePointer && !hasFinePointer) || narrowTouch;
}

export function createInitialDeviceState(): DeviceState {
  const isTouchDevice = detectInitialTouchEnvironment();
  return {
    mode: isTouchDevice ? 'Touch' : 'PointerFine',
    family: 'arrows',
    isTouchDevice,
  };
}

export function keyFamilyForCode(code: string): KeyboardFamily | null {
  if (code === 'KeyA' || code === 'KeyD' || code === 'KeyW' || code === 'KeyS') return 'wasd';
  if (code === 'ArrowLeft' || code === 'ArrowRight' || code === 'ArrowUp' || code === 'ArrowDown') return 'arrows';
  return null;
}

export function isDesktopKeyboardHintVisible(state: DeviceState): boolean {
  return !state.isTouchDevice && state.mode !== 'Touch';
}
