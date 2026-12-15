/**
 * Lazy loader for the shell screens that no menu frame draws: gameplay, the game-over modal and
 * the hero/world dock with its rank overlay. They are the largest block of shell code that the
 * first paint never needs, so Vite emits them as their own chunks and WeChat inlines them into
 * the single game.js. Each screen resolves once and is then read synchronously while rendering.
 */

import type { ShellDockRenderers, ShellPlayRenderers } from './types';

export class DeferredScreens {
  private playRenderers: ShellPlayRenderers | null = null;
  private playPromise: Promise<ShellPlayRenderers> | null = null;
  private dockRenderers: ShellDockRenderers | null = null;
  private dockPromise: Promise<ShellDockRenderers> | null = null;

  /**
   * WeChat ships one game.js with every screen inside, so it hands the renderers over eagerly and
   * keeps run start synchronous. Web passes nothing and the screens arrive as separate chunks.
   */
  constructor(eager?: { play: ShellPlayRenderers; dock: ShellDockRenderers }) {
    if (eager) {
      this.playRenderers = eager.play;
      this.dockRenderers = eager.dock;
    }
  }

  public get play(): ShellPlayRenderers | null {
    return this.playRenderers;
  }

  public get dock(): ShellDockRenderers | null {
    return this.dockRenderers;
  }

  /** Menu chrome, so fetch it as soon as the shell boots instead of waiting for a dock tap. */
  public preloadDock(): void {
    void this.ensureDock();
  }

  /** Run screens, fetched once the menu has painted: no bounce pays for them. */
  public preloadPlay(): void {
    void this.ensurePlay();
  }

  public ensurePlay(): Promise<ShellPlayRenderers> {
    if (this.playRenderers) return Promise.resolve(this.playRenderers);
    if (!this.playPromise) {
      this.playPromise = Promise.all([import('./renderGameplay'), import('./renderGameOver')]).then(
        ([gameplay, gameOver]) => {
          this.playRenderers = {
            renderGameplayView: gameplay.renderGameplayView,
            renderGameOverModal: gameOver.renderGameOverModal,
          };
          return this.playRenderers;
        },
      );
    }
    return this.playPromise;
  }

  public ensureDock(): Promise<ShellDockRenderers> {
    if (this.dockRenderers) return Promise.resolve(this.dockRenderers);
    if (!this.dockPromise) {
      this.dockPromise = Promise.all([import('./renderDock'), import('./stage3d')]).then(([mod, stage]) => {
        this.dockRenderers = {
          renderHeroWorldDock: mod.renderHeroWorldDock,
          renderRankModal: mod.renderRankModal,
          renderMenu3DStage: stage.renderMenu3DStage,
        };
        return this.dockRenderers;
      });
    }
    return this.dockPromise;
  }
}
