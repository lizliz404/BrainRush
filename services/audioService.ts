// 消除 any 类型的扩展声明
declare global {
  interface Window {
    webkitAudioContext?: typeof AudioContext;
  }
}

// ==========================================
// 1. 常量化与配置分离 (配置不同维度的空间听感)
// ==========================================
export type BgmMode = 'menu' | 'game';
enum AudioState { IDLE, MENU, GAME, TRANSITIONING }

const BGM_CONFIG = {
  menu: {
    // 菜单：空间感更"近"、温暖、沉浸（正弦波、窄声像、短混响）
    volume: 0.09,
    wave: 'sine' as OscillatorType,
    notes: [261.63, 329.63, 392.0, 523.25], // C4, E4, G4, C5
    stepMs: 720,
    noteGain: 0.2,
    
    panSpread: 0.35,          // 窄声像展开
    haasDelayMs: [0, 18],     // 主声部 0ms，单影子声部延迟 18ms
    detuneCents: 4,           // 轻微失谐，温暖合唱感
    
    reverbDelays: [0.03, 0.05], // 较小的房间混响
    reverbDecay: 0.25,        // 混响衰减快
    reverbWet: 0.15,          // 较少的环境音染
  },
  game: {
    // 游戏：空间感更"宽"、高能、紧张（三角波、宽声像、长混响）
    volume: 0.115,
    wave: 'triangle' as OscillatorType,
    notes: [392.0, 440.0, 523.25, 659.25], // G4, A4, C5, E5
    stepMs: 360,
    noteGain: 0.16,
    
    panSpread: 0.7,           // 宽广的声像展开
    haasDelayMs: [0, 15, 32], // 主声部 0ms，左右双影子声部延迟 15ms/32ms
    detuneCents: 8,           // 较强失谐，声音更厚重
    
    reverbDelays: [0.03, 0.05, 0.07], // 较空旷的混响
    reverbDecay: 0.35,        // 混响衰减慢
    reverbWet: 0.25,          // 更多的环境音染
  },
} as const;

// ==========================================
// 2. 类封装与生命周期管理
// ==========================================
class AudioManager {
  private ctx: AudioContext | null = null;
  private state: AudioState = AudioState.IDLE;
  
  // 活跃状态的节点引用（用于彻底销毁）
  private activeMasterGain: GainNode | null = null;
  private activeReverbInput: GainNode | null = null;
  private timerId: number | null = null;
  private activeOscillators: Set<OscillatorNode> = new Set();
  private graphNodesToDispose: Set<AudioNode> = new Set();
  private muted = false;

  constructor() {
    if (typeof window !== 'undefined') {
      // 监听页面卸载，防止内存泄漏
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
        this.ctx.resume();
      }
    } catch (e) {
      console.warn('AudioContext initialization failed (silent fallback):', e);
    }
  }

  // 统一释放所有资源
  public dispose() {
    this.stopBgm(true);
    this.activeOscillators.forEach(osc => {
      try { osc.stop(); osc.disconnect(); } catch (_) {}
    });
    this.activeOscillators.clear();
    
    this.graphNodesToDispose.forEach(node => {
      try { node.disconnect(); } catch (_) {}
    });
    this.graphNodesToDispose.clear();

    if (this.ctx && this.ctx.state !== 'closed') {
      try { this.ctx.close(); } catch (_) {}
    }
    this.ctx = null;
  }

  // 跨浏览器兼容的立体声像节点
  private createPanner(panValue: number): AudioNode {
    if (!this.ctx) throw new Error('No AudioContext');
    
    if (this.ctx.createStereoPanner) {
      const panner = this.ctx.createStereoPanner();
      panner.pan.value = panValue;
      return panner;
    } else {
      // 老版本 Safari 的 fallback
      const panner = this.ctx.createPanner();
      panner.panningModel = 'equalpower';
      panner.setPosition(panValue, 0, 1 - Math.abs(panValue));
      return panner;
    }
  }

  // 构建并行混响槽 (Reverb Bus)
  private buildReverbBus(config: typeof BGM_CONFIG[BgmMode], dest: AudioNode): GainNode | null {
    if (!this.ctx) return null;

    const reverbInput = this.ctx.createGain();
    const reverbWetGain = this.ctx.createGain();
    
    reverbInput.gain.value = 1;
    reverbWetGain.gain.value = config.reverbWet;
    reverbWetGain.connect(dest);

    // 并联多个不同延迟时间的 DelayNode 模拟房间反射
    config.reverbDelays.forEach(delayTimeSec => {
      const delayNode = this.ctx!.createDelay(1);
      const feedbackNode = this.ctx!.createGain();
      
      delayNode.delayTime.value = delayTimeSec;
      feedbackNode.gain.value = config.reverbDecay;

      reverbInput.connect(delayNode);
      delayNode.connect(feedbackNode);
      feedbackNode.connect(delayNode);
      delayNode.connect(reverbWetGain);

      this.graphNodesToDispose.add(delayNode).add(feedbackNode);
    });

    this.graphNodesToDispose.add(reverbInput).add(reverbWetGain);
    return reverbInput;
  }

  // ==========================================
  // 3. 核心 BGM 逻辑：Haas效应与声像处理
  // ==========================================
  private createVoice(
    freq: number, 
    mode: BgmMode, 
    delayMs: number, 
    pan: number, 
    gainMultiplier: number
  ) {
    if (!this.ctx || !this.activeMasterGain) return;

    const config = BGM_CONFIG[mode];
    const now = this.ctx.currentTime;
    // 核心：使用调度时间实现 Haas Effect 延迟，极其精准且无额外节点开销
    const startTime = now + delayMs / 1000; 

    const osc = this.ctx.createOscillator();
    const gainNode = this.ctx.createGain();
    const pannerNode = this.createPanner(pan);

    osc.type = config.wave;
    osc.frequency.setValueAtTime(freq, startTime);
    
    // Chorus: 针对影子声部做随机失谐，防止出现相位抵消 (Phasing)
    const randomDetune = (Math.random() - 0.5) * 2 * config.detuneCents;
    osc.detune.setValueAtTime(randomDetune, startTime);

    // 声音包络 (ADSR)
    gainNode.gain.setValueAtTime(0.0001, startTime);
    gainNode.gain.exponentialRampToValueAtTime(config.noteGain * gainMultiplier, startTime + 0.04);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, startTime + config.stepMs / 1000 * 0.82);

    // 节点连接: Osc -> Gain -> Panner -> (Master & Reverb)
    osc.connect(gainNode);
    gainNode.connect(pannerNode);
    
    pannerNode.connect(this.activeMasterGain);
    if (this.activeReverbInput) {
      pannerNode.connect(this.activeReverbInput);
    }

    osc.start(startTime);
    osc.stop(startTime + config.stepMs / 1000 * 0.9);
    
    this.activeOscillators.add(osc);
    this.graphNodesToDispose.add(gainNode).add(pannerNode);

    osc.onended = () => {
      this.activeOscillators.delete(osc);
      try {
        osc.disconnect();
        gainNode.disconnect();
        pannerNode.disconnect();
        this.graphNodesToDispose.delete(gainNode);
        this.graphNodesToDispose.delete(pannerNode);
      } catch (_) {}
    };
  }

  private playBgmNote(mode: BgmMode, index: number) {
    if (!this.ctx || !this.activeMasterGain) return;
    if (this.state !== AudioState.MENU && this.state !== AudioState.GAME) return;

    const config = BGM_CONFIG[mode];
    const freq = config.notes[index % config.notes.length];

    // 1. 主声部 (居中或极其轻微随机声像，无延迟)
    const centerPan = (Math.random() * 0.1 - 0.05); 
    this.createVoice(freq, mode, config.haasDelayMs[0], centerPan, 1);

    // 2. 影子声部1 (左侧，存在微小延迟)
    if (config.haasDelayMs.length > 1) {
      this.createVoice(freq, mode, config.haasDelayMs[1], -config.panSpread, 0.6);
    }

    // 3. 影子声部2 (右侧，延迟更长，通常用于 Game 模式增加厚度)
    if (config.haasDelayMs.length > 2) {
      this.createVoice(freq, mode, config.haasDelayMs[2], config.panSpread, 0.6);
    }

    // 循环调度下一个音符
    this.timerId = window.setTimeout(() => {
      this.timerId = null;
      this.playBgmNote(mode, index + 1);
    }, config.stepMs);
  }

  public setMuted(nextMuted: boolean) {
    this.muted = nextMuted;
    if (nextMuted) this.stopBgm();
  }

  public isMuted() {
    return this.muted;
  }

  public startBgm(mode: BgmMode) {
    if (this.muted) return;
    try {
      this.init();
      if (!this.ctx) return;
      const targetState = mode === 'menu' ? AudioState.MENU : AudioState.GAME;
      if (this.state === targetState) return;

      this.stopBgm(); // 平滑淡出旧 BGM
      this.state = targetState;

      const config = BGM_CONFIG[mode];
      
      // 创建【独立全新的】局部混音图，避免淡出时的状态冲突爆音
      const masterGain = this.ctx.createGain();
      const reverbInput = this.buildReverbBus(config, masterGain);

      masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
      masterGain.gain.exponentialRampToValueAtTime(config.volume, this.ctx.currentTime + 0.28);
      masterGain.connect(this.ctx.destination);

      // 绑定到实例以便追踪管理
      this.activeMasterGain = masterGain;
      this.activeReverbInput = reverbInput;
      this.graphNodesToDispose.add(masterGain);

      this.playBgmNote(mode, 0);
    } catch (e) {
      console.warn('Start BGM failed (silent fallback):', e);
    }
  }

  public stopBgm(immediate = false) {
    try {
      if (this.timerId !== null) {
        window.clearTimeout(this.timerId);
        this.timerId = null;
      }
      this.state = AudioState.IDLE;

      // 捕获当前的局部节点（使用闭包防止在新 BGM start 时被误杀）
      const gainToFade = this.activeMasterGain;
      const oscToStop = Array.from(this.activeOscillators);
      
      // 断开类实例引用，为新的 BGM 腾出空间
      this.activeMasterGain = null;
      this.activeReverbInput = null;
      oscToStop.forEach(osc => this.activeOscillators.delete(osc));

      if (!this.ctx || !gainToFade) {
        oscToStop.forEach(osc => { try { osc.stop(); osc.disconnect(); } catch (_) {} });
        return;
      }

      const now = this.ctx.currentTime;
      if (immediate) {
        gainToFade.gain.setValueAtTime(0, now);
      } else {
        // 平滑 Fade-out
        gainToFade.gain.cancelScheduledValues(now);
        gainToFade.gain.setValueAtTime(Math.max(gainToFade.gain.value, 0.0001), now);
        gainToFade.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);
      }

      // 定时彻底断开被隔离的旧节点
      window.setTimeout(() => {
        oscToStop.forEach(osc => { try { osc.stop(); osc.disconnect(); } catch (_) {} });
        try { gainToFade.disconnect(); } catch (_) {}
        this.graphNodesToDispose.delete(gainToFade);
      }, immediate ? 0 : 320);

    } catch (e) {
      console.warn('Stop BGM failed (silent fallback):', e);
    }
  }

  // ==========================================
  // 4. 短促音效
  // ==========================================
  public playSuccessSound() {
    this.playSimpleSound('sine', [523.25, 659.25], 0.2);
  }

  public playErrorSound() {
    this.playSimpleSound('sawtooth', [150, 50], 0.3);
  }

  private playSimpleSound(type: OscillatorType, freqs: [number, number], duration: number) {
    if (this.muted) return;
    try {
      this.init();
      if (!this.ctx) return;

      const osc = this.ctx.createOscillator();
      const gainNode = this.ctx.createGain();

      osc.type = type;
      osc.connect(gainNode);
      gainNode.connect(this.ctx.destination);

      const now = this.ctx.currentTime;
      osc.frequency.setValueAtTime(freqs[0], now);
      osc.frequency.setValueAtTime(freqs[1], now + duration * 0.5);
      osc.frequency.exponentialRampToValueAtTime(freqs[1], now + duration);

      gainNode.gain.setValueAtTime(0, now);
      gainNode.gain.linearRampToValueAtTime(0.22, now + 0.05);
      gainNode.gain.exponentialRampToValueAtTime(0.01, now + duration);

      osc.start(now);
      osc.stop(now + duration);

      osc.onended = () => {
        try { osc.disconnect(); gainNode.disconnect(); } catch (_) {}
      };
    } catch (e) {
      console.warn('Audio play failed (silent fallback):', e);
    }
  }
}

// ==========================================
// 5. 保持现有 API 导出签名完全向后兼容
// ==========================================
const audioManager = new AudioManager();

export const initAudio = () => audioManager.init();
export const startMenuBgm = () => audioManager.startBgm('menu');
export const startGameBgm = () => audioManager.startBgm('game');
export const stopBgm = () => audioManager.stopBgm();
export const stopMenuBgm = () => audioManager.stopBgm();
export const playSuccessSound = () => audioManager.playSuccessSound();
export const playErrorSound = () => audioManager.playErrorSound();
export const setAudioMuted = (muted: boolean) => audioManager.setMuted(muted);
