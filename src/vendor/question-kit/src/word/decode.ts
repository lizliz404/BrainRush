import type { CefrLevel, GradeBand, PackPayload } from '../core/contracts.ts';

export const POS_LABELS = [
  '',
  'n',
  'v',
  'adj',
  'adv',
  'phr',
  'prep',
  'pron',
  'conj',
  'num',
  'art',
  'aux',
  'int',
] as const;

export const POS_SKILLS = POS_LABELS.map((p) => (p ? `pos:${p}` : 'pos:other'));
export const CEFR_LEVELS: readonly CefrLevel[] = ['A1', 'A2', 'B1'];
export const CEFR_SKILLS = ['cefr:A1', 'cefr:A2', 'cefr:B1'] as const;
export const GRADE_BANDS: readonly GradeBand[] = ['G1-3', 'G4-6', 'G7-9'];

export const STOP_HANZI_MAX_FREQ = 30;
const GRAM2_SLOTS = 27 * 27;
const HANZI_START = 0x4e00;
const HANZI_END = 0x9fff;
const HANZI_SPAN = HANZI_END - HANZI_START + 1;

export interface VocabStore {
  readonly count: number;
  readonly en: readonly string[];
  readonly zh: readonly string[];
  readonly posId: Uint8Array;
  readonly cefrId: Uint8Array;
  readonly gradeId: Uint8Array;
  readonly zhGroupId: Uint16Array;
  readonly sortedIndices: Uint16Array;
  readonly prefixOffsets: Uint16Array;
  readonly prefixEntries: Uint16Array;
  readonly suffixOffsets: Uint16Array;
  readonly suffixEntries: Uint16Array;
  readonly hanziKeys: Uint16Array;
  readonly hanziOffsets: Uint16Array;
  readonly hanziEntries: Uint16Array;
  readonly byGradeOffsets: Uint16Array;
  readonly byGradeEntries: Uint16Array;
  readonly byCefrOffsets: Uint16Array;
  readonly byCefrEntries: Uint16Array;
  readonly byPosOffsets: Uint16Array;
  readonly byPosEntries: Uint16Array;
  readonly spellableIndices: Uint16Array;
  readonly stopHanziPrunedCount: number;
}

export interface ClozeStore {
  readonly count: number;
  readonly target: readonly string[];
  readonly surface: readonly string[];
  readonly sentence: readonly string[];
  readonly zh: readonly string[];
  readonly posId: Uint8Array;
  readonly cefrId: Uint8Array;
  readonly gradeId: Uint8Array;
  readonly engUserIdx: Int16Array;
  readonly cmnUserIdx: Int16Array;
  readonly users: readonly string[];
  readonly byGradeOffsets: Uint16Array;
  readonly byGradeEntries: Uint16Array;
  readonly byCefrOffsets: Uint16Array;
  readonly byCefrEntries: Uint16Array;
}

const asciiLower = (code: number): number => (code >= 65 && code <= 90 ? code + 32 : code);

export function compareAsciiIgnoreCase(a: string, b: string): number {
  const al = a.length;
  const bl = b.length;
  const minLen = al < bl ? al : bl;
  for (let i = 0; i < minLen; i += 1) {
    const ca = asciiLower(a.charCodeAt(i));
    const cb = asciiLower(b.charCodeAt(i));
    if (ca !== cb) return ca < cb ? -1 : 1;
  }
  return al === bl ? 0 : al < bl ? -1 : 1;
}

export function findWordIndex(store: VocabStore, word: string): number {
  const sorted = store.sortedIndices;
  const en = store.en;
  let lo = 0;
  let hi = sorted.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >>> 1;
    const idx = sorted[mid]!;
    const cmp = compareAsciiIgnoreCase(en[idx]!, word);
    if (cmp === 0) return idx;
    if (cmp < 0) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}

export function parsePosId(raw: string): number {
  switch (raw) {
    case 'n':
      return 1;
    case 'v':
      return 2;
    case 'adj':
    case 'a':
      return 3;
    case 'adv':
    case 'ad':
      return 4;
    case 'phr':
      return 5;
    case 'prep':
      return 6;
    case 'pron':
      return 7;
    case 'conj':
      return 8;
    case 'num':
      return 9;
    case 'art':
      return 10;
    case 'aux':
      return 11;
    case 'int':
    case 'interj':
      return 12;
    default: {
      const norm = raw.trim().toLowerCase();
      if (!norm) return 0;
      const idx = POS_LABELS.indexOf(norm as (typeof POS_LABELS)[number]);
      return idx >= 0 ? idx : 0;
    }
  }
}

export function parseCefrId(raw: string): number {
  if (raw === 'A1' || raw === '1') return 0;
  if (raw === 'A2' || raw === '2') return 1;
  if (raw === 'B1' || raw === '3') return 2;
  return 1;
}

export function parseGradeId(raw: string): number {
  if (raw === '1' || raw === 'G1-3') return 0;
  if (raw === '2' || raw === 'G4-6') return 1;
  if (raw === '3' || raw === 'G7-9') return 2;
  return 1;
}

const alphaSlot = (code: number): number => {
  const lower = code >= 65 && code <= 90 ? code + 32 : code;
  return lower >= 97 && lower <= 122 ? lower - 97 : 26;
};

export function encodeGram2(s: string, atStart: boolean): number {
  const len = s.length;
  if (len < 2) return -1;
  const i0 = atStart ? 0 : len - 2;
  const c0 = alphaSlot(s.charCodeAt(i0));
  const c1 = alphaSlot(s.charCodeAt(i0 + 1));
  return c0 * 27 + c1;
}

export function lookupHanziBucket(store: VocabStore, charCode: number): number {
  const keys = store.hanziKeys;
  let lo = 0;
  let hi = keys.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >>> 1;
    const v = keys[mid]!;
    if (v === charCode) return mid;
    if (v < charCode) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}

const isPureSpellable = (word: string): boolean => {
  const len = word.length;
  if (len < 3 || len > 14) return false;
  for (let i = 0; i < len; i += 1) {
    const c = word.charCodeAt(i);
    if (!((c >= 97 && c <= 122) || (c >= 65 && c <= 90))) return false;
  }
  return true;
};

const stripInflectionSuffix = (zh: string): string =>
  zh.replace(/\((?:过去式|三单|复数|I用|单数|口语)\)$/g, '');

const buildBucketIndex = (
  ids: Uint8Array,
  bucketCount: number,
): { offsets: Uint16Array; entries: Uint16Array } => {
  const n = ids.length;
  const counts = new Uint16Array(bucketCount);
  for (let i = 0; i < n; i += 1) {
    const b = ids[i]!;
    if (b < bucketCount) counts[b] = (counts[b] ?? 0) + 1;
  }
  const offsets = new Uint16Array(bucketCount + 1);
  for (let b = 0; b < bucketCount; b += 1) {
    offsets[b + 1] = (offsets[b] ?? 0) + (counts[b] ?? 0);
  }
  const entries = new Uint16Array(n);
  const cursor = offsets.slice();
  for (let i = 0; i < n; i += 1) {
    const b = ids[i]!;
    if (b < bucketCount) {
      const pos = cursor[b]!;
      entries[pos] = i;
      cursor[b] = pos + 1;
    }
  }
  return { offsets, entries };
};

const countPackLines = (packs: readonly PackPayload[]): number => {
  let total = 0;
  for (let p = 0; p < packs.length; p += 1) {
    const pack = packs[p]!;
    if (pack.format !== 'tsv') {
      throw new Error(`Unsupported vocab pack format: ${pack.format}`);
    }
    const data = pack.data;
    const len = data.length;
    let lineStart = 0;
    while (lineStart < len) {
      let lineEnd = data.indexOf('\n', lineStart);
      if (lineEnd < 0) lineEnd = len;
      if (lineEnd > lineStart && data.charCodeAt(lineStart) !== 35) {
        const t1 = data.indexOf('\t', lineStart);
        if (t1 > lineStart && t1 < lineEnd) total += 1;
      }
      lineStart = lineEnd + 1;
    }
  }
  return total;
};

export function decodeVocabPacks(packs: readonly PackPayload[]): VocabStore {
  const maxLines = countPackLines(packs);
  const en = new Array<string>(maxLines);
  const zh = new Array<string>(maxLines);
  const posRaw = new Uint8Array(maxLines);
  const cefrRaw = new Uint8Array(maxLines);
  const gradeRaw = new Uint8Array(maxLines);
  const dedup = packs.length > 1 ? new Map<string, number>() : undefined;

  let count = 0;
  for (let p = 0; p < packs.length; p += 1) {
    const data = packs[p]!.data;
    const len = data.length;
    let lineStart = 0;
    while (lineStart < len) {
      let lineEnd = data.indexOf('\n', lineStart);
      if (lineEnd < 0) lineEnd = len;
      if (lineEnd > lineStart && data.charCodeAt(lineStart) !== 35) {
        const t1 = data.indexOf('\t', lineStart);
        if (t1 > lineStart && t1 < lineEnd) {
          const t2 = data.indexOf('\t', t1 + 1);
          const t3 = t2 >= 0 && t2 < lineEnd ? data.indexOf('\t', t2 + 1) : -1;
          const t4 = t3 >= 0 && t3 < lineEnd ? data.indexOf('\t', t3 + 1) : -1;
          const word = data.slice(lineStart, t1);
          let isDup = false;
          if (dedup) {
            const key = word.toLowerCase();
            if (dedup.has(key)) isDup = true;
            else dedup.set(key, count);
          }
          if (!isDup) {
            en[count] = word;
            zh[count] = t2 >= 0 && t2 < lineEnd ? data.slice(t1 + 1, t2) : data.slice(t1 + 1, lineEnd);
            posRaw[count] = t2 >= 0 && t3 >= 0 ? parsePosId(data.slice(t2 + 1, t3)) : 0;
            cefrRaw[count] =
              t3 >= 0 && t4 >= 0
                ? parseCefrId(data.slice(t3 + 1, t4))
                : t3 >= 0
                  ? parseCefrId(data.slice(t3 + 1, lineEnd))
                  : 1;
            gradeRaw[count] = t4 >= 0 ? parseGradeId(data.slice(t4 + 1, lineEnd)) : 1;
            count += 1;
          }
        }
      }
      lineStart = lineEnd + 1;
    }
  }

  if (count < maxLines) {
    en.length = count;
    zh.length = count;
  }
  const posId = count === maxLines ? posRaw : posRaw.slice(0, count);
  const cefrId = count === maxLines ? cefrRaw : cefrRaw.slice(0, count);
  const gradeId = count === maxLines ? gradeRaw : gradeRaw.slice(0, count);

  // Build sortedIndices for O(log N) lookup without keeping a 180 KB Map<string, number> in heap.
  const tmpSort = new Array<number>(count);
  for (let i = 0; i < count; i += 1) tmpSort[i] = i;
  tmpSort.sort((a, b) => compareAsciiIgnoreCase(en[a]!, en[b]!));
  const sortedIndices = Uint16Array.from(tmpSort);

  // Build zhGroupId via Union-Find (zero Sets) so synonyms are excluded in O(1) for both EN->ZH and ZH->EN.
  const parent = new Int32Array(count);
  for (let i = 0; i < count; i += 1) parent[i] = i;
  const find = (x: number): number => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]!]!;
      x = parent[x]!;
    }
    return x;
  };
  const union = (a: number, b: number): void => {
    const ra = find(a);
    const rb = find(b);
    if (ra !== rb) parent[rb] = ra;
  };

  const glossFirst = new Map<string, number>();
  const registerGloss = (key: string, idx: number): void => {
    if (!key) return;
    const prev = glossFirst.get(key);
    if (prev !== undefined) union(prev, idx);
    else glossFirst.set(key, idx);
  };
  for (let i = 0; i < count; i += 1) {
    const z = zh[i]!;
    registerGloss(z, i);
    const base = stripInflectionSuffix(z);
    if (base !== z) registerGloss(base, i);
    let start = 0;
    while (start < base.length) {
      let sep = base.indexOf('；', start);
      if (sep < 0) sep = base.length;
      if (sep - start >= 2) {
        registerGloss(base.slice(start, sep), i);
      }
      start = sep + 1;
    }
  }

  const rootToGroup = new Int32Array(count);
  rootToGroup.fill(-1);
  const zhGroupId = new Uint16Array(count);
  let nextGroupId = 0;
  for (let i = 0; i < count; i += 1) {
    const root = find(i);
    let gid = rootToGroup[root]!;
    if (gid < 0) {
      gid = nextGroupId;
      nextGroupId += 1;
      rootToGroup[root] = gid;
    }
    zhGroupId[i] = gid;
  }

  // Pass 1: count CSR bucket frequencies for prefix2, suffix2, hanzi, and spellable entries.
  const prefixCounts = new Uint16Array(GRAM2_SLOTS);
  const suffixCounts = new Uint16Array(GRAM2_SLOTS);
  const hanziFreq = new Uint16Array(HANZI_SPAN);
  const seenHanziScratch = new Uint16Array(24);
  let prefixTotal = 0;
  let suffixTotal = 0;
  let spellableCount = 0;

  for (let i = 0; i < count; i += 1) {
    const w = en[i]!;
    const p2 = encodeGram2(w, true);
    if (p2 >= 0) {
      prefixCounts[p2] = (prefixCounts[p2] ?? 0) + 1;
      prefixTotal += 1;
    }
    const s2 = encodeGram2(w, false);
    if (s2 >= 0) {
      suffixCounts[s2] = (suffixCounts[s2] ?? 0) + 1;
      suffixTotal += 1;
    }
    if (isPureSpellable(w)) spellableCount += 1;

    const z = zh[i]!;
    let seenLen = 0;
    for (let j = 0; j < z.length; j += 1) {
      const cp = z.charCodeAt(j);
      if (cp < HANZI_START || cp > HANZI_END) continue;
      let dup = false;
      for (let k = 0; k < seenLen; k += 1) {
        if (seenHanziScratch[k] === cp) {
          dup = true;
          break;
        }
      }
      if (!dup && seenLen < seenHanziScratch.length) {
        seenHanziScratch[seenLen] = cp;
        seenLen += 1;
        const slot = cp - HANZI_START;
        hanziFreq[slot] = (hanziFreq[slot] ?? 0) + 1;
      }
    }
  }

  const prefixOffsets = new Uint16Array(GRAM2_SLOTS + 1);
  const suffixOffsets = new Uint16Array(GRAM2_SLOTS + 1);
  for (let b = 0; b < GRAM2_SLOTS; b += 1) {
    prefixOffsets[b + 1] = (prefixOffsets[b] ?? 0) + (prefixCounts[b] ?? 0);
    suffixOffsets[b + 1] = (suffixOffsets[b] ?? 0) + (suffixCounts[b] ?? 0);
  }
  const prefixEntries = new Uint16Array(prefixTotal);
  const suffixEntries = new Uint16Array(suffixTotal);
  const prefixCursor = prefixOffsets.slice();
  const suffixCursor = suffixOffsets.slice();

  let activeHanziCount = 0;
  let totalHanziPostings = 0;
  let stopHanziPrunedCount = 0;
  const slotToHanziBucket = new Int16Array(HANZI_SPAN);
  slotToHanziBucket.fill(-1);

  for (let s = 0; s < HANZI_SPAN; s += 1) {
    const f = hanziFreq[s] ?? 0;
    if (f === 0) continue;
    if (f > STOP_HANZI_MAX_FREQ) {
      stopHanziPrunedCount += 1;
      continue;
    }
    slotToHanziBucket[s] = activeHanziCount;
    activeHanziCount += 1;
    totalHanziPostings += f;
  }

  const hanziKeys = new Uint16Array(activeHanziCount);
  const hanziOffsets = new Uint16Array(activeHanziCount + 1);
  let hIdx = 0;
  for (let s = 0; s < HANZI_SPAN; s += 1) {
    if (slotToHanziBucket[s]! >= 0) {
      hanziKeys[hIdx] = HANZI_START + s;
      hanziOffsets[hIdx + 1] = (hanziOffsets[hIdx] ?? 0) + (hanziFreq[s] ?? 0);
      hIdx += 1;
    }
  }
  const hanziEntries = new Uint16Array(totalHanziPostings);
  const hanziCursor = hanziOffsets.slice();
  const spellableIndices = new Uint16Array(spellableCount);
  let spellPos = 0;

  for (let i = 0; i < count; i += 1) {
    const w = en[i]!;
    const p2 = encodeGram2(w, true);
    if (p2 >= 0) {
      const pos = prefixCursor[p2]!;
      prefixEntries[pos] = i;
      prefixCursor[p2] = pos + 1;
    }
    const s2 = encodeGram2(w, false);
    if (s2 >= 0) {
      const pos = suffixCursor[s2]!;
      suffixEntries[pos] = i;
      suffixCursor[s2] = pos + 1;
    }
    if (isPureSpellable(w)) {
      spellableIndices[spellPos] = i;
      spellPos += 1;
    }

    const z = zh[i]!;
    let seenLen = 0;
    for (let j = 0; j < z.length; j += 1) {
      const cp = z.charCodeAt(j);
      if (cp < HANZI_START || cp > HANZI_END) continue;
      const bucket = slotToHanziBucket[cp - HANZI_START]!;
      if (bucket < 0) continue;
      let dup = false;
      for (let k = 0; k < seenLen; k += 1) {
        if (seenHanziScratch[k] === cp) {
          dup = true;
          break;
        }
      }
      if (!dup && seenLen < seenHanziScratch.length) {
        seenHanziScratch[seenLen] = cp;
        seenLen += 1;
        const pos = hanziCursor[bucket]!;
        hanziEntries[pos] = i;
        hanziCursor[bucket] = pos + 1;
      }
    }
  }

  const byGrade = buildBucketIndex(gradeId, GRADE_BANDS.length);
  const byCefr = buildBucketIndex(cefrId, CEFR_LEVELS.length);
  const byPos = buildBucketIndex(posId, POS_LABELS.length);

  return {
    count,
    en,
    zh,
    posId,
    cefrId,
    gradeId,
    zhGroupId,
    sortedIndices,
    prefixOffsets,
    prefixEntries,
    suffixOffsets,
    suffixEntries,
    hanziKeys,
    hanziOffsets,
    hanziEntries,
    byGradeOffsets: byGrade.offsets,
    byGradeEntries: byGrade.entries,
    byCefrOffsets: byCefr.offsets,
    byCefrEntries: byCefr.entries,
    byPosOffsets: byPos.offsets,
    byPosEntries: byPos.entries,
    spellableIndices,
    stopHanziPrunedCount,
  };
}

export function decodeClozePack(pack: PackPayload): ClozeStore {
  if (pack.format !== 'tsv') {
    throw new Error(`Unsupported cloze pack format: ${pack.format}`);
  }
  const target: string[] = [];
  const surface: string[] = [];
  const sentence: string[] = [];
  const zh: string[] = [];
  const posArr: number[] = [];
  const cefrArr: number[] = [];
  const gradeArr: number[] = [];
  const engUserArr: number[] = [];
  const cmnUserArr: number[] = [];
  let users: string[] = [];

  const data = pack.data;
  const len = data.length;
  let lineStart = 0;
  while (lineStart < len) {
    let lineEnd = data.indexOf('\n', lineStart);
    if (lineEnd < 0) lineEnd = len;
    if (lineEnd > lineStart) {
      if (data.startsWith('#u:', lineStart)) {
        users = data.slice(lineStart + 3, lineEnd).split(',');
      } else if (data.charCodeAt(lineStart) !== 35) {
        const line = data.slice(lineStart, lineEnd);
        const cols = line.split('\t');
        if (cols.length >= 6) {
          const tgt = cols[0]!;
          const marked = cols[1]!;
          const zhText = cols[2]!;
          const posText = cols[3] ?? '';
          const cefrText = cols[4] ?? 'A2';
          const gradeText = cols[5] ?? '2';
          const attribRef = cols[6] ?? '';
          const openBrace = marked.indexOf('{');
          const closeBrace = openBrace >= 0 ? marked.indexOf('}', openBrace + 1) : -1;
          if (openBrace >= 0 && closeBrace > openBrace) {
            const surf = marked.slice(openBrace + 1, closeBrace);
            const blanked = `${marked.slice(0, openBrace)}___${marked.slice(closeBrace + 1)}`;
            let eu = -1;
            let cu = -1;
            if (attribRef) {
              const colon = attribRef.indexOf(':');
              if (colon >= 0) {
                eu = Number(attribRef.slice(0, colon));
                cu = Number(attribRef.slice(colon + 1));
              }
            }
            target.push(tgt);
            surface.push(surf);
            sentence.push(blanked);
            zh.push(zhText);
            posArr.push(parsePosId(posText));
            cefrArr.push(parseCefrId(cefrText));
            gradeArr.push(parseGradeId(gradeText));
            engUserArr.push(Number.isFinite(eu) ? eu : -1);
            cmnUserArr.push(Number.isFinite(cu) ? cu : -1);
          }
        }
      }
    }
    lineStart = lineEnd + 1;
  }

  const gradeId = Uint8Array.from(gradeArr);
  const cefrId = Uint8Array.from(cefrArr);
  const byGrade = buildBucketIndex(gradeId, GRADE_BANDS.length);
  const byCefr = buildBucketIndex(cefrId, CEFR_LEVELS.length);

  return {
    count: target.length,
    target,
    surface,
    sentence,
    zh,
    posId: Uint8Array.from(posArr),
    cefrId,
    gradeId,
    engUserIdx: Int16Array.from(engUserArr),
    cmnUserIdx: Int16Array.from(cmnUserArr),
    users,
    byGradeOffsets: byGrade.offsets,
    byGradeEntries: byGrade.entries,
    byCefrOffsets: byCefr.offsets,
    byCefrEntries: byCefr.entries,
  };
}
