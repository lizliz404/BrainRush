import React, { useEffect, useRef } from 'react';
import {
  AvatarConfig,
  Difficulty,
  GameFeelTuning,
  GameState,
  GameTuning,
  MistakeRecord,
  PlayMode,
  SubjectMode,
  WordTuning,
  WorldId,
} from '../types';
import {
  playErrorSound,
  playLaneTick,
  playSlamSound,
  playSuccessSound,
} from '../services/audioService';
import { CharacterMood, ensureCharactersAtlasLoaded } from '../src/game/characterSprites';
import { renderArena, renderMenuBackdrop } from '../src/game/renderer';
import { RushSimulation, SimEvent, SimHudSnapshot, WordQuestionProvider } from '../src/game/simulation';

interface GameEngineProps {
  gameState: GameState;
  runNonce: number;
  difficulty: Difficulty;
  playMode: PlayMode;
  subjectMode: SubjectMode;
  avatar: AvatarConfig;
  worldId: WorldId;
  menuMood: CharacterMood;
  tuning: GameTuning;
  wordTuning: WordTuning;
  feelTuning: GameFeelTuning;
  initialLives: number;
  dailyDate?: string;
  seedOverride?: string;
  mistakeQueue?: MistakeRecord[];
  wordProvider?: WordQuestionProvider | null;
  showLaneKeys: boolean;
  onHudUpdate: (snapshot: SimHudSnapshot) => void;
  onGameOver: (finalScore: number, snapshot: SimHudSnapshot, reason: 'time' | 'lives' | 'drill') => void;
  onQuestionMistake: (mistake: MistakeRecord) => void;
}

declare global {
  interface Window {
    __BRAIN_RUSH_SIM__?: () => {
      score: number;
      streak: number;
      feverLevel: number;
      playerX: number;
      activeLaneIndex: number;
      questionText: string;
      runSeed: string;
      blocks: Array<{ value: string; x: number; y: number; isCorrect: boolean; laneIndex: number }>;
    } | null;
  }
}

const GameEngine: React.FC<GameEngineProps> = ({
  gameState,
  runNonce,
  difficulty,
  playMode,
  subjectMode,
  avatar,
  worldId,
  menuMood,
  tuning,
  wordTuning,
  feelTuning,
  initialLives,
  dailyDate,
  seedOverride,
  mistakeQueue,
  wordProvider,
  showLaneKeys,
  onHudUpdate,
  onGameOver,
  onQuestionMistake,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const simRef = useRef<RushSimulation | null>(null);
  const rafRef = useRef<number>(0);
  const lastTsRef = useRef<number>(0);
  const pointerActiveRef = useRef<boolean>(false);
  const lastHudKeyRef = useRef<string>('');

  const stateRef = useRef(gameState);
  const avatarRef = useRef(avatar);
  const worldRef = useRef(worldId);
  const menuMoodRef = useRef(menuMood);
  const subjectRef = useRef(subjectMode);
  const showLaneKeysRef = useRef(showLaneKeys);
  const onHudRef = useRef(onHudUpdate);
  const onGameOverRef = useRef(onGameOver);
  const onMistakeRef = useRef(onQuestionMistake);

  stateRef.current = gameState;
  avatarRef.current = avatar;
  worldRef.current = worldId;
  menuMoodRef.current = menuMood;
  subjectRef.current = subjectMode;
  showLaneKeysRef.current = showLaneKeys;
  onHudRef.current = onHudUpdate;
  onGameOverRef.current = onGameOver;
  onMistakeRef.current = onQuestionMistake;

  const emitHudIfChanged = (sim: RushSimulation, force = false) => {
    const snap = sim.getHudSnapshot();
    const key = [
      snap.score,
      snap.lives,
      snap.streak,
      snap.timeLeftSec,
      snap.questionText,
      snap.drillRemaining,
      snap.answerReveal?.answer ?? '',
    ].join('|');
    if (force || key !== lastHudKeyRef.current) {
      lastHudKeyRef.current = key;
      onHudRef.current(snap);
    }
  };

  const handleEvents = (events: SimEvent[], sim: RushSimulation) => {
    for (const ev of events) {
      if (ev.type === 'catch') {
        playSuccessSound(ev.streak);
      } else if (ev.type === 'wrong' || ev.type === 'miss') {
        playErrorSound();
        onMistakeRef.current(ev.mistake);
      } else if (ev.type === 'slam') {
        playSlamSound();
      } else if (ev.type === 'laneSnap') {
        playLaneTick();
      } else if (ev.type === 'gameover') {
        emitHudIfChanged(sim, true);
        onGameOverRef.current(ev.finalScore, sim.getHudSnapshot(), ev.reason);
      }
    }
  };

  useEffect(() => {
    ensureCharactersAtlasLoaded();
    const w = window.innerWidth || 1280;
    const h = window.innerHeight || 720;
    const config = {
      difficulty,
      playMode,
      subjectMode,
      tuning,
      wordTuning,
      feelTuning,
      initialLives,
      dailyDate,
      seedOverride,
      mistakeQueue,
      wordProvider: wordProvider ?? undefined,
    };

    if (!simRef.current) {
      simRef.current = new RushSimulation(config, w, h);
    } else {
      simRef.current.reset(config, w, h);
    }
    lastTsRef.current = 0;
    emitHudIfChanged(simRef.current, true);
  }, [runNonce]);

  useEffect(() => {
    if (gameState !== GameState.PLAYING && simRef.current) {
      simRef.current.moveLeft = false;
      simRef.current.moveRight = false;
      pointerActiveRef.current = false;
    }
    if (gameState === GameState.PLAYING) {
      lastTsRef.current = 0;
    }
  }, [gameState]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (stateRef.current !== GameState.PLAYING || !simRef.current) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      const sim = simRef.current;
      const w = window.innerWidth || 1280;
      const h = window.innerHeight || 720;

      if (e.code === 'ArrowLeft' || e.code === 'KeyA') {
        e.preventDefault();
        sim.moveLeft = true;
        return;
      }
      if (e.code === 'ArrowRight' || e.code === 'KeyD') {
        e.preventDefault();
        sim.moveRight = true;
        return;
      }

      if (e.repeat) return;

      if (e.code === 'ArrowDown' || e.code === 'KeyS' || e.code === 'Space') {
        e.preventDefault();
        const events: SimEvent[] = [];
        sim.triggerSlam(events);
        handleEvents(events, sim);
        return;
      }

      if (e.code.startsWith('Digit')) {
        const digit = Number(e.code.slice(5));
        if (digit >= 1 && digit <= 5) {
          e.preventDefault();
          const events: SimEvent[] = [];
          sim.snapToLane(digit - 1, w, h, events);
          handleEvents(events, sim);
        }
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      const sim = simRef.current;
      if (!sim) return;
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') sim.moveLeft = false;
      if (e.code === 'ArrowRight' || e.code === 'KeyD') sim.moveRight = false;
    };

    const onBlur = () => {
      if (!simRef.current) return;
      simRef.current.moveLeft = false;
      simRef.current.moveRight = false;
      pointerActiveRef.current = false;
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', onBlur);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
    };
  }, []);

  useEffect(() => {
    window.__BRAIN_RUSH_SIM__ = () => {
      const sim = simRef.current;
      if (!sim) return null;
      return {
        score: sim.score,
        streak: sim.streak,
        feverLevel: sim.feverLevel,
        playerX: sim.playerX,
        activeLaneIndex: sim.activeLaneIndex,
        questionText: sim.currentQuestion?.text ?? '',
        runSeed: sim.runSeed,
        blocks: sim.blocks.map((b) => ({
          value: b.value,
          x: b.x,
          y: b.y,
          isCorrect: b.isCorrect,
          laneIndex: b.laneIndex,
        })),
      };
    };
    return () => {
      delete window.__BRAIN_RUSH_SIM__;
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let cssW = window.innerWidth || 1280;
    let cssH = window.innerHeight || 720;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      cssW = window.innerWidth || 1280;
      cssH = window.innerHeight || 720;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
      canvas.style.width = `${cssW}px`;
      canvas.style.height = `${cssH}px`;
    };

    resize();
    window.addEventListener('resize', resize);

    const frame = (ts: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (stateRef.current === GameState.MENU) {
        lastTsRef.current = ts;
        renderMenuBackdrop({
          ctx,
          width: cssW,
          height: cssH,
          avatar: avatarRef.current,
          subjectMode: subjectRef.current,
          worldId: worldRef.current,
          mood: menuMoodRef.current,
          timeMs: ts,
        });
      } else {
        const sim = simRef.current;
        if (sim) {
          if (stateRef.current === GameState.PLAYING) {
            const dtMs = lastTsRef.current > 0 ? ts - lastTsRef.current : 16.67;
            lastTsRef.current = ts;
            const events = sim.step(dtMs, cssW, cssH);
            if (events.length > 0) handleEvents(events, sim);
            emitHudIfChanged(sim);
          } else {
            lastTsRef.current = ts;
          }

          renderArena({
            ctx,
            sim,
            width: cssW,
            height: cssH,
            avatar: avatarRef.current,
            subjectMode: subjectRef.current,
            worldId: worldRef.current,
            showLaneKeys: showLaneKeysRef.current,
            timeMs: ts,
          });
        }
      }

      rafRef.current = requestAnimationFrame(frame);
    };

    rafRef.current = requestAnimationFrame(frame);
    return () => {
      window.removeEventListener('resize', resize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const toPct = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return { xPct: 50, yPct: 50, w: window.innerWidth, h: window.innerHeight };
    const rect = canvas.getBoundingClientRect();
    return {
      xPct: ((clientX - rect.left) / Math.max(1, rect.width)) * 100,
      yPct: ((clientY - rect.top) / Math.max(1, rect.height)) * 100,
      w: rect.width,
      h: rect.height,
    };
  };

  const onPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (stateRef.current !== GameState.PLAYING || !simRef.current) return;
    pointerActiveRef.current = true;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    const { xPct, yPct, w, h } = toPct(e.clientX, e.clientY);
    const events: SimEvent[] = [];
    simRef.current.handleArenaTap(xPct, yPct, w, h, events);
    handleEvents(events, simRef.current);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (stateRef.current !== GameState.PLAYING || !simRef.current) return;
    if (!pointerActiveRef.current && e.pointerType !== 'touch') return;
    const { xPct, w, h } = toPct(e.clientX, e.clientY);
    simRef.current.setPointerTarget(xPct, true, w, h);
  };

  const onPointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    pointerActiveRef.current = false;
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <canvas
      ref={canvasRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      className="fixed inset-0 block w-full h-full touch-none cursor-pointer"
    />
  );
};

export default GameEngine;
