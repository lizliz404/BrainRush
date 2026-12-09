import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, realpathSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const DEFAULT_PEP_WORDS_DIR = '/home/liz/dev/pep-words/src/data';
export const OUTPUT_FILE_REL = 'src/data/word-pack.generated.ts';

interface RawPepEntry {
  id?: string;
  word?: string;
  pos?: string;
  meaning?: string;
}

interface RawEnrichmentEntry {
  pos?: string;
  confidence?: number;
}

export interface CompiledWordRow {
  en: string;
  zh: string;
  level: 0 | 1 | 2 | 3;
  pos: string;
  confidence: number;
}

export interface CompileStats {
  primaryRaw: number;
  middleRaw: number;
  rejected: number;
  mergedDuplicates: number;
  finalCount: number;
  levelCounts: Record<0 | 1 | 2 | 3, number>;
  sha256: string;
}

const MAX_EN_LENGTH = 22;
const MAX_ZH_LENGTH = 18;
const ALLOWED_DOT_WORDS = new Set(['a.m.', 'p.m.']);
const DOT_ABBREV_NORMALIZATION: Record<string, string> = {
  'mr.': 'Mr',
  'mrs.': 'Mrs',
  'ms.': 'Ms',
  'p.e.': 'PE',
};

const normalizeSpaces = (value: string): string => value.replace(/\s+/g, ' ').trim();

export const cleanEnWord = (raw: string): string | null => {
  let en = normalizeSpaces(raw)
    .replace(
      /\s+(?:n|v|vt|vi|adj|adv|prep|pron|conj|interj|int|art|num|phr|aux|modal|pl|abbr|det)\.?\s*(?:…|\.{2,})?$/i,
      '',
    )
    .trim();

  const mapped = DOT_ABBREV_NORMALIZATION[en.toLowerCase()];
  if (mapped) en = mapped;

  if (!en || en.length > MAX_EN_LENGTH) return null;
  if (!/^[a-zA-Z]/.test(en)) return null;
  if (en.length === 1 && en !== 'a' && en !== 'I') return null;
  if (en.includes('.') && !ALLOWED_DOT_WORDS.has(en.toLowerCase())) return null;
  if (/[`[\]\\()0-9=→+/]|…|—/.test(en)) return null;
  if (!/^[a-zA-Z][a-zA-Z\s'\-.!]*$/.test(en)) return null;
  return en;
};

const POS_PREFIX_RE =
  /^(?:(?:&|ad\.\s*v|adj|adv|prep|pron|pro|conj|interj|int|art|num|um|phr|aux|modal|vt|vi|pl(?:\.[a-z]+)?|abbr|det)\.?\s+|(?:n|v|a|i|t)\.\s*|(?:n|v|a)(?=\s*[\u4e00-\u9fff&]))+/;

export const cleanZhMeaning = (raw: string): string | null => {
  if (/^\s*[（(]用于疑问/.test(raw)) return null;
  let s = raw
    .replace(/\\([()])/g, '$1')
    .replace(/^\s*(?:[a-zA-Z]+\s*)?\[[^\]]+\]\s*/g, '')
    .replace(/^\s*[^/\u4e00-\u9fff]*\/\s*/g, '')
    .replace(/\bp\.\s*\d+\b/gi, '')
    .replace(/\[[^\]]+\]/g, '');

  for (let i = 0; i < 3; i += 1) {
    s = s.replace(/[（(][^()（）]*[）)]/g, '');
  }

  s = s
    .replace(/^[&\s.:：]+/, '')
    .replace(POS_PREFIX_RE, '')
    .replace(/^[&\s.:：]+/, '')
    .replace(POS_PREFIX_RE, '')
    .replace(/[;；,，]?\s*(?:adj|adv|prep|pron|conj|vt|vi|n|v)\.\s*[\u4e00-\u9fff].*$/i, '')
    .replace(/[a-zA-Z]+\s*\/[^/]+\/.*$/g, '');

  const head = normalizeSpaces(s).split(/[，,；;、（(/。.]|\s+\.\s*/)[0]?.trim() || normalizeSpaces(s);
  let zh = head
    .replace(/^[,，;；、.。:：\s]+|[,，;；、.。:：\s]+$/g, '')
    .replace(/([\u4e00-\u9fff])\s+([\u4e00-\u9fff])/g, '$1$2')
    .replace(/([\u4e00-\u9fff])\s+([\u4e00-\u9fff])/g, '$1$2')
    .trim();

  if (zh.length >= 4 && zh.length % 2 === 0 && zh.slice(0, zh.length / 2) === zh.slice(zh.length / 2)) {
    zh = zh.slice(0, zh.length / 2);
  }

  if (!zh || zh.length > MAX_ZH_LENGTH) return null;
  if (!/[\u4e00-\u9fff]/.test(zh)) return null;
  if (/[`/[\]\\=→.:：&()（）《》⋯…—\t\r\n$]|\.{2,}/.test(zh)) return null;
  if (/[a-z]/.test(zh)) return null;
  if (/[A-Z]{2,}/.test(zh)) return null;
  if (/(?:的复数|的过去式|的过去分词|的比较级|的最高级|的缩写|后面接)/.test(zh)) return null;
  return zh;
};

const normalizePos = (rawPos: unknown): string => {
  if (typeof rawPos !== 'string') return '';
  return rawPos
    .split(/[;,/& ]/)[0]
    .replace(/\./g, '')
    .trim()
    .toLowerCase();
};

const assignLevel = (en: string, isPrimary: boolean): 0 | 1 | 2 | 3 => {
  if (isPrimary) {
    return en.length <= 6 && !en.includes(' ') ? 0 : 1;
  }
  return en.includes(' ') || en.length >= 10 ? 3 : 2;
};

export const buildTsvPayload = (rows: readonly CompiledWordRow[]): string =>
  rows
    .map((row) => [row.en, row.zh, row.level, row.pos, Math.round(row.confidence * 100)].join('\t'))
    .join('\n');

export const sha256Hex = (input: string): string => createHash('sha256').update(input, 'utf8').digest('hex');

export function compileWordPackFromDir(pepWordsDataDir: string): {
  rows: CompiledWordRow[];
  tsv: string;
  sourceTs: string;
  stats: CompileStats;
} {
  const primaryPath = join(pepWordsDataDir, 'primary_school.json');
  const middlePath = join(pepWordsDataDir, 'middle_school.json');
  const primaryEnrichPath = join(pepWordsDataDir, 'enrichment', 'primary_school.enrichment.json');
  const middleEnrichPath = join(pepWordsDataDir, 'enrichment', 'middle_school.enrichment.json');

  const primary = JSON.parse(readFileSync(primaryPath, 'utf8')) as RawPepEntry[];
  const middle = JSON.parse(readFileSync(middlePath, 'utf8')) as RawPepEntry[];
  const primaryEnrich = existsSync(primaryEnrichPath)
    ? (JSON.parse(readFileSync(primaryEnrichPath, 'utf8')) as Record<string, RawEnrichmentEntry>)
    : {};
  const middleEnrich = existsSync(middleEnrichPath)
    ? (JSON.parse(readFileSync(middleEnrichPath, 'utf8')) as Record<string, RawEnrichmentEntry>)
    : {};

  interface WorkingEntry {
    en: string;
    zh: string;
    isPrimary: boolean;
    pos: string;
    confidence: number;
  }

  const deduped = new Map<string, WorkingEntry>();
  let rejected = 0;
  let mergedDuplicates = 0;

  const ingest = (
    items: readonly RawPepEntry[],
    enrich: Record<string, RawEnrichmentEntry>,
    isPrimary: boolean,
  ): void => {
    for (const raw of items) {
      const en = cleanEnWord(String(raw.word ?? ''));
      const zh = cleanZhMeaning(String(raw.meaning ?? ''));
      if (!en || !zh) {
        rejected += 1;
        continue;
      }

      const key = en.toLowerCase();
      const idKey = String(raw.id ?? '').toLowerCase();
      const enrichMeta = enrich[raw.id ?? ''] ?? enrich[idKey] ?? enrich[key] ?? {};
      const pos = normalizePos(enrichMeta.pos || raw.pos);
      const rawConf =
        typeof enrichMeta.confidence === 'number' && Number.isFinite(enrichMeta.confidence)
          ? enrichMeta.confidence
          : pos
            ? 0.85
            : 0.75;
      const confidence = Math.min(1, Math.max(0, Math.round(rawConf * 100) / 100));

      const existing = deduped.get(key);
      if (!existing) {
        deduped.set(key, { en, zh, isPrimary, pos, confidence });
        continue;
      }

      mergedDuplicates += 1;
      const wasPrimary = existing.isPrimary;
      existing.isPrimary = existing.isPrimary || isPrimary;
      if (!existing.pos && pos) {
        existing.pos = pos;
      }
      if (confidence > existing.confidence) {
        existing.confidence = confidence;
      }
      // Keep primary-school meaning when present; only refine within non-primary duplicates
      if (!wasPrimary && zh.length >= 2 && (existing.zh.length < 2 || zh.length < existing.zh.length)) {
        existing.zh = zh;
      }
      if (/^[a-z]/.test(existing.en) && /^[A-Z]/.test(en) && en !== en.toUpperCase()) {
        // Keep lowercase common word over accidental sentence-start capitalization
      } else if (/^[A-Z]/.test(existing.en) && /^[a-z]/.test(en)) {
        existing.en = en;
      }
    }
  };

  ingest(primary, primaryEnrich, true);
  ingest(middle, middleEnrich, false);

  const sortedKeys = Array.from(deduped.keys()).sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
  const levelCounts: Record<0 | 1 | 2 | 3, number> = { 0: 0, 1: 0, 2: 0, 3: 0 };

  const rows: CompiledWordRow[] = sortedKeys.map((key) => {
    const item = deduped.get(key)!;
    const level = assignLevel(item.en, item.isPrimary);
    levelCounts[level] += 1;
    return {
      en: item.en,
      zh: item.zh,
      level,
      pos: item.pos,
      confidence: item.confidence,
    };
  });

  const tsv = buildTsvPayload(rows);
  if (/[`\\$]|\$\{|\r/.test(tsv) || /brain\s*rush/i.test(tsv)) {
    throw new Error('Compiled TSV payload contains forbidden template literal characters or brand strings');
  }

  const sha256 = sha256Hex(tsv);

  const sourceTs = `// Generated by \`npm run build:words\` (scripts/build-word-pack.ts) from PEP Words canonical data.
// Do not edit manually.
import { Difficulty } from '../../types';

export interface WordPackEntry {
  readonly en: string;
  readonly zh: string;
  readonly level: Difficulty;
  readonly pos: string;
  readonly confidence: number;
}

export const WORD_PACK_SOURCE = 'pep-words' as const;
export const WORD_PACK_COUNT = ${rows.length};
export const WORD_PACK_SHA256 = '${sha256}';

// Compact single-SOT payload: en\\tzh\\tlevel(0-3)\\tpos\\tconfidencePct(0-100)
export const WORD_PACK_TSV = \`${tsv}\`;

const LEVEL_BY_CODE = [
  Difficulty.EASY,
  Difficulty.NORMAL,
  Difficulty.HARD,
  Difficulty.DEVIL,
] as const;

let cachedEntries: readonly WordPackEntry[] | null = null;

export function getWordPack(): readonly WordPackEntry[] {
  if (cachedEntries) return cachedEntries;
  const lines = WORD_PACK_TSV.split('\\n');
  const out: WordPackEntry[] = new Array(lines.length);
  for (let i = 0; i < lines.length; i += 1) {
    const parts = lines[i].split('\\t');
    const levelCode = Number(parts[2]);
    out[i] = {
      en: parts[0],
      zh: parts[1],
      level: LEVEL_BY_CODE[levelCode] ?? Difficulty.NORMAL,
      pos: parts[3] || '',
      confidence: (Number(parts[4]) || 85) / 100,
    };
  }
  cachedEntries = out;
  return out;
}
`;

  return {
    rows,
    tsv,
    sourceTs,
    stats: {
      primaryRaw: primary.length,
      middleRaw: middle.length,
      rejected,
      mergedDuplicates,
      finalCount: rows.length,
      levelCounts,
      sha256,
    },
  };
}

export function verifyCommittedWordPack(repoRoot: string): { count: number; sha256: string } {
  const artifactPath = join(repoRoot, OUTPUT_FILE_REL);
  if (!existsSync(artifactPath)) {
    throw new Error(`Missing committed word pack artifact at ${OUTPUT_FILE_REL}`);
  }
  const source = readFileSync(artifactPath, 'utf8');
  const countMatch = source.match(/export const WORD_PACK_COUNT = (\d+);/);
  const hashMatch = source.match(/export const WORD_PACK_SHA256 = '([a-f0-9]{64})';/);
  const tsvMatch = source.match(/export const WORD_PACK_TSV = `([\s\S]*?)`;/);

  if (!countMatch || !hashMatch || !tsvMatch) {
    throw new Error(`Malformed ${OUTPUT_FILE_REL}: missing count, sha256, or TSV payload`);
  }

  const declaredCount = Number(countMatch[1]);
  const declaredHash = hashMatch[1];
  const tsv = tsvMatch[1];
  const actualHash = sha256Hex(tsv);
  if (actualHash !== declaredHash) {
    throw new Error(`${OUTPUT_FILE_REL} SHA-256 mismatch: expected ${declaredHash}, got ${actualHash}`);
  }

  const lines = tsv.split('\n');
  if (lines.length !== declaredCount) {
    throw new Error(`${OUTPUT_FILE_REL} count mismatch: expected ${declaredCount}, got ${lines.length}`);
  }

  const seenEn = new Set<string>();
  for (let i = 0; i < lines.length; i += 1) {
    const parts = lines[i].split('\t');
    if (parts.length !== 5) {
      throw new Error(`${OUTPUT_FILE_REL} line ${i + 1} has ${parts.length} columns (expected 5)`);
    }
    const [en, zh, lvlStr, , confStr] = parts;
    if (!en || !zh) {
      throw new Error(`${OUTPUT_FILE_REL} line ${i + 1} has empty en or zh`);
    }
    const key = en.toLowerCase();
    if (seenEn.has(key)) {
      throw new Error(`${OUTPUT_FILE_REL} has duplicate English key: ${key}`);
    }
    seenEn.add(key);

    const lvl = Number(lvlStr);
    if (!Number.isInteger(lvl) || lvl < 0 || lvl > 3) {
      throw new Error(`${OUTPUT_FILE_REL} line ${i + 1} has invalid level: ${lvlStr}`);
    }
    const conf = Number(confStr);
    if (!Number.isFinite(conf) || conf < 0 || conf > 100) {
      throw new Error(`${OUTPUT_FILE_REL} line ${i + 1} has invalid confidence: ${confStr}`);
    }
  }

  return { count: declaredCount, sha256: declaredHash };
}

function parseFlagValue(args: readonly string[], flag: string): string | undefined {
  const eq = args.find((a) => a.startsWith(`${flag}=`));
  if (eq) return eq.slice(flag.length + 1);
  const idx = args.indexOf(flag);
  if (idx >= 0 && idx + 1 < args.length) return args[idx + 1];
  return undefined;
}

function main(): void {
  const scriptDir = dirname(fileURLToPath(import.meta.url));
  const repoRoot = resolve(scriptDir, '..');
  const args = process.argv.slice(2);
  const checkOnly = args.includes('--check');
  const pepDir =
    parseFlagValue(args, '--pep-words-dir') ||
    process.env.PEP_WORDS_DATA_DIR ||
    DEFAULT_PEP_WORDS_DIR;

  const hasPepSource =
    existsSync(join(pepDir, 'primary_school.json')) &&
    existsSync(join(pepDir, 'middle_school.json'));

  if (!hasPepSource) {
    const verified = verifyCommittedWordPack(repoRoot);
    console.log(
      `pep-words source absent at ${pepDir} (CI/offline mode); verified committed ${OUTPUT_FILE_REL} (${verified.count} words, sha256=${verified.sha256.slice(0, 12)})`,
    );
    return;
  }

  const { sourceTs, stats } = compileWordPackFromDir(pepDir);
  const outPath = join(repoRoot, OUTPUT_FILE_REL);

  if (checkOnly) {
    if (!existsSync(outPath)) {
      throw new Error(`Missing ${OUTPUT_FILE_REL}; run npm run build:words`);
    }
    const existing = readFileSync(outPath, 'utf8');
    if (existing !== sourceTs) {
      throw new Error(`${OUTPUT_FILE_REL} is out of date with ${pepDir}; run npm run build:words`);
    }
    console.log(
      `word pack up to date: ${stats.finalCount} unique words (merged ${stats.mergedDuplicates} duplicates, sha256=${stats.sha256.slice(0, 12)})`,
    );
    return;
  }

  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, sourceTs, 'utf8');
  const bytes = Buffer.byteLength(sourceTs, 'utf8');
  console.log(
    `compiled ${OUTPUT_FILE_REL} (${(bytes / 1024).toFixed(1)} KB, ${bytes} B): ` +
      `${stats.finalCount} unique words from ${stats.primaryRaw}+${stats.middleRaw} raw rows ` +
      `(merged ${stats.mergedDuplicates} duplicates, dropped ${stats.rejected} noisy/incomplete rows; ` +
      `levels E:${stats.levelCounts[0]}/N:${stats.levelCounts[1]}/H:${stats.levelCounts[2]}/D:${stats.levelCounts[3]}, ` +
      `sha256=${stats.sha256.slice(0, 12)})`,
  );
}

const isEntryPoint = (() => {
  if (!process.argv[1]) return false;
  try {
    return realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url));
  } catch {
    return resolve(process.argv[1]) === resolve(fileURLToPath(import.meta.url));
  }
})();

if (isEntryPoint) {
  main();
}
