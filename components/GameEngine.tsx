import React, { useEffect, useRef } from 'react';
import { GameState, BlockEntity, PlayerEntity, Difficulty, AvatarConfig, GameTuning, GameFeelTuning, MistakeRecord, PlayMode, Question, SubjectMode, WordTuning } from '../types';
import { generateQuestion } from '../services/mathService';
import { generateWordQuestionWithTuning } from '../services/wordService';
import { pickAnswerBlockCount } from '../services/feelTuningService';
import { playSuccessSound, playErrorSound } from '../services/audioService';
import { drawPixelPlayer, PlayerMood } from './pixelPlayer';

interface EffectEntity {
  id: number;
  x: number;
  y: number;
  text?: string;
  color: string;
  life: number;
  maxLife: number;
  vx: number;
  vy: number;
  type: 'text' | 'particle';
}

interface GameEngineProps {
  gameState: GameState;
  difficulty: Difficulty;
  playMode: PlayMode;
  subjectMode: SubjectMode;
  avatar: AvatarConfig;
  tuning: GameTuning;
  wordTuning: WordTuning;
  feelTuning: GameFeelTuning;
  initialLives: number;
  onScoreUpdate: (score: number) => void;
  onLivesUpdate: (lives: number) => void;
  onStatsUpdate: (stats: { correct: number; attempts: number; accuracy: number; timeLeftSec: number }) => void;
  onGameOver: (finalScore: number) => void;
  onQuestionUpdate: (q: string) => void;
  onQuestionMistake: (mistake: MistakeRecord) => void;
}

const PLAYER_VISUAL_CONFIG = {
  mobileSizeRatio: 0.115,
  desktopSizeRatio: 0.095,
  minSizePx: 34,
  collisionHalfWidthRatio: 0.62,
  collisionTopRatio: 0.48,
  collisionBottomRatio: 0.68,
} as const;

const GameEngine: React.FC<GameEngineProps> = ({ 
  gameState, 
  difficulty,
  playMode,
  subjectMode,
  avatar,
  tuning,
  wordTuning,
  feelTuning,
  initialLives,
  onScoreUpdate, 
  onLivesUpdate,
  onStatsUpdate,
  onGameOver,
  onQuestionUpdate,
  onQuestionMistake
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const requestRef = useRef<number>(0);
  const previousTimeRef = useRef<number>(0);
  
  const gameStateRef = useRef(gameState);
  const previousGameStateRef = useRef(gameState);
  const difficultyRef = useRef(difficulty);
  const playModeRef = useRef(playMode);
  const tuningRef = useRef(tuning);
  const subjectModeRef = useRef(subjectMode);
  const wordTuningRef = useRef(wordTuning);
  const feelTuningRef = useRef(feelTuning);
  const onScoreUpdateRef = useRef(onScoreUpdate);
  const onLivesUpdateRef = useRef(onLivesUpdate);
  const onStatsUpdateRef = useRef(onStatsUpdate);
  const onGameOverRef = useRef(onGameOver);
  const onQuestionUpdateRef = useRef(onQuestionUpdate);
  const onQuestionMistakeRef = useRef(onQuestionMistake);
  const scoreRef = useRef(0);
  const livesRef = useRef(initialLives);
  const attemptsRef = useRef(0);
  const correctRef = useRef(0);
  const timeLeftMsRef = useRef(60000);
  const currentQuestionRef = useRef<Question | null>(null);
  
  const playerRef = useRef<PlayerEntity>({ x: 50, width: 8 });
  const pointerControlUntilRef = useRef<number>(0);
  const blocksRef = useRef<BlockEntity[]>([]);
  const effectsRef = useRef<EffectEntity[]>([]);
  const shakeRef = useRef<number>(0);
  const avatarRef = useRef<AvatarConfig>(avatar);
  const playerMoodRef = useRef<{ mood: PlayerMood; until: number }>({ mood: 'waiting', until: 0 });
  const isDeadRef = useRef<boolean>(false);
  
  const isMovingLeft = useRef(false);
  const isMovingRight = useRef(false);

  useEffect(() => {
    gameStateRef.current = gameState;
    if (gameState !== GameState.PLAYING) {
      isMovingLeft.current = false;
      isMovingRight.current = false;
    }
  }, [gameState]);

  useEffect(() => {
    difficultyRef.current = difficulty;
  }, [difficulty]);

  useEffect(() => {
    playModeRef.current = playMode;
  }, [playMode]);

  useEffect(() => {
    avatarRef.current = avatar;
  }, [avatar]);

  useEffect(() => {
    tuningRef.current = tuning;
  }, [tuning]);

  useEffect(() => {
    subjectModeRef.current = subjectMode;
  }, [subjectMode]);

  useEffect(() => {
    wordTuningRef.current = wordTuning;
  }, [wordTuning]);

  useEffect(() => {
    feelTuningRef.current = feelTuning;
  }, [feelTuning]);

  useEffect(() => {
    onScoreUpdateRef.current = onScoreUpdate;
  }, [onScoreUpdate]);

  useEffect(() => {
    onLivesUpdateRef.current = onLivesUpdate;
  }, [onLivesUpdate]);

  useEffect(() => {
    onStatsUpdateRef.current = onStatsUpdate;
  }, [onStatsUpdate]);

  useEffect(() => {
    onGameOverRef.current = onGameOver;
  }, [onGameOver]);

  useEffect(() => {
    onQuestionUpdateRef.current = onQuestionUpdate;
  }, [onQuestionUpdate]);

  useEffect(() => {
    onQuestionMistakeRef.current = onQuestionMistake;
  }, [onQuestionMistake]);

  useEffect(() => {
    livesRef.current = initialLives;
  }, [initialLives]);

  const getViewportMetrics = (w: number, h: number, laneCount: number) => {
    const shortSide = Math.min(w, h);
    const isPortrait = h > w;
    const horizontalPaddingPct = isPortrait ? 3.5 : 10;
    const availableWidthPct = 100 - horizontalPaddingPct * 2;
    const laneWidthPct = availableWidthPct / Math.max(1, laneCount);
    const blockWidthPct = Math.min(
      laneWidthPct * (isPortrait ? 0.9 : 0.72),
      isPortrait ? 20.5 : 13
    );
    const playerSizePx = Math.max(
      shortSide * (isPortrait ? PLAYER_VISUAL_CONFIG.mobileSizeRatio : PLAYER_VISUAL_CONFIG.desktopSizeRatio),
      PLAYER_VISUAL_CONFIG.minSizePx
    );
    const playerHalfPct = Math.max((playerSizePx / w) * 54, 4.4);

    return {
      isPortrait,
      horizontalPaddingPct,
      availableWidthPct,
      laneWidthPct,
      blockWidthPct,
      playerSizePx,
      playerHalfPct,
      moveSpeedPct: isPortrait ? 1.15 : 1.0,
      baseDropSpeedPct: isPortrait ? 0.24 : 0.22,
      dropAccelerationPct: isPortrait ? 0.023 : 0.02,
      playerYRatio: isPortrait ? 0.82 : 0.86,
      blockCullY: 112 + (playerSizePx / h) * 100 * 0.9
    };
  };

  const blockSizeClamp = (value: number, laneWidth: number) => {
    const minWidth = 8.5;
    const maxWidth = laneWidth * 0.92;
    return Math.max(minWidth, Math.min(maxWidth, value));
  };

  const clampPlayerX = (x: number, playerHalfPct: number) =>
    Math.max(playerHalfPct, Math.min(100 - playerHalfPct, x));

  const getFeelMultipliers = () => {
    const dropSpeedMap = { slow: 0.7, normal: 1.0, fast: 1.4 };
    const moveSpeedMap = { slow: 0.75, normal: 1.0, fast: 1.5 };
    const feel = feelTuningRef.current;
    return {
      dropSpeedMultiplier: dropSpeedMap[feel.dropSpeed] ?? 1.0,
      moveSpeedMultiplier: moveSpeedMap[feel.moveSpeed] ?? 1.0,
    };
  };

  const getAnswerBlockCount = () => pickAnswerBlockCount(feelTuningRef.current.blockLoad);

  const spawnQuestion = () => {
    const q = subjectModeRef.current === SubjectMode.WORD
      ? generateWordQuestionWithTuning(difficultyRef.current, wordTuningRef.current)
      : generateQuestion(scoreRef.current, difficultyRef.current, tuningRef.current);
    currentQuestionRef.current = q;
    onQuestionUpdateRef.current(q.text);

    const canvas = canvasRef.current;
    const dpr = window.devicePixelRatio || 1;
    const w = canvas ? canvas.width / dpr : window.innerWidth;
    const h = canvas ? canvas.height / dpr : window.innerHeight;
    const prioritizedOptions = q.options.includes(q.answer)
      ? [q.answer, ...q.options.filter(option => option !== q.answer)]
      : [q.answer, ...q.options];
    const blockCount = Math.min(getAnswerBlockCount(), Math.max(prioritizedOptions.length, 2));
    const visibleOptions = prioritizedOptions
      .slice(0, blockCount)
      .sort(() => Math.random() - 0.5);
    const laneCount = visibleOptions.length;
    const metrics = getViewportMetrics(w, h, laneCount);
    const startX = metrics.horizontalPaddingPct;
    const laneWidth = metrics.laneWidthPct;
    const waveId = Math.random().toString(36).slice(2, 9);

    const newBlocks: BlockEntity[] = visibleOptions.map((opt, index) => {
      const laneCenter = startX + (index * laneWidth) + (laneWidth / 2);
      const randomOffset = (Math.random() - 0.5) * laneWidth * 0.18;
      
      return {
        id: Math.random().toString(36).substr(2, 9),
        waveId,
        questionText: q.text,
        correctAnswer: q.answer,
        x: laneCenter + randomOffset,
        y: 17 + (Math.random() * 3),
        value: opt,
        width: blockSizeClamp(metrics.blockWidthPct, laneWidth),
        height: 0, 
        isCorrect: opt === q.answer
      };
    });

    blocksRef.current = newBlocks;
  };

  const handlePointerInput = (clientX: number) => {
    if (gameStateRef.current !== GameState.PLAYING || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = (x / rect.width) * 100;
    const dpr = window.devicePixelRatio || 1;
    const w = canvasRef.current.width / dpr;
    const h = canvasRef.current.height / dpr;
    const laneCount = Math.max(3, blocksRef.current.length || 3);
    const metrics = getViewportMetrics(w, h, laneCount);
    playerRef.current.x = clampPlayerX(percentage, metrics.playerHalfPct);
    pointerControlUntilRef.current = performance.now() + 220;
  };

  const recordMistake = (selectedAnswer: string | null, sourceBlock?: BlockEntity) => {
    const questionText = sourceBlock?.questionText ?? currentQuestionRef.current?.text;
    const correctAnswer = sourceBlock?.correctAnswer ?? currentQuestionRef.current?.answer;
    if (!questionText || !correctAnswer) return;

    onQuestionMistakeRef.current({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      subjectMode: subjectModeRef.current,
      questionText,
      correctAnswer,
      selectedAnswer,
      timestamp: new Date().toISOString(),
    });
  };

  useEffect(() => {
    const isMovementKey = (e: KeyboardEvent) =>
      e.code === 'ArrowLeft' || e.code === 'ArrowRight' || e.code === 'KeyA' || e.code === 'KeyD';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (!isMovementKey(e)) return;
      if (gameStateRef.current === GameState.PLAYING) e.preventDefault();
      if (e.repeat) return;
      if (gameStateRef.current !== GameState.PLAYING) return;
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') isMovingLeft.current = true;
      if (e.code === 'ArrowRight' || e.code === 'KeyD') isMovingRight.current = true;
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (!isMovementKey(e)) return;
      if (gameStateRef.current === GameState.PLAYING) e.preventDefault();
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') isMovingLeft.current = false;
      if (e.code === 'ArrowRight' || e.code === 'KeyD') isMovingRight.current = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const onTouchMove = (e: TouchEvent) => {
      e.preventDefault();
      if (e.touches[0]) handlePointerInput(e.touches[0].clientX);
    };

    const onTouchStart = (e: TouchEvent) => {
      e.preventDefault();
      if (e.touches[0]) handlePointerInput(e.touches[0].clientX);
    };
    
    const onMouseMove = (e: MouseEvent) => {
      handlePointerInput(e.clientX);
    };

    const onMouseLeave = () => {
      pointerControlUntilRef.current = 0;
    };

    canvas.addEventListener('touchstart', onTouchStart, { passive: false });
    canvas.addEventListener('touchmove', onTouchMove, { passive: false });
    canvas.addEventListener('mousemove', onMouseMove);
    canvas.addEventListener('mouseleave', onMouseLeave);

    return () => {
      canvas.removeEventListener('touchstart', onTouchStart);
      canvas.removeEventListener('touchmove', onTouchMove);
      canvas.removeEventListener('mousemove', onMouseMove);
      canvas.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  const animate = (time: number) => {
    if (previousTimeRef.current === 0) previousTimeRef.current = time;
    const deltaTime = time - previousTimeRef.current;
    previousTimeRef.current = time;

    const dt = Math.min(deltaTime, 64); 

    if (gameStateRef.current === GameState.PLAYING) {
      if (playModeRef.current === PlayMode.QUICK_60 && !isDeadRef.current) {
        timeLeftMsRef.current = Math.max(0, timeLeftMsRef.current - dt);
        const timeLeftSec = Math.ceil(timeLeftMsRef.current / 1000);
        const accuracy = attemptsRef.current > 0 ? Math.round((correctRef.current / attemptsRef.current) * 100) : 0;
        onStatsUpdateRef.current({
          correct: correctRef.current,
          attempts: attemptsRef.current,
          accuracy,
          timeLeftSec
        });

        if (timeLeftMsRef.current <= 0) {
          isDeadRef.current = true;
          onGameOverRef.current(scoreRef.current);
        }
      }
      update(dt);
    }
    
    if (gameStateRef.current !== GameState.PAUSED) {
      updateEffects(dt);
    }
    draw();
    
    requestRef.current = requestAnimationFrame(animate);
  };

  const setPlayerMood = (mood: PlayerMood, durationMs: number) => {
    playerMoodRef.current = {
      mood,
      until: performance.now() + durationMs,
    };
  };

  const getPlayerMood = () => {
    const current = playerMoodRef.current;
    if (current.mood !== 'idle' && current.mood !== 'waiting' && performance.now() > current.until) {
      playerMoodRef.current = { mood: 'waiting', until: 0 };
      return 'waiting';
    }
    return current.mood;
  };

  const updateEffects = (dt: number) => {
    const timeScale = dt / 16.66;
    if (shakeRef.current > 0) {
      shakeRef.current -= dt;
    }
    effectsRef.current = effectsRef.current.filter(eff => {
      eff.x += eff.vx * timeScale;
      eff.y += eff.vy * timeScale;
      eff.life -= dt;
      return eff.life > 0;
    });
  };

  const update = (dt: number) => {
    if (isDeadRef.current) return;
    const timeScale = dt / 16.66;
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const dpr = window.devicePixelRatio || 1;
    const w = canvas.width / dpr;
    const h = canvas.height / dpr;

    const laneCount = Math.max(3, blocksRef.current.length || 3);
    const metrics = getViewportMetrics(w, h, laneCount);

    const { dropSpeedMultiplier, moveSpeedMultiplier } = getFeelMultipliers();

    const moveSpeed = metrics.moveSpeedPct * timeScale * moveSpeedMultiplier;
    const isPointerControlling = performance.now() < pointerControlUntilRef.current;
    if (!isPointerControlling) {
      if (isMovingLeft.current) playerRef.current.x = Math.max(metrics.playerHalfPct, playerRef.current.x - moveSpeed);
      if (isMovingRight.current) playerRef.current.x = Math.min(100 - metrics.playerHalfPct, playerRef.current.x + moveSpeed);
    }

    let speedMultiplier = 1;
    if (difficultyRef.current === Difficulty.EASY) speedMultiplier = 0.65;
    if (difficultyRef.current === Difficulty.HARD) speedMultiplier = 1.4;
    if (difficultyRef.current === Difficulty.DEVIL) speedMultiplier = 1.9;
    if (playModeRef.current === PlayMode.QUICK_60) {
      speedMultiplier = Math.max(speedMultiplier, 1.65);
    }
    speedMultiplier *= dropSpeedMultiplier;
    const rawDropSpeed =
      (metrics.baseDropSpeedPct + (scoreRef.current * metrics.dropAccelerationPct)) *
      speedMultiplier;
    const maxDropSpeed = metrics.isPortrait ? 0.95 : 0.86;
    const baseDropSpeed = Math.min(rawDropSpeed, maxDropSpeed) * timeScale;
    
    let hitBlock: BlockEntity | null = null;
    const nextBlocks: BlockEntity[] = [];

    const px = (playerRef.current.x / 100) * w;
    const py = h * metrics.playerYRatio; 
    const size = metrics.playerSizePx;
    const spacing = size * 0.55; 
    const headY = py - spacing;
    const legsY = py + spacing;

    const playerLeft = px - size * PLAYER_VISUAL_CONFIG.collisionHalfWidthRatio;
    const playerRight = px + size * PLAYER_VISUAL_CONFIG.collisionHalfWidthRatio;
    const playerTop = headY - size * PLAYER_VISUAL_CONFIG.collisionTopRatio;
    const playerBottom = legsY + size * PLAYER_VISUAL_CONFIG.collisionBottomRatio;

    for (const block of blocksRef.current) {
      block.y += baseDropSpeed;

      const bx = (block.x / 100) * w;
      const by = (block.y / 100) * h;
      const bW = (block.width / 100) * w;
      const bH = bW * (metrics.isPortrait ? 0.62 : 0.52);

      const blockLeft = bx - bW / 2;
      const blockRight = bx + bW / 2;
      const blockTop = by;
      const blockBottom = by + bH;

      if (!hitBlock) {
        // Precise collision: Block bottom touches player top
        if (
          blockBottom >= playerTop &&
          blockTop <= playerBottom &&
          blockRight >= playerLeft &&
          blockLeft <= playerRight
        ) {
          hitBlock = block;
        }
      }

      if (block.y < metrics.blockCullY) {
        nextBlocks.push(block);
      }
    }

    blocksRef.current = nextBlocks;

    if (hitBlock) {
      const bx = ((hitBlock as BlockEntity).x / 100) * w;
      const by = ((hitBlock as BlockEntity).y / 100) * h;
      const bW = ((hitBlock as BlockEntity).width / 100) * w;
      const bH = bW * (metrics.isPortrait ? 0.62 : 0.52);
      const blockBottom = by + bH;

      if ((hitBlock as BlockEntity).isCorrect) {
        attemptsRef.current += 1;
        correctRef.current += 1;
        playSuccessSound();
        setPlayerMood('happy', 460);
        scoreRef.current += 1;
        onScoreUpdateRef.current(scoreRef.current);
        
        // Success Effects
        effectsRef.current.push({
          id: Math.random(),
          type: 'text',
          text: '+1',
          color: '#22c55e',
          x: bx,
          y: by - 10,
          vx: 0,
          vy: -2,
          life: 800,
          maxLife: 800
        });
        
        for(let i=0; i<12; i++) {
          effectsRef.current.push({
            id: Math.random(),
            type: 'particle',
            color: '#22c55e',
            x: bx,
            y: blockBottom,
            vx: (Math.random() - 0.5) * 8,
            vy: (Math.random() - 0.5) * 8 - 2,
            life: 400 + Math.random() * 400,
            maxLife: 800
          });
        }

        blocksRef.current = []; 
        spawnQuestion();
      } else {
        attemptsRef.current += 1;
        recordMistake(hitBlock.value, hitBlock);
        playErrorSound();
        setPlayerMood('hurt', 620);
        shakeRef.current = 500; 

        const isTimedMode = playModeRef.current === PlayMode.QUICK_60;
        const nextLives = isTimedMode ? livesRef.current : Math.max(0, livesRef.current - 1);
        if (!isTimedMode) {
          livesRef.current = nextLives;
          onLivesUpdateRef.current(nextLives);
        }
        
        // Error Effects
        for(let i=0; i<20; i++) {
          effectsRef.current.push({
            id: Math.random(),
            type: 'particle',
            color: '#ef4444',
            x: px,
            y: headY,
            vx: (Math.random() - 0.5) * 12,
            vy: (Math.random() - 0.5) * 12 - 4,
            life: 600 + Math.random() * 600,
            maxLife: 1200
          });
        }

        effectsRef.current.push({
          id: Math.random(),
          type: 'text',
          text: '-1 ❤',
          color: '#ef4444',
          x: px,
          y: headY - 20,
          vx: 0,
          vy: -2,
          life: 900,
          maxLife: 900
        });

        blocksRef.current = [];

        if (!isTimedMode && nextLives <= 0) {
          isDeadRef.current = true;
          setTimeout(() => {
            onGameOverRef.current(scoreRef.current);
          }, 600);
        } else {
          spawnQuestion();
        }
      }
      return;
    } 
    
    if (blocksRef.current.length === 0) {
       attemptsRef.current += 1;
       recordMistake(null);
       playErrorSound();
       setPlayerMood('miss', 760);
       shakeRef.current = 400;

       const isTimedMode = playModeRef.current === PlayMode.QUICK_60;
       const nextLives = isTimedMode ? livesRef.current : Math.max(0, livesRef.current - 1);
       if (!isTimedMode) {
         livesRef.current = nextLives;
         onLivesUpdateRef.current(nextLives);
       }

       effectsRef.current.push({
         id: Math.random(),
         type: 'text',
         text: 'MISS -1 ❤',
         color: '#f97316',
         x: px,
         y: headY - 20,
         vx: 0,
         vy: -2,
         life: 1000,
         maxLife: 1000
       });

       if (!isTimedMode && nextLives <= 0) {
         isDeadRef.current = true;
         setTimeout(() => {
           onGameOverRef.current(scoreRef.current);
         }, 600);
       } else {
         spawnQuestion();
       }
    }
  };

  const draw = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const w = canvas.width / dpr;
    const h = canvas.height / dpr;

    ctx.clearRect(0, 0, w, h);

    // Screen shake
    if (shakeRef.current > 0) {
      const shakeAmt = (shakeRef.current / 400) * 15; 
      const dx = (Math.random() - 0.5) * shakeAmt;
      const dy = (Math.random() - 0.5) * shakeAmt;
      ctx.translate(dx, dy);
    }

    const laneCount = Math.max(3, blocksRef.current.length || 3);
    const metrics = getViewportMetrics(w, h, laneCount);
    const px = (playerRef.current.x / 100) * w;
    const py = h * metrics.playerYRatio; 
    const size = metrics.playerSizePx; 

    // Quiet lane system: enough spatial information to aim, never a busy background.
    ctx.save();
    ctx.globalAlpha = 0.18;
    ctx.strokeStyle = '#74d6c9';
    ctx.lineWidth = 1;
    for (let lane = 1; lane < laneCount; lane += 1) {
      const laneX = ((metrics.horizontalPaddingPct + lane * metrics.laneWidthPct) / 100) * w;
      ctx.beginPath();
      ctx.moveTo(laneX, h * 0.13);
      ctx.lineTo(laneX, h * 0.93);
      ctx.stroke();
    }
    ctx.globalAlpha = 0.32;
    ctx.strokeStyle = '#f2b84b';
    ctx.beginPath();
    ctx.moveTo(w * 0.05, py + size * 0.95);
    ctx.lineTo(w * 0.95, py + size * 0.95);
    ctx.stroke();
    ctx.restore();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const mood = getPlayerMood();
    drawPixelPlayer(ctx, {
      x: px,
      y: py,
      size,
      avatar: avatarRef.current,
      mood,
      timeMs: performance.now(),
    });

    const fitTextSize = (text: string, maxWidth: number, maxFontSize: number, minFontSize: number) => {
      let fontSize = maxFontSize;
      while (fontSize > minFontSize) {
        ctx.font = `bold ${Math.floor(fontSize)}px "Fredoka", sans-serif`;
        if (ctx.measureText(text).width <= maxWidth) {
          return fontSize;
        }
        fontSize -= 1;
      }
      return minFontSize;
    };

    blocksRef.current.forEach(block => {
      const bx = (block.x / 100) * w;
      const by = (block.y / 100) * h;
      const bW = (block.width / 100) * w;
      const bH = bW * (metrics.isPortrait ? 0.62 : 0.52);

      ctx.fillStyle = '#f4eddc';
      ctx.shadowColor = 'rgba(5, 7, 12, 0.34)';
      ctx.shadowBlur = 10;
      ctx.shadowOffsetY = 4;
      ctx.beginPath();
      if (typeof ctx.roundRect === 'function') {
        ctx.roundRect(bx - bW/2, by, bW, bH, Math.max(6, bW * 0.06));
      } else {
        ctx.rect(bx - bW/2, by, bW, bH);
      }
      ctx.fill();
      ctx.shadowColor = 'transparent';
      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;
      ctx.strokeStyle = 'rgba(116, 214, 201, 0.32)';
      ctx.lineWidth = Math.max(1.5, bW * 0.018);
      ctx.stroke();

      ctx.fillStyle = '#0c111d';
      const text = block.value.toString();
      const textMaxWidth = bW * (metrics.isPortrait ? 0.9 : 0.78);
      const fontSize = fitTextSize(text, textMaxWidth, bH * (metrics.isPortrait ? 0.54 : 0.42), Math.max(10, bH * 0.22));
      ctx.font = `bold ${Math.floor(fontSize)}px "Fredoka", sans-serif`;
      ctx.fillText(text, bx, by + bH/2);
    });

    // Draw Effects
    effectsRef.current.forEach(eff => {
      const alpha = Math.max(0, eff.life / eff.maxLife);
      ctx.globalAlpha = alpha;
      if (eff.type === 'text' && eff.text) {
        ctx.fillStyle = eff.color;
        ctx.font = `bold ${Math.min(w, h) * 0.06}px "Fredoka", sans-serif`;
        ctx.fillText(eff.text, eff.x, eff.y);
      } else if (eff.type === 'particle') {
        ctx.fillStyle = eff.color;
        ctx.beginPath();
        ctx.arc(eff.x, eff.y, Math.min(w, h) * 0.012, 0, Math.PI * 2);
        ctx.fill();
      }
    });
    ctx.globalAlpha = 1.0;

    // Reset transform
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current) {
        const dpr = window.devicePixelRatio || 1;
        canvasRef.current.width = window.innerWidth * dpr;
        canvasRef.current.height = window.innerHeight * dpr;
        
        const ctx = canvasRef.current.getContext('2d');
        if (ctx) ctx.scale(dpr, dpr);
        
        canvasRef.current.style.width = `${window.innerWidth}px`;
        canvasRef.current.style.height = `${window.innerHeight}px`;
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize(); 
    
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    requestRef.current = requestAnimationFrame(animate);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, []); 

  useEffect(() => {
    const previousGameState = previousGameStateRef.current;
    previousGameStateRef.current = gameState;
    if (gameState === GameState.PLAYING && previousGameState !== GameState.PAUSED) {
      scoreRef.current = 0;
      attemptsRef.current = 0;
      correctRef.current = 0;
      timeLeftMsRef.current = 60000;
      livesRef.current = playMode === PlayMode.QUICK_60 ? Number.MAX_SAFE_INTEGER : initialLives;
      playerRef.current = { x: 50, width: 8 };
      pointerControlUntilRef.current = 0;
      blocksRef.current = [];
      effectsRef.current = [];
      currentQuestionRef.current = null;
      shakeRef.current = 0;
      previousTimeRef.current = 0;
      isDeadRef.current = false;
      playerMoodRef.current = { mood: 'waiting', until: 0 };
      onScoreUpdateRef.current(0);
      onLivesUpdateRef.current(playMode === PlayMode.QUICK_60 ? Number.MAX_SAFE_INTEGER : initialLives);
      onStatsUpdateRef.current({
        correct: 0,
        attempts: 0,
        accuracy: 0,
        timeLeftSec: 60
      });
      spawnQuestion();
    }
  }, [gameState, initialLives, playMode]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute top-0 left-0 w-full h-full block touch-none"
    />
  );
};

export default GameEngine;
