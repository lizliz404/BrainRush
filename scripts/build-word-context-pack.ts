import { createHash } from 'node:crypto';
import { spawn } from 'node:child_process';
import { createReadStream, existsSync, mkdirSync, readFileSync, realpathSync, renameSync, statSync, writeFileSync } from 'node:fs';
import { createInterface } from 'node:readline';
import { homedir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { pipeline } from 'node:stream/promises';
import { gzipSync } from 'node:zlib';
import {
  cleanEnWord,
  compileWordPackFromDir,
  DEFAULT_PEP_WORDS_DIR,
} from './build-word-pack';
import {
  CEFR_ORDER,
  computeArtifactChecksum,
  assessChineseSentence,
  assessEnglishSentence,
  findTargetMatch,
  generateTargetVariants,
  normalizeSentenceText,
  normalizeTargetKey,
  parseCsvLine,
  QUALITY_FLAGS,
  SCRIPT_STATUS_VOCABULARY,
  TARGET_MATCH_VOCABULARY,
  scoreCandidate,
  sha256Text,
  tokenizeEnglish,
  type CefrLevel,
  type QualityFlag,
  type ScriptStatus,
  type TargetMatch,
} from './word-context-text';
import {
  assembleStrictWordContextArtifact,
  createStrictReviewEvidence,
  evaluateStrictWordContexts,
  makeStrictValidationReport,
  parseCefrVocabularyProfiles,
  STRICT_TARGET_ENTRY_COUNT,
  STRICT_WORD_CONTEXT_OUTPUT_REL,
  STRICT_WORD_CONTEXT_REVIEW_REL,
  STRICT_WORD_CONTEXT_VALIDATION_REL,
} from './word-context-strict';

export const WORD_CONTEXT_FORMAT = 'brainrush-word-context-pilot/v1';
export const WORD_CONTEXT_GENERATOR_VERSION = 1;
export const WORD_CONTEXT_OUTPUT_REL = 'src/data/word-context-pilot.generated.json';
export const WORD_CONTEXT_REVIEW_SAMPLE_REL = 'docs/evidence/word-context-pilot-review-sample.json';
export const WORD_CONTEXT_VALIDATION_REL = 'docs/evidence/word-context-pilot-validation.json';
export const DEFAULT_TARGET_ENTRY_COUNT = 500;
export const DEFAULT_MAX_SENTENCES_PER_ENTRY = 2;
export const CANDIDATE_POOL_CAP = 200;

const TATOEBA_CACHE_DIR = 'tatoeba-2026-12-05';
const CEFRJ_CACHE_DIR = 'cefrj-d4e45b75';
const TATOEBA_LINKS_FILE = 'eng-cmn_links.tsv.bz2';
const TATOEBA_ENG_FILE = 'eng_sentences_detailed.tsv.bz2';
const TATOEBA_CMN_FILE = 'cmn_sentences_detailed.tsv.bz2';
const CEFRJ_FILE = 'cefrj-vocabulary-profile-1.5.csv';

const INPUT_DOWNLOADS = {
  tatoebaLinks: 'https://downloads.tatoeba.org/exports/per_language/eng/eng-cmn_links.tsv.bz2',
  tatoebaEng: 'https://downloads.tatoeba.org/exports/per_language/eng/eng_sentences_detailed.tsv.bz2',
  tatoebaCmn: 'https://downloads.tatoeba.org/exports/per_language/cmn/cmn_sentences_detailed.tsv.bz2',
  cefrj:
    'https://raw.githubusercontent.com/openlanguageprofiles/olp-en-cefrj/d4e45b75b38f27b30dfc5c44d8c571aec7e7092f/cefrj-vocabulary-profile-1.5.csv',
} as const;

export const REVIEW_STATE_VOCABULARY = ['unreviewed'] as const;
export const SCHOOL_VOCABULARY = ['primary', 'middle', 'both'] as const;

export const ENTRY_FIELDS = [
  'id',
  'pepIds',
  'en',
  'zh',
  'schoolIndex',
  'pepLevel',
  'pos',
  'cefr',
  'coverageCount',
  'rank',
] as const;

export const SENTENCE_FIELDS = [
  'entryIndex',
  'engSentenceId',
  'cmnSentenceId',
  'en',
  'zh',
  'zhOriginal',
  'scriptStatusIndex',
  'targetStart',
  'targetEnd',
  'targetSurface',
  'targetMatchIndex',
  'qualityScore',
  'qualityFlagIndexes',
  'reviewStateIndex',
  'engUserIndex',
  'cmnUserIndex',
] as const;

type School = (typeof SCHOOL_VOCABULARY)[number];

interface PepEntryMeta {
  key: string;
  id: string;
  pepIds: string[];
  en: string;
  zh: string;
  school: School;
  pepLevel: number;
  pos: string;
  cefr: CefrLevel | null;
  isPhrase: boolean;
}

interface TatoebaSentence {
  id: number;
  lang: string;
  text: string;
  user: string;
}

interface CandidateSentence {
  entryKey: string;
  engId: number;
  cmnId: number;
  en: string;
  zh: string;
  zhOriginal: string | null;
  scriptStatus: ScriptStatus;
  target: TargetMatch;
  qualityScore: number;
  flags: QualityFlag[];
  engUser: string;
  cmnUser: string;
  tokenCount: number;
}

interface EntryCandidateState {
  coverageKeys: Set<string>;
  pool: CandidateSentence[];
}

interface SourceFileInfo {
  file: string;
  sha256: string;
  bytes: number;
}

interface PipelineStats {
  linkRows: number;
  missingEnglishRows: number;
  missingChineseRows: number;
  duplicateEnglishSentences: number;
  blankRows: number;
  rejectionReasons: Record<string, number>;
  usableUniqueEnglishSentences: number;
  sentencesWithAnyPepMatch: number;
  candidateMatches: number;
  entriesWithCoverage: number;
  singleWordEntries: number;
  phraseEntries: number;
  singleWordEntriesWithCoverage: number;
  phraseEntriesWithCoverage: number;
  scriptStatusCounts: Record<ScriptStatus, number>;
  traditionalCharactersDetected: number;
  simplifiedCharactersDetected: number;
  traditionalConversionChangedRows: number;
}

interface AssembleOptions {
  entries: PepEntryMeta[];
  states: Map<string, EntryCandidateState>;
  stats: PipelineStats;
  sourceFiles: {
    pep: SourceFileInfo[];
    tatoeba: SourceFileInfo[];
    cefrj: SourceFileInfo[];
  };
  targetEntryCount: number;
  maxSentencesPerEntry: number;
  artifactId: string;
}

interface BuildOptions {
  repoRoot: string;
  pepWordsDir: string;
  cacheRoot: string;
  targetEntryCount: number;
  maxSentencesPerEntry: number;
}

interface BuildResult {
  artifact: Record<string, unknown>;
  artifactJson: string;
  reviewSampleJson: string;
  validationReportJson: string;
  strictArtifact: Record<string, unknown>;
  strictArtifactJson: string;
  strictReviewJson: string;
  strictValidationReportJson: string;
  strictSizes: {
    rawBytes: number;
    gzipBytes: number;
  };
  stats: PipelineStats;
  sizes: {
    rawBytes: number;
    gzipBytes: number;
  };
  projections: Record<string, { entries: number; sentences: number; rawBytes: number; gzipBytes: number }>;
}

const compareCandidates = (a: CandidateSentence, b: CandidateSentence): number => {
  if (a.qualityScore !== b.qualityScore) return b.qualityScore - a.qualityScore;
  if (a.tokenCount !== b.tokenCount) {
    const distA = Math.abs(9 - a.tokenCount);
    const distB = Math.abs(9 - b.tokenCount);
    if (distA !== distB) return distA - distB;
  }
  if (a.engId !== b.engId) return a.engId - b.engId;
  return a.cmnId - b.cmnId;
};

function insertCandidate(pool: CandidateSentence[], candidate: CandidateSentence, cap = CANDIDATE_POOL_CAP): void {
  let lo = 0;
  let hi = pool.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (compareCandidates(candidate, pool[mid]) < 0) hi = mid;
    else lo = mid + 1;
  }
  if (lo >= cap) return;
  pool.splice(lo, 0, candidate);
  if (pool.length > cap) pool.length = cap;
}

export function parseCefrVocabulary(csvText: string): Map<string, CefrLevel> {
  const result = new Map<string, CefrLevel>();
  const lines = csvText.split(/\r?\n/);
  for (const line of lines.slice(1)) {
    if (!line.trim()) continue;
    const columns = parseCsvLine(line);
    const headword = columns[0]?.trim();
    const cefr = columns[2]?.trim() as CefrLevel | undefined;
    if (!headword || !cefr || !CEFR_ORDER.includes(cefr)) continue;
    for (const variant of headword.split('/')) {
      const key = normalizeTargetKey(variant.trim());
      if (!key) continue;
      const existing = result.get(key);
      if (!existing || CEFR_ORDER.indexOf(cefr) < CEFR_ORDER.indexOf(existing)) result.set(key, cefr);
    }
  }
  return result;
}

async function hashFile(path: string): Promise<SourceFileInfo> {
  const hash = createHash('sha256');
  await pipeline(createReadStream(path), hash);
  return { file: path.split('/').slice(-2).join('/'), sha256: hash.digest('hex'), bytes: statSync(path).size };
}

async function* iterateBzip2Lines(path: string): AsyncGenerator<string> {
  const child = spawn('bzip2', ['-dc', path], { stdio: ['ignore', 'pipe', 'pipe'] });
  let stderr = '';
  child.stderr.setEncoding('utf8');
  child.stderr.on('data', (chunk) => {
    stderr += chunk;
  });
  const closePromise = new Promise<number>((resolvePromise, rejectPromise) => {
    child.on('error', rejectPromise);
    child.on('close', (code) => resolvePromise(code ?? 1));
  });
  const lines = createInterface({ input: child.stdout, crlfDelay: Infinity });
  try {
    for await (const line of lines) yield line;
  } finally {
    lines.close();
  }
  const code = await closePromise;
  if (code !== 0) throw new Error(`bzip2 failed for ${path}: ${stderr.trim()}`);
}

function parseDetailedSentenceLine(line: string): TatoebaSentence | null {
  const parts = line.split('\t');
  if (parts.length < 6) return null;
  const id = Number(parts[0]);
  if (!Number.isSafeInteger(id)) return null;
  return {
    id,
    lang: parts[1],
    text: parts[2],
    user: parts[3] === '\\N' ? '' : parts[3],
  };
}

async function downloadIfMissing(url: string, path: string): Promise<void> {
  if (existsSync(path) && statSync(path).size > 0) return;
  mkdirSync(dirname(path), { recursive: true });
  const response = await fetch(url, { redirect: 'follow' });
  if (!response.ok || !response.body) {
    throw new Error(`Download failed for ${url}: HTTP ${response.status}`);
  }
  const bytes = Buffer.from(await response.arrayBuffer());
  const temporaryPath = `${path}.tmp-${process.pid}`;
  writeFileSync(temporaryPath, bytes);
  renameSync(temporaryPath, path);
}

function parseFlagValue(args: readonly string[], flag: string): string | undefined {
  const eq = args.find((arg) => arg.startsWith(`${flag}=`));
  if (eq) return eq.slice(flag.length + 1);
  const index = args.indexOf(flag);
  if (index >= 0 && index + 1 < args.length) return args[index + 1];
  return undefined;
}

function parsePositiveInt(value: string | undefined, fallback: number): number {
  if (!value) return fallback;
  const parsed = Number(value);
  if (!Number.isSafeInteger(parsed) || parsed <= 0) throw new Error(`Expected positive integer, got ${value}`);
  return parsed;
}

function stableEntryId(en: string): string {
  return `pep-${sha256Text(normalizeTargetKey(en)).slice(0, 12)}`;
}

function loadPepEntries(pepWordsDir: string): { entries: PepEntryMeta[]; sourceFiles: SourceFileInfo[] } {
  const compiled = compileWordPackFromDir(pepWordsDir);
  const sourceFiles: SourceFileInfo[] = [];
  const idSets = new Map<string, Set<string>>();
  const schoolSets = new Map<string, Set<'primary' | 'middle'>>();

  const ingestSchool = (fileName: 'primary_school.json' | 'middle_school.json', school: 'primary' | 'middle'): void => {
    const path = join(pepWordsDir, fileName);
    const rawText = readFileSync(path, 'utf8');
    sourceFiles.push({ file: `pep-words/${fileName}`, sha256: sha256Text(rawText), bytes: Buffer.byteLength(rawText, 'utf8') });
    const rows = JSON.parse(rawText) as Array<{ id?: string; word?: string }>;
    for (const row of rows) {
      const cleaned = cleanEnWord(String(row.word ?? ''));
      if (!cleaned) continue;
      const key = cleaned.toLowerCase();
      if (!idSets.has(key)) idSets.set(key, new Set());
      if (!schoolSets.has(key)) schoolSets.set(key, new Set());
      const id = String(row.id ?? '').trim();
      if (id) idSets.get(key)!.add(id);
      schoolSets.get(key)!.add(school);
    }
  };

  ingestSchool('primary_school.json', 'primary');
  ingestSchool('middle_school.json', 'middle');

  const entries = compiled.rows.map((row) => {
    const key = row.en.toLowerCase();
    const schools = schoolSets.get(key) ?? new Set<'primary' | 'middle'>();
    const school: School = schools.size > 1 ? 'both' : schools.has('primary') ? 'primary' : 'middle';
    return {
      key,
      id: stableEntryId(row.en),
      pepIds: Array.from(idSets.get(key) ?? []).sort(),
      en: row.en,
      zh: row.zh,
      school,
      pepLevel: row.level,
      pos: row.pos,
      cefr: null,
      isPhrase: row.en.includes(' '),
    };
  });

  return { entries, sourceFiles };
}

function applyCefrLevels(entries: PepEntryMeta[], cefr: Map<string, CefrLevel>): void {
  for (const entry of entries) {
    entry.cefr = cefr.get(normalizeTargetKey(entry.en)) ?? null;
  }
}

function buildVariantIndex(entries: readonly PepEntryMeta[]): Map<string, Set<number>> {
  const index = new Map<string, Set<number>>();
  entries.forEach((entry, entryIndex) => {
    for (const variant of generateTargetVariants(entry.en)) {
      const firstToken = tokenizeEnglish(variant)[0]?.normalized;
      if (!firstToken) continue;
      if (!index.has(firstToken)) index.set(firstToken, new Set());
      index.get(firstToken)!.add(entryIndex);
    }
  });
  return index;
}

function incrementReason(stats: PipelineStats, reasons: readonly string[]): void {
  for (const reason of reasons) {
    stats.rejectionReasons[reason] = (stats.rejectionReasons[reason] ?? 0) + 1;
  }
}

function emptyPipelineStats(): PipelineStats {
  return {
    linkRows: 0,
    missingEnglishRows: 0,
    missingChineseRows: 0,
    duplicateEnglishSentences: 0,
    blankRows: 0,
    rejectionReasons: {},
    usableUniqueEnglishSentences: 0,
    sentencesWithAnyPepMatch: 0,
    candidateMatches: 0,
    entriesWithCoverage: 0,
    singleWordEntries: 0,
    phraseEntries: 0,
    singleWordEntriesWithCoverage: 0,
    phraseEntriesWithCoverage: 0,
    scriptStatusCounts: { simplified: 0, traditional: 0, mixed: 0 },
    traditionalCharactersDetected: 0,
    simplifiedCharactersDetected: 0,
    traditionalConversionChangedRows: 0,
  };
}

async function collectTatoebaCandidates(
  entries: readonly PepEntryMeta[],
  paths: { links: string; eng: string; cmn: string },
  cefr: ReadonlyMap<string, CefrLevel>,
): Promise<{ states: Map<string, EntryCandidateState>; stats: PipelineStats }> {
  const stats = emptyPipelineStats();
  const links: Array<[number, number]> = [];
  const engNeeded = new Set<number>();
  const cmnNeeded = new Set<number>();

  for await (const line of iterateBzip2Lines(paths.links)) {
    const [a, b] = line.split('\t');
    const engId = Number(a);
    const cmnId = Number(b);
    if (!Number.isSafeInteger(engId) || !Number.isSafeInteger(cmnId)) continue;
    links.push([engId, cmnId]);
    engNeeded.add(engId);
    cmnNeeded.add(cmnId);
  }
  stats.linkRows = links.length;

  const cmnRows = new Map<number, TatoebaSentence>();
  for await (const line of iterateBzip2Lines(paths.cmn)) {
    const row = parseDetailedSentenceLine(line);
    if (row && cmnNeeded.has(row.id)) cmnRows.set(row.id, row);
  }

  const engRows = new Map<number, TatoebaSentence>();
  for await (const line of iterateBzip2Lines(paths.eng)) {
    const row = parseDetailedSentenceLine(line);
    if (row && engNeeded.has(row.id)) engRows.set(row.id, row);
  }

  const variantIndex = buildVariantIndex(entries);
  const states = new Map<string, EntryCandidateState>();
  for (const entry of entries) {
    states.set(entry.key, { coverageKeys: new Set(), pool: [] });
    if (entry.isPhrase) stats.phraseEntries += 1;
    else stats.singleWordEntries += 1;
  }

  const seenEnglish = new Set<string>();

  for (const [engId, cmnId] of links) {
    const engRow = engRows.get(engId);
    const cmnRow = cmnRows.get(cmnId);
    if (!engRow) {
      stats.missingEnglishRows += 1;
      continue;
    }
    if (!cmnRow) {
      stats.missingChineseRows += 1;
      continue;
    }

    const rawEn = normalizeSentenceText(engRow.text);
    if (!rawEn || !normalizeSentenceText(cmnRow.text)) {
      stats.blankRows += 1;
      continue;
    }

    const chinese = assessChineseSentence(cmnRow.text);
    if (!chinese.accepted) {
      incrementReason(stats, chinese.rejectionReasons);
      continue;
    }
    stats.scriptStatusCounts[chinese.scriptStatus] += 1;
    stats.traditionalCharactersDetected += chinese.traditionalCharCount;
    stats.simplifiedCharactersDetected += chinese.simplifiedCharCount;
    if (chinese.zhOriginal) stats.traditionalConversionChangedRows += 1;

    const enKey = rawEn.toLowerCase();
    if (seenEnglish.has(enKey)) {
      stats.duplicateEnglishSentences += 1;
      continue;
    }
    seenEnglish.add(enKey);

    const english = assessEnglishSentence(rawEn);
    if (!english.accepted) {
      incrementReason(stats, english.rejectionReasons);
      continue;
    }
    stats.usableUniqueEnglishSentences += 1;

    const tokens = tokenizeEnglish(rawEn);
    const entryIndexes = new Set<number>();
    for (const token of tokens) {
      for (const index of variantIndex.get(token.normalized) ?? []) entryIndexes.add(index);
    }
    if (entryIndexes.size === 0) continue;

    let matchedInSentence = 0;
    for (const entryIndex of entryIndexes) {
      const entry = entries[entryIndex];
      const target = findTargetMatch(entry.en, tokens);
      if (!target) continue;
      const scored = scoreCandidate(entry, target, tokens, english, chinese, cefr);
      const surface = rawEn.slice(target.start, target.end);
      const candidate: CandidateSentence = {
        entryKey: entry.key,
        engId,
        cmnId,
        en: rawEn,
        zh: chinese.zh,
        zhOriginal: chinese.zhOriginal,
        scriptStatus: chinese.scriptStatus,
        target: { ...target, surface },
        qualityScore: scored.score,
        flags: scored.flags,
        engUser: engRow.user,
        cmnUser: cmnRow.user,
        tokenCount: english.tokenCount,
      };
      const state = states.get(entry.key)!;
      state.coverageKeys.add(enKey);
      insertCandidate(state.pool, candidate);
      stats.candidateMatches += 1;
      matchedInSentence += 1;
    }
    if (matchedInSentence > 0) stats.sentencesWithAnyPepMatch += 1;
  }

  for (const entry of entries) {
    const state = states.get(entry.key)!;
    if (state.coverageKeys.size === 0) continue;
    stats.entriesWithCoverage += 1;
    if (entry.isPhrase) stats.phraseEntriesWithCoverage += 1;
    else stats.singleWordEntriesWithCoverage += 1;
  }

  return { states, stats };
}

const cefrRank = (cefr: CefrLevel | null): number => (cefr ? CEFR_ORDER.indexOf(cefr) : CEFR_ORDER.length);
const schoolRank = (school: School): number => (school === 'middle' ? 1 : 0);

function compareEntryValue(a: PepEntryMeta & { coverageCount: number }, b: PepEntryMeta & { coverageCount: number }): number {
  const keysA = [schoolRank(a.school), cefrRank(a.cefr), a.pepLevel, a.isPhrase ? 1 : 0];
  const keysB = [schoolRank(b.school), cefrRank(b.cefr), b.pepLevel, b.isPhrase ? 1 : 0];
  for (let i = 0; i < keysA.length; i += 1) {
    if (keysA[i] !== keysB[i]) return keysA[i] - keysB[i];
  }
  if (a.coverageCount !== b.coverageCount) return b.coverageCount - a.coverageCount;
  return a.key < b.key ? -1 : a.key > b.key ? 1 : 0;
}

function internValue(values: string[], map: Map<string, number>, value: string): number {
  const existing = map.get(value);
  if (existing !== undefined) return existing;
  const index = values.length;
  values.push(value);
  map.set(value, index);
  return index;
}

const candidatePairKey = (candidate: CandidateSentence): string => `${candidate.engId}:${candidate.cmnId}`;

function allocateSentencesWithGlobalDedup(
  selectedEntries: Array<PepEntryMeta & { coverageCount: number }>,
  states: Map<string, EntryCandidateState>,
  maxSentencesPerEntry: number,
): Map<string, CandidateSentence[]> {
  const chosenByEntry = new Map<string, CandidateSentence[]>();
  const usedPairs = new Set<string>();
  const scarcityOrder = selectedEntries
    .map((entry, rankIndex) => ({ entry, rankIndex }))
    .sort((a, b) => {
      if (a.entry.coverageCount !== b.entry.coverageCount) return a.entry.coverageCount - b.entry.coverageCount;
      return a.rankIndex - b.rankIndex;
    });

  for (let round = 0; round < maxSentencesPerEntry; round += 1) {
    for (const { entry } of scarcityOrder) {
      const chosen = chosenByEntry.get(entry.key) ?? [];
      if (chosen.length >= maxSentencesPerEntry || chosen.length > round) continue;
      const pool = states.get(entry.key)?.pool ?? [];
      const candidate = pool.find((item) => !usedPairs.has(candidatePairKey(item)));
      if (!candidate) continue;
      chosen.push(candidate);
      chosenByEntry.set(entry.key, chosen);
      usedPairs.add(candidatePairKey(candidate));
    }
  }

  // Every selected entry should retain one context row even in a pathological overlap case.
  // Rows after the first are simply omitted rather than duplicated across entries.
  for (const { entry } of scarcityOrder) {
    if (chosenByEntry.get(entry.key)?.length) continue;
    const fallback = states.get(entry.key)?.pool[0];
    if (!fallback) continue;
    const flagged: CandidateSentence = {
      ...fallback,
      flags: Array.from(new Set([...fallback.flags, 'shared-sentence'])),
    };
    chosenByEntry.set(entry.key, [flagged]);
  }

  return chosenByEntry;
}

export function assembleWordContextArtifact(options: AssembleOptions): Record<string, unknown> {
  const valuedEntries = options.entries
    .map((entry) => ({ ...entry, coverageCount: options.states.get(entry.key)?.coverageKeys.size ?? 0 }))
    .filter((entry) => entry.coverageCount > 0)
    .sort(compareEntryValue);

  let selectedEntries: typeof valuedEntries;
  if (options.targetEntryCount >= valuedEntries.length) {
    selectedEntries = valuedEntries;
  } else {
    const phraseTarget = Math.round(options.targetEntryCount * 0.1);
    const phraseEntries = valuedEntries.filter((entry) => entry.isPhrase);
    const singleEntries = valuedEntries.filter((entry) => !entry.isPhrase);
    const selectedPhraseCount = Math.min(phraseTarget, phraseEntries.length);
    selectedEntries = [
      ...singleEntries.slice(0, options.targetEntryCount - selectedPhraseCount),
      ...phraseEntries.slice(0, selectedPhraseCount),
    ];
  }

  const users: string[] = [];
  const userIndexes = new Map<string, number>();
  const flagIndexes = new Map<string, number>(QUALITY_FLAGS.map((flag, index) => [flag, index]));
  const artifactEntries: unknown[][] = [];
  const artifactSentences: unknown[][] = [];
  const chosenSentences = allocateSentencesWithGlobalDedup(selectedEntries, options.states, options.maxSentencesPerEntry);

  selectedEntries.forEach((entry, entryIndex) => {
    artifactEntries.push([
      entry.id,
      entry.pepIds.join('|'),
      entry.en,
      entry.zh,
      SCHOOL_VOCABULARY.indexOf(entry.school),
      entry.pepLevel,
      entry.pos,
      entry.cefr,
      entry.coverageCount,
      entryIndex + 1,
    ]);

    const selectedSentences = chosenSentences.get(entry.key) ?? [];
    for (const sentence of selectedSentences) {
      artifactSentences.push([
        entryIndex,
        sentence.engId,
        sentence.cmnId,
        sentence.en,
        sentence.zh,
        sentence.zhOriginal,
        SCRIPT_STATUS_VOCABULARY.indexOf(sentence.scriptStatus),
        sentence.target.start,
        sentence.target.end,
        sentence.target.surface,
        TARGET_MATCH_VOCABULARY.indexOf(sentence.target.matchType),
        sentence.qualityScore,
        sentence.flags.map((flag) => flagIndexes.get(flag)).filter((index) => index !== undefined),
        0,
        internValue(users, userIndexes, sentence.engUser),
        internValue(users, userIndexes, sentence.cmnUser),
      ]);
    }
  });

  const totalSelectedSentences = artifactSentences.length;
  const pairCounts = new Map<string, number>();
  const entriesWithSentences = new Set<number>();
  for (const row of artifactSentences) {
    const key = `${row[1]}:${row[2]}`;
    pairCounts.set(key, (pairCounts.get(key) ?? 0) + 1);
    entriesWithSentences.add(row[0] as number);
  }
  const uniqueTatoebaPairs = pairCounts.size;
  const sharedSentenceRows = totalSelectedSentences - uniqueTatoebaPairs;
  const entriesWithoutSentences = selectedEntries.length - entriesWithSentences.size;
  const selectedPhraseEntries = selectedEntries.filter((entry) => entry.isPhrase).length;
  const selectedSingleWordEntries = selectedEntries.length - selectedPhraseEntries;
  const baseArtifact: Record<string, unknown> = {
    format: WORD_CONTEXT_FORMAT,
    artifactId: options.artifactId,
    generator: {
      name: 'scripts/build-word-context-pack.ts',
      version: WORD_CONTEXT_GENERATOR_VERSION,
      chineseNormalization: {
        library: 'opencc-js',
        version: '1.4.2',
        scope: 'build-time only',
      },
    },
    revision: `tatoeba-${options.sourceFiles.tatoeba.find((file) => file.file.endsWith(TATOEBA_LINKS_FILE))?.sha256.slice(0, 12)}-cefrj-${options.sourceFiles.cefrj[0]?.sha256.slice(0, 12)}`,
    selection: {
      targetEntryCount: options.targetEntryCount,
      selectedEntryCount: selectedEntries.length,
      maxSentencesPerEntry: options.maxSentencesPerEntry,
      ordering:
        'pilot lane allocation: 90% single-word entries and 10% phrase entries when subsetting; within each lane: school primary/both first, CEFR A1→C2 then unknown, existing PEP pack level, single words before phrases, coverage count descending, deterministic lexical tie-break; full projections include all covered entries',
      candidatePoolCapPerEntry: CANDIDATE_POOL_CAP,
    },
    sources: [
      {
        id: 'pep-words',
        role: 'target curriculum entries',
        license: 'project curriculum source; no third-party license claimed',
        files: options.sourceFiles.pep,
      },
      {
        id: 'tatoeba-eng-cmn',
        role: 'English-Chinese sentence pairs',
        license: 'CC BY 2.0 FR',
        licenseUrl: 'https://creativecommons.org/licenses/by/2.0/fr/',
        attribution: 'Tatoeba Project sentence pairs (https://tatoeba.org), English and Mandarin Chinese contributor sentences',
        weeklyExportUrls: [INPUT_DOWNLOADS.tatoebaLinks, INPUT_DOWNLOADS.tatoebaEng, INPUT_DOWNLOADS.tatoebaCmn],
        files: options.sourceFiles.tatoeba,
      },
      {
        id: 'cefrj-vocabulary-profile-1.5',
        role: 'CEFR level ordering metadata',
        license: 'Research and commercial use permitted with citation; copyright Tono Laboratory at TUFS',
        citation:
          'The CEFR-J Wordlist Version 1.5. Compiled by Yukio Tono, Tokyo University of Foreign Studies. Retrieved from http://www.cefr-j.org/download.html.',
        sourceUrl: INPUT_DOWNLOADS.cefrj,
        files: options.sourceFiles.cefrj,
      },
    ],
    requiredNotices: [
      'Tatoeba sentence data is used under CC BY 2.0 FR. Attribution to the Tatoeba Project and the license notice must remain visible wherever this artifact or derivative cloze questions are distributed.',
      'CEFR-J vocabulary metadata requires citation of The CEFR-J Wordlist Version 1.5, compiled by Yukio Tono, Tokyo University of Foreign Studies.',
      'Chinese sentences were normalized from Traditional to Simplified Chinese at build time with opencc-js; conversion is heuristic and review flags are not manual approval.',
    ],
    vocabularies: {
      schools: SCHOOL_VOCABULARY,
      scriptStatuses: SCRIPT_STATUS_VOCABULARY,
      targetMatches: TARGET_MATCH_VOCABULARY,
      reviewStates: REVIEW_STATE_VOCABULARY,
      qualityFlags: QUALITY_FLAGS,
    },
    stats: {
      ...options.stats,
      artifactEntryCount: selectedEntries.length,
      artifactSentenceCount: totalSelectedSentences,
      selectedSingleWordEntries,
      selectedPhraseEntries,
      uniqueTatoebaPairs,
      sharedSentenceRows,
      entriesWithoutSentences,
    },
    entryFields: ENTRY_FIELDS,
    entries: artifactEntries,
    sentenceFields: SENTENCE_FIELDS,
    users,
    sentences: artifactSentences,
  };

  return {
    ...baseArtifact,
    checksum: computeArtifactChecksum(baseArtifact),
  };
}

function decodeEntry(artifact: Record<string, unknown>, row: unknown[]): Record<string, unknown> {
  const schools = artifact.vocabularies as Record<string, readonly string[]>;
  const obj: Record<string, unknown> = {};
  ENTRY_FIELDS.forEach((field, index) => {
    obj[field] = row[index];
  });
  obj.school = schools.schools[row[4] as number];
  delete obj.schoolIndex;
  return obj;
}

function decodeSentence(artifact: Record<string, unknown>, row: unknown[]): Record<string, unknown> {
  const vocabularies = artifact.vocabularies as Record<string, readonly string[]>;
  const users = artifact.users as string[];
  const obj: Record<string, unknown> = {};
  SENTENCE_FIELDS.forEach((field, index) => {
    obj[field] = row[index];
  });
  obj.scriptStatus = vocabularies.scriptStatuses[row[6] as number];
  obj.targetMatch = vocabularies.targetMatches[row[10] as number];
  obj.qualityFlags = (row[12] as number[]).map((index) => vocabularies.qualityFlags[index]);
  obj.reviewState = vocabularies.reviewStates[row[13] as number];
  obj.engUser = users[row[14] as number];
  obj.cmnUser = users[row[15] as number];
  for (const field of ['scriptStatusIndex', 'targetMatchIndex', 'qualityFlagIndexes', 'reviewStateIndex', 'engUserIndex', 'cmnUserIndex']) {
    delete obj[field];
  }
  return obj;
}

export function createReviewSample(artifact: Record<string, unknown>, sampleCount = 50): Record<string, unknown> {
  const entries = artifact.entries as unknown[][];
  const sentences = artifact.sentences as unknown[][];
  const bestSentenceByEntry = new Map<number, unknown[]>();
  for (const row of sentences) {
    const entryIndex = row[0] as number;
    if (!bestSentenceByEntry.has(entryIndex)) bestSentenceByEntry.set(entryIndex, row);
  }

  const items: unknown[] = [];
  for (let i = 0; i < sampleCount; i += 1) {
    const entryIndex = Math.floor((i * (entries.length - 1)) / Math.max(1, sampleCount - 1));
    const sentence = bestSentenceByEntry.get(entryIndex);
    if (!sentence) continue;
    items.push({
      entry: decodeEntry(artifact, entries[entryIndex]),
      sentence: decodeSentence(artifact, sentence),
      clozePreview: `${String(sentence[3]).slice(0, sentence[7] as number)}_____${String(sentence[3]).slice(sentence[8] as number)}`,
      humanReviewStatus: 'unreviewed; quality flags are machine-generated review prompts, not approval',
    });
  }

  return {
    format: 'brainrush-word-context-review-sample/v1',
    artifactId: artifact.artifactId,
    checksum: artifact.checksum,
    selectionMethod:
      '50 deterministic evenly spaced pilot entries by rank; first (highest-scoring) capped sentence per entry; no manual correctness or ambiguity approval claimed',
    itemCount: items.length,
    items,
  };
}

function makeValidationReport(
  artifact: Record<string, unknown>,
  artifactJson: string,
  projections: Record<string, { entries: number; sentences: number; rawBytes: number; gzipBytes: number }>,
): Record<string, unknown> {
  const rawBytes = Buffer.byteLength(artifactJson, 'utf8');
  const gzipBytes = gzipSync(Buffer.from(artifactJson, 'utf8')).length;
  const stats = artifact.stats as PipelineStats & {
    artifactEntryCount: number;
    artifactSentenceCount: number;
    selectedSingleWordEntries: number;
    selectedPhraseEntries: number;
    uniqueTatoebaPairs: number;
    sharedSentenceRows: number;
    entriesWithoutSentences: number;
  };
  return {
    format: 'brainrush-word-context-validation/v1',
    artifact: WORD_CONTEXT_OUTPUT_REL,
    artifactId: artifact.artifactId,
    revision: artifact.revision,
    checksum: artifact.checksum,
    deterministicChecksumAlgorithm: 'sha256 over canonical JSON with checksum field removed; object keys sorted recursively',
    sizes: {
      rawBytes,
      gzipBytes,
      rawKiB: Number((rawBytes / 1024).toFixed(2)),
      gzipKiB: Number((gzipBytes / 1024).toFixed(2)),
    },
    budgetComparison: {
      webInitialRawBudgetBytes: 130 * 1024,
      webInitialRawBudgetNote:
        'BrainRush enforces 130 KB raw initial JS+CSS. This artifact is not runtime-integrated; if used later it must be lazy-loaded or split, not put in the initial bundle.',
      wechatDistRawBudgetBytes: 350 * 1024,
      wechatDistRawBudgetNote:
        'wechat-minigame verifies total dist below 350 KB raw. Gzip is informational there because Mini-Game package size is file-content based, not HTTP-transfer based. This boolean only means the pilot alone is below the cap; it does not imply the pilot fits alongside the existing dist bundle.',
      pilotRawWithinWebInitialBudget: rawBytes <= 130 * 1024,
      pilotRawWithinWechatTotalBudget: rawBytes <= 350 * 1024,
    },
    coverage: {
      pepEntries: stats.singleWordEntries + stats.phraseEntries,
      singleWordEntries: stats.singleWordEntries,
      phraseEntries: stats.phraseEntries,
      entriesWithCoverage: stats.entriesWithCoverage,
      singleWordEntriesWithCoverage: stats.singleWordEntriesWithCoverage,
      phraseEntriesWithCoverage: stats.phraseEntriesWithCoverage,
      singleWordCoverageRate: Number((stats.singleWordEntriesWithCoverage / Math.max(1, stats.singleWordEntries)).toFixed(4)),
      phraseCoverageRate: Number((stats.phraseEntriesWithCoverage / Math.max(1, stats.phraseEntries)).toFixed(4)),
      selectedEntries: stats.artifactEntryCount,
      selectedSingleWordEntries: stats.selectedSingleWordEntries,
      selectedPhraseEntries: stats.selectedPhraseEntries,
      selectedSentences: stats.artifactSentenceCount,
      uniqueTatoebaPairsInArtifact: stats.uniqueTatoebaPairs,
      sharedSentenceRowsInArtifact: stats.sharedSentenceRows,
      selectedEntriesWithoutSentences: stats.entriesWithoutSentences,
    },
    filtering: {
      linkRows: stats.linkRows,
      missingEnglishRows: stats.missingEnglishRows,
      missingChineseRows: stats.missingChineseRows,
      duplicateEnglishSentencesRejected: stats.duplicateEnglishSentences,
      blankRowsRejected: stats.blankRows,
      rejectionReasons: stats.rejectionReasons,
      usableUniqueEnglishSentences: stats.usableUniqueEnglishSentences,
      sentencesWithAnyPepMatch: stats.sentencesWithAnyPepMatch,
      candidateMatches: stats.candidateMatches,
    },
    traditionalChinese: {
      scriptStatusCounts: stats.scriptStatusCounts,
      traditionalConversionChangedRows: stats.traditionalConversionChangedRows,
      traditionalCharactersDetected: stats.traditionalCharactersDetected,
      simplifiedCharactersDetected: stats.simplifiedCharactersDetected,
      note: 'Counts cover accepted Chinese rows before English dedupe/token gates; selected-row flags are authoritative for the artifact. Detection uses opencc-js conversion deltas at build time. Mixed/ambiguous cases are flags for review, not proof of incorrectness.',
    },
    projections,
    licensing: {
      tatoeba: 'CC BY 2.0 FR; attribution and license notice required when artifact or derivative cloze content is distributed.',
      cefrj: 'Research/commercial use permitted with citation; copyright Tono Laboratory at TUFS.',
      openccJs: 'MIT AND Apache-2.0; build-time conversion dependency only, not shipped as a runtime dependency by this artifact pipeline.',
    },
    remainingDataQualityRisks: [
      'No sentence has been manually approved; flags identify review candidates only.',
      'Translation adequacy and age appropriateness are not semantically verified.',
      'Polysemous words and phrases can match the wrong sense; machine flags do not detect cases such as idiomatic versus literal phrase usage.',
      'English morphology matching is rule-based and can produce inflected rather than lemma-exact cloze answers.',
      'Some Tatoeba sentences reuse names or dialogue contexts; proper-noun flags reduce ranking but do not eliminate them.',
      'Sentence difficulty is not modeled beyond length/noise heuristics; a simple target word can appear in a syntactically hard context.',
      'Selection order uses the existing PEP pack level as a curriculum proxy; it is not independent evidence of lexical difficulty.',
      'Global dedup normally prevents sentence reuse across entries; any scarcity-driven exception is explicitly marked with the shared-sentence review flag.',
    ],
  };
}

async function ensureInputs(cacheRoot: string): Promise<{ tatoebaDir: string; cefrDir: string }> {
  const tatoebaDir = join(cacheRoot, TATOEBA_CACHE_DIR);
  const cefrDir = join(cacheRoot, CEFRJ_CACHE_DIR);
  mkdirSync(tatoebaDir, { recursive: true });
  mkdirSync(cefrDir, { recursive: true });
  await Promise.all([
    downloadIfMissing(INPUT_DOWNLOADS.tatoebaLinks, join(tatoebaDir, TATOEBA_LINKS_FILE)),
    downloadIfMissing(INPUT_DOWNLOADS.tatoebaEng, join(tatoebaDir, TATOEBA_ENG_FILE)),
    downloadIfMissing(INPUT_DOWNLOADS.tatoebaCmn, join(tatoebaDir, TATOEBA_CMN_FILE)),
    downloadIfMissing(INPUT_DOWNLOADS.cefrj, join(cefrDir, CEFRJ_FILE)),
  ]);
  return { tatoebaDir, cefrDir };
}

export async function buildWordContextPack(options: BuildOptions): Promise<BuildResult> {
  const { tatoebaDir, cefrDir } = await ensureInputs(options.cacheRoot);
  const { entries, sourceFiles: pepSourceFiles } = loadPepEntries(options.pepWordsDir);
  const cefrPath = join(cefrDir, CEFRJ_FILE);
  const cefrCsvText = readFileSync(cefrPath, 'utf8');
  const cefr = parseCefrVocabulary(cefrCsvText);
  const cefrProfiles = parseCefrVocabularyProfiles(cefrCsvText);
  applyCefrLevels(entries, cefr);

  const paths = {
    links: join(tatoebaDir, TATOEBA_LINKS_FILE),
    eng: join(tatoebaDir, TATOEBA_ENG_FILE),
    cmn: join(tatoebaDir, TATOEBA_CMN_FILE),
  };

  const [tatoebaFiles, cefrFiles] = await Promise.all([
    Promise.all([hashFile(paths.links), hashFile(paths.eng), hashFile(paths.cmn)]),
    Promise.all([hashFile(cefrPath)]),
  ]);

  const { states, stats } = await collectTatoebaCandidates(entries, paths, cefr);
  const sourceFiles = { pep: pepSourceFiles, tatoeba: tatoebaFiles, cefrj: cefrFiles };

  const artifact = assembleWordContextArtifact({
    entries,
    states,
    stats,
    sourceFiles,
    targetEntryCount: options.targetEntryCount,
    maxSentencesPerEntry: options.maxSentencesPerEntry,
    artifactId: `word-context-pilot-${options.targetEntryCount}`,
  });
  const artifactJson = JSON.stringify(artifact);

  const projections: BuildResult['projections'] = {};
  const coveredCount = stats.entriesWithCoverage;
  for (const cap of [1, 2, 3]) {
    const projected = assembleWordContextArtifact({
      entries,
      states,
      stats,
      sourceFiles,
      targetEntryCount: coveredCount,
      maxSentencesPerEntry: cap,
      artifactId: `projection-full-cap-${cap}`,
    });
    const json = JSON.stringify(projected);
    const sentences = projected.sentences as unknown[];
    const entriesCount = (projected.entries as unknown[]).length;
    projections[`fullPackCap${cap}`] = {
      entries: entriesCount,
      sentences: sentences.length,
      rawBytes: Buffer.byteLength(json, 'utf8'),
      gzipBytes: gzipSync(Buffer.from(json, 'utf8')).length,
    };
  }

  const strictSelection = evaluateStrictWordContexts({
    entries,
    states,
    cefrProfiles,
    targetEntryCount: STRICT_TARGET_ENTRY_COUNT,
  });
  const strictArtifact = assembleStrictWordContextArtifact({
    selection: strictSelection,
    sourceFiles,
    revision: String(artifact.revision),
  });
  const strictArtifactJson = JSON.stringify(strictArtifact);
  const strictReview = createStrictReviewEvidence(strictArtifact, strictSelection);
  const strictValidation = makeStrictValidationReport(strictArtifact, strictArtifactJson, strictSelection);

  const report = makeValidationReport(artifact, artifactJson, projections);
  const reviewSample = createReviewSample(artifact, 50);
  return {
    artifact,
    artifactJson,
    reviewSampleJson: `${JSON.stringify(reviewSample, null, 2)}\n`,
    validationReportJson: `${JSON.stringify(report, null, 2)}\n`,
    strictArtifact,
    strictArtifactJson,
    strictReviewJson: `${JSON.stringify(strictReview, null, 2)}\n`,
    strictValidationReportJson: `${JSON.stringify(strictValidation, null, 2)}\n`,
    strictSizes: {
      rawBytes: Buffer.byteLength(strictArtifactJson, 'utf8'),
      gzipBytes: gzipSync(Buffer.from(strictArtifactJson, 'utf8')).length,
    },
    stats,
    sizes: {
      rawBytes: Buffer.byteLength(artifactJson, 'utf8'),
      gzipBytes: gzipSync(Buffer.from(artifactJson, 'utf8')).length,
    },
    projections,
  };
}

function writeOutputs(repoRoot: string, result: BuildResult): void {
  const outputs = [
    [WORD_CONTEXT_OUTPUT_REL, result.artifactJson],
    [WORD_CONTEXT_REVIEW_SAMPLE_REL, result.reviewSampleJson],
    [WORD_CONTEXT_VALIDATION_REL, result.validationReportJson],
    [STRICT_WORD_CONTEXT_OUTPUT_REL, result.strictArtifactJson],
    [STRICT_WORD_CONTEXT_REVIEW_REL, result.strictReviewJson],
    [STRICT_WORD_CONTEXT_VALIDATION_REL, result.strictValidationReportJson],
  ] as const;
  for (const [relative, content] of outputs) {
    const path = join(repoRoot, relative);
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, content, 'utf8');
  }
}

function checkOutputs(repoRoot: string, result: BuildResult): void {
  const expected = [
    [WORD_CONTEXT_OUTPUT_REL, result.artifactJson],
    [WORD_CONTEXT_REVIEW_SAMPLE_REL, result.reviewSampleJson],
    [WORD_CONTEXT_VALIDATION_REL, result.validationReportJson],
    [STRICT_WORD_CONTEXT_OUTPUT_REL, result.strictArtifactJson],
    [STRICT_WORD_CONTEXT_REVIEW_REL, result.strictReviewJson],
    [STRICT_WORD_CONTEXT_VALIDATION_REL, result.strictValidationReportJson],
  ] as const;
  for (const [relative, content] of expected) {
    const path = join(repoRoot, relative);
    if (!existsSync(path)) throw new Error(`Missing ${relative}; run npm run build:word-context`);
    const existing = readFileSync(path, 'utf8');
    if (existing !== content) throw new Error(`${relative} is out of date; run npm run build:word-context`);
  }
}

async function main(): Promise<void> {
  const scriptDir = dirname(fileURLToPath(import.meta.url));
  const repoRoot = resolve(scriptDir, '..');
  const args = process.argv.slice(2);
  const checkOnly = args.includes('--check');
  const pepWordsDir = parseFlagValue(args, '--pep-words-dir') || process.env.PEP_WORDS_DATA_DIR || DEFAULT_PEP_WORDS_DIR;
  const cacheRoot =
    parseFlagValue(args, '--cache-root') ||
    process.env.WORD_CONTEXT_CACHE_DIR ||
    join(homedir(), '.cache', 'brainrush', 'word-context-pack');
  const targetEntryCount = parsePositiveInt(parseFlagValue(args, '--target-count'), DEFAULT_TARGET_ENTRY_COUNT);
  const maxSentencesPerEntry = parsePositiveInt(parseFlagValue(args, '--max-sentences'), DEFAULT_MAX_SENTENCES_PER_ENTRY);

  const result = await buildWordContextPack({
    repoRoot,
    pepWordsDir,
    cacheRoot,
    targetEntryCount,
    maxSentencesPerEntry,
  });

  const artifactStats = result.artifact.stats as { artifactEntryCount: number; artifactSentenceCount: number };
  const strictStats = result.strictArtifact.stats as { selectedEntryCount: number; selectedSentenceCount: number };

  if (checkOnly) {
    checkOutputs(repoRoot, result);
    console.log(
      `word context pilot up to date: ${artifactStats.artifactEntryCount} entries, ${artifactStats.artifactSentenceCount} sentences, sha256=${String(result.artifact.checksum).slice(0, 12)}; ` +
        `strict ${strictStats.selectedEntryCount} entries, ${strictStats.selectedSentenceCount} sentences, sha256=${String(result.strictArtifact.checksum).slice(0, 12)}`,
    );
    return;
  }

  writeOutputs(repoRoot, result);
  console.log(
    `compiled ${WORD_CONTEXT_OUTPUT_REL}: ${artifactStats.artifactEntryCount} entries / ${artifactStats.artifactSentenceCount} sentences; ` +
      `${(result.sizes.rawBytes / 1024).toFixed(2)} KiB raw (${result.sizes.rawBytes} B), ` +
      `${(result.sizes.gzipBytes / 1024).toFixed(2)} KiB gzip (${result.sizes.gzipBytes} B); ` +
      `coverage single ${result.stats.singleWordEntriesWithCoverage}/${result.stats.singleWordEntries}, ` +
      `phrase ${result.stats.phraseEntriesWithCoverage}/${result.stats.phraseEntries}; checksum=${String(result.artifact.checksum).slice(0, 12)}\n` +
      `compiled ${STRICT_WORD_CONTEXT_OUTPUT_REL}: ${strictStats.selectedEntryCount} entries / ${strictStats.selectedSentenceCount} sentences; ` +
      `${(result.strictSizes.rawBytes / 1024).toFixed(2)} KiB raw (${result.strictSizes.rawBytes} B), ` +
      `${(result.strictSizes.gzipBytes / 1024).toFixed(2)} KiB gzip (${result.strictSizes.gzipBytes} B); checksum=${String(result.strictArtifact.checksum).slice(0, 12)}`,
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
  main().catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exit(1);
  });
}
