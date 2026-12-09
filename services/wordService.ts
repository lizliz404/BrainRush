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
  entryByEnKey: Map<string, WordPackEntry>;
  byPrefix2: Map<string, WordPackEntry[]>;
  bySuffix2: Map<string, WordPackEntry[]>;
  byHanzi: Map<string, WordPackEntry[]>;
}

let cachedIndex: WordIndex | null = null;

const pushToBucket = (map: Map<string, WordPackEntry[]>, key: string, item: WordPackEntry): void => {
  if (!key) return;
  let arr = map.get(key);
  if (!arr) {
    arr = [];
    map.set(key, arr);
  }
  arr.push(item);
};

const getWordIndex = (): WordIndex => {
  if (cachedIndex) return cachedIndex;

  const entries = [...getWordPack()];
  const zhSet = new Set<string>();
  const enSet = new Set<string>();
  const enKeysByZh = new Map<string, Set<string>>();
  const zhByEnKey = new Map<string, string>();
  const entryByEnKey = new Map<string, WordPackEntry>();
  const byPrefix2 = new Map<string, WordPackEntry[]>();
  const bySuffix2 = new Map<string, WordPackEntry[]>();
  const byHanzi = new Map<string, WordPackEntry[]>();

  for (const item of entries) {
    const enKey = item.en.toLowerCase();
    zhSet.add(item.zh);
    enSet.add(item.en);
    zhByEnKey.set(enKey, item.zh);
    entryByEnKey.set(enKey, item);

    let keys = enKeysByZh.get(item.zh);
    if (!keys) {
      keys = new Set<string>();
      enKeysByZh.set(item.zh, keys);
    }
    keys.add(enKey);

    if (enKey.length >= 2) {
      pushToBucket(byPrefix2, enKey.slice(0, 2), item);
      pushToBucket(bySuffix2, enKey.slice(-2), item);
    }
    for (const ch of item.zh) {
      if (ch >= '\u4e00' && ch <= '\u9fff') {
        pushToBucket(byHanzi, ch, item);
      }
    }
  }

  cachedIndex = {
    entries,
    allZhOptions: Array.from(zhSet),
    allEnOptions: Array.from(enSet),
    enKeysByZh,
    zhByEnKey,
    entryByEnKey,
    byPrefix2,
    bySuffix2,
    byHanzi,
  };
  return cachedIndex;
};

/**
 * Fast bounded Levenshtein check (returns 0, 1, 2, or 3 when distance >= 3).
 * Surfaces real look-alike English traps (quiet -> quite / quit / quick) algorithmically.
 */
export const boundedEditDistance = (aRaw: string, bRaw: string): number => {
  const a = aRaw.toLowerCase();
  const b = bRaw.toLowerCase();
  const al = a.length;
  const bl = b.length;
  if (Math.abs(al - bl) > 2) return 3;
  if (a === b) return 0;

  let prev = new Array<number>(bl + 1);
  let curr = new Array<number>(bl + 1);
  for (let j = 0; j <= bl; j += 1) prev[j] = j;

  for (let i = 1; i <= al; i += 1) {
    curr[0] = i;
    let rowMin = curr[0];
    const ca = a.charCodeAt(i - 1);
    for (let j = 1; j <= bl; j += 1) {
      const cost = ca === b.charCodeAt(j - 1) ? 0 : 1;
      const v = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
      curr[j] = v;
      if (v < rowMin) rowMin = v;
    }
    if (rowMin > 2) return 3;
    const tmp = prev;
    prev = curr;
    curr = tmp;
  }
  return prev[bl] <= 2 ? prev[bl] : 3;
};

const scoreEnConfusion = (target: WordPackEntry, cand: WordPackEntry): number => {
  const a = target.en.toLowerCase();
  const b = cand.en.toLowerCase();
  let score = 0;
  if (target.pos && target.pos === cand.pos) score += 4;
  if (a.slice(0, 2) === b.slice(0, 2)) score += 5;
  else if (a[0] === b[0]) score += 2;
  if (a.length >= 3 && b.length >= 3 && a.slice(-2) === b.slice(-2)) score += 3;
  const lenDiff = Math.abs(a.length - b.length);
  if (lenDiff <= 1) score += 3;
  else if (lenDiff === 2) score += 1;
  const ed = boundedEditDistance(a, b);
  if (ed === 1) score += 10;
  else if (ed === 2) score += 6;
  if (target.level === cand.level) score += 1;
  return score;
};

const scoreZhConfusion = (target: WordPackEntry, cand: WordPackEntry): number => {
  let score = 0;
  if (target.pos && target.pos === cand.pos) score += 4;
  let sharedHanzi = 0;
  for (const ch of target.zh) {
    if (ch >= '\u4e00' && ch <= '\u9fff' && cand.zh.includes(ch)) {
      sharedHanzi += 1;
    }
  }
  if (sharedHanzi > 0) score += 7 + Math.min(2, sharedHanzi - 1) * 3;
  if (target.zh.length === cand.zh.length) score += 3;
  else if (Math.abs(target.zh.length - cand.zh.length) === 1) score += 1;
  if (target.level === cand.level) score += 1;
  return score;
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

/**
 * Algorithmic Confusion Distractor Selector (0 bytes of manual distractor data):
 * Uses inverted prefix/suffix/hanzi buckets + bounded Levenshtein + POS/length scoring
 * to generate real look-alike & shared-character traps scaled to difficulty.
 */
const buildAlgorithmicDistractors = (
  target: WordPackEntry,
  pool: WordPackEntry[],
  direction: 'en' | 'zh',
  difficulty: Difficulty,
  neededCount: number,
  random: () => number,
  excludedValues?: ReadonlySet<string>,
): string[] => {
  const idx = getWordIndex();
  const targetKey = target.en.toLowerCase();
  const poolSet = new Set(pool);
  const candidateSet = new Set<WordPackEntry>();

  if (direction === 'en') {
    const p2 = idx.byPrefix2.get(targetKey.slice(0, 2));
    if (p2) for (const c of p2) candidateSet.add(c);
    const s2 = idx.bySuffix2.get(targetKey.slice(-2));
    if (s2) for (const c of s2) candidateSet.add(c);
  } else {
    for (const ch of target.zh) {
      if (ch >= '\u4e00' && ch <= '\u9fff') {
        const bucket = idx.byHanzi.get(ch);
        if (bucket) for (const c of bucket) candidateSet.add(c);
      }
    }
  }

  const scored: Array<{ value: string; score: number; tie: number }> = [];
  const seenVal = new Set<string>([direction === 'en' ? targetKey : target.zh]);

  for (const cand of candidateSet) {
    const candKey = cand.en.toLowerCase();
    if (candKey === targetKey || cand.zh === target.zh) continue;
    if (excludedValues?.has(candKey) || excludedValues?.has(cand.zh.toLowerCase())) continue;
    const value = direction === 'en' ? cand.en : cand.zh;
    const norm = value.toLowerCase();
    if (seenVal.has(norm)) continue;
    seenVal.add(norm);
    const baseScore =
      direction === 'en' ? scoreEnConfusion(target, cand) : scoreZhConfusion(target, cand);
    const poolBonus = poolSet.has(cand) ? 2 : 0;
    scored.push({ value, score: baseScore + poolBonus, tie: random() });
  }

  scored.sort((a, b) => b.score - a.score || a.tie - b.tie);

  const chosen: string[] = [];
  if (difficulty === Difficulty.EASY) {
    const gentleBand = scored.slice(0, 12);
    if (gentleBand.length > 0) {
      chosen.push(gentleBand[Math.floor(random() * gentleBand.length)].value);
    }
  } else {
    const topBandSize = difficulty === Difficulty.NORMAL ? 16 : 8;
    const trapCount = Math.min(
      neededCount,
      difficulty === Difficulty.NORMAL ? Math.max(2, neededCount - 1) : neededCount,
    );
    const band = shuffleArray(scored.slice(0, Math.max(topBandSize, trapCount)), random);
    for (const item of band) {
      if (chosen.length >= trapCount) break;
      chosen.push(item.value);
    }
  }

  return chosen;
};

const getSamePosFallbackPool = (
  answer: WordPackEntry,
  pool: WordPackEntry[],
  direction: 'en' | 'zh',
): string[] => {
  const answerKey = answer.en.toLowerCase();
  const candidates = pool.filter(
    (item) => item.en.toLowerCase() !== answerKey && item.zh !== answer.zh,
  );
  const samePos = answer.pos ? candidates.filter((item) => item.pos === answer.pos) : [];
  const source = samePos.length >= 8 ? samePos : candidates;
  return source.map((item) => (direction === 'en' ? item.en : item.zh));
};

const pickOptions = (
  answer: string,
  priorityTraps: string[],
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

  for (const trap of priorityTraps) {
    addCandidate(trap);
    if (options.size >= totalOptionsCount) {
      return shuffleArray(Array.from(options), random);
    }
  }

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
    const traps = buildAlgorithmicDistractors(vocab, vocabPool, 'zh', difficulty, optionCount - 1, random);
    return {
      text: vocab.en,
      answer: vocab.zh,
      options: pickOptions(
        vocab.zh,
        traps,
        getSamePosFallbackPool(vocab, vocabPool, 'zh'),
        allZhOptions,
        optionCount,
        random,
      ),
    };
  }

  const excludedSynonyms = enKeysByZh.get(vocab.zh);
  const traps = buildAlgorithmicDistractors(
    vocab,
    vocabPool,
    'en',
    difficulty,
    optionCount - 1,
    random,
    excludedSynonyms,
  );
  return {
    text: vocab.zh,
    answer: vocab.en,
    options: pickOptions(
      vocab.en,
      traps,
      getSamePosFallbackPool(vocab, vocabPool, 'en'),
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
  const { entries, allZhOptions, allEnOptions, enKeysByZh, zhByEnKey, entryByEnKey } = getWordIndex();
  const answerIsChinese = /[\u4e00-\u9fff]/.test(correctAnswer);
  if (answerIsChinese) {
    const enKey = questionText.trim().toLowerCase();
    const knownZh = zhByEnKey.get(enKey);
    const excluded = knownZh && knownZh !== correctAnswer ? new Set([knownZh.toLowerCase()]) : undefined;
    const entry = entryByEnKey.get(enKey);
    const traps = entry
      ? buildAlgorithmicDistractors(entry, entries, 'zh', Difficulty.HARD, optionCount - 1, random, excluded)
      : [];
    return {
      text: questionText,
      answer: correctAnswer,
      options: pickOptions(correctAnswer, traps, allZhOptions, allZhOptions, optionCount, random, excluded),
    };
  }

  const excludedSynonyms = enKeysByZh.get(questionText.trim());
  const entry = entryByEnKey.get(correctAnswer.trim().toLowerCase());
  const traps = entry
    ? buildAlgorithmicDistractors(entry, entries, 'en', Difficulty.HARD, optionCount - 1, random, excludedSynonyms)
    : [];
  return {
    text: questionText,
    answer: correctAnswer,
    options: pickOptions(
      correctAnswer,
      traps,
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
