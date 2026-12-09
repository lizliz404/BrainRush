import { capsuleAwareLeft, readSafeArea, type SafeAreaSnapshot } from './safeArea.js';
import { getWx, type WxApi, type WxGameClubButton } from './wxTypes.js';
export interface GameClubOptions { text?: string; width?: number; height?: number; margin?: number; style?: Record<string, string | number> }
export type GameClubScene = 'menu' | 'gameplay' | 'hidden';
export class GameClubManager {
  private readonly api: WxApi; private readonly options: GameClubOptions; private button: WxGameClubButton | null = null;
  private scene: GameClubScene = 'hidden'; private readonly resizeHandler: () => void;
  constructor(wxApi: WxApi | undefined, options?: GameClubOptions) {
    this.api = wxApi || getWx(); this.options = options || {};
    const self = this; this.resizeHandler = function (): void { self.rebuild() };
    if (this.api.onWindowResize) this.api.onWindowResize(this.resizeHandler);
  }
  private makeStyle(snap: SafeAreaSnapshot): Record<string, string | number> {
    const width = this.options.width || 64; const height = this.options.height || 28;
    const margin = this.options.margin === undefined ? 10 : this.options.margin;
    const left = capsuleAwareLeft(width, margin, snap.capsuleLeft, margin);
    let top = snap.safeTop + margin;
    const overlapX = left + width > snap.capsule.left && left < snap.capsule.right;
    const overlapY = top < snap.capsule.bottom && top + height > snap.capsule.top;
    if (overlapX && overlapY) top = snap.capsule.bottom + margin;
    const base: Record<string, string | number> = {
      left: Math.round(left), top: Math.round(top), width, height, lineHeight: height, backgroundColor: '#1E293B', color: '#F8FAFC',
      textAlign: 'center', fontSize: 12, borderRadius: 8, borderColor: '#38BDF8', borderWidth: 1,
    };
    const custom = this.options.style || {}; const keys = Object.keys(custom);
    for (let i = 0; i < keys.length; i += 1) base[keys[i]] = custom[keys[i]];
    return base;
  }
  rebuild(): boolean {
    try {
      if (!this.api.createGameClubButton) return false;
      const old = this.button;
      this.button = this.api.createGameClubButton({ type: 'text', text: this.options.text || '游戏圈', style: this.makeStyle(readSafeArea(this.api)) });
      if (old) old.destroy(); this.applyVisibility(); return true;
    } catch { this.button = null; return false }
  }
  private applyVisibility(): void {
    if (!this.button) return;
    try { if (this.scene === 'menu') this.button.show(); else this.button.hide() } catch { }
  }
  setScene(scene: GameClubScene): void {
    this.scene = scene === 'menu' ? 'menu' : scene === 'gameplay' ? 'gameplay' : 'hidden';
    if (!this.button) this.rebuild();
    this.applyVisibility();
  }
  showForMenu(): void { this.setScene('menu') }
  hideForGameplay(): void { this.setScene('gameplay') }
  destroy(): void {
    if (this.api.offWindowResize) this.api.offWindowResize(this.resizeHandler);
    try { if (this.button) this.button.destroy() } catch { }
    this.button = null;
  }
}
