import { gzipSync } from 'node:zlib';
import {
  CEFR_ORDER,
  computeArtifactChecksum,
  normalizeTargetKey,
  parseCsvLine,
  QUALITY_FLAGS,
  SCRIPT_STATUS_VOCABULARY,
  TARGET_MATCH_VOCABULARY,
  tokenizeEnglish,
  type CefrLevel,
  type EnglishToken,
  type QualityFlag,
  type ScriptStatus,
  type TargetMatch,
} from './word-context-text';

export const STRICT_WORD_CONTEXT_FORMAT = 'brainrush-word-context-strict/v1';
export const STRICT_WORD_CONTEXT_GENERATOR_VERSION = 1;
export const STRICT_WORD_CONTEXT_OUTPUT_REL = 'src/data/word-context-strict.generated.json';
export const STRICT_WORD_CONTEXT_REVIEW_REL = 'docs/evidence/word-context-strict-review.json';
export const STRICT_WORD_CONTEXT_VALIDATION_REL = 'docs/evidence/word-context-strict-validation.json';
export const STRICT_TARGET_ENTRY_COUNT = 140;
export const STRICT_MAX_SENTENCES_PER_ENTRY = 1;
export const STRICT_RAW_BUDGET_BYTES = 60 * 1024;

export const STRICT_REVIEW_STATES = ['strict-auto-selected', 'needs-review', 'quarantined'] as const;
export const STRICT_SELECTION_REASONS = [
  'exact-single-target',
  'zh-gloss-expressed',
  'controlled-zh-variant-expressed',
  'clean-machine-quality',
  'literal-noun-usage',
  'literal-verb-usage',
  'literal-adjective-usage',
  'strict-context-length-in-range',
  'cefr-pos-level-match',
  'concrete-noun-evidence',
  'simple-cefr-context',
  'school-age-safe-screen',
] as const;
export const STRICT_SCHOOL_VOCABULARY = ['primary', 'middle', 'both'] as const;

export const STRICT_ENTRY_FIELDS = [
  'id',
  'pepIds',
  'en',
  'zh',
  'schoolIndex',
  'pepLevel',
  'pos',
  'cefr',
  'cefrPos',
  'cefrTopics',
  'acceptedCandidateCount',
  'rank',
] as const;

export const STRICT_SENTENCE_FIELDS = [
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
  'selectionReasonIndexes',
  'engUserIndex',
  'cmnUserIndex',
] as const;

type StrictReviewState = (typeof STRICT_REVIEW_STATES)[number];
type StrictSchool = (typeof STRICT_SCHOOL_VOCABULARY)[number];
type StrictTargetType = 'noun' | 'verb' | 'adjective';

export interface StrictPepEntry {
  key: string;
  id: string;
  pepIds: string[];
  en: string;
  zh: string;
  school: StrictSchool;
  pepLevel: number;
  pos: string;
  cefr: CefrLevel | null;
  isPhrase: boolean;
}

export interface StrictCandidateSentence {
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

export interface StrictEntryCandidateState {
  coverageKeys: Set<string>;
  pool: StrictCandidateSentence[];
}

export interface StrictSourceFileInfo {
  file: string;
  sha256: string;
  bytes: number;
}

export interface CefrSense {
  pos: string;
  level: CefrLevel;
  topics: string[];
  headword: string;
}

export type CefrProfileMap = ReadonlyMap<string, readonly CefrSense[]>;

interface StrictCandidateAssessment {
  candidate: StrictCandidateSentence;
  tokens: EnglishToken[];
  accepted: boolean;
  reasons: string[];
  positiveSignals: string[];
  cueHit: { cue: string; controlled: boolean } | null;
  strictScore: number;
}

interface StrictEntryEvaluation {
  entry: StrictPepEntry;
  targetType: StrictTargetType | null;
  cefrSense: CefrSense | null;
  zhCues: string[];
  state: StrictReviewState;
  reasons: string[];
  candidateRejectionReasons: Record<string, number>;
  acceptedCandidateCount: number;
  acceptedCandidates: StrictCandidateAssessment[];
  bestCandidate: StrictCandidateAssessment | null;
  exampleRejectedCandidate: StrictCandidateAssessment | null;
}

export interface StrictSelection {
  evaluations: StrictEntryEvaluation[];
  selected: StrictEntryEvaluation[];
  targetEntryCount: number;
}

const CONCRETE_CEFR_TOPICS = new Set([
  'Food and drink',
  'Objects and rooms',
  'House and home, environment',
  'Things in the town, shops and shopping',
  'Travel',
  'Travel and services vocab',
  'Health and body care',
  'Hobbies and pastimes',
  'Free time, entertainment',
  'Shopping',
  'Clothes',
  'Family life',
  'Ways of travelling',
  'Ways of traveling',
  'Weather',
  'Leisure activities',
  'Places',
  'Media',
  'Books and literature',
  'Film',
  'Holidays',
  'Daily life',
  'Personal information',
  'Personal identification',
  'Relations with other people',
  'Education',
  'Work and Jobs',
]);

const HIGH_CONCRETE_CEFR_TOPICS = new Set([
  'Food and drink',
  'Objects and rooms',
  'House and home, environment',
  'Things in the town, shops and shopping',
  'Travel',
  'Travel and services vocab',
  'Health and body care',
  'Shopping',
  'Clothes',
  'Family life',
  'Ways of travelling',
  'Ways of traveling',
  'Weather',
  'Leisure activities',
  'Places',
]);

const ABSTRACT_NOUN_DEMOTED_TARGETS = new Set([
  'article', 'background', 'business', 'date', 'government', 'health', 'job', 'name', 'plan', 'problem', 'product', 'sentence', 'task', 'work',
]);
const RELATIONAL_NOUN_DEMOTED_TARGETS = new Set(['country', 'family', 'world']);

const VERB_LIKE_NOUN_GLOSS_RE = /^(?:看|看见|喝|做|吃|说|走|跑|跳|唱|读|写|听|买|卖|开|关|坐|站|睡|玩|学|教|想|爱|追赶|打架|驾驶|喂养|浇水|跳舞|喝水|看上去)$/;

const CONCRETE_NOUN_LEXICON = new Set([
  'animal', 'ant', 'bear', 'bee', 'bird', 'bunny', 'cat', 'cheetah', 'chicken', 'cow', 'deer', 'dinosaur', 'dog', 'doll', 'donkey', 'duck', 'elephant', 'fish', 'fox', 'giraffe', 'goat', 'goose', 'hen', 'horse', 'kangaroo', 'kitten', 'lamb', 'lion', 'lobster', 'monkey', 'mouse', 'panda', 'pig', 'rabbit', 'rat', 'sheep', 'snake', 'squirrel', 'tiger', 'whale', 'wolf', 'zebra',
  'bamboo', 'flower', 'forest', 'grass', 'leaf', 'plant', 'tree', 'wood', 'island', 'lake', 'mountain', 'river', 'sea', 'sky', 'star', 'stone', 'sun', 'moon', 'cloud', 'rain', 'snow', 'water',
]);

const CLOSED_OR_LIGHT_TARGETS = new Set([
  'a', 'an', 'the', 'i', 'you', 'he', 'she', 'it', 'we', 'they', 'me', 'him', 'her', 'us', 'them',
  'my', 'your', 'his', 'its', 'our', 'their', 'mine', 'yours', 'hers', 'ours', 'theirs',
  'this', 'that', 'these', 'those', 'who', 'whom', 'whose', 'what', 'which', 'when', 'where', 'why', 'how',
  'and', 'or', 'but', 'if', 'because', 'since', 'as', 'so', 'than', 'then', 'there', 'here', 'not', 'no', 'yes',
  'to', 'of', 'in', 'on', 'at', 'by', 'for', 'with', 'from', 'about', 'into', 'onto', 'upon', 'over', 'under',
  'below', 'above', 'across', 'through', 'between', 'among', 'before', 'after', 'during', 'until', 'till', 'while',
  'up', 'down', 'out', 'off', 'away', 'back', 'again', 'once', 'twice', 'very', 'too', 'just', 'only', 'even',
  'also', 'really', 'quite', 'rather', 'still', 'already', 'always', 'often', 'never', 'sometimes', 'usually', 'now',
  'today', 'yesterday', 'tomorrow', 'tonight', 'perhaps', 'maybe', 'almost', 'nearly', 'together', 'instead', 'else', 'ever',
  'do', 'does', 'did', 'done', 'am', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
  'can', 'could', 'will', 'would', 'shall', 'should', 'may', 'might', 'must', 'have', 'has', 'had', 'having',
  'all', 'any', 'both', 'each', 'either', 'neither', 'one', 'ones', 'some', 'none', 'few', 'many', 'much',
  'more', 'most', 'less', 'least', 'enough', 'other', 'another', 'own', 'same', 'such', 'little', 'several', 'every',
  'everyone', 'everybody', 'everything', 'someone', 'somebody', 'something', 'anyone', 'anybody', 'anything', 'nobody', 'nothing',
  'himself', 'herself', 'itself', 'myself', 'yourself', 'ourselves', 'themselves',
  'go', 'going', 'gone', 'went', 'come', 'came', 'get', 'got', 'make', 'made', 'take', 'took', 'put',
  'see', 'saw', 'know', 'knew', 'think', 'thought', 'say', 'said', 'tell', 'told', 'let', 'use', 'used',
  'way', 'time', 'thing', 'things', 'lot', 'kind', 'sort', 'part', 'number', 'point', 'case', 'fact', 'end', 'side', 'place',
]);

const SENSITIVE_TARGET_RE =
  /^(?:beer|wine|whiskey|whisky|vodka|alcohol|cigarette|cigar|drug|cocaine|heroin|gun|pistol|rifle|weapon|murder|suicide|war|soldier|army|battle|prison|crime|criminal|bomb|terrorist)$/i;

const STRICT_SENSITIVE_EN_RE =
  /\b(?:beer|wine|whiskey|whisky|vodka|alcohol|liquor|champagne|cocktail|sake|hangover|drunkard|drunken|cigarette|cigar|smoking|smoke|drug|cocaine|heroin|pub|barmaid|bartender|military|marry|marries|married|marriage|kiss|kisses|kissed|romantic|boyfriend|girlfriend|blood|bleeding|wound|funeral|widow|widower)\b|\b(?:drink|drank|drunk|drinking)\s+(?:too much|on an empty stomach|alcohol)\b|\bsurvived\s+(?:her|his|their)\s+(?:husband|wife|son|daughter|mother|father)\b/i;
const STRICT_SENSITIVE_ZH_RE = /(?:啤酒|白酒|红酒|葡萄酒|酒精|香槟|鸡尾酒|清酒|醉酒|喝醉|喝酒|饮酒|酒后|空腹喝|宿醉|贪杯|酒吧|酒馆|香烟|吸烟|抽烟|烟味|毒品|军事|结婚|嫁给|亲吻|恋爱|男朋友|女朋友|血|流血|伤口|葬礼|寡妇|鳏夫|去世|多活)/;

const STRICT_META_CONTEXT_EN_RE = /\b(?:tatoeba|already\s+exists|was\s+not\s+added|add\s+(?:a|this|another)\s+sentence|translate\s+this\s+sentence)\b/i;
const STRICT_META_CONTEXT_ZH_RE = /(?:句子.{0,12}已经存在|翻译这个句子)/;
const STRICT_COMPLEX_DISCOURSE_RE = /\b(?:it\s+goes\s+without\s+saying|it\s+seems\s+to\s+me|as\s+a\s+whole|it\s+is\s+true\s+that)\b|^\s*to\s+be\s+[a-z]+,\s+to\s+[a-z]+/i;
const STRICT_COMPLEX_CONTEXT_RE =
  /\b(?:out\s+of\s+business|do\s+harm\s+to|of\s+no\s+value|in\s+a\s+situation\s+to|sound\s+in\s+your\s+mind|flower\s+of\s+my\s+life|does\s+the\s+body\s+good|provide\s+(?:you|him|her|them|us)\s+(?:all|some|the)|does\s+not\s+agree\s+with\s+me)\b/i;
const STRICT_EN_GRAMMAR_RISK_RE =
  /\bthere\s+(?:were|are)\s+(?:a|an)\b|\bmake\s+(?:me|you|him|her|us|them|my|your|his|our|their)\s+[a-z]+\s+to\s+(?:eat|go|do|come|write|read|study|learn)\b/i;
const INVARIANT_PLURAL_NOUNS = new Set(['fish', 'sheep', 'deer']);

const STRICT_INITIAL_PROPER_TOKENS = new Set([
  'tom', 'mary', 'john', 'jane', 'bob', 'alice', 'ken', 'ann', 'anna', 'mike', 'sarah', 'scott', 'jim', 'jack', 'peter', 'paul', 'david', 'sam', 'ben', 'bill', 'henry', 'lucy', 'nancy', 'emily', 'brian', 'kevin', 'steve', 'chris', 'paris', 'london', 'tokyo', 'beijing', 'rome', 'washington', 'moscow', 'sydney', 'berlin', 'madrid', 'vienna', 'athens', 'cairo', 'america', 'american', 'english', 'french', 'japanese', 'chinese', 'australia', 'canada', 'canadian', 'britain', 'british', 'europe', 'european', 'asia', 'asian', 'africa', 'african', 'india', 'china', 'japan', 'korea', 'england', 'scotland', 'ireland', 'germany', 'france', 'italy', 'spain', 'russia', 'egypt',
]);

const NOUN_DETERMINERS = new Set([
  'a', 'an', 'the', 'this', 'that', 'these', 'those', 'my', 'your', 'his', 'her', 'its', 'our', 'their',
  'one', 'another', 'every', 'each', 'some', 'any', 'no', 'both', 'all',
]);

const NOUN_SCAN_STOPPERS = new Set([
  'i', 'you', 'he', 'she', 'it', 'we', 'they', 'me', 'him', 'her', 'us', 'them',
  'and', 'or', 'but', 'to', 'of', 'in', 'on', 'at', 'by', 'for', 'with', 'from', 'as', 'if', 'because', 'when', 'while',
  'am', 'is', 'are', 'was', 'were', 'be', 'been', 'being', 'do', 'does', 'did', 'have', 'has', 'had',
  'can', 'could', 'will', 'would', 'shall', 'should', 'may', 'might', 'must', 'not',
]);

const MASS_NOUN_TARGETS = new Set([
  'water', 'milk', 'juice', 'tea', 'coffee', 'coke', 'rice', 'bread', 'food', 'meat', 'fish', 'chicken', 'beef', 'honey',
  'butter', 'cheese', 'ice', 'snow', 'rain', 'grass', 'hair', 'homework', 'music', 'money', 'paper', 'soup', 'sugar', 'salt',
]);

const MASS_NOUN_PRECEDERS = new Set([
  'of', 'with', 'without', 'for', 'in', 'on', 'into', 'like', 'drink', 'drank', 'eat', 'ate', 'have', 'has', 'had',
  'need', 'needs', 'want', 'wants', 'love', 'loves', 'buy', 'bought', 'add', 'adds', 'make', 'makes', 'use', 'uses',
]);

const PHRASAL_PARTICLES = new Set(['off', 'on', 'up', 'down', 'out', 'over', 'away', 'back', 'around', 'through']);
const VERB_EVIDENCE_PRECEDERS = new Set([
  'to', 'can', 'could', 'will', 'would', 'shall', 'should', 'may', 'might', 'must', 'do', 'does', 'did', 'not',
  'i', 'you', 'we', 'they',
]);
const LINKING_VERBS = new Set(['am', 'is', 'are', 'was', 'were', 'be', 'been', 'being', 'feel', 'feels', 'felt', 'look', 'looks', 'looked', 'seem', 'seems', 'seemed', 'become', 'becomes', 'became', 'get', 'gets', 'got']);
const DEGREE_ADVERBS = new Set(['very', 'so', 'too', 'quite', 'rather', 'really', 'more', 'most', 'less', 'least', 'not']);
const POSSESSIVE_RE = /(?:['’]s|s['’])$/i;

const FIXED_IDIOM_PATTERNS: Array<{ target: string; regex: RegExp; reason: string }> = [
  { target: 'by', regex: /\bstep\s+by\s+step\b/i, reason: 'fixed-idiom-step-by-step' },
  { target: 'turn', regex: /\bturn\s+(?:off|on|up|down|over|around|into)\b/i, reason: 'phrasal-verb-context' },
  { target: 'look', regex: /\blook\s+(?:forward|after|up|at|like|out)\b/i, reason: 'phrasal-verb-context' },
  { target: 'talk', regex: /\btalk\s+back\b/i, reason: 'phrasal-verb-context' },
  { target: 'matter', regex: /\bno\s+matter\b/i, reason: 'fixed-idiom-no-matter' },
  { target: 'lot', regex: /\ba\s+lot\b/i, reason: 'fixed-idiom-a-lot' },
  { target: 'pay', regex: /\bpay\s+(?:attention|attention\s+to)\b/i, reason: 'fixed-idiom-pay-attention' },
  { target: 'good', regex: /\b(?:have\s+a\s+good\s+time|take\s+good\s+care)\b/i, reason: 'fixed-idiom-good-time-care' },
  { target: 'body', regex: /\b(?:does|do|did)\s+the\s+body\s+good\b/i, reason: 'fixed-idiom-body-good' },
  { target: 'heart', regex: /\bheart\s+of\s+(?:a|an|the)\s+(?:country|city|town|problem|matter|issue|story|business|machine|system)\b/i, reason: 'metaphorical-heart-context' },
  { target: 'lion', regex: /\b(?:dog|cat|man|woman|person)\s+(?:is|are|was|were)\s+a\s+lion\b|\blion\s+is\s+the\s+king\s+of\s+(?:the\s+)?(?:jungle|animals)\b/i, reason: 'metaphorical-animal-context' },
  { target: 'fresh', regex: /\bfresh\s+meat\s+loves\s+salt\b/i, reason: 'metaphorical-or-proverb-context' },
];

const CONTROLLED_ZH_CUE_VARIANTS: Record<string, readonly string[]> = {
  aeroplane: ['飞机'],
  airplane: ['飞机'],
  bike: ['自行车', '单车'],
  bicycle: ['自行车', '单车'],
  bird: ['鸟'],
  book: ['书', '书本'],
  bowl: ['碗'],
  brother: ['哥哥'],
  bus: ['公共汽车', '公交车', '巴士'],
  car: ['小汽车', '汽车', '车子'],
  cat: ['猫'],
  child: ['孩子', '小孩'],
  children: ['孩子', '儿童', '孩子们'],
  cloud: ['云'],
  dad: ['爸爸'],
  dog: ['狗'],
  door: ['门'],
  family: ['家人', '家庭'],
  father: ['父亲', '爸爸'],
  fish: ['鱼'],
  foot: ['脚'],
  hand: ['手'],
  head: ['头'],
  horse: ['马'],
  leg: ['腿'],
  moon: ['月亮'],
  rain: ['雨'],
  snow: ['雪'],
  star: ['星星'],
  sun: ['太阳'],
  tea: ['茶'],
  tree: ['树'],
  water: ['水'],
  grandfather: ['祖父', '爷爷', '外公'],
  grandma: ['祖母', '奶奶', '外婆'],
  grandmother: ['祖母', '奶奶', '外婆'],
  grandpa: ['祖父', '爷爷', '外公'],
  grandparent: ['祖父母', '祖父', '祖母', '爷爷', '奶奶', '外公', '外婆'],
  kid: ['孩子', '小孩'],
  mother: ['母亲', '妈妈'],
  parent: ['父母', '父亲', '母亲'],
  plane: ['飞机'],
  sister: ['姐姐'],
  television: ['电视'],
  tv: ['电视'],
};

const ZH_CUE_NEGATIVE_CONTEXTS: Record<string, RegExp> = {
  book: /(?:图书馆|书店|书包|书桌|书架)/,
  cat: /(?:熊猫)/,
  hand: /(?:手机|手表)/,
  water: /(?:水果|水平|水泥)/,
};

function splitTopics(value: string | undefined): string[] {
  return (value ?? '')
    .split(';')
    .map((topic) => topic.trim())
    .filter(Boolean);
}

export function parseCefrVocabularyProfiles(csvText: string): Map<string, CefrSense[]> {
  const result = new Map<string, CefrSense[]>();
  const seen = new Set<string>();
  for (const line of csvText.split(/\r?\n/).slice(1)) {
    if (!line.trim()) continue;
    const columns = parseCsvLine(line);
    const headword = columns[0]?.trim();
    const pos = columns[1]?.trim().toLowerCase();
    const level = columns[2]?.trim() as CefrLevel | undefined;
    if (!headword || !pos || !level || !CEFR_ORDER.includes(level)) continue;
    const topics = columns.slice(3, 6).flatMap((column) => splitTopics(column));
    for (const variant of headword.split('/')) {
      const key = normalizeTargetKey(variant.trim());
      if (!key) continue;
      const dedupeKey = `${key}|${pos}|${level}|${topics.join('|')}`;
      if (seen.has(dedupeKey)) continue;
      seen.add(dedupeKey);
      if (!result.has(key)) result.set(key, []);
      result.get(key)!.push({ pos, level, topics, headword: variant.trim() });
    }
  }
  return result;
}

function morphologyCandidates(word: string): string[] {
  const normalized = word.toLowerCase().replace(/’/g, "'");
  const candidates = new Set<string>([normalized]);
  if (normalized.endsWith("'s")) candidates.add(normalized.slice(0, -2));
  if (/[^aeiou]ies$/.test(normalized)) candidates.add(`${normalized.slice(0, -3)}y`);
  if (normalized.endsWith('es') && normalized.length > 3) candidates.add(normalized.slice(0, -2));
  if (normalized.endsWith('s') && normalized.length > 2) candidates.add(normalized.slice(0, -1));
  if (normalized.endsWith('ing') && normalized.length > 5) {
    const stem = normalized.slice(0, -3);
    candidates.add(stem);
    candidates.add(`${stem}e`);
    if (stem.length > 1 && stem.at(-1) === stem.at(-2)) candidates.add(stem.slice(0, -1));
  }
  if (normalized.endsWith('ed') && normalized.length > 4) {
    const stem = normalized.slice(0, -2);
    candidates.add(stem);
    candidates.add(`${stem}e`);
    if (stem.length > 1 && stem.at(-1) === stem.at(-2)) candidates.add(stem.slice(0, -1));
  }
  if (/[^aeiou]ied$/.test(normalized)) candidates.add(`${normalized.slice(0, -3)}y`);
  return Array.from(candidates);
}

function lookupCefrSenses(profiles: CefrProfileMap, token: string): readonly CefrSense[] {
  for (const candidate of morphologyCandidates(token)) {
    const exact = profiles.get(candidate);
    if (exact) return exact;
  }
  return [];
}

const hasSense = (senses: readonly CefrSense[], pos: string): boolean => senses.some((sense) => sense.pos === pos);

function hasNounSense(profiles: CefrProfileMap, token: EnglishToken | undefined): boolean {
  if (!token || !/[a-z]/i.test(token.text)) return false;
  return hasSense(lookupCefrSenses(profiles, token.normalized), 'noun');
}

function hasVerbSense(profiles: CefrProfileMap, token: EnglishToken | undefined): boolean {
  if (!token || !/[a-z]/i.test(token.text)) return false;
  return hasSense(lookupCefrSenses(profiles, token.normalized), 'verb');
}

function hasAdjectiveSense(profiles: CefrProfileMap, token: EnglishToken | undefined): boolean {
  if (!token || !/[a-z]/i.test(token.text)) return false;
  return hasSense(lookupCefrSenses(profiles, token.normalized), 'adjective');
}

function isClearlyNounOnly(profiles: CefrProfileMap, token: EnglishToken | undefined): boolean {
  if (!token || !/[a-z]/i.test(token.text)) return false;
  const senses = lookupCefrSenses(profiles, token.normalized);
  return hasSense(senses, 'noun') && !senses.some((sense) => sense.pos === 'verb' || sense.pos === 'adjective');
}

function isMalformedRepetitiveGloss(zh: string): boolean {
  return /^(.{2,5})\1+的?$/.test(zh);
}

function extractZhCues(entry: Pick<StrictPepEntry, 'key' | 'zh'>): { cues: string[]; malformedReasons: string[]; shortCueRejected: boolean } {
  const controlled = CONTROLLED_ZH_CUE_VARIANTS[entry.key] ?? [];
  const base = entry.zh.replace(/的$/, '').trim();
  const malformedReasons: string[] = [];
  if (isMalformedRepetitiveGloss(entry.zh)) malformedReasons.push('malformed-curriculum-gloss');
  if (!base || base.length > 10) malformedReasons.push('unusable-curriculum-gloss');

  const cues = new Set<string>();
  let shortCueRejected = false;
  for (const cue of [base, ...controlled]) {
    const normalized = cue.trim();
    if (!normalized) continue;
    if (normalized.length === 1 && !controlled.includes(normalized)) {
      shortCueRejected = true;
      continue;
    }
    cues.add(normalized);
  }
  return { cues: Array.from(cues).sort((a, b) => b.length - a.length || (a < b ? -1 : 1)), malformedReasons, shortCueRejected };
}

function hasValidZhCueOccurrence(zhSentence: string, cue: string, entry: Pick<StrictPepEntry, 'key'>): boolean {
  const negative = ZH_CUE_NEGATIVE_CONTEXTS[entry.key];
  if (!negative) return zhSentence.includes(cue);
  let index = zhSentence.indexOf(cue);
  while (index >= 0) {
    const windowText = zhSentence.slice(Math.max(0, index - 3), index + cue.length + 3);
    if (!negative.test(windowText)) return true;
    index = zhSentence.indexOf(cue, index + cue.length);
  }
  return false;
}

function findZhCueHit(zhSentence: string, cues: readonly string[], entry: Pick<StrictPepEntry, 'key' | 'zh'>): { cue: string; controlled: boolean } | null {
  const controlled = new Set(CONTROLLED_ZH_CUE_VARIANTS[entry.key] ?? []);
  for (const cue of cues) {
    if (hasValidZhCueOccurrence(zhSentence, cue, entry)) return { cue, controlled: controlled.has(cue) && cue !== entry.zh };
  }
  return null;
}

export function strictZhCuesForEntry(entry: Pick<StrictPepEntry, 'key' | 'zh'>): string[] {
  return extractZhCues(entry).cues;
}

export function strictZhCueHitForEntry(
  zhSentence: string,
  cues: readonly string[],
  entry: Pick<StrictPepEntry, 'key' | 'zh'>,
): { cue: string; controlled: boolean } | null {
  return findZhCueHit(zhSentence, cues, entry);
}

function cefrLevelRank(level: CefrLevel | null): number {
  return level ? CEFR_ORDER.indexOf(level) : CEFR_ORDER.length;
}

function chooseSupportedSense(entry: StrictPepEntry, profiles: CefrProfileMap): { targetType: StrictTargetType | null; sense: CefrSense | null; reasons: string[] } {
  const key = normalizeTargetKey(entry.en);
  const senses = profiles.get(key) ?? [];
  const pepToCefr: Record<string, StrictTargetType> = { n: 'noun', v: 'verb', adj: 'adjective' };
  const targetType = pepToCefr[entry.pos] ?? null;
  const reasons: string[] = [];
  if (!targetType) {
    reasons.push('unsupported-target-type');
    return { targetType: null, sense: null, reasons };
  }
  const cefrPos = targetType === 'noun' ? 'noun' : targetType === 'verb' ? 'verb' : 'adjective';
  const sense = senses
    .filter((item) => item.pos === cefrPos && (item.level === 'A1' || item.level === 'A2'))
    .sort((a, b) => cefrLevelRank(a.level) - cefrLevelRank(b.level))[0] ?? null;
  if (!sense) {
    reasons.push(senses.some((item) => item.pos === cefrPos) ? 'cefr-level-not-early-enough' : 'no-supported-cefr-pos-evidence');
  }
  return { targetType, sense, reasons };
}

function assessEntryEligibility(entry: StrictPepEntry, profiles: CefrProfileMap): {
  targetType: StrictTargetType | null;
  cefrSense: CefrSense | null;
  hardReasons: string[];
  softReasons: string[];
  zhCues: string[];
} {
  const hardReasons: string[] = [];
  const softReasons: string[] = [];
  if (entry.isPhrase) hardReasons.push('phrase-entry');
  if (CLOSED_OR_LIGHT_TARGETS.has(entry.key)) hardReasons.push('closed-class-or-light-target');
  if (/^[A-Z]/.test(entry.en)) hardReasons.push('capitalized-or-proper-target');
  if (SENSITIVE_TARGET_RE.test(entry.en)) hardReasons.push('sensitive-target');

  const cueInfo = extractZhCues(entry);
  hardReasons.push(...cueInfo.malformedReasons);
  if (cueInfo.shortCueRejected && cueInfo.cues.length === 0) softReasons.push('short-gloss-cue-uncontrolled');
  if (cueInfo.cues.length === 0 && !cueInfo.malformedReasons.length) softReasons.push('no-usable-zh-cue');

  const supported = chooseSupportedSense(entry, profiles);
  if (supported.reasons.includes('unsupported-target-type')) hardReasons.push('unsupported-target-type');
  for (const reason of supported.reasons) {
    if (reason !== 'unsupported-target-type') softReasons.push(reason);
  }
  if (supported.targetType === 'noun' && VERB_LIKE_NOUN_GLOSS_RE.test(entry.zh)) {
    hardReasons.push('pos-gloss-type-conflict');
  }

  if (supported.targetType === 'noun' && supported.sense) {
    const concreteTopic = supported.sense.topics.some((topic) => CONCRETE_CEFR_TOPICS.has(topic));
    if (!concreteTopic && !CONCRETE_NOUN_LEXICON.has(entry.key)) softReasons.push('no-concrete-noun-evidence');
  }

  return {
    targetType: supported.targetType,
    cefrSense: supported.sense,
    hardReasons: Array.from(new Set(hardReasons)),
    softReasons: Array.from(new Set(softReasons)),
    zhCues: cueInfo.cues,
  };
}

export function strictSensitiveReasons(candidate: Pick<StrictCandidateSentence, 'en' | 'zh'>): string[] {
  const reasons: string[] = [];
  if (STRICT_SENSITIVE_EN_RE.test(candidate.en)) reasons.push('strict-sensitive-context-en');
  if (STRICT_SENSITIVE_ZH_RE.test(candidate.zh)) reasons.push('strict-sensitive-context-zh');
  return reasons;
}

function strictTranslationQualityReasons(candidate: StrictCandidateSentence): string[] {
  const reasons: string[] = [];
  if (/带了眼镜/.test(candidate.zh)) reasons.push('strict-zh-wording-error');
  if (/\b(?:these|those)\s+[a-z]+s\b/i.test(candidate.en) && /这(?:本|个|只|件|把|条|张)/.test(candidate.zh)) {
    reasons.push('strict-zh-number-mismatch-risk');
  }
  return reasons;
}

function strictMetaAndProperNounReasons(candidate: StrictCandidateSentence, tokens: readonly EnglishToken[]): string[] {
  const reasons = new Set<string>();
  if (STRICT_META_CONTEXT_EN_RE.test(candidate.en) || STRICT_META_CONTEXT_ZH_RE.test(candidate.zh)) {
    reasons.add('strict-meta-context');
  }
  if (STRICT_COMPLEX_DISCOURSE_RE.test(candidate.en)) reasons.add('strict-complex-discourse');
  if (STRICT_COMPLEX_CONTEXT_RE.test(candidate.en)) reasons.add('strict-complex-or-metaphorical-context');
  if (STRICT_EN_GRAMMAR_RISK_RE.test(candidate.en)) reasons.add('strict-en-grammar-risk');
  const first = tokens[0];
  if (first) {
    const firstKey = first.normalized.replace(/(?:'s|’s)$/i, '');
    if (STRICT_INITIAL_PROPER_TOKENS.has(firstKey)) reasons.add('strict-proper-noun-context');
  }
  for (let index = 1; index < tokens.length; index += 1) {
    const token = tokens[index];
    if (/^[A-Z][a-z]/.test(token.text) && !/^(I|I'm|I've|I'll|I'd)$/.test(token.text)) {
      reasons.add('strict-proper-noun-context');
      break;
    }
  }
  return Array.from(reasons);
}

function assessStrictContextDifficulty(
  tokens: readonly EnglishToken[],
  target: TargetMatch,
  profiles: CefrProfileMap,
): { reasons: string[]; simple: boolean; intermediateCount: number; unlistedCount: number } {
  let intermediateCount = 0;
  let advancedCount = 0;
  let unlistedCount = 0;

  tokens.forEach((token, index) => {
    if (index >= target.tokenStart && index <= target.tokenEnd) return;
    if (!/[a-z]/i.test(token.text)) return;
    if (/(?:n't|'m|'re|'ve|'ll|'d|'s)$/i.test(token.normalized)) return;
    const senses = lookupCefrSenses(profiles, token.normalized);
    if (!senses.length) {
      unlistedCount += 1;
      return;
    }
    const easiestRank = Math.min(...senses.map((sense) => cefrLevelRank(sense.level)));
    if (easiestRank >= 3) advancedCount += 1;
    else if (easiestRank === 2) intermediateCount += 1;
  });

  const reasons: string[] = [];
  if (advancedCount > 0) reasons.push('strict-advanced-context');
  if (intermediateCount >= 2 || (intermediateCount >= 1 && unlistedCount >= 1) || unlistedCount >= 2) {
    reasons.push('strict-intermediate-or-unlisted-context');
  }
  return {
    reasons,
    simple: advancedCount === 0 && intermediateCount === 0 && unlistedCount === 0,
    intermediateCount,
    unlistedCount,
  };
}

function idiomReasons(entry: StrictPepEntry, tokens: readonly EnglishToken[], target: TargetMatch, profiles: CefrProfileMap): string[] {
  const reasons = new Set<string>();
  const sentence = tokens.map((token) => token.text).join(' ');
  for (const item of FIXED_IDIOM_PATTERNS) {
    if (item.target === entry.key && item.regex.test(sentence)) reasons.add(item.reason);
  }
  const next = tokens[target.tokenEnd + 1];
  const targetSenses = lookupCefrSenses(profiles, entry.key);
  if (next && PHRASAL_PARTICLES.has(next.normalized) && hasSense(targetSenses, 'verb')) {
    reasons.add('phrasal-verb-context');
  }
  return Array.from(reasons);
}

function assessNounUsage(tokens: readonly EnglishToken[], target: TargetMatch, entry: StrictPepEntry, profiles: CefrProfileMap): string[] {
  const reasons: string[] = [];
  const next = tokens[target.tokenEnd + 1];
  if (hasNounSense(profiles, next) && !hasAdjectiveSense(profiles, next)) reasons.push('noun-adjunct-compound');
  if (next && !entry.en.endsWith('s') && ['are', 'were', 'have', 'do', 'smell', 'look', 'seem', 'taste', 'feel'].includes(next.normalized)) {
    reasons.push('noun-number-ambiguous');
  }
  if (INVARIANT_PLURAL_NOUNS.has(entry.key)) {
    const beforeTarget = tokens.slice(Math.max(0, target.tokenStart - 5), target.tokenStart).map((token) => token.normalized).join(' ');
    if (/(?:^|\s)(?:there\s+(?:are|were)|many|few|several|these|those|all|some|a\s+lot\s+of|lots\s+of|plenty\s+of)\s*$/.test(beforeTarget)) {
      reasons.push('noun-number-ambiguous');
    }
  }

  let determinerEvidence = false;
  const scanStart = target.tokenStart - 1;
  const scanStop = Math.max(0, target.tokenStart - 4);
  for (let index = scanStart; index >= scanStop; index -= 1) {
    const token = tokens[index];
    const normalized = token.normalized;
    if (NOUN_DETERMINERS.has(normalized) || POSSESSIVE_RE.test(normalized)) {
      determinerEvidence = true;
      break;
    }
    if (NOUN_SCAN_STOPPERS.has(normalized)) break;
    const senses = lookupCefrSenses(profiles, normalized);
    const nounOnly = hasSense(senses, 'noun') && !senses.some((sense) => sense.pos === 'verb' || sense.pos === 'adjective');
    if (nounOnly || hasSense(senses, 'verb')) break;
  }

  const previous = tokens[target.tokenStart - 1];
  const massEvidence = MASS_NOUN_TARGETS.has(entry.key) && !!previous && MASS_NOUN_PRECEDERS.has(previous.normalized);
  if (!determinerEvidence && !massEvidence) reasons.push('noun-usage-not-evidenced');
  return reasons;
}

function assessVerbUsage(tokens: readonly EnglishToken[], target: TargetMatch): string[] {
  const previous = tokens[target.tokenStart - 1];
  if (!previous || !VERB_EVIDENCE_PRECEDERS.has(previous.normalized)) return ['verb-usage-not-evidenced'];
  return [];
}

function assessAdjectiveUsage(tokens: readonly EnglishToken[], target: TargetMatch, profiles: CefrProfileMap): string[] {
  const next = tokens[target.tokenEnd + 1];
  if (isClearlyNounOnly(profiles, next)) return [];

  const scanStart = target.tokenStart - 1;
  const scanStop = Math.max(0, target.tokenStart - 3);
  for (let index = scanStart; index >= scanStop; index -= 1) {
    const normalized = tokens[index].normalized;
    if (LINKING_VERBS.has(normalized)) return [];
    if (!DEGREE_ADVERBS.has(normalized)) break;
  }
  return ['adjective-usage-not-evidenced'];
}

function assessTargetUsage(
  targetType: StrictTargetType | null,
  tokens: readonly EnglishToken[],
  target: TargetMatch,
  entry: StrictPepEntry,
  profiles: CefrProfileMap,
): { reasons: string[]; positiveSignal: string | null } {
  if (targetType === 'noun') {
    const reasons = assessNounUsage(tokens, target, entry, profiles);
    return { reasons, positiveSignal: reasons.length === 0 ? 'literal-noun-usage' : null };
  }
  if (targetType === 'verb') {
    const reasons = assessVerbUsage(tokens, target);
    return { reasons, positiveSignal: reasons.length === 0 ? 'literal-verb-usage' : null };
  }
  if (targetType === 'adjective') {
    const reasons = assessAdjectiveUsage(tokens, target, profiles);
    return { reasons, positiveSignal: reasons.length === 0 ? 'literal-adjective-usage' : null };
  }
  return { reasons: ['unsupported-target-type'], positiveSignal: null };
}

function strictContextStyleScore(candidate: StrictCandidateSentence, tokens: readonly EnglishToken[]): number {
  let score = 0;
  if (candidate.en.trimEnd().endsWith('.')) score += 3;
  else score -= 2;

  const commaCount = (candidate.en.match(/,/g) ?? []).length;
  score -= commaCount;

  const clauseMarkers = new Set(['if', 'because', 'when', 'while', 'after', 'before', 'until', 'although', 'though', 'unless', 'since', 'whether']);
  const clauseCount = tokens.filter((token) => clauseMarkers.has(token.normalized)).length;
  score -= Math.min(3, clauseCount);

  const infinitiveCount = tokens.filter((token) => token.normalized === 'to').length;
  score -= Math.max(0, infinitiveCount - 1);

  const passiveCount = tokens.filter((token) => ['being', 'been'].includes(token.normalized)).length;
  score -= passiveCount;
  if (/^once\s+upon\s+a\s+time\b/i.test(candidate.en)) score -= 2;
  return score;
}

function targetSyntaxScore(
  targetType: StrictTargetType | null,
  tokens: readonly EnglishToken[],
  target: TargetMatch,
  entry: StrictPepEntry,
  profiles: CefrProfileMap,
): number {
  const previous = tokens[target.tokenStart - 1];
  const next = tokens[target.tokenEnd + 1];
  if (targetType === 'noun') {
    if (previous && (NOUN_DETERMINERS.has(previous.normalized) || POSSESSIVE_RE.test(previous.normalized))) return 5;
    if (MASS_NOUN_TARGETS.has(entry.key) && previous && MASS_NOUN_PRECEDERS.has(previous.normalized)) return 3;
    const beforePrevious = tokens[target.tokenStart - 2];
    if (
      previous &&
      beforePrevious &&
      hasAdjectiveSense(profiles, previous) &&
      (NOUN_DETERMINERS.has(beforePrevious.normalized) || POSSESSIVE_RE.test(beforePrevious.normalized))
    ) {
      return 3;
    }
    return 0;
  }
  if (targetType === 'adjective') {
    if (hasNounSense(profiles, next)) return 4;
    const scanStart = target.tokenStart - 1;
    const scanStop = Math.max(0, target.tokenStart - 3);
    for (let index = scanStart; index >= scanStop; index -= 1) {
      const normalized = tokens[index].normalized;
      if (LINKING_VERBS.has(normalized)) return 3;
      if (!DEGREE_ADVERBS.has(normalized)) break;
    }
    return 0;
  }
  if (targetType === 'verb') {
    if (!previous) return 0;
    if (['to', 'can', 'could', 'will', 'would', 'shall', 'should', 'may', 'might', 'must'].includes(previous.normalized)) return 4;
    if (['i', 'you', 'we', 'they', 'he', 'she'].includes(previous.normalized)) return 3;
    return 1;
  }
  return 0;
}

function concreteContextScore(tokens: readonly EnglishToken[], target: TargetMatch, profiles: CefrProfileMap): number {
  const grounded = new Set<string>();
  tokens.forEach((token, index) => {
    if (index >= target.tokenStart && index <= target.tokenEnd) return;
    const candidates = morphologyCandidates(token.normalized);
    const concreteLexicalItem = candidates.some((candidate) => CONCRETE_NOUN_LEXICON.has(candidate));
    const concreteTopic = lookupCefrSenses(profiles, token.normalized).some(
      (sense) => sense.pos === 'noun' && sense.topics.some((topic) => HIGH_CONCRETE_CEFR_TOPICS.has(topic)),
    );
    if (concreteLexicalItem || concreteTopic) grounded.add(candidates[0] ?? token.normalized);
  });
  return Math.min(2, grounded.size);
}

function concreteTargetScore(entry: StrictPepEntry, targetType: StrictTargetType | null, cefrSense: CefrSense | null): number {
  if (targetType !== 'noun' || !cefrSense) return 0;
  if (ABSTRACT_NOUN_DEMOTED_TARGETS.has(entry.key)) return -10;
  if (RELATIONAL_NOUN_DEMOTED_TARGETS.has(entry.key)) return -4;
  if (CONCRETE_NOUN_LEXICON.has(entry.key)) return 10;
  if (cefrSense.topics.some((topic) => HIGH_CONCRETE_CEFR_TOPICS.has(topic))) return 8;
  if (cefrSense.topics.some((topic) => CONCRETE_CEFR_TOPICS.has(topic))) return 2;
  return 0;
}

function assessStrictCandidate(
  entry: StrictPepEntry,
  targetType: StrictTargetType | null,
  cefrSense: CefrSense | null,
  zhCues: readonly string[],
  candidate: StrictCandidateSentence,
  profiles: CefrProfileMap,
  acceptanceBlockers: readonly string[],
): StrictCandidateAssessment {
  const tokens = tokenizeEnglish(candidate.en);
  const reasons: string[] = [...acceptanceBlockers];
  const positiveSignals: string[] = [];

  for (const flag of candidate.flags) reasons.push(`quality-flag-${flag}`);
  if (candidate.target.matchType !== 'exact') reasons.push('non-exact-target-match');
  if (candidate.target.occurrences !== 1) reasons.push('multiple-target-occurrences-strict');
  if (candidate.target.tokenStart === 0 || candidate.target.tokenEnd === tokens.length - 1) reasons.push('target-at-edge-strict');
  if (tokens.length < 6 || tokens.length > 12) reasons.push('strict-context-length-out-of-range');
  else positiveSignals.push('strict-context-length-in-range');
  if (/[;:—]/.test(candidate.en)) reasons.push('strict-complex-punctuation');

  reasons.push(...strictSensitiveReasons(candidate));
  reasons.push(...strictTranslationQualityReasons(candidate));
  reasons.push(...strictMetaAndProperNounReasons(candidate, tokens));
  const contextDifficulty = assessStrictContextDifficulty(tokens, candidate.target, profiles);
  reasons.push(...contextDifficulty.reasons);
  reasons.push(...idiomReasons(entry, tokens, candidate.target, profiles));

  const cueHit = findZhCueHit(candidate.zh, zhCues, entry);
  if (!cueHit) reasons.push('zh-gloss-cue-not-expressed');
  else positiveSignals.push(cueHit.controlled ? 'controlled-zh-variant-expressed' : 'zh-gloss-expressed');

  const usage = assessTargetUsage(targetType, tokens, candidate.target, entry, profiles);
  reasons.push(...usage.reasons);
  if (usage.positiveSignal) positiveSignals.push(usage.positiveSignal);

  if (candidate.flags.length === 0) positiveSignals.push('clean-machine-quality');
  if (candidate.target.matchType === 'exact' && candidate.target.occurrences === 1) positiveSignals.push('exact-single-target');
  if (cefrSense) positiveSignals.push('cefr-pos-level-match');
  if (cefrSense?.topics.some((topic) => CONCRETE_CEFR_TOPICS.has(topic)) || (targetType === 'noun' && CONCRETE_NOUN_LEXICON.has(entry.key))) {
    positiveSignals.push('concrete-noun-evidence');
  }
  if (!strictSensitiveReasons(candidate).length) positiveSignals.push('school-age-safe-screen');
  if (contextDifficulty.simple) positiveSignals.push('simple-cefr-context');

  const uniquePositiveSignals = Array.from(new Set(positiveSignals));
  const uniqueReasons = Array.from(new Set(reasons));
  const accepted = uniqueReasons.length === 0;
  const cueStrength = cueHit ? (cueHit.cue.length >= 2 ? 8 : 5) : 0;
  const lengthScore = Math.max(0, 6 - Math.abs(9 - tokens.length));
  const topicScore = cefrSense?.topics.some((topic) => CONCRETE_CEFR_TOPICS.has(topic)) ? 4 : 0;
  const simpleScore = contextDifficulty.simple ? 6 : contextDifficulty.intermediateCount === 0 && contextDifficulty.unlistedCount === 0 ? 2 : 0;
  const strictScore =
    candidate.qualityScore +
    cueStrength +
    lengthScore +
    topicScore +
    simpleScore +
    concreteTargetScore(entry, targetType, cefrSense) +
    strictContextStyleScore(candidate, tokens) +
    targetSyntaxScore(targetType, tokens, candidate.target, entry, profiles) +
    concreteContextScore(tokens, candidate.target, profiles);

  return {
    candidate,
    tokens,
    accepted,
    reasons: uniqueReasons,
    positiveSignals: uniquePositiveSignals,
    cueHit,
    strictScore,
  };
}

function compareAssessments(a: StrictCandidateAssessment, b: StrictCandidateAssessment): number {
  if (a.strictScore !== b.strictScore) return b.strictScore - a.strictScore;
  if (a.candidate.engId !== b.candidate.engId) return a.candidate.engId - b.candidate.engId;
  return a.candidate.cmnId - b.candidate.cmnId;
}

const increment = (counts: Record<string, number>, reason: string): void => {
  counts[reason] = (counts[reason] ?? 0) + 1;
};

const REGRESSION_CONTEXT_PROBES: Record<string, RegExp> = {
  to: /\blooking\s+forward\s+to\b/i,
  by: /\bstep\s+by\s+step\b/i,
  turn: /\bturn\s+off\b/i,
  watch: /\bgold\s+watch\b/i,
  drink: /\b(?:drink|drinking|drank|drunk)\s+(?:on\s+an\s+empty\s+stomach|too\s+much)\b|空腹喝|喝酒/i,
};

function chooseExampleRejected(assessments: readonly StrictCandidateAssessment[]): StrictCandidateAssessment | null {
  const rejected = assessments.filter((assessment) => !assessment.accepted);
  if (!rejected.length) return null;
  const probe = REGRESSION_CONTEXT_PROBES[rejected[0]?.candidate.entryKey ?? ''];
  const probeMatches = probe ? rejected.filter((assessment) => probe.test(assessment.candidate.en) || probe.test(assessment.candidate.zh)) : [];
  const precisionRelevant = rejected.filter((assessment) =>
    assessment.reasons.some((reason) => /(?:strict-sensitive|phrasal-verb|fixed-idiom|metaphorical)/.test(reason)),
  );
  const candidates = probeMatches.length ? probeMatches : precisionRelevant.length ? precisionRelevant : rejected;
  return candidates.sort((a, b) => {
    if (a.reasons.length !== b.reasons.length) return a.reasons.length - b.reasons.length;
    return compareAssessments(a, b);
  })[0];
}

export function evaluateStrictWordContexts(options: {
  entries: readonly StrictPepEntry[];
  states: ReadonlyMap<string, StrictEntryCandidateState>;
  cefrProfiles: CefrProfileMap;
  targetEntryCount?: number;
}): StrictSelection {
  const evaluations: StrictEntryEvaluation[] = [];

  for (const entry of options.entries) {
    const eligibility = assessEntryEligibility(entry, options.cefrProfiles);
    const pool = options.states.get(entry.key)?.pool ?? [];
    const nounConcreteMissing =
      eligibility.targetType === 'noun' &&
      !!eligibility.cefrSense &&
      !eligibility.cefrSense.topics.some((topic) => CONCRETE_CEFR_TOPICS.has(topic)) &&
      !CONCRETE_NOUN_LEXICON.has(entry.key);
    const acceptanceBlockers = [
      ...(eligibility.cefrSense ? [] : ['no-supported-cefr-pos-evidence']),
      ...(nounConcreteMissing ? ['no-concrete-noun-evidence'] : []),
    ];
    const assessments = pool
      .map((candidate) =>
        assessStrictCandidate(entry, eligibility.targetType, eligibility.cefrSense, eligibility.zhCues, candidate, options.cefrProfiles, acceptanceBlockers),
      )
      .sort(compareAssessments);
    const accepted = assessments.filter((assessment) => assessment.accepted);
    const candidateRejectionReasons: Record<string, number> = {};
    for (const assessment of assessments) {
      for (const reason of assessment.reasons) increment(candidateRejectionReasons, reason);
    }

    const senseMismatchCount = assessments.filter(
      (assessment) => assessment.reasons.length === 1 && assessment.reasons[0] === 'zh-gloss-cue-not-expressed',
    ).length;
    const idiomaticCount = assessments.filter((assessment) =>
      assessment.reasons.some((reason) => reason === 'phrasal-verb-context' || reason.startsWith('fixed-idiom-')),
    ).length;

    const reasons = [...eligibility.hardReasons];
    let state: StrictReviewState;
    if (eligibility.hardReasons.length > 0) {
      state = 'quarantined';
    } else if (accepted.length > 0) {
      state = 'strict-auto-selected';
    } else if (senseMismatchCount > 0 && eligibility.zhCues.length > 0) {
      state = 'quarantined';
      reasons.push('zh-gloss-absent-in-literal-context');
    } else if (idiomaticCount > 0) {
      state = 'quarantined';
      reasons.push('idiomatic-context-dominant');
    } else {
      state = 'needs-review';
    }

    if (state === 'needs-review') {
      reasons.push(...eligibility.softReasons);
      if (pool.length === 0) reasons.push('no-candidate-pool');
      else if (accepted.length === 0) {
        const dominant = Object.entries(candidateRejectionReasons).sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1))[0];
        if (dominant) reasons.push(`dominant-candidate-rejection-${dominant[0]}`);
      }
    }

    evaluations.push({
      entry,
      targetType: eligibility.targetType,
      cefrSense: eligibility.cefrSense,
      zhCues: eligibility.zhCues,
      state,
      reasons: Array.from(new Set(reasons)),
      candidateRejectionReasons,
      acceptedCandidateCount: accepted.length,
      acceptedCandidates: accepted,
      bestCandidate: accepted[0] ?? null,
      exampleRejectedCandidate: chooseExampleRejected(assessments),
    });
  }

  const targetEntryCount = options.targetEntryCount ?? STRICT_TARGET_ENTRY_COUNT;
  const laneCaps: Record<StrictTargetType, number> = { noun: 110, adjective: 15, verb: 15 };
  const typeOrder: StrictTargetType[] = ['noun', 'adjective', 'verb'];
  const eligible = evaluations.filter((evaluation) => evaluation.state === 'strict-auto-selected' && evaluation.bestCandidate);
  const compareEntries = (a: StrictEntryEvaluation, b: StrictEntryEvaluation): number => {
    if ((a.bestCandidate?.strictScore ?? 0) !== (b.bestCandidate?.strictScore ?? 0)) {
      return (b.bestCandidate?.strictScore ?? 0) - (a.bestCandidate?.strictScore ?? 0);
    }
    const cefrDiff = cefrLevelRank(a.cefrSense?.level ?? null) - cefrLevelRank(b.cefrSense?.level ?? null);
    if (cefrDiff !== 0) return cefrDiff;
    if (a.entry.pepLevel !== b.entry.pepLevel) return a.entry.pepLevel - b.entry.pepLevel;
    return a.entry.key < b.entry.key ? -1 : a.entry.key > b.entry.key ? 1 : 0;
  };

  const selected: StrictEntryEvaluation[] = [];
  const selectedKeys = new Set<string>();
  const usedPairs = new Set<string>();
  const pairKey = (assessment: StrictCandidateAssessment): string => `${assessment.candidate.engId}:${assessment.candidate.cmnId}`;
  const trySelect = (evaluation: StrictEntryEvaluation): boolean => {
    if (selected.length >= targetEntryCount || selectedKeys.has(evaluation.entry.key)) return false;
    const candidate = evaluation.acceptedCandidates.find((assessment) => !usedPairs.has(pairKey(assessment)));
    if (!candidate) return false;
    evaluation.bestCandidate = candidate;
    selected.push(evaluation);
    selectedKeys.add(evaluation.entry.key);
    usedPairs.add(pairKey(candidate));
    return true;
  };

  for (const targetType of typeOrder) {
    const lane = eligible.filter((evaluation) => evaluation.targetType === targetType).sort(compareEntries);
    let laneSelected = 0;
    for (const evaluation of lane) {
      if (selected.length >= targetEntryCount || laneSelected >= laneCaps[targetType]) break;
      if (trySelect(evaluation)) laneSelected += 1;
    }
  }
  if (selected.length < targetEntryCount) {
    for (const evaluation of eligible.sort(compareEntries)) {
      if (selected.length >= targetEntryCount) break;
      trySelect(evaluation);
    }
  }

  for (const evaluation of eligible) {
    if (!selectedKeys.has(evaluation.entry.key)) {
      evaluation.state = 'needs-review';
      evaluation.reasons = Array.from(new Set([...evaluation.reasons, 'eligible-over-budget']));
    }
  }

  selected.sort((a, b) => {
    const typeDiff = typeOrder.indexOf(a.targetType!) - typeOrder.indexOf(b.targetType!);
    if (typeDiff !== 0) return typeDiff;
    return compareEntries(a, b);
  });

  return { evaluations, selected, targetEntryCount };
}

function internValue(values: string[], map: Map<string, number>, value: string): number {
  const existing = map.get(value);
  if (existing !== undefined) return existing;
  const index = values.length;
  values.push(value);
  map.set(value, index);
  return index;
}

export function assembleStrictWordContextArtifact(options: {
  selection: StrictSelection;
  sourceFiles: {
    pep: StrictSourceFileInfo[];
    tatoeba: StrictSourceFileInfo[];
    cefrj: StrictSourceFileInfo[];
  };
  revision: string;
}): Record<string, unknown> {
  const users: string[] = [];
  const userIndexes = new Map<string, number>();
  const reasonIndexes = new Map<string, number>(STRICT_SELECTION_REASONS.map((reason, index) => [reason, index]));
  const artifactEntries: unknown[][] = [];
  const artifactSentences: unknown[][] = [];

  options.selection.selected.forEach((evaluation, entryIndex) => {
    const { entry, cefrSense, bestCandidate } = evaluation;
    artifactEntries.push([
      entry.id,
      entry.pepIds.join('|'),
      entry.en,
      entry.zh,
      STRICT_SCHOOL_VOCABULARY.indexOf(entry.school),
      entry.pepLevel,
      entry.pos,
      cefrSense?.level ?? entry.cefr,
      cefrSense?.pos ?? '',
      (cefrSense?.topics ?? []).join(';'),
      evaluation.acceptedCandidateCount,
      entryIndex + 1,
    ]);

    if (!bestCandidate) return;
    const sentence = bestCandidate.candidate;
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
      sentence.flags.map((flag) => QUALITY_FLAGS.indexOf(flag)).filter((index) => index >= 0),
      STRICT_REVIEW_STATES.indexOf('strict-auto-selected'),
      bestCandidate.positiveSignals.map((reason) => reasonIndexes.get(reason)).filter((index) => index !== undefined),
      internValue(users, userIndexes, sentence.engUser),
      internValue(users, userIndexes, sentence.cmnUser),
    ]);
  });

  const reviewStateCounts: Record<StrictReviewState, number> = {
    'strict-auto-selected': 0,
    'needs-review': 0,
    'quarantined': 0,
  };
  const entryReasonCounts: Record<string, number> = {};
  const candidateRejectionReasons: Record<string, number> = {};
  for (const evaluation of options.selection.evaluations) {
    reviewStateCounts[evaluation.state] += 1;
    for (const reason of evaluation.reasons) increment(entryReasonCounts, reason);
    for (const [reason, count] of Object.entries(evaluation.candidateRejectionReasons)) {
      candidateRejectionReasons[reason] = (candidateRejectionReasons[reason] ?? 0) + count;
    }
  }

  const targetTypeCounts: Record<string, number> = {};
  for (const evaluation of options.selection.selected) {
    const key = evaluation.targetType ?? 'unknown';
    targetTypeCounts[key] = (targetTypeCounts[key] ?? 0) + 1;
  }

  const baseArtifact: Record<string, unknown> = {
    format: STRICT_WORD_CONTEXT_FORMAT,
    artifactId: `word-context-strict-${options.selection.targetEntryCount}`,
    generator: {
      name: 'scripts/build-word-context-pack.ts + scripts/word-context-strict.ts',
      version: STRICT_WORD_CONTEXT_GENERATOR_VERSION,
      chineseNormalization: {
        library: 'opencc-js',
        version: '1.4.2',
        scope: 'build-time only',
      },
    },
    revision: options.revision,
    selection: {
      targetEntryCount: options.selection.targetEntryCount,
      selectedEntryCount: options.selection.selected.length,
      maxSentencesPerEntry: STRICT_MAX_SENTENCES_PER_ENTRY,
      ordering:
        'precision lanes: concrete-evidence nouns first with small adjective/verb lanes; within each lane strict score descending, CEFR A1→A2, PEP level, deterministic lexical tie-break; one exact-match sentence per entry',
      reviewStateMeaning:
        'strict-auto-selected means deterministic machine selection only; it is not human approval. needs-review and quarantined rows are evidence outputs, not cloze source rows.',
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
        files: options.sourceFiles.tatoeba,
      },
      {
        id: 'cefrj-vocabulary-profile-1.5',
        role: 'CEFR POS, level, and topic metadata',
        license: 'Research and commercial use permitted with citation; copyright Tono Laboratory at TUFS',
        citation:
          'The CEFR-J Wordlist Version 1.5. Compiled by Yukio Tono, Tokyo University of Foreign Studies. Retrieved from http://www.cefr-j.org/download.html.',
        files: options.sourceFiles.cefrj,
      },
    ],
    requiredNotices: [
      'Tatoeba sentence data is used under CC BY 2.0 FR. Attribution to the Tatoeba Project and the license notice must remain visible wherever this artifact or derivative cloze questions are distributed.',
      'CEFR-J vocabulary metadata requires citation of The CEFR-J Wordlist Version 1.5, compiled by Yukio Tono, Tokyo University of Foreign Studies.',
      'Chinese sentences were normalized from Traditional to Simplified Chinese at build time with opencc-js; strict rows use originally simplified rows unless the machine flag pipeline changes.',
      'strict-auto-selected is deterministic machine selection, not human approval.',
    ],
    vocabularies: {
      schools: STRICT_SCHOOL_VOCABULARY,
      scriptStatuses: SCRIPT_STATUS_VOCABULARY,
      targetMatches: TARGET_MATCH_VOCABULARY,
      reviewStates: STRICT_REVIEW_STATES,
      selectionReasons: STRICT_SELECTION_REASONS,
      qualityFlags: QUALITY_FLAGS,
    },
    stats: {
      inputPepEntryCount: options.selection.evaluations.length,
      selectedEntryCount: options.selection.selected.length,
      selectedSentenceCount: artifactSentences.length,
      entriesWithoutSentences: options.selection.selected.length - artifactSentences.length,
      reviewStateCounts,
      entryReasonCounts,
      candidateRejectionReasons,
      targetTypeCounts,
    },
    entryFields: STRICT_ENTRY_FIELDS,
    entries: artifactEntries,
    sentenceFields: STRICT_SENTENCE_FIELDS,
    users,
    sentences: artifactSentences,
  };

  return {
    ...baseArtifact,
    checksum: computeArtifactChecksum(baseArtifact),
  };
}

function decodeStrictEntry(artifact: Record<string, unknown>, row: unknown[]): Record<string, unknown> {
  const vocabularies = artifact.vocabularies as Record<string, readonly string[]>;
  const obj: Record<string, unknown> = {};
  STRICT_ENTRY_FIELDS.forEach((field, index) => {
    obj[field] = row[index];
  });
  obj.school = vocabularies.schools[row[4] as number];
  delete obj.schoolIndex;
  return obj;
}

function decodeStrictSentence(artifact: Record<string, unknown>, row: unknown[]): Record<string, unknown> {
  const vocabularies = artifact.vocabularies as Record<string, readonly string[]>;
  const users = artifact.users as string[];
  const obj: Record<string, unknown> = {};
  STRICT_SENTENCE_FIELDS.forEach((field, index) => {
    obj[field] = row[index];
  });
  obj.scriptStatus = vocabularies.scriptStatuses[row[6] as number];
  obj.targetMatch = vocabularies.targetMatches[row[10] as number];
  obj.qualityFlags = (row[12] as number[]).map((index) => vocabularies.qualityFlags[index]);
  obj.reviewState = vocabularies.reviewStates[row[13] as number];
  obj.selectionReasons = (row[14] as number[]).map((index) => vocabularies.selectionReasons[index]);
  obj.engUser = users[row[15] as number];
  obj.cmnUser = users[row[16] as number];
  for (const field of ['scriptStatusIndex', 'targetMatchIndex', 'qualityFlagIndexes', 'reviewStateIndex', 'selectionReasonIndexes', 'engUserIndex', 'cmnUserIndex']) {
    delete obj[field];
  }
  return obj;
}

function evaluationEvidenceItem(evaluation: StrictEntryEvaluation, useAccepted: boolean): Record<string, unknown> {
  const assessment = useAccepted || evaluation.reasons.includes('eligible-over-budget') ? evaluation.bestCandidate : evaluation.exampleRejectedCandidate;
  const item: Record<string, unknown> = {
    reviewState: evaluation.state,
    reasons: evaluation.reasons,
    entry: {
      id: evaluation.entry.id,
      en: evaluation.entry.en,
      zh: evaluation.entry.zh,
      pepPos: evaluation.entry.pos,
      cefrPos: evaluation.cefrSense?.pos ?? null,
      cefrLevel: evaluation.cefrSense?.level ?? null,
      cefrTopics: evaluation.cefrSense?.topics ?? [],
      targetType: evaluation.targetType,
      zhCues: evaluation.zhCues,
    },
    acceptedCandidateCount: evaluation.acceptedCandidateCount,
  };
  if (assessment) {
    item.candidateEvidenceType = assessment.accepted ? 'accepted-machine-candidate' : 'rejected-example';
    item.sentence = {
      engSentenceId: assessment.candidate.engId,
      cmnSentenceId: assessment.candidate.cmnId,
      en: assessment.candidate.en,
      zh: assessment.candidate.zh,
      targetSurface: assessment.candidate.target.surface,
      qualityFlags: assessment.candidate.flags,
      rejectionReasons: assessment.reasons,
      selectionReasons: assessment.positiveSignals,
      engUser: assessment.candidate.engUser,
      cmnUser: assessment.candidate.cmnUser,
    };
    item.clozePreview = `${assessment.candidate.en.slice(0, assessment.candidate.target.start)}_____${assessment.candidate.en.slice(assessment.candidate.target.end)}`;
  }
  return item;
}

function sampleEvenly<T>(items: readonly T[], count: number): T[] {
  if (items.length <= count) return [...items];
  const out: T[] = [];
  for (let index = 0; index < count; index += 1) {
    out.push(items[Math.floor((index * (items.length - 1)) / Math.max(1, count - 1))]);
  }
  return out;
}

function prioritizedSample(items: readonly StrictEntryEvaluation[], count: number, priorityKeys: readonly string[]): StrictEntryEvaluation[] {
  const prioritized = priorityKeys
    .map((key) => items.find((item) => item.entry.key === key))
    .filter((item): item is StrictEntryEvaluation => !!item);
  const prioritySet = new Set(prioritized.map((item) => item.entry.key));
  const rest = items.filter((item) => !prioritySet.has(item.entry.key));
  return [...prioritized, ...sampleEvenly(rest, Math.max(0, count - prioritized.length))];
}

export function createStrictReviewEvidence(
  artifact: Record<string, unknown>,
  selection: StrictSelection,
): Record<string, unknown> {
  const priorityKeys = ['to', 'by', 'turn', 'watch', 'really', 'good', 'drink'];
  const quarantined = selection.evaluations.filter((evaluation) => evaluation.state === 'quarantined');
  const needsReview = selection.evaluations.filter((evaluation) => evaluation.state === 'needs-review');

  return {
    format: 'brainrush-word-context-strict-review/v1',
    artifactId: artifact.artifactId,
    checksum: artifact.checksum,
    humanReviewStatus: 'No row is manually approved. strict-auto-selected is deterministic machine selection; quarantined and needs-review are explicit non-shipping states.',
    selectionMethod:
      'strict artifact rows are limited to exact single-target matches with clean machine flags, expressed Chinese gloss cues, POS/use evidence, strict length bounds, and expanded sensitive-topic screens; examples below are deterministic, with known regression probes prioritized',
    counts: {
      selected: selection.selected.length,
      needsReview: needsReview.length,
      quarantined: quarantined.length,
    },
    acceptedExamples: sampleEvenly(selection.selected, 30).map((evaluation) => evaluationEvidenceItem(evaluation, true)),
    quarantinedExamples: prioritizedSample(quarantined, 30, priorityKeys).map((evaluation) => evaluationEvidenceItem(evaluation, false)),
    needsReviewExamples: prioritizedSample(needsReview, 30, priorityKeys).map((evaluation) => evaluationEvidenceItem(evaluation, false)),
  };
}

export function makeStrictValidationReport(
  artifact: Record<string, unknown>,
  artifactJson: string,
  selection: StrictSelection,
): Record<string, unknown> {
  const rawBytes = Buffer.byteLength(artifactJson, 'utf8');
  const gzipBytes = gzipSync(Buffer.from(artifactJson, 'utf8')).length;
  const stats = artifact.stats as {
    inputPepEntryCount: number;
    selectedEntryCount: number;
    selectedSentenceCount: number;
    entriesWithoutSentences: number;
    reviewStateCounts: Record<StrictReviewState, number>;
    entryReasonCounts: Record<string, number>;
    candidateRejectionReasons: Record<string, number>;
    targetTypeCounts: Record<string, number>;
  };
  return {
    format: 'brainrush-word-context-strict-validation/v1',
    artifact: STRICT_WORD_CONTEXT_OUTPUT_REL,
    artifactId: artifact.artifactId,
    revision: artifact.revision,
    checksum: artifact.checksum,
    deterministicChecksumAlgorithm: 'sha256 over canonical JSON with checksum field removed; object keys sorted recursively',
    sizes: {
      rawBytes,
      gzipBytes,
      rawKiB: Number((rawBytes / 1024).toFixed(2)),
      gzipKiB: Number((gzipBytes / 1024).toFixed(2)),
      withinStrictRawBudget: rawBytes <= STRICT_RAW_BUDGET_BYTES,
      strictRawBudgetBytes: STRICT_RAW_BUDGET_BYTES,
    },
    coverage: {
      inputPepEntries: stats.inputPepEntryCount,
      selectedEntries: stats.selectedEntryCount,
      selectedSentences: stats.selectedSentenceCount,
      entriesWithoutSentences: stats.entriesWithoutSentences,
      targetEntryCount: selection.targetEntryCount,
      targetTypeCounts: stats.targetTypeCounts,
    },
    reviewStates: stats.reviewStateCounts,
    filtering: {
      entryReasonCounts: stats.entryReasonCounts,
      candidateRejectionReasons: stats.candidateRejectionReasons,
    },
    precisionPolicy: [
      'Only single-word noun, verb, and adjective targets with corroborating CEFR-J A1/A2 POS evidence are eligible; phrases, closed-class/light targets, proper targets, sensitive targets, malformed curriculum glosses, and noun entries with verb-like Chinese glosses are quarantined.',
      'Nouns are selected only with concrete CEFR topic evidence or a small controlled concrete-noun lexicon; abstract targets are demoted, noun use must have local determiner/possessive or controlled mass-noun evidence, noun adjuncts and number-ambiguous invariant plurals are rejected.',
      'Verb and adjective use must have simple literal syntax evidence; phrasal-verb, fixed-idiom, metaphorical/proverbial, complex-discourse, and machine-detected grammar-risk contexts are rejected.',
      'The paired Chinese sentence must express the curriculum gloss or a controlled target-specific variant; selected negative-compound contexts, obvious Chinese wording errors, and explicit singular/plural contradictions are rejected.',
      'Only exact, single-occurrence, non-edge target matches with zero pilot quality flags and 6–12 token contexts are accepted; proper-noun, meta-corpus, over-advanced, and multi-difficult/unlisted contexts are additionally rejected.',
      'The strict slice uses the baseline sensitive-topic gates plus mechanical alcohol-by-implication patterns (for example drink/drinking on an empty stomach or 空腹喝), smoke/drug/blood/violence-adjacent terms, military/romantic adult contexts, and death-by-implication patterns.',
      'strict-auto-selected is not human approval; needs-review and quarantined are explicit non-shipping states.',
    ],
    remainingSemanticRisks: [
      'No strict row is manually approved; deterministic cues reduce but do not eliminate translation and sense errors.',
      'Chinese has no whitespace, so short gloss-cue matching can still false-positive inside larger words even with controlled variants.',
      'CEFR-J POS/topic metadata verifies word-level evidence but not the sense intended by the PEP curriculum row.',
      'Noun/verb/adjective syntax evidence is heuristic and cannot fully parse Tatoeba sentences.',
      'Sensitive-topic filtering is mechanical; implication, euphemism, sarcasm, factual nonsense, and unrecognized metaphor/proverb use remain possible.',
      'Tatoeba contributor translations may be natural rather than literal, so a correct cloze sentence can still require curriculum adaptation before runtime use.',
    ],
  };
}
