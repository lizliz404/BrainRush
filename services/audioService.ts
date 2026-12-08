declare global {
  interface Window {
    webkitAudioContext?: typeof AudioContext;
  }
}

export type BgmMode = 'menu' | 'game';
enum AudioState {
  IDLE,
  MENU,
  GAME,
}

// Warm bright C-major pentatonic climb for streak dopamine (Lumines / Two Dots feel)
const STREAK_SCALE_HZ = [
  523.25, // C5
  587.33, // D5
  659.25, // E5
  783.99, // G5
  880.0,  // A5
  1046.5, // C6
  1174.66,// D6
  1318.51,// E6
  1567.98,// G6
];

const BGM_CONFIG = {
  menu: {
    volume: 0.045,
    wave: 'sine' as OscillatorType,
    notes: [261.63, 329.63, 392.0, 493.88, 392.0, 329.63],
    stepMs: 780,
    noteGain: 0.18,
  },
  game: {
    volume: 0.055,
    wave: 'triangle' as OscillatorType,
    notes: [261.63, 329.63, 392.0, 523.25, 392.0, 440.0, 392.0, 329.63],
    stepMs: 320,
    noteGain: 0.14,
  },
} as const;

class AudioManager {
  private ctx: AudioContext | null = null;
  private state: AudioState = AudioState.IDLE;
  private activeMasterGain: GainNode | null = null;
  private timerId: number | null = null;
  private activeOscillators: Set<OscillatorNode> = new Set();
  private muted = false;

  constructor() {
    if (typeof window !== 'undefined') {
      window.addEventListener('beforeunload', () => this.dispose());
    }
  }

  public init() {
    if (typeof window === 'undefined') return;
    try {
      if (!this.ctx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (AudioContextClass) {
          this.ctx = new AudioContextClass();
        }
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
    } catch {
      // Silent fallback
    }
  }

  public dispose() {
    this.stopBgm(true);
    this.activeOscillators.forEach((osc) => {
      try {
        osc.stop();
        osc.disconnect();
      } catch {
        // ignore
      }
    });
    this.activeOscillators.clear();
    if (this.ctx && this.ctx.state !== 'closed') {
      try {
        void this.ctx.close();
      } catch {
        // ignore
      }
    }
    this.ctx = null;
  }

  public setMuted(nextMuted: boolean) {
    this.muted = nextMuted;
    if (nextMuted) {
      this.stopBgm(true);
      if (this.ctx && this.ctx.state === 'running') {
        void this.ctx.suspend().catch(() => {});
      }
    } else if (this.ctx && this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {});
    }
  }

  public isMuted() {
    return this.muted;
  }

  private playBgmStep(mode: BgmMode, index: number) {
    if (this.muted || !this.ctx || !this.activeMasterGain) return;
    const expected = mode === 'menu' ? AudioState.MENU : AudioState.GAME;
    if (this.state !== expected) return;

    const config = BGM_CONFIG[mode];
    const freq = config.notes[index % config.notes.length];
    const now = this.ctx.currentTime;
    const dur = (config.stepMs / 1000) * 0.85;

    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const env = this.ctx.createGain();

    osc.type = config.wave;
    osc.frequency.setValueAtTime(freq, now);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(mode === 'game' ? 1100 : 750, now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(config.noteGain, now + 0.02);
    env.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    osc.connect(filter);
    filter.connect(env);
    env.connect(this.activeMasterGain);

    this.activeOscillators.add(osc);
    osc.onended = () => {
      this.activeOscillators.delete(osc);
      try {
        osc.disconnect();
        filter.disconnect();
        env.disconnect();
      } catch {
        // ignore
      }
    };

    osc.start(now);
    osc.stop(now + dur + 0.02);

    this.timerId = window.setTimeout(() => {
      this.timerId = null;
      this.playBgmStep(mode, index + 1);
    }, config.stepMs);
  }

  public startBgm(mode: BgmMode) {
    if (this.muted) return;
    try {
      this.init();
      if (!this.ctx) return;
      const targetState = mode === 'menu' ? AudioState.MENU : AudioState.GAME;
      if (this.state === targetState) return;

      this.stopBgm();
      this.state = targetState;

      const config = BGM_CONFIG[mode];
      const masterGain = this.ctx.createGain();
      masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
      masterGain.gain.exponentialRampToValueAtTime(config.volume, this.ctx.currentTime + 0.25);
      masterGain.connect(this.ctx.destination);
      this.activeMasterGain = masterGain;

      this.playBgmStep(mode, 0);
    } catch {
      // Silent fallback
    }
  }

  public stopBgm(immediate = false) {
    try {
      if (this.timerId !== null) {
        window.clearTimeout(this.timerId);
        this.timerId = null;
      }
      this.state = AudioState.IDLE;

      const gainToFade = this.activeMasterGain;
      const oscToStop = Array.from(this.activeOscillators);
      this.activeMasterGain = null;
      oscToStop.forEach((osc) => this.activeOscillators.delete(osc));

      if (!this.ctx || !gainToFade) {
        oscToStop.forEach((osc) => {
          try {
            osc.stop();
            osc.disconnect();
          } catch {
            // ignore
          }
        });
        return;
      }

      const now = this.ctx.currentTime;
      if (immediate) {
        gainToFade.gain.setValueAtTime(0.0001, now);
      } else {
        gainToFade.gain.cancelScheduledValues(now);
        gainToFade.gain.setValueAtTime(Math.max(gainToFade.gain.value, 0.0001), now);
        gainToFade.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
      }

      window.setTimeout(() => {
        oscToStop.forEach((osc) => {
          try {
            osc.stop();
            osc.disconnect();
          } catch {
            // ignore
          }
        });
        try {
          gainToFade.disconnect();
        } catch {
          // ignore
        }
      }, immediate ? 0 : 260);
    } catch {
      // Silent fallback
    }
  }

  private playTone(
    freqStart: number,
    freqEnd: number,
    durationSec: number,
    peakGain: number,
    type: OscillatorType = 'sine',
    delaySec = 0,
  ) {
    if (this.muted) return;
    try {
      this.init();
      if (!this.ctx) return;

      const now = this.ctx.currentTime + delaySec;
      const osc = this.ctx.createOscillator();
      const env = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freqStart, now);
      if (freqEnd !== freqStart) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + durationSec);
      }

      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(peakGain, now + 0.012);
      env.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

      osc.connect(env);
      env.connect(this.ctx.destination);
      osc.onended = () => {
        try {
          osc.disconnect();
          env.disconnect();
        } catch {
          // ignore
        }
      };

      osc.start(now);
      osc.stop(now + durationSec + 0.02);
    } catch {
      // Silent fallback
    }
  }

  public playCatchSound(streak = 1) {
    const idx = Math.min(Math.max(0, streak - 1), STREAK_SCALE_HZ.length - 1);
    const root = STREAK_SCALE_HZ[idx];
    // Warm marimba fundamental + quick upper harmonic sparkle
    this.playTone(root, root * 1.01, 0.16, 0.2, 'triangle', 0);
    this.playTone(root * 1.5, root * 1.5, 0.14, streak >= 5 ? 0.12 : 0.07, 'sine', 0.045);
    if (streak >= 10) {
      this.playTone(root * 2, root * 2, 0.18, 0.09, 'sine', 0.08);
    }
  }

  public playMissSound() {
    // Tactile low woodblock thud — never harsh sawtooth screech
    this.playTone(195, 108, 0.18, 0.22, 'triangle', 0);
    this.playTone(130, 82, 0.16, 0.14, 'sine', 0.03);
  }

  public playSlamSound() {
    this.playTone(340, 175, 0.085, 0.09, 'sine', 0);
  }

  public playLaneTick() {
    this.playTone(680, 520, 0.028, 0.035, 'triangle', 0);
  }

  public playRecordSound() {
    const chord = [523.25, 659.25, 783.99, 1046.5];
    chord.forEach((f, i) => {
      this.playTone(f, f, 0.26, 0.13, 'triangle', i * 0.065);
    });
  }
}

const audioManager = new AudioManager();

export const initAudio = () => audioManager.init();
export const startMenuBgm = () => audioManager.startBgm('menu');
export const startGameBgm = () => audioManager.startBgm('game');
export const stopBgm = () => audioManager.stopBgm();
export const stopMenuBgm = () => audioManager.stopBgm();
export const playSuccessSound = (streak = 1) => audioManager.playCatchSound(streak);
export const playErrorSound = () => audioManager.playMissSound();
export const playSlamSound = () => audioManager.playSlamSound();
export const playLaneTick = () => audioManager.playLaneTick();
export const playRecordSound = () => audioManager.playRecordSound();
export const setAudioMuted = (muted: boolean) => audioManager.setMuted(muted);
