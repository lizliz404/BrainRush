import { getWordPack, WordPackEntry } from '../src/data/word-pack.generated';
import type { WordQuestionProvider } from '../src/game/simulation';
import { Difficulty, Question, WordDirectionMode, WordTuning } from '../types';
import { getRandomItem, shuffleArray } from '../utils/random';

const DIFFICULTY_ORDER = [
  Difficulty.EASY,
  Difficulty.NORMAL,
  Difficulty.HARD,
  Difficulty.DEVIL,
];

const MIN_VOCAB_POOL_SIZE = 60;

interface WordIndex {
  entries: WordPackEntry[];
  allZhOptions: string[];
  allEnOptions: string[];
  enKeysByZh: Map<string, Set<string>>;
  zhByEnKey: Map<string, string>;
}

let cachedIndex: WordIndex | null = null;

const getWordIndex = (): WordIndex => {
  if (cachedIndex) return cachedIndex;

  const entries = [...getWordPack()];
  const zhSet = new Set<string>();
  const enSet = new Set<string>();
  const enKeysByZh = new Map<string, Set<string>>();
  const zhByEnKey = new Map<string, string>();

  for (const item of entries) {
    const enKey = item.en.toLowerCase();
    zhSet.add(item.zh);
    enSet.add(item.en);
    zhByEnKey.set(enKey, item.zh);

    let keys = enKeysByZh.get(item.zh);
    if (!keys) {
      keys = new Set<string>();
      enKeysByZh.set(item.zh, keys);
    }
    keys.add(enKey);
  }

  cachedIndex = {
    entries,
    allZhOptions: Array.from(zhSet),
    allEnOptions: Array.from(enSet),
    enKeysByZh,
    zhByEnKey,
  };
  return cachedIndex;
};

const getOptionCount = (difficulty: Difficulty): number => {
  switch (difficulty) {
    case Difficulty.EASY:
      return 3;
    case Difficulty.NORMAL:
      return 4;
    case Difficulty.HARD:
    case Difficulty.DEVIL:
      return 5;
    default:
      return 4;
  }
};

const pickDifficultyPool = (
  entries: WordPackEntry[],
  difficulty: Difficulty,
  minimumCount = 1,
): WordPackEntry[] => {
  const maxIndex = DIFFICULTY_ORDER.indexOf(difficulty);
  const allowed = new Set(DIFFICULTY_ORDER.slice(0, maxIndex + 1));
  const filtered = entries.filter((item) => allowed.has(item.level));
  return filtered.length >= minimumCount ? filtered : entries;
};

const getDistractorPool = (
  answer: WordPackEntry,
  pool: WordPackEntry[],
  direction: 'en' | 'zh',
): string[] => {
  const answerKey = answer.en.toLowerCase();
  const candidates = pool.filter(
    (item) => item.en.toLowerCase() !== answerKey && item.zh !== answer.zh,
  );
  const samePos = answer.pos
    ? candidates.filter((item) => item.pos === answer.pos)
    : [];
  const source = samePos.length >= 8 ? samePos : candidates;

  return source.map((item) => (direction === 'en' ? item.en : item.zh));
};

const pickOptions = (
  answer: string,
  primaryPool: string[],
  fallbackPool: string[],
  totalOptionsCount: number,
  random: () => number,
  excludedValues?: ReadonlySet<string>,
): string[] => {
  const options = new Set<string>([answer]);
  const answerLower = answer.toLowerCase();

  const addCandidate = (candidate: string): void => {
    const normalized = candidate.trim();
    if (!normalized || normalized === answer || normalized.toLowerCase() === answerLower) {
      return;
    }
    if (excludedValues?.has(normalized.toLowerCase())) {
      return;
    }
    options.add(normalized);
  };

  for (const candidate of shuffleArray(primaryPool, random)) {
    addCandidate(candidate);
    if (options.size >= totalOptionsCount) {
      return shuffleArray(Array.from(options), random);
    }
  }

  for (const candidate of shuffleArray(fallbackPool, random)) {
    addCandidate(candidate);
    if (options.size >= totalOptionsCount) {
      break;
    }
  }

  return shuffleArray(Array.from(options), random);
};

export const generateWordQuestion = (
  difficulty: Difficulty,
  random: () => number = Math.random,
): Question => {
  return generateWordQuestionWithTuning(
    difficulty,
    {
      allowCloze: false,
      directionMode: WordDirectionMode.MIXED,
    },
    random,
  );
};

export const generateWordQuestionWithTuning = (
  difficulty: Difficulty,
  tuning: WordTuning,
  random: () => number = Math.random,
): Question => {
  const { entries, allZhOptions, allEnOptions, enKeysByZh } = getWordIndex();
  const optionCount = getOptionCount(difficulty);
  const vocabPool = pickDifficultyPool(entries, difficulty, Math.max(optionCount, MIN_VOCAB_POOL_SIZE));
  const vocab = getRandomItem(vocabPool, random);
  const isEnToZh =
    tuning.directionMode === WordDirectionMode.EN_TO_ZH
      ? true
      : tuning.directionMode === WordDirectionMode.ZH_TO_EN
        ? false
        : random() < 0.5;

  if (isEnToZh) {
    return {
      text: vocab.en,
      answer: vocab.zh,
      options: pickOptions(
        vocab.zh,
        getDistractorPool(vocab, vocabPool, 'zh'),
        allZhOptions,
        optionCount,
        random,
      ),
    };
  }

  const excludedSynonyms = enKeysByZh.get(vocab.zh);
  return {
    text: vocab.zh,
    answer: vocab.en,
    options: pickOptions(
      vocab.en,
      getDistractorPool(vocab, vocabPool, 'en'),
      allEnOptions,
      optionCount,
      random,
      excludedSynonyms,
    ),
  };
};

export const generateWordDistractorsForMistake = (
  questionText: string,
  correctAnswer: string,
  optionCount = 4,
  random: () => number = Math.random,
): Question => {
  const { allZhOptions, allEnOptions, enKeysByZh, zhByEnKey } = getWordIndex();
  const answerIsChinese = /[\u4e00-\u9fff]/.test(correctAnswer);
  if (answerIsChinese) {
    const knownZh = zhByEnKey.get(questionText.trim().toLowerCase());
    const excluded = knownZh ? new Set([knownZh.toLowerCase()]) : undefined;
    return {
      text: questionText,
      answer: correctAnswer,
      options: pickOptions(correctAnswer, allZhOptions, allZhOptions, optionCount, random, excluded),
    };
  }

  const excludedSynonyms = enKeysByZh.get(questionText.trim());
  return {
    text: questionText,
    answer: correctAnswer,
    options: pickOptions(
      correctAnswer,
      allEnOptions,
      allEnOptions,
      optionCount,
      random,
      excludedSynonyms,
    ),
  };
};

export const WORD_PROVIDER: WordQuestionProvider = {
  generateWordQuestionWithTuning,
  generateWordDistractorsForMistake,
};
