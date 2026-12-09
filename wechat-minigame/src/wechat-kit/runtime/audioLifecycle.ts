import { getWx, type WxApi } from './wxTypes.js';
export interface AudioLifecycleTarget { unlock?: () => void; pause?: () => void | Promise<void>; resume?: () => void | Promise<void>; shouldResume?: () => boolean }
export interface AudioLifecycleHandle { unlock(): void; pause(): void; resume(): void; destroy(): void; readonly hidden: boolean; readonly interrupted: boolean }
function invoke(fn: (() => void | Promise<void>) | undefined): void {
  if (!fn) return;
  try {
    const out = fn();
    if (out && typeof (out as Promise<void>).catch === 'function') (out as Promise<void>).catch(function () { });
  } catch { }
}
export function attachAudioLifecycle(target: AudioLifecycleTarget, wxApi?: WxApi): AudioLifecycleHandle {
  const api = wxApi || getWx();
  let hidden = false; let interrupted = false; let destroyed = false;
  const resumeIfNeeded = function (): void {
    if (destroyed || hidden || interrupted) return;
    invoke(target.unlock);
    if (!target.shouldResume || target.shouldResume()) invoke(target.resume);
  };
  const onShow = function (): void { hidden = false; interrupted = false; resumeIfNeeded() };
  const onHide = function (): void { hidden = true; invoke(target.pause) };
  const onInterruptBegin = function (): void { interrupted = true; invoke(target.pause) };
  const onInterruptEnd = function (): void { interrupted = false; resumeIfNeeded() };
  if (api.onShow) api.onShow(onShow); if (api.onHide) api.onHide(onHide);
  if (api.onAudioInterruptionBegin) api.onAudioInterruptionBegin(onInterruptBegin);
  if (api.onAudioInterruptionEnd) api.onAudioInterruptionEnd(onInterruptEnd);
  return {
    unlock: function (): void { if (!destroyed) resumeIfNeeded() },
    pause: function (): void { if (!destroyed) invoke(target.pause) },
    resume: function (): void { if (!destroyed) { hidden = false; interrupted = false; resumeIfNeeded() } },
    destroy: function (): void {
      if (destroyed) return; destroyed = true;
      if (api.offShow) api.offShow(onShow); if (api.offHide) api.offHide(onHide);
      if (api.offAudioInterruptionBegin) api.offAudioInterruptionBegin(onInterruptBegin);
      if (api.offAudioInterruptionEnd) api.offAudioInterruptionEnd(onInterruptEnd);
    },
    get hidden(): boolean { return hidden }, get interrupted(): boolean { return interrupted },
  };
}
