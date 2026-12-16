import type {
  CefrLevel,
  GeneratedQuestion,
  GradeBand,
  PackPayload,
  QuestionOption,
  ResponseMode,
  Rng,
  WordDirection,
  WordQuestionKind,
} from '../core/contracts.ts';
import { shuffleInPlace } from '../core/rng.ts';
import {
  CEFR_LEVELS,
  CEFR_SKILLS,
  type ClozeStore,
  decodeClozePack,
  decodeVocabPacks,
  findWordIndex,
  GRADE_BANDS,
  parseCefrId,
  parseGradeId,
  POS_LABELS,
  POS_SKILLS,
  type VocabStore,
} from './decode.ts';
import {
  buildChoiceOptions,
  createDistractorWorkspace,
  equalsAsciiIgnoreCase,
  type TrapLevel,
} from './distractors.ts';
import {
  decodeMorphPack,
  generateMorphologyQuestion,
  inflectLike,
  type MorphStore,
} from './morphology.ts';

export interface CreateWordEngineOptions {
  readonly vocabPacks: readonly PackPayload[];
  readonly clozePack?: PackPayload;
  readonly morphPack?: PackPayload;
}

export interface WordQuestionQuery {
  readonly kind?: WordQuestionKind;
  readonly responseMode?: ResponseMode;
  readonly direction?: WordDirection;
  readonly gradeBand?: GradeBand | readonly GradeBand[];
  readonly cefr?: CefrLevel | readonly CefrLevel[];
  readonly costRange?: readonly [number, number];
  readonly optionCount?: number;
  readonly trapLevel?: TrapLevel;
  readonly spellingStyle?: 'missing' | 'scramble';
  readonly targetWord?: string;
  readonly rng?: Rng;
}

export interface WordDistractorRequest {
  readonly direction: WordDirection;
  readonly optionCount?: number;
  readonly trapLevel?: TrapLevel;
  readonly rng: Rng;
}

export interface WordEngine {
  readonly vocab: VocabStore;
  readonly cloze?: ClozeStore;
  readonly morph?: MorphStore;
  generate(query: WordQuestionQuery, rng?: Rng): GeneratedQuestion;
  generateBatch(count: number, query: Omit<WordQuestionQuery, 'rng'>, rng: Rng): GeneratedQuestion[];
  generateDistractorsForWord(enOrIndex: string | number, request: WordDistractorRequest): readonly QuestionOption[];
}

const SECONDARY_SKILL_PAIRS: readonly (readonly [string, string])[] = (() => {
  const out: Array<readonly [string, string]> = [];
  for (let p = 0; p < POS_SKILLS.length; p += 1) {
    for (let c = 0; c < CEFR_SKILLS.length; c += 1) {
      out.push([POS_SKILLS[p] ?? 'pos:other', CEFR_SKILLS[c] ?? 'cefr:A2']);
    }
  }
  return out;
})();

const fastLower = (s: string): string => {
  for (let i = 0; i < s.length; i += 1) {
    const c = s.charCodeAt(i);
    if (c >= 65 && c <= 90) return s.toLowerCase();
  }
  return s;
};

const hasOptionCaseInsensitive = (options: readonly QuestionOption[], val: string): boolean => {
  for (let i = 0; i < options.length; i += 1) {
    if (equalsAsciiIgnoreCase(options[i]!.value, val)) return true;
  }
  return false;
};

const clampOptionCount = (count: number | undefined): number => {
  if (count === undefined || !Number.isFinite(count)) return 4;
  const n = Math.floor(count);
  return n < 2 ? 2 : n > 6 ? 6 : n;
};

const computeWordCost = (
  wordLen: number,
  isPhrase: boolean,
  cefrId: number,
  gradeId: number,
  kind: WordQuestionKind,
  trapLevel: TrapLevel,
): number => {
  let cost = 1.4 + gradeId * 1.4 + cefrId * 1.1;
  if (isPhrase) cost += 0.9;
  else if (wordLen >= 9) cost += 0.7;
  else if (wordLen >= 6) cost += 0.3;

  if (kind === 'word.cloze') cost += 1.0;
  else if (kind === 'word.spelling') cost += 0.8;
  else if (kind === 'word.morphology') cost += 0.9;

  if (trapLevel === 'hard') cost += 0.6;
  else if (trapLevel === 'gentle') cost -= 0.4;

  if (cost < 1.0) cost = 1.0;
  if (cost > 10.0) cost = 10.0;
  return Math.round(cost * 100) / 100;
};

const VOWEL_SWAPS: Record<string, string> = { a: 'e', e: 'i', i: 'e', o: 'u', u: 'o' };
const CONS_SWAPS: Record<string, string> = {
  b: 'p',
  p: 'b',
  d: 't',
  t: 'd',
  c: 'k',
  k: 'c',
  s: 'z',
  m: 'n',
  n: 'm',
  l: 'r',
  r: 'l',
  f: 'v',
};

function mutateWordPlausibly(word: string, variant: number): string {
  const len = word.length;
  const low = word.toLowerCase();
  if (variant === 0) {
    // Drop a repeated consonant or middle vowel
    for (let i = 1; i < len; i += 1) {
      if (low[i] === low[i - 1]) {
        return word.slice(0, i) + word.slice(i + 1);
      }
    }
    if (len >= 4) {
      const mid = len >> 1;
      return word.slice(0, mid) + word.slice(mid + 1);
    }
  }
  if (variant === 1) {
    // Swap adjacent letters inside word
    for (let i = 1; i < len - 1; i += 1) {
      if (low[i] !== low[i + 1]) {
        return word.slice(0, i) + word[i + 1]! + word[i]! + word.slice(i + 2);
      }
    }
  }
  if (variant === 2) {
    // Swap a vowel
    for (let i = 1; i < len; i += 1) {
      const rep = VOWEL_SWAPS[low[i]!];
      if (rep) return word.slice(0, i) + rep + word.slice(i + 1);
    }
  }
  if (variant === 3) {
    // Swap a consonant
    for (let i = 1; i < len; i += 1) {
      const rep = CONS_SWAPS[low[i]!];
      if (rep) return word.slice(0, i) + rep + word.slice(i + 1);
    }
  }
  // Fallback: double a middle letter or substitute vowel
  const pos = Math.max(1, len >> 1);
  const ch = low[pos]!;
  if (VOWEL_SWAPS[ch]) return word.slice(0, pos) + VOWEL_SWAPS[ch]! + word.slice(pos + 1);
  return word.slice(0, pos) + word[pos]! + word.slice(pos);
}

const MASK_FLAGS_SCRATCH = new Uint8Array(16);

function buildMaskedSpelling(word: string, gradeId: number, rng: Rng): string {
  const len = word.length;
  const maskTarget = len <= 4 ? 1 : len <= 7 ? (gradeId === 0 ? 1 : 2) : gradeId === 0 ? 2 : 3;
  const startIdx = gradeId === 0 ? 1 : 0;
  for (let i = 0; i < len; i += 1) MASK_FLAGS_SCRATCH[i] = 0;

  let masked = 0;
  const span = len - startIdx;
  if (span > 0) {
    const goal = span < maskTarget ? span : maskTarget;
    for (let attempt = 0; attempt < 12 && masked < goal; attempt += 1) {
      const idx = startIdx + Math.floor(rng() * span);
      if (MASK_FLAGS_SCRATCH[idx] === 0) {
        MASK_FLAGS_SCRATCH[idx] = 1;
        masked += 1;
      }
    }
  }
  if (masked === 0 && len >= 2) {
    MASK_FLAGS_SCRATCH[1] = 1;
  }

  let out = '';
  for (let i = 0; i < len; i += 1) {
    if (i > 0) out += ' ';
    out += MASK_FLAGS_SCRATCH[i] ? '_' : word[i]!;
  }
  return out;
}

function buildScrambledLetters(word: string, rng: Rng, charScratch: string[]): string {
  const len = word.length;
  for (let i = 0; i < len; i += 1) charScratch[i] = word[i]!;

  let same = true;
  for (let attempt = 0; attempt < 4 && same; attempt += 1) {
    for (let i = len - 1; i > 0; i -= 1) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = charScratch[i]!;
      charScratch[i] = charScratch[j]!;
      charScratch[j] = tmp;
    }
    same = true;
    for (let i = 0; i < len; i += 1) {
      if (charScratch[i] !== word[i]) {
        same = false;
        break;
      }
    }
  }
  if (same && len >= 2) {
    const tmp = charScratch[0]!;
    charScratch[0] = charScratch[len - 1]!;
    charScratch[len - 1] = tmp;
  }

  let out = '';
  for (let i = 0; i < len; i += 1) {
    if (i > 0) out += ' ';
    out += charScratch[i]!;
  }
  return out;
}

const resolveGradeMask = (gradeBand: GradeBand | readonly GradeBand[] | undefined): number => {
  if (!gradeBand) return 0b111;
  if (typeof gradeBand === 'string') return 1 << parseGradeId(gradeBand);
  let mask = 0;
  for (let i = 0; i < gradeBand.length; i += 1) {
    mask |= 1 << parseGradeId(gradeBand[i]!);
  }
  return mask || 0b111;
};

const resolveCefrMask = (cefr: CefrLevel | readonly CefrLevel[] | undefined): number => {
  if (!cefr) return 0b111;
  if (typeof cefr === 'string') return 1 << parseCefrId(cefr);
  let mask = 0;
  for (let i = 0; i < cefr.length; i += 1) {
    mask |= 1 << parseCefrId(cefr[i]!);
  }
  return mask || 0b111;
};

export function createWordEngine(options: CreateWordEngineOptions): WordEngine {
  if (!options.vocabPacks || options.vocabPacks.length === 0) {
    throw new Error('createWordEngine requires at least one vocab pack');
  }
  const vocab = decodeVocabPacks(options.vocabPacks);
  if (vocab.count === 0) {
    throw new Error('createWordEngine decoded 0 vocabulary entries');
  }

  const cloze = options.clozePack ? decodeClozePack(options.clozePack) : undefined;
  const morph = options.morphPack ? decodeMorphPack(options.morphPack) : undefined;
  const ws = createDistractorWorkspace(vocab.count);
  const charScratch = new Array<string>(32);

  // Pre-partition spellable indices by grade for O(1) grade-filtered spelling selection.
  const spellGradeCounts = new Uint16Array(3);
  for (let i = 0; i < vocab.spellableIndices.length; i += 1) {
    const idx = vocab.spellableIndices[i]!;
    const g = vocab.gradeId[idx]!;
    spellGradeCounts[g] = (spellGradeCounts[g] ?? 0) + 1;
  }
  const spellByGradeOffsets = new Uint16Array(4);
  for (let g = 0; g < 3; g += 1) {
    spellByGradeOffsets[g + 1] = (spellByGradeOffsets[g] ?? 0) + (spellGradeCounts[g] ?? 0);
  }
  const spellByGradeEntries = new Uint16Array(vocab.spellableIndices.length);
  const spellCursor = spellByGradeOffsets.slice();
  for (let i = 0; i < vocab.spellableIndices.length; i += 1) {
    const idx = vocab.spellableIndices[i]!;
    const g = vocab.gradeId[idx]!;
    const pos = spellCursor[g]!;
    spellByGradeEntries[pos] = idx;
    spellCursor[g] = pos + 1;
  }

  // Pre-map cloze targets to vocab indices at init (O(clozeCount)).
  const clozeToVocabIdx = cloze ? new Int32Array(cloze.count) : undefined;
  if (cloze && clozeToVocabIdx) {
    for (let i = 0; i < cloze.count; i += 1) {
      clozeToVocabIdx[i] = findWordIndex(vocab, cloze.target[i]!);
    }
  }

  const availableKinds: WordQuestionKind[] = ['word.translation', 'word.spelling', 'word.morphology'];
  if (cloze && cloze.count > 0) availableKinds.push('word.cloze');

  const pickSingleGradeFromMask = (mask: number, rng: Rng): number => {
    if (mask === 1) return 0;
    if (mask === 2) return 1;
    if (mask === 4) return 2;
    const choices: number[] = [];
    if (mask & 1) choices.push(0);
    if (mask & 2) choices.push(1);
    if (mask & 4) choices.push(2);
    return choices[Math.floor(rng() * choices.length)] ?? 1;
  };

  const pickVocabIndex = (
    gradeMask: number,
    cefrMask: number,
    costRange: readonly [number, number] | undefined,
    kind: WordQuestionKind,
    trapLevel: TrapLevel,
    targetWord: string | undefined,
    rng: Rng,
  ): number => {
    if (targetWord) {
      const exact = findWordIndex(vocab, targetWord.trim());
      if (exact >= 0) return exact;
    }

    const minCost = costRange ? costRange[0] : -1;
    const maxCost = costRange ? costRange[1] : 99;

    for (let attempt = 0; attempt < 24; attempt += 1) {
      let cand = -1;
      if (gradeMask !== 0b111) {
        const g = pickSingleGradeFromMask(gradeMask, rng);
        const s = vocab.byGradeOffsets[g]!;
        const e = vocab.byGradeOffsets[g + 1]!;
        if (e > s) cand = vocab.byGradeEntries[s + Math.floor(rng() * (e - s))]!;
      } else if (cefrMask !== 0b111) {
        const c = pickSingleGradeFromMask(cefrMask, rng);
        const s = vocab.byCefrOffsets[c]!;
        const e = vocab.byCefrOffsets[c + 1]!;
        if (e > s) cand = vocab.byCefrEntries[s + Math.floor(rng() * (e - s))]!;
      }
      if (cand < 0) cand = Math.floor(rng() * vocab.count);

      if ((cefrMask & (1 << vocab.cefrId[cand]!)) === 0) continue;
      if (costRange) {
        const en = vocab.en[cand]!;
        const c = computeWordCost(
          en.length,
          en.includes(' '),
          vocab.cefrId[cand]!,
          vocab.gradeId[cand]!,
          kind,
          trapLevel,
        );
        if (c < minCost || c > maxCost) continue;
      }
      return cand;
    }

    // Guaranteed valid fallback from grade slice if tight filter didn't hit in 24 tries.
    if (gradeMask !== 0b111) {
      const g = pickSingleGradeFromMask(gradeMask, rng);
      const s = vocab.byGradeOffsets[g]!;
      const e = vocab.byGradeOffsets[g + 1]!;
      if (e > s) return vocab.byGradeEntries[s + Math.floor(rng() * (e - s))]!;
    }
    return Math.floor(rng() * vocab.count);
  };

  const pickSpellableIndex = (
    gradeMask: number,
    cefrMask: number,
    targetWord: string | undefined,
    rng: Rng,
  ): number => {
    if (targetWord) {
      const exact = findWordIndex(vocab, targetWord.trim());
      if (exact >= 0 && vocab.en[exact]!.length >= 3 && /^[a-zA-Z]+$/.test(vocab.en[exact]!)) {
        return exact;
      }
    }
    for (let attempt = 0; attempt < 24; attempt += 1) {
      let cand = -1;
      if (gradeMask !== 0b111) {
        const g = pickSingleGradeFromMask(gradeMask, rng);
        const s = spellByGradeOffsets[g]!;
        const e = spellByGradeOffsets[g + 1]!;
        if (e > s) cand = spellByGradeEntries[s + Math.floor(rng() * (e - s))]!;
      }
      if (cand < 0 && vocab.spellableIndices.length > 0) {
        cand = vocab.spellableIndices[Math.floor(rng() * vocab.spellableIndices.length)]!;
      }
      if (cand >= 0 && (cefrMask & (1 << vocab.cefrId[cand]!)) !== 0) return cand;
    }
    return vocab.spellableIndices[Math.floor(rng() * vocab.spellableIndices.length)]!;
  };

  const generateTranslation = (
    query: WordQuestionQuery,
    gradeMask: number,
    cefrMask: number,
    optionCount: number,
    trapLevel: TrapLevel,
    responseMode: ResponseMode,
    rng: Rng,
  ): GeneratedQuestion => {
    const direction: WordDirection = query.direction ?? (rng() < 0.5 ? 'en2zh' : 'zh2en');
    const idx = pickVocabIndex(
      gradeMask,
      cefrMask,
      query.costRange,
      'word.translation',
      trapLevel,
      query.targetWord,
      rng,
    );
    const en = vocab.en[idx]!;
    const zh = vocab.zh[idx]!;
    const posId = vocab.posId[idx]!;
    const cefrId = vocab.cefrId[idx]!;
    const gradeId = vocab.gradeId[idx]!;
    const posLabel = POS_LABELS[posId] || '';
    const gradeBand = GRADE_BANDS[gradeId] ?? 'G4-6';
    const cefr = CEFR_LEVELS[cefrId] ?? 'A2';
    const cost = computeWordCost(en.length, en.includes(' '), cefrId, gradeId, 'word.translation', trapLevel);

    const promptText = direction === 'en2zh' ? en : zh;
    const answerText = direction === 'en2zh' ? zh : en;
    const opts =
      responseMode === 'choice'
        ? buildChoiceOptions({
            store: vocab,
            ws,
            targetIdx: idx,
            direction,
            optionCount,
            trapLevel,
            rng,
            gradeFilter: gradeMask !== 0b111 ? gradeId : undefined,
            cefrFilter: cefrMask !== 0b111 ? cefrId : undefined,
          })
        : undefined;

    return {
      id: `word:tr:${direction}:${fastLower(en)}`,
      subject: 'word',
      kind: 'word.translation',
      responseMode,
      gradeBand,
      cefr,
      cost,
      prompt: {
        text: promptText,
        direction,
        ...(posLabel ? { hint: posLabel } : {}),
      },
      answer: {
        canonical: answerText,
        display: answerText,
      },
      ...(opts ? { options: opts } : {}),
      skills: {
        primary: direction === 'en2zh' ? 'word:en2zh' : 'word:zh2en',
        secondary: SECONDARY_SKILL_PAIRS[posId * 3 + cefrId] ?? ['pos:other', 'cefr:A2'],
      },
      meta: {
        wordIndex: idx,
      },
    };
  };

  const generateCloze = (
    query: WordQuestionQuery,
    gradeMask: number,
    cefrMask: number,
    optionCount: number,
    trapLevel: TrapLevel,
    responseMode: ResponseMode,
    rng: Rng,
  ): GeneratedQuestion => {
    if (!cloze || cloze.count === 0 || !clozeToVocabIdx) {
      throw new Error('clozePack is required for word.cloze questions');
    }

    let cIdx = -1;
    if (query.targetWord) {
      const targetLow = query.targetWord.trim().toLowerCase();
      for (let i = 0; i < cloze.count; i += 1) {
        if (equalsAsciiIgnoreCase(cloze.target[i]!, targetLow)) {
          cIdx = i;
          break;
        }
      }
    }
    if (cIdx < 0) {
      for (let attempt = 0; attempt < 24; attempt += 1) {
        let cand = -1;
        if (gradeMask !== 0b111) {
          const g = pickSingleGradeFromMask(gradeMask, rng);
          const s = cloze.byGradeOffsets[g]!;
          const e = cloze.byGradeOffsets[g + 1]!;
          if (e > s) cand = cloze.byGradeEntries[s + Math.floor(rng() * (e - s))]!;
        } else if (cefrMask !== 0b111) {
          const c = pickSingleGradeFromMask(cefrMask, rng);
          const s = cloze.byCefrOffsets[c]!;
          const e = cloze.byCefrOffsets[c + 1]!;
          if (e > s) cand = cloze.byCefrEntries[s + Math.floor(rng() * (e - s))]!;
        }
        if (cand < 0) cand = Math.floor(rng() * cloze.count);
        if ((cefrMask & (1 << cloze.cefrId[cand]!)) === 0) continue;
        cIdx = cand;
        break;
      }
      if (cIdx < 0) cIdx = Math.floor(rng() * cloze.count);
    }

    const target = cloze.target[cIdx]!;
    const surface = cloze.surface[cIdx]!;
    const sentence = cloze.sentence[cIdx]!;
    const zhHint = cloze.zh[cIdx]!;
    const posId = cloze.posId[cIdx]!;
    const cefrId = cloze.cefrId[cIdx]!;
    const gradeId = cloze.gradeId[cIdx]!;
    const posLabel = POS_LABELS[posId] || '';
    const gradeBand = GRADE_BANDS[gradeId] ?? 'G4-6';
    const cefr = CEFR_LEVELS[cefrId] ?? 'A2';

    const eu = cloze.engUserIdx[cIdx]!;
    const cu = cloze.cmnUserIdx[cIdx]!;
    const attribution =
      eu >= 0 && cu >= 0
        ? `Tatoeba (CC BY 2.0 FR): ${cloze.users[eu] ?? 'contributor'} / ${cloze.users[cu] ?? 'contributor'}`
        : undefined;

    let vIdx = clozeToVocabIdx[cIdx]!;
    if (vIdx < 0) {
      // Fallback: pick a same-POS entry index only to anchor fallback pool if target wasn't in primary vocab pack.
      const s = posId !== 0 ? vocab.byPosOffsets[posId]! : 0;
      const e = posId !== 0 ? vocab.byPosOffsets[posId + 1]! : vocab.count;
      vIdx = e > s ? vocab.byPosEntries[s + Math.floor(rng() * (e - s))]! : 0;
    }

    const needsInflection = !equalsAsciiIgnoreCase(target, surface);
    const transformEn = needsInflection
      ? (cand: string): string => {
          const inflected = inflectLike(cand, target, surface, morph);
          if (surface[0]! >= 'A' && surface[0]! <= 'Z' && inflected.length > 0) {
            return inflected[0]!.toUpperCase() + inflected.slice(1);
          }
          return inflected;
        }
      : surface[0]! >= 'A' && surface[0]! <= 'Z'
        ? (cand: string): string => (cand.length > 0 ? cand[0]!.toUpperCase() + cand.slice(1) : cand)
        : undefined;

    let opts: QuestionOption[] | undefined;
    if (responseMode === 'choice') {
      opts = buildChoiceOptions({
        store: vocab,
        ws,
        targetIdx: vIdx,
        direction: 'zh2en',
        optionCount,
        trapLevel,
        rng,
        gradeFilter: gradeMask !== 0b111 ? gradeId : undefined,
        cefrFilter: cefrMask !== 0b111 ? cefrId : undefined,
        targetAnswerOverride: surface,
        transformEn,
      });
    }

    const cost = computeWordCost(target.length, target.includes(' '), cefrId, gradeId, 'word.cloze', trapLevel);

    return {
      id: `word:cloze:${fastLower(target)}:${cIdx}`,
      subject: 'word',
      kind: 'word.cloze',
      responseMode,
      gradeBand,
      cefr,
      cost,
      prompt: {
        text: sentence,
        cloze: {
          sentence,
          blank: '___',
          zhHint,
          ...(attribution ? { attribution } : {}),
        },
        hint: zhHint,
      },
      answer: {
        canonical: surface,
        display: surface,
      },
      ...(opts ? { options: opts } : {}),
      skills: {
        primary: 'word:cloze',
        secondary: SECONDARY_SKILL_PAIRS[posId * 3 + cefrId] ?? ['pos:other', 'cefr:A2'],
      },
      meta: {
        target,
        clozeIndex: cIdx,
      },
    };
  };

  const generateSpelling = (
    query: WordQuestionQuery,
    gradeMask: number,
    cefrMask: number,
    optionCount: number,
    trapLevel: TrapLevel,
    responseMode: ResponseMode,
    rng: Rng,
  ): GeneratedQuestion => {
    const idx = pickSpellableIndex(gradeMask, cefrMask, query.targetWord, rng);
    const word = vocab.en[idx]!;
    const zh = vocab.zh[idx]!;
    const posId = vocab.posId[idx]!;
    const cefrId = vocab.cefrId[idx]!;
    const gradeId = vocab.gradeId[idx]!;
    const posLabel = POS_LABELS[posId] || '';
    const gradeBand = GRADE_BANDS[gradeId] ?? 'G4-6';
    const cefr = CEFR_LEVELS[cefrId] ?? 'A2';
    const style: 'missing' | 'scramble' = query.spellingStyle ?? (rng() < 0.5 ? 'missing' : 'scramble');

    const promptText =
      style === 'missing'
        ? buildMaskedSpelling(word, gradeId, rng)
        : buildScrambledLetters(word, rng, charScratch);

    let opts: QuestionOption[] | undefined;
    if (responseMode === 'choice') {
      const list: QuestionOption[] = [{ value: word, isCorrect: true }];
      for (let v = 0; v < 8 && list.length < optionCount; v += 1) {
        const mutated = mutateWordPlausibly(word, v);
        if (
          mutated.length >= 2 &&
          !equalsAsciiIgnoreCase(mutated, word) &&
          !hasOptionCaseInsensitive(list, mutated)
        ) {
          list.push({ value: mutated, isCorrect: false, trap: 'spelling_mutation' });
        }
      }
      if (list.length < optionCount) {
        const fallback = buildChoiceOptions({
          store: vocab,
          ws,
          targetIdx: idx,
          direction: 'zh2en',
          optionCount,
          trapLevel: 'hard',
          rng,
        });
        for (let i = 0; i < fallback.length && list.length < optionCount; i += 1) {
          const item = fallback[i]!;
          if (!item.isCorrect && !hasOptionCaseInsensitive(list, item.value)) {
            list.push(item);
          }
        }
      }
      opts = shuffleInPlace(rng, list);
    }

    const cost = computeWordCost(word.length, false, cefrId, gradeId, 'word.spelling', trapLevel);

    return {
      id: `word:spell:${style}:${fastLower(word)}`,
      subject: 'word',
      kind: 'word.spelling',
      responseMode,
      gradeBand,
      cefr,
      cost,
      prompt: {
        text: promptText,
        hint: zh,
      },
      answer: {
        canonical: word,
        display: word,
      },
      ...(opts ? { options: opts } : {}),
      skills: {
        primary: style === 'missing' ? 'word:spelling:missing' : 'word:spelling:scramble',
        secondary: SECONDARY_SKILL_PAIRS[posId * 3 + cefrId] ?? ['pos:other', 'cefr:A2'],
      },
      meta: {
        style,
        wordIndex: idx,
      },
    };
  };

  const generate = (query: WordQuestionQuery, rngArg?: Rng): GeneratedQuestion => {
    const rng = rngArg ?? query.rng;
    if (!rng) {
      throw new Error('WordEngine.generate requires an explicit deterministic rng');
    }

    const kind: WordQuestionKind =
      query.kind ?? availableKinds[Math.floor(rng() * availableKinds.length)]!;
    const responseMode: ResponseMode = query.responseMode === 'input' ? 'input' : 'choice';
    const optionCount = clampOptionCount(query.optionCount);
    const trapLevel: TrapLevel = query.trapLevel ?? 'normal';
    const gradeMask = resolveGradeMask(query.gradeBand);
    const cefrMask = resolveCefrMask(query.cefr);

    switch (kind) {
      case 'word.translation':
        return generateTranslation(query, gradeMask, cefrMask, optionCount, trapLevel, responseMode, rng);
      case 'word.cloze':
        return generateCloze(query, gradeMask, cefrMask, optionCount, trapLevel, responseMode, rng);
      case 'word.spelling':
        return generateSpelling(query, gradeMask, cefrMask, optionCount, trapLevel, responseMode, rng);
      case 'word.morphology': {
        const maxGradeId = gradeMask & 4 ? 2 : gradeMask & 2 ? 1 : 0;
        return generateMorphologyQuestion({
          vocab,
          morph,
          maxGradeId,
          responseMode,
          optionCount,
          rng,
        });
      }
    }
  };

  const generateBatch = (
    count: number,
    query: Omit<WordQuestionQuery, 'rng'>,
    rng: Rng,
  ): GeneratedQuestion[] => {
    const out: GeneratedQuestion[] = new Array(count);
    for (let i = 0; i < count; i += 1) {
      out[i] = generate(query, rng);
    }
    return out;
  };

  const generateDistractorsForWord = (
    enOrIndex: string | number,
    request: WordDistractorRequest,
  ): readonly QuestionOption[] => {
    const idx =
      typeof enOrIndex === 'number' ? enOrIndex : findWordIndex(vocab, enOrIndex.trim());
    if (idx < 0 || idx >= vocab.count) {
      throw new Error(`Unknown vocabulary entry: ${String(enOrIndex)}`);
    }
    return buildChoiceOptions({
      store: vocab,
      ws,
      targetIdx: idx,
      direction: request.direction,
      optionCount: clampOptionCount(request.optionCount),
      trapLevel: request.trapLevel ?? 'hard',
      rng: request.rng,
    });
  };

  return {
    vocab,
    cloze,
    morph,
    generate,
    generateBatch,
    generateDistractorsForWord,
  };
}
