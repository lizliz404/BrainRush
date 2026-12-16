import type { QuestionOption, Rng, WordDirection } from '../core/contracts.ts';
import { shuffleInPlace } from '../core/rng.ts';
import { encodeGram2, lookupHanziBucket, type VocabStore } from './decode.ts';
import { boundedEditDistance } from './edit-distance.ts';

export type TrapLevel = 'gentle' | 'normal' | 'hard';

const TOP_CAP = 20;
const SAMPLE_SCRATCH_CAP = 24;
const HANZI_START = 0x4e00;
const HANZI_END = 0x9fff;

export const TRAP_LABELS = ['random', 'same_pos', 'orthographic', 'hanzi_overlap'] as const;

export interface DistractorWorkspace {
  readonly seenStamp: Uint32Array;
  stamp: number;
  readonly topIdx: Int32Array;
  readonly topScore: Int32Array;
  readonly topTrap: Uint8Array;
  readonly pickScratch: Uint8Array;
  readonly chosenIndices: Int32Array;
  readonly sampleOut: Int32Array;
  readonly sampleSwapKey: Int32Array;
  readonly sampleSwapVal: Int32Array;
}

export function createDistractorWorkspace(vocabCount: number): DistractorWorkspace {
  return {
    seenStamp: new Uint32Array(vocabCount),
    stamp: 0,
    topIdx: new Int32Array(TOP_CAP),
    topScore: new Int32Array(TOP_CAP),
    topTrap: new Uint8Array(TOP_CAP),
    pickScratch: new Uint8Array(TOP_CAP),
    chosenIndices: new Int32Array(8),
    sampleOut: new Int32Array(SAMPLE_SCRATCH_CAP),
    sampleSwapKey: new Int32Array(SAMPLE_SCRATCH_CAP),
    sampleSwapVal: new Int32Array(SAMPLE_SCRATCH_CAP),
  };
}

const asciiLower = (code: number): number => (code >= 65 && code <= 90 ? code + 32 : code);

export function equalsAsciiIgnoreCase(a: string, b: string): boolean {
  const len = a.length;
  if (len !== b.length) return false;
  for (let i = 0; i < len; i += 1) {
    if (asciiLower(a.charCodeAt(i)) !== asciiLower(b.charCodeAt(i))) return false;
  }
  return true;
}

/** Zero-allocation O(k) partial Fisher-Yates sampling into `ws.sampleOut`. */
function sampleDistinctIntoScratch(
  ws: DistractorWorkspace,
  rng: Rng,
  n: number,
  k: number,
): number {
  const count = n < k ? n : k;
  const capped = count > SAMPLE_SCRATCH_CAP ? SAMPLE_SCRATCH_CAP : count;
  if (capped <= 0) return 0;

  let swapCount = 0;
  for (let i = 0; i < capped; i += 1) {
    const j = i + Math.floor(rng() * (n - i));
    let valJ = j;
    let valI = i;
    for (let s = 0; s < swapCount; s += 1) {
      const sk = ws.sampleSwapKey[s]!;
      if (sk === j) valJ = ws.sampleSwapVal[s]!;
      if (sk === i) valI = ws.sampleSwapVal[s]!;
    }
    let updated = false;
    for (let s = 0; s < swapCount; s += 1) {
      if (ws.sampleSwapKey[s] === j) {
        ws.sampleSwapVal[s] = valI;
        updated = true;
        break;
      }
    }
    if (!updated) {
      ws.sampleSwapKey[swapCount] = j;
      ws.sampleSwapVal[swapCount] = valI;
      swapCount += 1;
    }
    ws.sampleOut[i] = valJ;
  }
  return capped;
}

function scoreEnCandidate(
  store: VocabStore,
  targetEn: string,
  targetPos: number,
  targetCefr: number,
  targetP2: number,
  targetS2: number,
  candIdx: number,
): number {
  const candEn = store.en[candIdx]!;
  let score = 0;
  if (targetPos !== 0 && store.posId[candIdx] === targetPos) score += 4;
  if (targetP2 >= 0 && encodeGram2(candEn, true) === targetP2) score += 5;
  else if (
    targetEn.length > 0 &&
    candEn.length > 0 &&
    asciiLower(targetEn.charCodeAt(0)) === asciiLower(candEn.charCodeAt(0))
  ) {
    score += 2;
  }
  if (targetEn.length >= 3 && candEn.length >= 3 && targetS2 >= 0 && encodeGram2(candEn, false) === targetS2) {
    score += 3;
  }
  const lenDiff = Math.abs(targetEn.length - candEn.length);
  if (lenDiff <= 1) score += 3;
  else if (lenDiff === 2) score += 1;

  const ed = boundedEditDistance(targetEn, candEn, 2);
  if (ed === 1) score += 10;
  else if (ed === 2) score += 6;

  if (store.cefrId[candIdx] === targetCefr) score += 1;
  return score;
}

function scoreZhCandidate(
  store: VocabStore,
  targetZh: string,
  targetPos: number,
  targetCefr: number,
  candIdx: number,
): number {
  const candZh = store.zh[candIdx]!;
  let score = 0;
  if (targetPos !== 0 && store.posId[candIdx] === targetPos) score += 4;

  let sharedHanzi = 0;
  for (let i = 0; i < targetZh.length; i += 1) {
    const cp = targetZh.charCodeAt(i);
    if (cp < HANZI_START || cp > HANZI_END) continue;
    for (let j = 0; j < candZh.length; j += 1) {
      if (candZh.charCodeAt(j) === cp) {
        sharedHanzi += 1;
        break;
      }
    }
  }
  if (sharedHanzi > 0) {
    const bonus = sharedHanzi > 3 ? 2 : sharedHanzi - 1;
    score += 7 + bonus * 3;
  }

  const lenDiff = Math.abs(targetZh.length - candZh.length);
  if (lenDiff === 0) score += 3;
  else if (lenDiff === 1) score += 1;
  if (store.cefrId[candIdx] === targetCefr) score += 1;
  return score;
}

function insertTop(
  ws: DistractorWorkspace,
  topLen: number,
  candIdx: number,
  score: number,
  trapKind: number,
): number {
  if (topLen === TOP_CAP && score <= ws.topScore[TOP_CAP - 1]!) {
    return topLen;
  }
  const limit = topLen < TOP_CAP ? topLen : TOP_CAP - 1;
  let pos = limit;
  while (pos > 0 && score > ws.topScore[pos - 1]!) {
    ws.topScore[pos] = ws.topScore[pos - 1]!;
    ws.topIdx[pos] = ws.topIdx[pos - 1]!;
    ws.topTrap[pos] = ws.topTrap[pos - 1]!;
    pos -= 1;
  }
  ws.topScore[pos] = score;
  ws.topIdx[pos] = candIdx;
  ws.topTrap[pos] = trapKind;
  return topLen < TOP_CAP ? topLen + 1 : TOP_CAP;
}

function hasOptionValue(options: readonly QuestionOption[], val: string): boolean {
  for (let i = 0; i < options.length; i += 1) {
    if (equalsAsciiIgnoreCase(options[i]!.value, val)) return true;
  }
  return false;
}

function isInvalidCandidate(
  store: VocabStore,
  ws: DistractorWorkspace,
  candIdx: number,
  targetIdx: number,
  targetGroup: number,
  targetEn: string,
  targetZh: string,
  chosenCount: number,
  direction: WordDirection,
): boolean {
  if (candIdx === targetIdx) return true;
  if (targetGroup >= 0 && store.zhGroupId[candIdx] === targetGroup) return true;
  const candEn = store.en[candIdx]!;
  const candZh = store.zh[candIdx]!;
  if (equalsAsciiIgnoreCase(candEn, targetEn) || candZh === targetZh) return true;

  for (let i = 0; i < chosenCount; i += 1) {
    const prevIdx = ws.chosenIndices[i]!;
    if (direction === 'zh2en') {
      if (equalsAsciiIgnoreCase(candEn, store.en[prevIdx]!)) return true;
    } else {
      if (candZh === store.zh[prevIdx]!) return true;
    }
  }
  return false;
}

function evaluateBucketIntoTop(
  store: VocabStore,
  ws: DistractorWorkspace,
  entries: Uint16Array,
  start: number,
  end: number,
  stamp: number,
  topLen: number,
  direction: WordDirection,
  targetEn: string,
  targetZh: string,
  targetPos: number,
  targetCefr: number,
  targetGrade: number,
  targetGroup: number,
  targetP2: number,
  targetS2: number,
  rng: Rng,
): number {
  for (let k = start; k < end; k += 1) {
    const candIdx = entries[k]!;
    if (ws.seenStamp[candIdx] === stamp) continue;
    ws.seenStamp[candIdx] = stamp;
    if (store.zhGroupId[candIdx] === targetGroup) continue;
    if (equalsAsciiIgnoreCase(store.en[candIdx]!, targetEn) || store.zh[candIdx] === targetZh) continue;

    const base =
      direction === 'zh2en'
        ? scoreEnCandidate(store, targetEn, targetPos, targetCefr, targetP2, targetS2, candIdx)
        : scoreZhCandidate(store, targetZh, targetPos, targetCefr, candIdx);
    const gradeBonus = store.gradeId[candIdx] === targetGrade ? 2 : 0;
    const scored = ((base + gradeBonus) << 4) + ((rng() * 16) | 0);
    topLen = insertTop(ws, topLen, candIdx, scored, direction === 'zh2en' ? 2 : 3);
  }
  return topLen;
}

function appendFallbackFromRange(
  store: VocabStore,
  ws: DistractorWorkspace,
  options: QuestionOption[],
  chosenCount: number,
  needed: number,
  entries: Uint16Array | null,
  start: number,
  end: number,
  trapTag: string,
  targetIdx: number,
  targetGroup: number,
  targetEn: string,
  targetZh: string,
  answerText: string,
  direction: WordDirection,
  rng: Rng,
  transformEn?: (word: string) => string,
): number {
  const span = end - start;
  if (span <= 0 || chosenCount >= needed) return chosenCount;
  const tries = Math.min(span, (needed - chosenCount) * 3 + 2);
  const sampleLen = sampleDistinctIntoScratch(ws, rng, span, tries);
  for (let i = 0; i < sampleLen && chosenCount < needed; i += 1) {
    const offset = ws.sampleOut[i]!;
    const candIdx = entries ? entries[start + offset]! : start + offset;
    if (
      isInvalidCandidate(
        store,
        ws,
        candIdx,
        targetIdx,
        targetGroup,
        targetEn,
        targetZh,
        chosenCount,
        direction,
      )
    ) {
      continue;
    }
    const rawVal = direction === 'en2zh' ? store.zh[candIdx]! : store.en[candIdx]!;
    const val = direction === 'zh2en' && transformEn ? transformEn(rawVal) : rawVal;
    if (equalsAsciiIgnoreCase(val, answerText) || hasOptionValue(options, val)) {
      continue;
    }
    ws.chosenIndices[chosenCount] = candIdx;
    chosenCount += 1;
    options.push({ value: val, isCorrect: false, trap: trapTag });
  }
  return chosenCount;
}

export interface GenerateDistractorParams {
  readonly store: VocabStore;
  readonly ws: DistractorWorkspace;
  readonly targetIdx: number;
  readonly direction: WordDirection;
  readonly optionCount: number;
  readonly trapLevel: TrapLevel;
  readonly rng: Rng;
  readonly gradeFilter?: number;
  readonly cefrFilter?: number;
  readonly targetAnswerOverride?: string;
  readonly transformEn?: (word: string) => string;
}

export function buildChoiceOptions(params: GenerateDistractorParams): QuestionOption[] {
  const {
    store,
    ws,
    targetIdx,
    direction,
    optionCount,
    trapLevel,
    rng,
    gradeFilter,
    cefrFilter,
    targetAnswerOverride,
    transformEn,
  } = params;

  const needed = Math.max(1, optionCount - 1);
  const targetEn = store.en[targetIdx]!;
  const targetZh = store.zh[targetIdx]!;
  const targetPos = store.posId[targetIdx]!;
  const targetCefr = store.cefrId[targetIdx]!;
  const targetGrade = store.gradeId[targetIdx]!;
  const targetGroup = store.zhGroupId[targetIdx]!;
  const answerText = targetAnswerOverride ?? (direction === 'en2zh' ? targetZh : targetEn);

  ws.stamp += 1;
  if (ws.stamp === 0xffffffff) {
    ws.seenStamp.fill(0);
    ws.stamp = 1;
  }
  const stamp = ws.stamp;
  ws.seenStamp[targetIdx] = stamp;

  let topLen = 0;
  const targetP2 = direction === 'zh2en' ? encodeGram2(targetEn, true) : -1;
  const targetS2 = direction === 'zh2en' ? encodeGram2(targetEn, false) : -1;

  if (direction === 'zh2en') {
    if (targetP2 >= 0) {
      topLen = evaluateBucketIntoTop(
        store,
        ws,
        store.prefixEntries,
        store.prefixOffsets[targetP2]!,
        store.prefixOffsets[targetP2 + 1]!,
        stamp,
        topLen,
        direction,
        targetEn,
        targetZh,
        targetPos,
        targetCefr,
        targetGrade,
        targetGroup,
        targetP2,
        targetS2,
        rng,
      );
    }
    if (targetS2 >= 0) {
      topLen = evaluateBucketIntoTop(
        store,
        ws,
        store.suffixEntries,
        store.suffixOffsets[targetS2]!,
        store.suffixOffsets[targetS2 + 1]!,
        stamp,
        topLen,
        direction,
        targetEn,
        targetZh,
        targetPos,
        targetCefr,
        targetGrade,
        targetGroup,
        targetP2,
        targetS2,
        rng,
      );
    }
  } else {
    for (let i = 0; i < targetZh.length; i += 1) {
      const cp = targetZh.charCodeAt(i);
      if (cp < HANZI_START || cp > HANZI_END) continue;
      const bucket = lookupHanziBucket(store, cp);
      if (bucket >= 0) {
        topLen = evaluateBucketIntoTop(
          store,
          ws,
          store.hanziEntries,
          store.hanziOffsets[bucket]!,
          store.hanziOffsets[bucket + 1]!,
          stamp,
          topLen,
          direction,
          targetEn,
          targetZh,
          targetPos,
          targetCefr,
          targetGrade,
          targetGroup,
          targetP2,
          targetS2,
          rng,
        );
      }
    }
  }

  const options: QuestionOption[] = [{ value: answerText, isCorrect: true }];
  let chosenCount = 0;

  const trapQuota =
    trapLevel === 'gentle'
      ? Math.min(1, needed)
      : trapLevel === 'normal'
        ? Math.min(needed, Math.max(2, needed - 1))
        : needed;
  const bandLimit = trapLevel === 'gentle' ? 12 : trapLevel === 'normal' ? 16 : 8;
  const bandLen = Math.min(topLen, Math.max(bandLimit, trapQuota));

  if (bandLen > 0) {
    for (let i = 0; i < bandLen; i += 1) ws.pickScratch[i] = i;
    for (let i = bandLen - 1; i > 0; i -= 1) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = ws.pickScratch[i]!;
      ws.pickScratch[i] = ws.pickScratch[j]!;
      ws.pickScratch[j] = tmp;
    }
    for (let i = 0; i < bandLen && chosenCount < trapQuota; i += 1) {
      const slot = ws.pickScratch[i]!;
      const candIdx = ws.topIdx[slot]!;
      if (
        isInvalidCandidate(
          store,
          ws,
          candIdx,
          targetIdx,
          targetGroup,
          targetEn,
          targetZh,
          chosenCount,
          direction,
        )
      ) {
        continue;
      }
      const rawVal = direction === 'en2zh' ? store.zh[candIdx]! : store.en[candIdx]!;
      const val = direction === 'zh2en' && transformEn ? transformEn(rawVal) : rawVal;
      if (equalsAsciiIgnoreCase(val, answerText) || hasOptionValue(options, val)) {
        continue;
      }
      ws.chosenIndices[chosenCount] = candIdx;
      chosenCount += 1;
      options.push({
        value: val,
        isCorrect: false,
        trap: TRAP_LABELS[ws.topTrap[slot]!] ?? 'orthographic',
      });
    }
  }

  if (chosenCount < needed && targetPos !== 0) {
    chosenCount = appendFallbackFromRange(
      store,
      ws,
      options,
      chosenCount,
      needed,
      store.byPosEntries,
      store.byPosOffsets[targetPos]!,
      store.byPosOffsets[targetPos + 1]!,
      'same_pos',
      targetIdx,
      targetGroup,
      targetEn,
      targetZh,
      answerText,
      direction,
      rng,
      transformEn,
    );
  }
  if (chosenCount < needed && gradeFilter !== undefined) {
    chosenCount = appendFallbackFromRange(
      store,
      ws,
      options,
      chosenCount,
      needed,
      store.byGradeEntries,
      store.byGradeOffsets[gradeFilter]!,
      store.byGradeOffsets[gradeFilter + 1]!,
      'same_grade',
      targetIdx,
      targetGroup,
      targetEn,
      targetZh,
      answerText,
      direction,
      rng,
      transformEn,
    );
  }
  if (chosenCount < needed && cefrFilter !== undefined) {
    chosenCount = appendFallbackFromRange(
      store,
      ws,
      options,
      chosenCount,
      needed,
      store.byCefrEntries,
      store.byCefrOffsets[cefrFilter]!,
      store.byCefrOffsets[cefrFilter + 1]!,
      'same_cefr',
      targetIdx,
      targetGroup,
      targetEn,
      targetZh,
      answerText,
      direction,
      rng,
      transformEn,
    );
  }
  if (chosenCount < needed) {
    appendFallbackFromRange(
      store,
      ws,
      options,
      chosenCount,
      needed,
      null,
      0,
      store.count,
      'random',
      targetIdx,
      targetGroup,
      targetEn,
      targetZh,
      answerText,
      direction,
      rng,
      transformEn,
    );
  }

  return shuffleInPlace(rng, options);
}
