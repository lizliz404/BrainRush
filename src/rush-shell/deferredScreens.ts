/**
 * Holds menu-ready dock/3D renderers synchronously for 1-RTT Frame-0 paint and lazy-loads
 * run-only modules (renderGameplay, renderGameOver, RushSimulation) via the platform loader
 * on Web, while single-bundle platforms (WeChat) hand them over eagerly with zero async wrappers.
 */

import { renderHeroWorldDock, renderRankModal } from './renderDock';
import { renderMenu3DStage } from './stage3d';
import type { ShellDockRenderers, ShellEagerRunScreens, ShellPlayRenderers } from './types';

const MENU_DOCK_RENDERERS: ShellDockRenderers = {
  renderHeroWorldDock,
  renderRankModal,
  renderMenu3DStage,
};

export class DeferredScreens {
  private playRenderers: ShellPlayRenderers | null = null;
  private playPromise: Promise<ShellPlayRenderers> | null = null;
  private readonly dockRenderers: ShellDockRenderers;

  constructor(
    eager?: ShellEagerRunScreens,
    private readonly playLoader?: () => Promise<ShellPlayRenderers>,
  ) {
    this.dockRenderers = eager?.dock ?? MENU_DOCK_RENDERERS;
    if (eager) {
      this.playRenderers = eager.play;
    }
  }

  public get play(): ShellPlayRenderers | null {
    return this.playRenderers;
  }

  public get dock(): ShellDockRenderers {
    return this.dockRenderers;
  }

  /** Menu dock + 3D stage are bundled in the Frame-0 chunk; kept as no-op for API compatibility. */
  public preloadDock(): void {}

  /** Run screens + simulation, fetched once the menu has painted: no bounce pays for them. */
  public preloadPlay(): Promise<void> {
    return this.ensurePlay().then(() => undefined).catch(() => undefined);
  }

  public ensurePlay(): Promise<ShellPlayRenderers> {
    if (this.playRenderers) return Promise.resolve(this.playRenderers);
    if (!this.playLoader) {
      return Promise.reject(new Error('No play screen loader configured'));
    }
    if (!this.playPromise) {
      this.playPromise = this.playLoader().then((loaded) => {
        this.playRenderers = loaded;
        return loaded;
      });
    }
    return this.playPromise;
  }

  public ensureDock(): Promise<ShellDockRenderers> {
    return Promise.resolve(this.dockRenderers);
  }
}
