import {
  BlockEntity,
  Difficulty,
  GameFeelTuning,
  GameTuning,
  MistakeRecord,
  PlayMode,
  Question,
  SubjectMode,
  WordTuning,
} from '../../types';
import { generateMathDistractorsForMistake, generateQuestion } from '../../services/mathService';
import { generateWordDistractorsForMistake, generateWordQuestionWithTuning } from '../../services/wordService';
import { pickAnswerBlockCount } from '../../services/feelTuningService';
import { createSeededRng, getLocalDateSeed, shuffleArray } from '../../utils/random';
import { INTERACTION_CONFIG, PARTICLE_CONFIG, STUDIO_PALETTE } from './constants';
import type { CharacterMood } from './characterSprites';

export interface SimParticle {
  x: number; // viewport % (0-100)
  y: number; // viewport % (0-100)
  vx: number;
  vy: number;
  sizePx: number;
  color: string;
  lifeMs: number;
  maxLifeMs: number;
  kind: 'shard' | 'dust' | 'spark';
  rot: number;
  vrot: number;
}

export interface SimPopup {
  x: number;
  y: number;
  vy: number;
  text: string;
  subtext?: string;
  color: string;
  lifeMs: number;
  maxLifeMs: number;
}

export interface SimAfterimage {
  x: number;
  y: number;
  facing: 1 | -1;
  alpha: number;
}

export interface SimHudSnapshot {
  score: number;
  lives: number;
  maxLives: number;
  streak: number;
  bestStreak: number;
  feverLevel: 0 | 1 | 2;
  correct: number;
  attempts: number;
  accuracy: number;
  timeLeftMs: number;
  timeLeftSec: number;
  questionText: string;
  drillRemaining: number;
  drillTotal: number;
  answerReveal: { question: string; answer: string } | null;
}

export type SimEvent =
  | { type: 'catch'; streak: number; score: number; feverLevel: 0 | 1 | 2 }
  | { type: 'wrong'; mistake: MistakeRecord }
  | { type: 'miss'; mistake: MistakeRecord }
  | { type: 'slam' }
  | { type: 'laneSnap' }
  | { type: 'gameover'; finalScore: number; reason: 'time' | 'lives' | 'drill' };

export interface SimConfig {
  difficulty: Difficulty;
  playMode: PlayMode;
  subjectMode: SubjectMode;
  tuning: GameTuning;
  wordTuning: WordTuning;
  feelTuning: GameFeelTuning;
  initialLives: number;
  dailyDate?: string;
  mistakeQueue?: MistakeRecord[];
}

export interface ArenaMetrics {
  isPortrait: boolean;
  laneCount: number;
  horizontalPaddingPct: number;
  laneWidthPct: number;
  blockWidthPct: number;
  blockHeightPct: number;
  playerSizePx: number;
  playerHalfPct: number;
  playerFeetYPct: number;
  playerHeadYPct: number;
}

export const computeArenaMetrics = (w: number, h: number, laneCount: number): ArenaMetrics => {
  const safeW = Math.max(320, w);
  const safeH = Math.max(420, h);
  const shortSide = Math.min(safeW, safeH);
  const isPortrait = safeH > safeW;
  const lanes = Math.max(2, laneCount);

  // Centered architectural runway on wide desktop screens (never stretched edge-to-edge across 1280px!)
  const maxRunwayPx = isPortrait ? safeW * 0.94 : Math.min(safeW * 0.78, 860);
  const horizontalPaddingPct = Math.max(3, ((safeW - maxRunwayPx) / 2 / safeW) * 100);
  const availablePct = 100 - horizontalPaddingPct * 2;
  const laneWidthPct = availablePct / lanes;

  const blockWidthPct = Math.min(laneWidthPct * (isPortrait ? 0.86 : 0.78), isPortrait ? 27 : 15.8);
  const blockWidthPx = (blockWidthPct / 100) * safeW;
  const blockHeightPx = Math.max(54, Math.min(isPortrait ? 78 : 82, blockWidthPx * (isPortrait ? 0.64 : 0.5)));
  const blockHeightPct = (blockHeightPx / safeH) * 100;

  const playerSizePx = Math.max(66, Math.min(116, shortSide * (isPortrait ? 0.19 : 0.145)));
  const playerHalfPct = Math.max(4.2, ((playerSizePx * 0.42) / safeW) * 100);
  const playerFeetYPct = isPortrait ? 89.5 : 90.5;
  const playerHeadYPct = playerFeetYPct - (playerSizePx / safeH) * 100 * 0.86;

  return {
    isPortrait,
    laneCount: lanes,
    horizontalPaddingPct,
    laneWidthPct,
    blockWidthPct,
    blockHeightPct,
    playerSizePx,
    playerHalfPct,
    playerFeetYPct,
    playerHeadYPct,
  };
};

export class RushSimulation {
  public config: SimConfig;
  public rng: () => number;

  // Player kinematics
  public playerX = 50;
  public playerVx = 0; // % per second
  public facing: 1 | -1 = 1;
  public targetX: number | null = null;
  public pointerDragUntilMs = 0;
  public squashX = 1;
  public squashY = 1;
  public mood: CharacterMood = 'waiting';
  public moodUntilMs = 0;

  // World entities
  public blocks: BlockEntity[] = [];
  public laneCount = 4;
  public activeLaneIndex = -1;
  public currentQuestion: Question | null = null;
  public particles: SimParticle[] = [];
  public popups: SimPopup[] = [];
  public afterimages: SimAfterimage[] = [];

  // Score, streak & pacing
  public score = 0;
  public lives = 3;
  public maxLives = 3;
  public streak = 0;
  public bestStreak = 0;
  public correct = 0;
  public attempts = 0;
  public timeLeftMs = 60000;
  public elapsedMs = 0;
  public slamActive = false;
  public hitstopMs = 0;
  public trauma = 0;
  public ended = false;
  public endReason: 'time' | 'lives' | 'drill' | null = null;

  // Feedback toast & dust timer
  public answerReveal: { question: string; answer: string; untilMs: number } | null = null;
  public lastDustMs = 0;
  public lastAfterimageMs = 0;

  // Mistake drill state
  private drillRemaining: MistakeRecord[] = [];
  private drillTotal = 0;
  private waveCounter = 0;

  // Keyboard directional state
  public moveLeft = false;
  public moveRight = false;

  constructor(config: SimConfig) {
    this.config = config;
    this.rng = this.makeRng(config);
    this.reset(config);
  }

  private makeRng(config: SimConfig): () => number {
    if (config.playMode === PlayMode.DAILY_60) {
      const dateStr = config.dailyDate || getLocalDateSeed();
      return createSeededRng(`brainrush-daily-${config.subjectMode}-${dateStr}`);
    }
    return Math.random;
  }

  public reset(config: SimConfig, viewportW = 1280, viewportH = 720): void {
    this.config = config;
    this.rng = this.makeRng(config);
    this.playerX = 50;
    this.playerVx = 0;
    this.facing = 1;
    this.targetX = null;
    this.pointerDragUntilMs = 0;
    this.squashX = 1;
    this.squashY = 1;
    this.mood = 'waiting';
    this.moodUntilMs = 0;

    this.blocks = [];
    this.particles = [];
    this.popups = [];
    this.afterimages = [];

    this.score = 0;
    const isTimed = config.playMode === PlayMode.QUICK_60 || config.playMode === PlayMode.DAILY_60;
    const isDrill = config.playMode === PlayMode.MISTAKE_DRILL;
    this.maxLives = isTimed || isDrill ? Number.MAX_SAFE_INTEGER : config.initialLives;
    this.lives = this.maxLives;
    this.streak = 0;
    this.bestStreak = 0;
    this.correct = 0;
    this.attempts = 0;
    this.timeLeftMs = 60000;
    this.elapsedMs = 0;
    this.slamActive = false;
    this.hitstopMs = 0;
    this.trauma = 0;
    this.ended = false;
    this.endReason = null;
    this.answerReveal = null;
    this.waveCounter = 0;
    this.moveLeft = false;
    this.moveRight = false;

    this.drillRemaining = isDrill ? [...(config.mistakeQueue ?? [])] : [];
    this.drillTotal = this.drillRemaining.length;

    this.spawnNextWave(viewportW, viewportH);
  }

  public get feverLevel(): 0 | 1 | 2 {
    if (this.streak >= 10) return 2;
    if (this.streak >= 5) return 1;
    return 0;
  }

  public getAccuracy(): number {
    return this.attempts > 0 ? Math.round((this.correct / this.attempts) * 100) : 0;
  }

  public getHudSnapshot(): SimHudSnapshot {
    const isRevealAlive = this.answerReveal && this.elapsedMs < this.answerReveal.untilMs;
    return {
      score: this.score,
      lives: this.lives,
      maxLives: this.maxLives,
      streak: this.streak,
      bestStreak: this.bestStreak,
      feverLevel: this.feverLevel,
      correct: this.correct,
      attempts: this.attempts,
      accuracy: this.getAccuracy(),
      timeLeftMs: Math.max(0, this.timeLeftMs),
      timeLeftSec: Math.max(0, Math.ceil(this.timeLeftMs / 1000)),
      questionText: this.currentQuestion?.text ?? '',
      drillRemaining: this.drillRemaining.length,
      drillTotal: this.drillTotal,
      answerReveal: isRevealAlive ? { question: this.answerReveal!.question, answer: this.answerReveal!.answer } : null,
    };
  }

  public setPointerTarget(xPct: number, isDirectDrag: boolean, viewportW: number, viewportH: number): void {
    const metrics = computeArenaMetrics(viewportW, viewportH, this.laneCount);
    const minX = metrics.horizontalPaddingPct + metrics.playerHalfPct * 0.6;
    const maxX = 100 - metrics.horizontalPaddingPct - metrics.playerHalfPct * 0.6;
    const clamped = Math.max(minX, Math.min(maxX, xPct));

    if (isDirectDrag) {
      const dx = clamped - this.playerX;
      if (Math.abs(dx) > 0.25) {
        this.facing = dx >= 0 ? 1 : -1;
        this.playerVx = Math.max(-130, Math.min(130, dx * 22));
      }
      this.playerX = clamped;
      this.targetX = null;
      this.pointerDragUntilMs = this.elapsedMs + INTERACTION_CONFIG.pointerDirectSnapMs;
    } else {
      this.targetX = clamped;
    }
  }

  public snapToLane(laneIndex: number, viewportW: number, viewportH: number, events?: SimEvent[]): boolean {
    if (laneIndex < 0 || laneIndex >= this.blocks.length) return false;
    const targetBlock = this.blocks.find((b) => b.laneIndex === laneIndex) ?? this.blocks[laneIndex];
    if (!targetBlock) return false;
    const metrics = computeArenaMetrics(viewportW, viewportH, this.laneCount);
    const minX = metrics.horizontalPaddingPct + metrics.playerHalfPct * 0.6;
    const maxX = 100 - metrics.horizontalPaddingPct - metrics.playerHalfPct * 0.6;
    this.targetX = Math.max(minX, Math.min(maxX, targetBlock.x));
    this.squashX = 1.12;
    this.squashY = 0.9;
    events?.push({ type: 'laneSnap' });
    return true;
  }

  public triggerSlam(events?: SimEvent[]): boolean {
    if (this.ended || this.blocks.length === 0 || this.slamActive) return false;
    this.slamActive = true;
    events?.push({ type: 'slam' });
    return true;
  }

  public handleArenaTap(xPct: number, yPct: number, viewportW: number, viewportH: number, events: SimEvent[]): void {
    const metrics = computeArenaMetrics(viewportW, viewportH, this.laneCount);
    // Check if user tapped directly on a falling tile -> zip straight under it AND fast-drop if already aligned!
    const tappedBlock = this.blocks.find((b) => {
      const halfW = b.width * 0.62;
      const top = b.y - 3;
      const bottom = b.y + metrics.blockHeightPct + 4;
      return xPct >= b.x - halfW && xPct <= b.x + halfW && yPct >= top && yPct <= bottom;
    });

    if (tappedBlock) {
      const alreadyAligned = Math.abs(this.playerX - tappedBlock.x) <= metrics.laneWidthPct * 0.36;
      this.targetX = tappedBlock.x;
      if (alreadyAligned) {
        this.triggerSlam(events);
      } else {
        events.push({ type: 'laneSnap' });
      }
      return;
    }

    // Otherwise snap cleanly to the tapped lane center
    const rel = xPct - metrics.horizontalPaddingPct;
    const laneIdx = Math.max(0, Math.min(this.laneCount - 1, Math.floor(rel / metrics.laneWidthPct)));
    const targetBlock = this.blocks.find((b) => b.laneIndex === laneIdx);
    if (targetBlock) {
      this.targetX = targetBlock.x;
      events.push({ type: 'laneSnap' });
    } else {
      this.setPointerTarget(xPct, false, viewportW, viewportH);
    }
  }

  private getFeelMultipliers() {
    const dropMap = { slow: 0.72, normal: 1.0, fast: 1.38 };
    const moveMap = { slow: 0.8, normal: 1.0, fast: 1.35 };
    return {
      dropMul: dropMap[this.config.feelTuning.dropSpeed] ?? 1.0,
      moveMul: moveMap[this.config.feelTuning.moveSpeed] ?? 1.0,
    };
  }

  private nextQuestion(): Question | null {
    if (this.config.playMode === PlayMode.MISTAKE_DRILL) {
      const nextMistake = this.drillRemaining[0];
      if (!nextMistake) return null;
      return nextMistake.subjectMode === SubjectMode.WORD
        ? generateWordDistractorsForMistake(nextMistake.questionText, nextMistake.correctAnswer, 4, this.rng)
        : generateMathDistractorsForMistake(nextMistake.questionText, nextMistake.correctAnswer, 4, this.rng);
    }

    if (this.config.subjectMode === SubjectMode.WORD) {
      return generateWordQuestionWithTuning(this.config.difficulty, this.config.wordTuning, this.rng);
    }
    return generateQuestion(this.score, this.config.difficulty, this.config.tuning, this.rng);
  }

  public spawnNextWave(viewportW: number, viewportH: number): boolean {
    const q = this.nextQuestion();
    if (!q) {
      this.ended = true;
      this.endReason = 'drill';
      return false;
    }

    this.currentQuestion = q;
    this.slamActive = false;
    this.waveCounter += 1;

    const prioritized = q.options.includes(q.answer)
      ? [q.answer, ...q.options.filter((opt) => opt !== q.answer)]
      : [q.answer, ...q.options];

    const desiredCount =
      this.config.playMode === PlayMode.DAILY_60
        ? Math.min(4, prioritized.length)
        : pickAnswerBlockCount(this.config.feelTuning.blockLoad, this.rng);

    const blockCount = Math.max(2, Math.min(desiredCount, prioritized.length));
    const visibleOptions = shuffleArray(prioritized.slice(0, blockCount), this.rng);

    this.laneCount = visibleOptions.length;
    const metrics = computeArenaMetrics(viewportW, viewportH, this.laneCount);
    const waveId = `w${this.waveCounter}`;

    this.blocks = visibleOptions.map((opt, idx) => {
      const laneCenter = metrics.horizontalPaddingPct + idx * metrics.laneWidthPct + metrics.laneWidthPct / 2;
      const spawnBaseY = metrics.isPortrait ? 19.5 : 16.5;
      const yStagger = (idx % 2 === 0 ? 0 : 1.0) + this.rng() * 1.0;
      return {
        id: `${waveId}-${idx}`,
        waveId,
        questionText: q.text,
        correctAnswer: q.answer,
        x: laneCenter,
        y: spawnBaseY + yStagger,
        laneIndex: idx,
        value: opt,
        width: metrics.blockWidthPct,
        height: metrics.blockHeightPct,
        isCorrect: opt === q.answer,
      };
    });

    return true;
  }

  private pushParticle(p: SimParticle) {
    if (this.particles.length >= PARTICLE_CONFIG.maxParticles) {
      this.particles.shift();
    }
    this.particles.push(p);
  }

  private emitBurst(xPct: number, yPct: number, colors: string[], count: number, kind: SimParticle['kind']) {
    for (let i = 0; i < count; i += 1) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
      const speed = (kind === 'shard' ? 18 : 14) + Math.random() * 26;
      const maxLife =
        PARTICLE_CONFIG.minLifeMs +
        Math.random() * (PARTICLE_CONFIG.maxLifeMs - PARTICLE_CONFIG.minLifeMs);
      this.pushParticle({
        x: xPct,
        y: yPct,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 14,
        sizePx: kind === 'shard' ? 5 + Math.random() * 5 : 4 + Math.random() * 4,
        color: colors[i % colors.length],
        lifeMs: maxLife,
        maxLifeMs: maxLife,
        kind,
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 11,
      });
    }
  }

  public step(rawDtMs: number, viewportW: number, viewportH: number): SimEvent[] {
    const events: SimEvent[] = [];
    if (this.ended) return events;

    const dtMs = Math.min(50, Math.max(0, rawDtMs));
    const dtSec = dtMs / 1000;
    this.elapsedMs += dtMs;

    // 1. Always decay squash, trauma, popups, particles & afterimages smoothly
    const decay = Math.exp(-12 * dtSec);
    this.squashX = 1 + (this.squashX - 1) * decay;
    this.squashY = 1 + (this.squashY - 1) * decay;
    this.trauma = Math.max(0, this.trauma - dtSec * 2.8);

    this.particles = this.particles.filter((p) => {
      p.lifeMs -= dtMs;
      p.x += p.vx * dtSec;
      p.y += p.vy * dtSec;
      p.vy += (p.kind === 'dust' ? -8 : 52) * dtSec;
      p.rot += p.vrot * dtSec;
      return p.lifeMs > 0;
    });

    this.popups = this.popups.filter((pop) => {
      pop.lifeMs -= dtMs;
      pop.y += pop.vy * dtSec;
      return pop.lifeMs > 0;
    });

    this.afterimages = this.afterimages.filter((ghost) => {
      ghost.alpha -= dtSec * 4.5;
      return ghost.alpha > 0.02;
    });

    if (this.moodUntilMs > 0 && this.elapsedMs >= this.moodUntilMs) {
      this.mood = 'waiting';
      this.moodUntilMs = 0;
    }

    // 2. Hitstop micro-freeze (preserves tactile punch on catch/impact)
    if (this.hitstopMs > 0) {
      this.hitstopMs = Math.max(0, this.hitstopMs - dtMs);
      return events;
    }

    // 3. Timed 60s countdown
    const isTimed = this.config.playMode === PlayMode.QUICK_60 || this.config.playMode === PlayMode.DAILY_60;
    if (isTimed) {
      this.timeLeftMs = Math.max(0, this.timeLeftMs - dtMs);
      if (this.timeLeftMs <= 0) {
        this.ended = true;
        this.endReason = 'time';
        events.push({ type: 'gameover', finalScore: this.score, reason: 'time' });
        return events;
      }
    }

    const metrics = computeArenaMetrics(viewportW, viewportH, this.laneCount);
    const { dropMul, moveMul } = this.getFeelMultipliers();
    const minX = metrics.horizontalPaddingPct + metrics.playerHalfPct * 0.6;
    const maxX = 100 - metrics.horizontalPaddingPct - metrics.playerHalfPct * 0.6;

    // 4. Responsive player movement (keyboard velocity + tap-target glide)
    const dir = (this.moveRight ? 1 : 0) - (this.moveLeft ? 1 : 0);
    const maxMoveSpeedPctPerSec = (metrics.isPortrait ? 82 : 68) * moveMul;

    if (dir !== 0) {
      this.targetX = null;
      const prevSign = Math.sign(this.playerVx);
      if (prevSign !== 0 && prevSign !== dir) {
        // Snappy counter-steer turnaround squash
        this.squashX = 0.88;
        this.squashY = 1.12;
      }
      const targetV = dir * maxMoveSpeedPctPerSec;
      this.playerVx += (targetV - this.playerVx) * Math.min(1, dtSec * 22);
      this.facing = dir > 0 ? 1 : -1;
      this.playerX = Math.max(minX, Math.min(maxX, this.playerX + this.playerVx * dtSec));
    } else if (this.targetX !== null) {
      const diff = this.targetX - this.playerX;
      if (Math.abs(diff) <= 0.45) {
        this.playerX = this.targetX;
        this.playerVx = 0;
        this.targetX = null;
      } else {
        const slamBoost = this.slamActive ? 2.6 : 1.0;
        const glideSpeed = Math.min(Math.abs(diff) * 20 * slamBoost, maxMoveSpeedPctPerSec * 1.55 * slamBoost);
        this.playerVx = Math.sign(diff) * glideSpeed;
        this.facing = diff > 0 ? 1 : -1;
        this.playerX = Math.max(minX, Math.min(maxX, this.playerX + this.playerVx * dtSec));
      }
    } else if (this.elapsedMs > this.pointerDragUntilMs) {
      this.playerVx *= Math.exp(-18 * dtSec);
      if (Math.abs(this.playerVx) < 0.4) this.playerVx = 0;
      this.playerX = Math.max(minX, Math.min(maxX, this.playerX + this.playerVx * dtSec));
    }

    // Emit sprint dust puffs & Fever afterimages
    if (Math.abs(this.playerVx) > 22 && this.elapsedMs - this.lastDustMs >= PARTICLE_CONFIG.dustIntervalMs) {
      this.lastDustMs = this.elapsedMs;
      this.pushParticle({
        x: this.playerX - this.facing * 1.8,
        y: metrics.playerFeetYPct - 0.5,
        vx: -this.facing * (6 + Math.random() * 6),
        vy: -(3 + Math.random() * 5),
        sizePx: 4 + Math.random() * 3,
        color: this.feverLevel >= 1 ? 'rgba(240, 154, 26, 0.55)' : 'rgba(21, 24, 33, 0.16)',
        lifeMs: 260,
        maxLifeMs: 260,
        kind: 'dust',
        rot: 0,
        vrot: 0,
      });
    }

    if (
      this.feverLevel >= 2 &&
      Math.abs(this.playerVx) > 30 &&
      this.elapsedMs - this.lastAfterimageMs >= 55
    ) {
      this.lastAfterimageMs = this.elapsedMs;
      this.afterimages.push({
        x: this.playerX,
        y: metrics.playerFeetYPct,
        facing: this.facing,
        alpha: 0.34,
      });
      if (this.afterimages.length > 5) this.afterimages.shift();
    }

    // Compute active aligned lane
    const relX = this.playerX - metrics.horizontalPaddingPct;
    this.activeLaneIndex = Math.max(0, Math.min(this.laneCount - 1, Math.floor(relX / metrics.laneWidthPct)));

    // 5. Advance falling tiles & check collision
    let diffSpeedMul = 1.0;
    if (this.config.difficulty === Difficulty.EASY) diffSpeedMul = 0.68;
    else if (this.config.difficulty === Difficulty.HARD) diffSpeedMul = 1.32;
    else if (this.config.difficulty === Difficulty.DEVIL) diffSpeedMul = 1.65;
    if (isTimed) diffSpeedMul = Math.max(diffSpeedMul, 1.35);

    const basePctPerSec = (metrics.isPortrait ? 13.8 : 12.6) + Math.min(this.score * 0.9, 26);
    const normalSpeedPctPerSec = Math.min(metrics.isPortrait ? 52 : 48, basePctPerSec * diffSpeedMul * dropMul);
    const activeDropPctPerSec = this.slamActive ? Math.max(125, normalSpeedPctPerSec * 3.8) : normalSpeedPctPerSec;

    const playerLeft = this.playerX - metrics.playerHalfPct * 0.84;
    const playerRight = this.playerX + metrics.playerHalfPct * 0.84;
    const playerTop = metrics.playerHeadYPct + 1.2;
    const playerBottom = metrics.playerFeetYPct - 1.5;

    let hitBlock: BlockEntity | null = null;
    const keptBlocks: BlockEntity[] = [];

    for (const block of this.blocks) {
      block.y += activeDropPctPerSec * dtSec;
      block.height = metrics.blockHeightPct;

      const bLeft = block.x - block.width * 0.48;
      const bRight = block.x + block.width * 0.48;
      const bTop = block.y;
      const bBottom = block.y + metrics.blockHeightPct;

      if (!hitBlock && bBottom >= playerTop && bTop <= playerBottom && bRight >= playerLeft && bLeft <= playerRight) {
        hitBlock = block;
      }

      if (block.y < 103) {
        keptBlocks.push(block);
      }
    }

    this.blocks = keptBlocks;

    // 6. Resolve collision
    if (hitBlock) {
      const bx = hitBlock.x;
      const by = hitBlock.y + metrics.blockHeightPct * 0.5;

      if (hitBlock.isCorrect) {
        this.attempts += 1;
        this.correct += 1;
        this.score += 1;
        this.streak += 1;
        if (this.streak > this.bestStreak) this.bestStreak = this.streak;

        if (this.config.playMode === PlayMode.MISTAKE_DRILL && this.drillRemaining.length > 0) {
          this.drillRemaining.shift();
        }

        this.hitstopMs = INTERACTION_CONFIG.catchHitstopMs;
        this.squashX = 1.22;
        this.squashY = 0.8;
        this.mood = 'happy';
        this.moodUntilMs = this.elapsedMs + INTERACTION_CONFIG.happyMoodMs;

        const fever = this.feverLevel;
        const burstColors =
          fever >= 2
            ? [STUDIO_PALETTE.amber, STUDIO_PALETTE.primary, STUDIO_PALETTE.emerald]
            : [STUDIO_PALETTE.emerald, STUDIO_PALETTE.primary, STUDIO_PALETTE.amber];

        this.emitBurst(
          bx,
          by,
          burstColors,
          fever >= 1 ? PARTICLE_CONFIG.feverBurstCount : PARTICLE_CONFIG.catchBurstCount,
          'shard',
        );

        const streakTag =
          this.streak >= 10
            ? `FEVER ×${this.streak}`
            : this.streak >= 5
              ? `FLOW ×${this.streak}`
              : this.streak >= 3
                ? `×${this.streak}`
                : undefined;

        this.popups.push({
          x: bx,
          y: Math.max(22, by - 3),
          vy: -14,
          text: '+1',
          subtext: streakTag,
          color: fever >= 1 ? STUDIO_PALETTE.amber : STUDIO_PALETTE.emerald,
          lifeMs: 680,
          maxLifeMs: 680,
        });

        events.push({ type: 'catch', streak: this.streak, score: this.score, feverLevel: fever });

        this.blocks = [];
        const spawned = this.spawnNextWave(viewportW, viewportH);
        if (!spawned) {
          events.push({ type: 'gameover', finalScore: this.score, reason: 'drill' });
        }
      } else {
        // Caught wrong block
        this.attempts += 1;
        this.streak = 0;
        this.hitstopMs = INTERACTION_CONFIG.hurtHitstopMs;
        this.trauma = Math.min(1, this.trauma + 0.65);
        this.squashX = 1.24;
        this.squashY = 0.78;
        this.mood = 'hurt';
        this.moodUntilMs = this.elapsedMs + INTERACTION_CONFIG.hurtMoodMs;

        const mistake: MistakeRecord = {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          subjectMode: this.config.subjectMode,
          questionText: hitBlock.questionText,
          correctAnswer: hitBlock.correctAnswer,
          selectedAnswer: hitBlock.value,
          timestamp: new Date().toISOString(),
        };

        this.answerReveal = {
          question: hitBlock.questionText.replace(/\s*=\s*\?$/, ''),
          answer: hitBlock.correctAnswer,
          untilMs: this.elapsedMs + INTERACTION_CONFIG.answerToastMs,
        };

        this.emitBurst(bx, by, [STUDIO_PALETTE.coral, STUDIO_PALETTE.ink], PARTICLE_CONFIG.wrongBurstCount, 'shard');
        this.popups.push({
          x: bx,
          y: Math.max(24, by - 3),
          vy: -11,
          text: isTimed || this.config.playMode === PlayMode.MISTAKE_DRILL ? 'MISS' : '−1 ♥',
          color: STUDIO_PALETTE.coral,
          lifeMs: 760,
          maxLifeMs: 760,
        });

        // In mistake drill, rotate missed question to end of queue so player truly masters it
        if (this.config.playMode === PlayMode.MISTAKE_DRILL && this.drillRemaining.length > 1) {
          const failed = this.drillRemaining.shift()!;
          this.drillRemaining.push(failed);
        }

        events.push({ type: 'wrong', mistake });

        if (!isTimed && this.config.playMode !== PlayMode.MISTAKE_DRILL) {
          this.lives -= 1;
          if (this.lives <= 0) {
            this.ended = true;
            this.endReason = 'lives';
            this.blocks = [];
            events.push({ type: 'gameover', finalScore: this.score, reason: 'lives' });
            return events;
          }
        }

        this.blocks = [];
        this.spawnNextWave(viewportW, viewportH);
      }
      return events;
    }

    // 7. Wave missed completely (all blocks fell off floor)
    if (this.blocks.length === 0 && !this.ended) {
      this.attempts += 1;
      this.streak = 0;
      this.trauma = Math.min(1, this.trauma + 0.45);
      this.mood = 'miss';
      this.moodUntilMs = this.elapsedMs + INTERACTION_CONFIG.missMoodMs;

      const qText = this.currentQuestion?.text ?? '';
      const qAns = this.currentQuestion?.answer ?? '';
      const mistake: MistakeRecord = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        subjectMode: this.config.subjectMode,
        questionText: qText,
        correctAnswer: qAns,
        selectedAnswer: null,
        timestamp: new Date().toISOString(),
      };

      if (qText && qAns) {
        this.answerReveal = {
          question: qText.replace(/\s*=\s*\?$/, ''),
          answer: qAns,
          untilMs: this.elapsedMs + INTERACTION_CONFIG.answerToastMs,
        };
      }

      if (this.config.playMode === PlayMode.MISTAKE_DRILL && this.drillRemaining.length > 1) {
        const failed = this.drillRemaining.shift()!;
        this.drillRemaining.push(failed);
      }

      events.push({ type: 'miss', mistake });

      if (!isTimed && this.config.playMode !== PlayMode.MISTAKE_DRILL) {
        this.lives -= 1;
        if (this.lives <= 0) {
          this.ended = true;
          this.endReason = 'lives';
          events.push({ type: 'gameover', finalScore: this.score, reason: 'lives' });
          return events;
        }
      }

      this.spawnNextWave(viewportW, viewportH);
    }

    return events;
  }
}
