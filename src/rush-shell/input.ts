import { GameState, PlayMode, SubjectMode } from '../../types';
import type { RushSimulation, SimEvent } from '../game/simulation';
import type { ShellPlatformAdapter, ShellViewState } from './types';

export interface KeyInputHooks {
  onSelectSubject: (s: SubjectMode) => void;
  onStartSelected: () => void;
  onAcceptRival: () => void;
  onRestartRematch: () => void;
  onPause: () => void;
  onResume: () => void;
  onGoMenu: () => void;
  onToggleMute: () => void;
  onCloseModals: () => void;
  onSimEvents: (events: SimEvent[]) => void;
}

export function dispatchShellKeyDown(
  code: string,
  isRepeat: boolean,
  state: ShellViewState,
  sim: RushSimulation,
  hooks: KeyInputHooks,
): void {
  if (code === 'KeyA' || code === 'KeyD' || code === 'KeyW' || code === 'KeyS') {
    state.inputDevice = 'wasd';
  } else if (code === 'ArrowLeft' || code === 'ArrowRight' || code === 'ArrowUp' || code === 'ArrowDown') {
    state.inputDevice = 'arrows';
  }

  if (state.gameState === GameState.PLAYING) {
    if (code === 'ArrowLeft' || code === 'KeyA' || code === 'a') {
      sim.moveLeft = true;
      return;
    }
    if (code === 'ArrowRight' || code === 'KeyD' || code === 'd') {
      sim.moveRight = true;
      return;
    }
  }

  if (isRepeat) return;

  if (code === 'Escape') {
    if (state.tuningOpen || state.rankModalOpen) {
      hooks.onCloseModals();
    } else if (state.gameState === GameState.PLAYING) {
      hooks.onPause();
    } else if (state.gameState === GameState.PAUSED) {
      hooks.onResume();
    } else if (state.gameState === GameState.GAME_OVER) {
      hooks.onGoMenu();
    }
    return;
  }

  if (state.tuningOpen || state.rankModalOpen) return;

  if (code === 'KeyM') {
    hooks.onToggleMute();
    return;
  }
  if (code === 'KeyP') {
    if (state.gameState === GameState.PLAYING) hooks.onPause();
    else if (state.gameState === GameState.PAUSED) hooks.onResume();
    return;
  }

  if (state.gameState === GameState.MENU) {
    if (code === 'Digit1') hooks.onSelectSubject(SubjectMode.MATH);
    else if (code === 'Digit2') hooks.onSelectSubject(SubjectMode.WORD);
    else if (code === 'Space' || code === 'Enter') {
      if (state.rivalChallenge) hooks.onAcceptRival();
      else hooks.onStartSelected();
    }
    return;
  }

  if (state.gameState === GameState.PAUSED && (code === 'Space' || code === 'Enter')) {
    hooks.onResume();
    return;
  }

  if (state.gameState === GameState.GAME_OVER && (code === 'Space' || code === 'Enter')) {
    hooks.onRestartRematch();
    return;
  }

  if (state.gameState === GameState.PLAYING) {
    if (code === 'Space' || code === 'ArrowDown' || code === 'KeyS') {
      const evs: SimEvent[] = [];
      sim.triggerSlam(evs);
      hooks.onSimEvents(evs);
    } else if (/^Digit[1-5]$/.test(code)) {
      const evs: SimEvent[] = [];
      sim.snapToLane(Number(code.slice(5)) - 1, state.viewport.width, state.viewport.height, evs);
      hooks.onSimEvents(evs);
    }
  }
}

export function dispatchShellKeyUp(code: string, sim: RushSimulation): void {
  if (code === 'ArrowLeft' || code === 'KeyA' || code === 'a') sim.moveLeft = false;
  if (code === 'ArrowRight' || code === 'KeyD' || code === 'd') sim.moveRight = false;
}

export function touchPlayTap(
  x: number,
  y: number,
  state: ShellViewState,
  sim: RushSimulation,
  onSimEvents: (events: SimEvent[]) => void,
): void {
  const xPct = (x / Math.max(1, state.viewport.width)) * 100;
  const yPct = (y / Math.max(1, state.viewport.height)) * 100;
  const evs: SimEvent[] = [];
  sim.handleArenaTap(xPct, yPct, state.viewport.width, state.viewport.height, evs);
  onSimEvents(evs);
}

export function touchPlayMove(
  x: number,
  state: ShellViewState,
  sim: RushSimulation,
): void {
  const xPct = (x / Math.max(1, state.viewport.width)) * 100;
  sim.setPointerTarget(xPct, true, state.viewport.width, state.viewport.height);
}

export type _Unused = PlayMode | ShellPlatformAdapter;
