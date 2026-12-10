import { createHash } from 'node:crypto';
import OpenCC from 'opencc-js';

export const QUALITY_FLAGS = [
  'proper-noun',
  'proper-noun-heavy',
  'dialogue-quote',
  'target-at-edge',
  'inflected-match',
  'multiple-target-occurrences',
  'digit-or-date',
  'multiple-sentence',
  'mixed-script-input',
  'traditional-converted',
  'latin-in-zh',
  'short-context',
  'function-word-target',
  'advanced-context',
  'unlisted-context',
  'shared-sentence',
] as const;

export type QualityFlag = (typeof QUALITY_FLAGS)[number];
export type ScriptStatus = 'simplified' | 'traditional' | 'mixed';
export type TargetMatchType = 'exact' | 'inflected';

export const SCRIPT_STATUS_VOCABULARY: readonly ScriptStatus[] = ['simplified', 'traditional', 'mixed'];
export const TARGET_MATCH_VOCABULARY: readonly TargetMatchType[] = ['exact', 'inflected'];

export type CefrLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
export const CEFR_ORDER: readonly CefrLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

export interface EnglishToken {
  text: string;
  normalized: string;
  start: number;
  end: number;
}

export interface TargetMatch {
  surface: string;
  start: number;
  end: number;
  tokenStart: number;
  tokenEnd: number;
  matchType: TargetMatchType;
  occurrences: number;
}

export interface EnglishAssessment {
  accepted: boolean;
  rejectionReasons: string[];
  flags: QualityFlag[];
  tokenCount: number;
  properNounCount: number;
  baseScoreAdjustment: number;
}

export interface ChineseAssessment {
  accepted: boolean;
  rejectionReasons: string[];
  flags: QualityFlag[];
  zh: string;
  zhOriginal: string | null;
  scriptStatus: ScriptStatus;
  traditionalCharCount: number;
  simplifiedCharCount: number;
  baseScoreAdjustment: number;
}

const traditionalToSimplified = OpenCC.Converter({ from: 'tw', to: 'cn' });
const simplifiedToTraditional = OpenCC.Converter({ from: 'cn', to: 'tw' });
const traditionalCharCache = new Map<string, boolean>();
const simplifiedCharCache = new Map<string, boolean>();

export const normalizeSentenceText = (value: string): string => value.replace(/\s+/g, ' ').trim();

export const sha256Text = (value: string): string => createHash('sha256').update(value, 'utf8').digest('hex');

export function canonicalJson(value: unknown): string {
  if (value === null || typeof value !== 'object') return JSON.stringify(value);
  if (Array.isArray(value)) return `[${value.map((item) => canonicalJson(item)).join(',')}]`;
  const record = value as Record<string, unknown>;
  return `{${Object.keys(record)
    .sort()
    .map((key) => `${JSON.stringify(key)}:${canonicalJson(record[key])}`)
    .join(',')}}`;
}

export function computeArtifactChecksum(artifact: Record<string, unknown>): string {
  const copy = { ...artifact };
  delete copy.checksum;
  return sha256Text(canonicalJson(copy));
}

export function parseCsvLine(line: string): string[] {
  const out: string[] = [];
  let current = '';
  let quoted = false;
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (quoted) {
      if (ch === '"' && line[i + 1] === '"') {
        current += '"';
        i += 1;
      } else if (ch === '"') {
        quoted = false;
      } else {
        current += ch;
      }
    } else if (ch === ',') {
      out.push(current);
      current = '';
    } else if (ch === '"') {
      quoted = true;
    } else {
      current += ch;
    }
  }
  out.push(current);
  return out;
}

const TOKEN_RE = /(?:[a-zA-Z]+\.)+[a-zA-Z]+(?:['’][a-zA-Z]+)?\.?|[a-zA-Z]+(?:['’][a-zA-Z]+)*(?:-[a-zA-Z]+(?:['’][a-zA-Z]+)*)*|\d+(?:[.,]\d+)*/g;

export function tokenizeEnglish(text: string): EnglishToken[] {
  const out: EnglishToken[] = [];
  TOKEN_RE.lastIndex = 0;
  for (let match = TOKEN_RE.exec(text); match; match = TOKEN_RE.exec(text)) {
    out.push({
      text: match[0],
      normalized: match[0].toLowerCase().replace(/’/g, "'"),
      start: match.index,
      end: match.index + match[0].length,
    });
  }
  return out;
}

export const normalizeTargetKey = (value: string): string =>
  tokenizeEnglish(normalizeSentenceText(value))
    .map((token) => token.normalized)
    .join(' ');

export function generateTargetVariants(target: string): string[] {
  const base = normalizeTargetKey(target);
  if (!base) return [];
  if (base.includes(' ')) return [base];

  const variants = new Set<string>([base]);
  const add = (value: string): void => {
    if (/^[a-z][a-z' -]*$/.test(value)) variants.add(value);
  };

  add(`${base}s`);
  add(`${base}es`);
  if (/[^aeiou]y$/.test(base)) {
    add(`${base.slice(0, -1)}ies`);
    add(`${base.slice(0, -1)}ied`);
  }
  if (base.endsWith('e')) {
    add(`${base}d`);
    add(`${base.slice(0, -1)}ing`);
  } else {
    add(`${base}ed`);
    add(`${base}ing`);
  }
  if (/[^aeiou][aeiou][^aeiouwxy]$/.test(base) && base.length <= 6) {
    add(`${base}${base.at(-1)}ed`);
    add(`${base}${base.at(-1)}ing`);
  }

  return Array.from(variants).sort((a, b) => {
    const exactA = a === base ? 0 : 1;
    const exactB = b === base ? 0 : 1;
    if (exactA !== exactB) return exactA - exactB;
    if (a.length !== b.length) return b.length - a.length;
    return a < b ? -1 : a > b ? 1 : 0;
  });
}

export function targetRequiresCaseSensitivity(target: string): boolean {
  const targetTokens = tokenizeEnglish(normalizeSentenceText(target));
  if (targetTokens.length === 0) return false;
  if (targetTokens.length === 1) return /^[A-Z]/.test(targetTokens[0].text);
  return targetTokens.slice(1).some((token) => /^[A-Z]/.test(token.text));
}

const casePreservingKey = (value: string): string => value.replace(/’/g, "'").replace(/\.+$/, '');

export function findTargetMatch(target: string, tokens: readonly EnglishToken[]): TargetMatch | null {
  const base = normalizeTargetKey(target);
  if (!base || tokens.length === 0) return null;
  const caseSensitive = targetRequiresCaseSensitivity(target);
  const allVariants = generateTargetVariants(target);
  const variants = caseSensitive ? allVariants.filter((variant) => variant === base) : allVariants;
  const caseSensitiveWanted = tokenizeEnglish(normalizeSentenceText(target)).map((token) => casePreservingKey(token.text));

  for (const variant of variants) {
    const wanted = tokenizeEnglish(variant).map((token) => token.normalized);
    if (wanted.length === 0 || wanted.length > tokens.length) continue;
    const occurrences: Array<{ tokenStart: number; tokenEnd: number }> = [];
    for (let i = 0; i + wanted.length <= tokens.length; i += 1) {
      let same = true;
      for (let j = 0; j < wanted.length; j += 1) {
        if (tokens[i + j].normalized !== wanted[j]) {
          same = false;
          break;
        }
      }
      if (same && caseSensitive) {
        if (wanted.length !== caseSensitiveWanted.length) {
          same = false;
        } else {
          for (let j = 0; j < wanted.length; j += 1) {
            if (casePreservingKey(tokens[i + j].text) !== caseSensitiveWanted[j]) {
              same = false;
              break;
            }
          }
        }
      }
      if (same) occurrences.push({ tokenStart: i, tokenEnd: i + wanted.length - 1 });
    }
    if (occurrences.length > 0) {
      const first = occurrences[0];
      const startToken = tokens[first.tokenStart];
      const endToken = tokens[first.tokenEnd];
      return {
        surface: tokens.slice(first.tokenStart, first.tokenEnd + 1).map((token) => token.text).join(' '),
        start: startToken.start,
        end: endToken.end,
        tokenStart: first.tokenStart,
        tokenEnd: first.tokenEnd,
        matchType: variant === base ? 'exact' : 'inflected',
        occurrences: occurrences.length,
      };
    }
  }
  return null;
}

const hasControlChars = (value: string): boolean => /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(value);
const hasHan = (value: string): boolean => /[\u3400-\u9fff\uf900-\ufaff]/.test(value);
const SENSITIVE_TOPIC_EN_RE =
  /\b(?:beer|wine|whiskey|whisky|vodka|alcohol|drunk|drunken|cigarette|cigar|smoking|drug|cocaine|heroin|bullet|bullets|gun|guns|pistol|rifle|weapon|murder|suicide|kill|killed|killer|war|wars|soldier|soldiers|army|armies|battle|battles|prison|robbery|burglar|die|died|dying|death|dead|cancer|crime|criminal|shooting|fascist|fascists|nazi|terrorist|bomb|explosive|porn|rape|raped|damn|hell|shit|fuck|fucking)\b/i;
const SENSITIVE_TOPIC_ZH_RE = /(?:啤酒|白酒|红酒|葡萄酒|酒精|醉酒|喝醉|酒后|香烟|吸烟|抽烟|毒品|手枪|枪支|子弹|自杀|色情|强奸|法西斯|纳粹|恐怖分子|炸弹|战争|士兵|军队|战役|交战|监狱|抢劫|窃贼|死亡|癌症|犯罪|杀人|被杀|死了|死去)/;

export function assessEnglishSentence(rawText: string): EnglishAssessment {
  const text = normalizeSentenceText(rawText);
  const rejectionReasons: string[] = [];
  const flags: QualityFlag[] = [];
  let baseScoreAdjustment = 0;

  if (!text) rejectionReasons.push('blank-en');
  if (hasControlChars(text)) rejectionReasons.push('control-chars-en');
  if (hasHan(text)) rejectionReasons.push('han-in-en');
  if (/https?:\/\/|www\.|[<>]|\[[^\]]*\]/i.test(text)) rejectionReasons.push('markup-or-url-en');
  if (SENSITIVE_TOPIC_EN_RE.test(text)) rejectionReasons.push('sensitive-topic-en');
  if (/(.)\1{4,}/.test(text)) rejectionReasons.push('repetitive-en');
  if (text.length < 10 || text.length > 130) rejectionReasons.push('length-en');

  const tokens = tokenizeEnglish(text);
  if (tokens.length < 4) rejectionReasons.push('too-few-tokens');
  if (tokens.length > 16) rejectionReasons.push('too-many-tokens');

  if (rejectionReasons.length > 0) {
    return { accepted: false, rejectionReasons, flags, tokenCount: tokens.length, properNounCount: 0, baseScoreAdjustment: 0 };
  }

  const alphaTokens = tokens.filter((token) => /[a-z]/i.test(token.text));
  const allCapsCount = alphaTokens.filter((token) => token.text.length > 1 && token.text === token.text.toUpperCase()).length;
  if (alphaTokens.length > 0 && allCapsCount / alphaTokens.length > 0.5) {
    rejectionReasons.push('mostly-uppercase-en');
  }

  let properNounCount = 0;
  for (let i = 1; i < tokens.length; i += 1) {
    const token = tokens[i];
    if (/^[A-Z][a-z]/.test(token.text) && !/^(I|I'm|I've|I'll|I'd)$/.test(token.text)) properNounCount += 1;
  }
  if (/^[A-Z][a-z]/.test(tokens[0]?.text ?? '') && tokens.length > 1 && !/^(I|I'm|I've|I'll|I'd)$/.test(tokens[0].text)) {
    const lowerFirst = tokens[0].normalized;
    const appearsLowerElsewhere = tokens.slice(1).some((token) => token.normalized === lowerFirst && /^[a-z]/.test(token.text));
    if (!appearsLowerElsewhere && /(?:^|\s)(?:Tom|Mary|Jane|Muiriel|Ken|Ann|Bob|John|Mike|Sarah)(?:\s|$)/.test(text)) {
      properNounCount += 1;
    }
  }

  if (/["“”]/.test(text)) {
    flags.push('dialogue-quote');
    baseScoreAdjustment -= 4;
  }
  if (/\d/.test(text)) {
    flags.push('digit-or-date');
    baseScoreAdjustment -= 3;
  }
  const terminalCount = (text.match(/[.!?](?:["”')\]]+)?(?=\s|$)/g) || []).length;
  if (terminalCount > 1) {
    flags.push('multiple-sentence');
    baseScoreAdjustment -= 6;
  }
  if (properNounCount === 1) {
    flags.push('proper-noun');
    baseScoreAdjustment -= 4;
  } else if (properNounCount >= 2) {
    flags.push('proper-noun-heavy');
    baseScoreAdjustment -= 10;
  }
  if (tokens.length <= 5) {
    flags.push('short-context');
    baseScoreAdjustment -= 8;
  }
  if (tokens.length >= 6 && tokens.length <= 12) baseScoreAdjustment += 8;
  if (tokens.length >= 14) baseScoreAdjustment -= 5;

  return {
    accepted: rejectionReasons.length === 0,
    rejectionReasons,
    flags,
    tokenCount: tokens.length,
    properNounCount,
    baseScoreAdjustment,
  };
}

const isTraditionalChar = (char: string): boolean => {
  const cached = traditionalCharCache.get(char);
  if (cached !== undefined) return cached;
  const result = traditionalToSimplified(char) !== char && simplifiedToTraditional(char) === char;
  traditionalCharCache.set(char, result);
  return result;
};

const isSimplifiedChar = (char: string): boolean => {
  const cached = simplifiedCharCache.get(char);
  if (cached !== undefined) return cached;
  const result = simplifiedToTraditional(char) !== char && traditionalToSimplified(char) === char;
  simplifiedCharCache.set(char, result);
  return result;
};

export function assessChineseSentence(rawText: string): ChineseAssessment {
  const input = normalizeSentenceText(rawText);
  const rejectionReasons: string[] = [];
  const flags: QualityFlag[] = [];
  let baseScoreAdjustment = 0;

  if (!input) rejectionReasons.push('blank-zh');
  if (hasControlChars(input)) rejectionReasons.push('control-chars-zh');
  if (!hasHan(input)) rejectionReasons.push('no-han-zh');
  if (input.length < 2 || input.length > 90) rejectionReasons.push('length-zh');
  if (/https?:\/\/|www\.|[<>]/i.test(input)) rejectionReasons.push('markup-or-url-zh');
  if (SENSITIVE_TOPIC_ZH_RE.test(input)) rejectionReasons.push('sensitive-topic-zh');

  if (rejectionReasons.length > 0) {
    return {
      accepted: false,
      rejectionReasons,
      flags,
      zh: input,
      zhOriginal: null,
      scriptStatus: 'simplified',
      traditionalCharCount: 0,
      simplifiedCharCount: 0,
      baseScoreAdjustment: 0,
    };
  }

  let traditionalCharCount = 0;
  let simplifiedCharCount = 0;
  for (const char of input) {
    if (!hasHan(char)) continue;
    if (isTraditionalChar(char)) traditionalCharCount += 1;
    else if (isSimplifiedChar(char)) simplifiedCharCount += 1;
  }

  const converted = normalizeSentenceText(traditionalToSimplified(input));
  const conversionChanged = converted !== input;
  let scriptStatus: ScriptStatus = 'simplified';
  if (conversionChanged && simplifiedCharCount > 0) scriptStatus = 'mixed';
  else if (conversionChanged || traditionalCharCount > 0) scriptStatus = 'traditional';

  if (scriptStatus === 'traditional') {
    flags.push('traditional-converted');
  } else if (scriptStatus === 'mixed') {
    flags.push('mixed-script-input');
    baseScoreAdjustment -= 8;
  }

  const latinLetters = (input.match(/[a-z]/gi) || []).length;
  const hanChars = (input.match(/[\u3400-\u9fff\uf900-\ufaff]/g) || []).length;
  if (latinLetters > 0 && latinLetters >= Math.max(2, Math.floor(hanChars / 3))) {
    flags.push('latin-in-zh');
    baseScoreAdjustment -= 5;
  }

  return {
    accepted: true,
    rejectionReasons,
    flags,
    zh: converted,
    zhOriginal: conversionChanged ? input : null,
    scriptStatus,
    traditionalCharCount,
    simplifiedCharCount,
    baseScoreAdjustment,
  };
}

const FUNCTION_WORD_TARGETS = new Set([
  'a', 'an', 'the', 'i', 'you', 'he', 'she', 'it', 'we', 'they', 'am', 'is', 'are', 'was', 'were',
  'do', 'does', 'did', 'can', 'could', 'will', 'would', 'in', 'on', 'at', 'of', 'to', 'and', 'or', 'but',
]);

export function lookupCefrLevel(token: string, cefr: ReadonlyMap<string, CefrLevel>): CefrLevel | null {
  const word = token.toLowerCase().replace(/’/g, "'");
  if (!/^[a-z]/.test(word)) return null;
  const candidates = new Set<string>([word]);

  if (word.endsWith("'s")) candidates.add(word.slice(0, -2));
  if (/[^aeiou]ies$/.test(word)) candidates.add(`${word.slice(0, -3)}y`);
  if (word.endsWith('es') && word.length > 3) candidates.add(word.slice(0, -2));
  if (word.endsWith('s') && word.length > 2) candidates.add(word.slice(0, -1));
  if (word.endsWith('ing') && word.length > 5) {
    const stem = word.slice(0, -3);
    candidates.add(stem);
    candidates.add(`${stem}e`);
    if (stem.length > 1 && stem.at(-1) === stem.at(-2)) candidates.add(stem.slice(0, -1));
  }
  if (word.endsWith('ed') && word.length > 4) {
    const stem = word.slice(0, -2);
    candidates.add(stem);
    candidates.add(`${stem}e`);
    if (stem.length > 1 && stem.at(-1) === stem.at(-2)) candidates.add(stem.slice(0, -1));
  }
  if (/[^aeiou]ied$/.test(word)) candidates.add(`${word.slice(0, -3)}y`);

  for (const candidate of candidates) {
    const exact = cefr.get(candidate);
    if (exact) return exact;
  }
  return null;
}

function assessContextCefr(
  tokens: readonly EnglishToken[],
  targetMatch: TargetMatch,
  cefr: ReadonlyMap<string, CefrLevel>,
): { flags: QualityFlag[]; scoreAdjustment: number } {
  const flags: QualityFlag[] = [];
  let considered = 0;
  let unlisted = 0;
  let intermediate = 0;
  let advanced = 0;

  tokens.forEach((token, index) => {
    if (index >= targetMatch.tokenStart && index <= targetMatch.tokenEnd) return;
    if (!/[a-z]/i.test(token.text)) return;
    considered += 1;
    const level = lookupCefrLevel(token.normalized, cefr);
    if (!level) {
      unlisted += 1;
      return;
    }
    const rank = CEFR_ORDER.indexOf(level);
    if (rank === 2) intermediate += 1;
    if (rank >= 3) advanced += 1;
  });

  let scoreAdjustment = 0;
  if (advanced > 0) {
    flags.push('advanced-context');
    scoreAdjustment -= advanced >= 2 ? 14 : 8;
  } else if (intermediate >= 3) {
    scoreAdjustment -= 4;
  }
  if (considered >= 5 && ((unlisted / considered >= 0.45 && unlisted >= 3) || unlisted >= 2)) {
    flags.push('unlisted-context');
    scoreAdjustment -= 4;
  }
  return { flags, scoreAdjustment };
}

export function scoreCandidate(
  target: { key: string; isPhrase: boolean },
  targetMatch: TargetMatch,
  tokens: readonly EnglishToken[],
  english: EnglishAssessment,
  chinese: ChineseAssessment,
  cefr: ReadonlyMap<string, CefrLevel>,
): { score: number; flags: QualityFlag[] } {
  const flags = Array.from(new Set([...english.flags, ...chinese.flags]));
  let score = 80 + english.baseScoreAdjustment + chinese.baseScoreAdjustment;
  const context = assessContextCefr(tokens, targetMatch, cefr);
  flags.push(...context.flags);
  score += context.scoreAdjustment;

  if (targetMatch.matchType === 'inflected') {
    flags.push('inflected-match');
    score -= 5;
  }
  if (targetMatch.occurrences > 1) {
    flags.push('multiple-target-occurrences');
    score -= 6;
  }
  if (targetMatch.tokenStart === 0 || targetMatch.tokenEnd === english.tokenCount - 1) {
    flags.push('target-at-edge');
    score -= 10;
  }
  if (!target.isPhrase && FUNCTION_WORD_TARGETS.has(target.key)) {
    flags.push('function-word-target');
    score -= 8;
  }

  return { score: Math.max(0, Math.min(100, score)), flags: Array.from(new Set(flags)) };
}
