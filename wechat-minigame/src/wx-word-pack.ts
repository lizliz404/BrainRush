import { Difficulty, Question, WordDirectionMode, WordTuning } from '../../types';
import type { WordQuestionProvider } from '../../src/game/simulation';
import { shuffleArray } from '../../utils/random';

interface CompactWord {
  en: string;
  zh: string;
  lvl: 0 | 1 | 2;
}

/**
 * Ultra-compact high-frequency PEP student vocabulary pack (~6 KB) for WeChat Mini-Game
 * so the entire WeChat main bundle stays < 150 KB while supporting full bilingual Word Sprint!
 */
const WX_WORDS: readonly CompactWord[] = [
  { en: 'apple', zh: '苹果', lvl: 0 }, { en: 'book', zh: '书本', lvl: 0 },
  { en: 'water', zh: '水', lvl: 0 }, { en: 'school', zh: '学校', lvl: 0 },
  { en: 'happy', zh: '开心', lvl: 0 }, { en: 'friend', zh: '朋友', lvl: 0 },
  { en: 'morning', zh: '早晨', lvl: 0 }, { en: 'teacher', zh: '老师', lvl: 0 },
  { en: 'family', zh: '家庭', lvl: 0 }, { en: 'summer', zh: '夏天', lvl: 0 },
  { en: 'winter', zh: '冬天', lvl: 0 }, { en: 'spring', zh: '春天', lvl: 0 },
  { en: 'autumn', zh: '秋天', lvl: 0 }, { en: 'cloudy', zh: '多云', lvl: 0 },
  { en: 'sunny', zh: '晴朗', lvl: 0 }, { en: 'rainy', zh: '下雨', lvl: 0 },
  { en: 'fast', zh: '快速', lvl: 0 }, { en: 'slow', zh: '缓慢', lvl: 0 },
  { en: 'strong', zh: '强壮', lvl: 0 }, { en: 'bright', zh: '明亮', lvl: 0 },
  { en: 'clever', zh: '聪明', lvl: 0 }, { en: 'brave', zh: '勇敢', lvl: 0 },
  { en: 'quiet', zh: '安静', lvl: 0 }, { en: 'clean', zh: '干净', lvl: 0 },
  { en: 'library', zh: '图书馆', lvl: 0 }, { en: 'music', zh: '音乐', lvl: 0 },
  { en: 'science', zh: '科学', lvl: 0 }, { en: 'math', zh: '数学', lvl: 0 },
  { en: 'planet', zh: '行星', lvl: 0 }, { en: 'forest', zh: '森林', lvl: 0 },
  { en: 'ocean', zh: '海洋', lvl: 0 }, { en: 'bridge', zh: '桥梁', lvl: 0 },
  { en: 'rocket', zh: '火箭', lvl: 0 }, { en: 'garden', zh: '花园', lvl: 0 },
  { en: 'kitchen', zh: '厨房', lvl: 0 }, { en: 'museum', zh: '博物馆', lvl: 0 },
  { en: 'swift', zh: '敏捷', lvl: 1 }, { en: 'focus', zh: '专注', lvl: 1 },
  { en: 'memory', zh: '记忆', lvl: 1 }, { en: 'energy', zh: '能量', lvl: 1 },
  { en: 'puzzle', zh: '谜题', lvl: 1 }, { en: 'rhythm', zh: '节奏', lvl: 1 },
  { en: 'planet', zh: '星球', lvl: 1 }, { en: 'gravity', zh: '重力', lvl: 1 },
  { en: 'journey', zh: '旅程', lvl: 1 }, { en: 'courage', zh: '勇气', lvl: 1 },
  { en: 'harvest', zh: '收获', lvl: 1 }, { en: 'protect', zh: '保护', lvl: 1 },
  { en: 'improve', zh: '提升', lvl: 1 }, { en: 'explore', zh: '探索', lvl: 1 },
  { en: 'believe', zh: '相信', lvl: 1 }, { en: 'discover', zh: '发现', lvl: 1 },
  { en: 'ancient', zh: '古老', lvl: 1 }, { en: 'modern', zh: '现代', lvl: 1 },
  { en: 'curious', zh: '好奇', lvl: 1 }, { en: 'patient', zh: '耐心', lvl: 1 },
  { en: 'honest', zh: '诚实', lvl: 1 }, { en: 'polite', zh: '礼貌', lvl: 1 },
  { en: 'balance', zh: '平衡', lvl: 1 }, { en: 'victory', zh: '胜利', lvl: 1 },
  { en: 'challenge', zh: '挑战', lvl: 1 }, { en: 'practice', zh: '练习', lvl: 1 },
  { en: 'progress', zh: '进步', lvl: 1 }, { en: 'creative', zh: '创意', lvl: 1 },
  { en: 'strategy', zh: '策略', lvl: 2 }, { en: 'velocity', zh: '速度', lvl: 2 },
  { en: 'accurate', zh: '准确', lvl: 2 }, { en: 'horizon', zh: '地平线', lvl: 2 },
  { en: 'instinct', zh: '直觉', lvl: 2 }, { en: 'momentum', zh: '势头', lvl: 2 },
  { en: 'brilliant', zh: '杰出', lvl: 2 }, { en: 'resilient', zh: '坚韧', lvl: 2 },
  { en: 'abstract', zh: '抽象', lvl: 2 }, { en: 'catalyst', zh: '催化', lvl: 2 },
  { en: 'infinite', zh: '无限', lvl: 2 }, { en: 'symmetry', zh: '对称', lvl: 2 },
  { en: 'spectrum', zh: '光谱', lvl: 2 }, { en: 'paradox', zh: '悖论', lvl: 2 },
  { en: 'eloquent', zh: '雄辩', lvl: 2 }, { en: 'diligent', zh: '勤奋', lvl: 2 },
  { en: 'harmony', zh: '和谐', lvl: 2 }, { en: 'epiphany', zh: '顿悟', lvl: 2 },
  { en: 'precision', zh: '精确', lvl: 2 }, { en: 'velocity', zh: '速率', lvl: 2 },
  { en: 'zenith', zh: '巅峰', lvl: 2 }, { en: 'vivid', zh: '生动', lvl: 2 },
  { en: 'serene', zh: '宁静', lvl: 2 }, { en: 'radiant', zh: '璀璨', lvl: 2 },
];

const pickDistractors = (
  answer: string,
  pool: string[],
  count: number,
  random: () => number,
): string[] => {
  const unique = Array.from(new Set(pool.filter((v) => v !== answer)));
  return shuffleArray(unique, random).slice(0, count);
};

export const WX_WORD_PROVIDER: WordQuestionProvider = {
  generateWordQuestionWithTuning(
    difficulty: Difficulty,
    tuning: WordTuning,
    random: () => number = Math.random,
  ): Question {
    const maxLvl = difficulty === Difficulty.EASY ? 0 : difficulty === Difficulty.NORMAL ? 1 : 2;
    const pool = WX_WORDS.filter((w) => w.lvl <= maxLvl);
    const chosen = pool[Math.floor(random() * pool.length)] ?? WX_WORDS[0];

    const isEnToZh =
      tuning.directionMode === WordDirectionMode.EN_TO_ZH
        ? true
        : tuning.directionMode === WordDirectionMode.ZH_TO_EN
          ? false
          : random() < 0.5;

    if (isEnToZh) {
      const distractors = pickDistractors(chosen.zh, WX_WORDS.map((w) => w.zh), 3, random);
      return {
        text: chosen.en,
        answer: chosen.zh,
        options: shuffleArray([chosen.zh, ...distractors], random),
      };
    }

    const distractors = pickDistractors(chosen.en, WX_WORDS.map((w) => w.en), 3, random);
    return {
      text: chosen.zh,
      answer: chosen.en,
      options: shuffleArray([chosen.en, ...distractors], random),
    };
  },

  generateWordDistractorsForMistake(
    questionText: string,
    correctAnswer: string,
    optionCount = 4,
    random: () => number = Math.random,
  ): Question {
    const isZh = /[\u4e00-\u9fff]/.test(correctAnswer);
    const pool = WX_WORDS.map((w) => (isZh ? w.zh : w.en));
    const distractors = pickDistractors(correctAnswer, pool, Math.max(1, optionCount - 1), random);
    return {
      text: questionText,
      answer: correctAnswer,
      options: shuffleArray([correctAnswer, ...distractors], random),
    };
  },
};
