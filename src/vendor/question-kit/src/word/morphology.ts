import type {
  CefrLevel,
  GeneratedQuestion,
  GradeBand,
  QuestionOption,
  ResponseMode,
  Rng,
} from '../core/contracts.ts';
import type { PackPayload } from '../core/contracts.ts';
import { shuffleInPlace } from '../core/rng.ts';
import { findWordIndex, GRADE_BANDS, parseGradeId, type VocabStore } from './decode.ts';

export type MorphTaskType =
  | 'plural'
  | 'past'
  | 'pastParticiple'
  | 'ing'
  | 'comparative'
  | 'superlative';

export interface MorphVerbEntry {
  readonly base: string;
  readonly pasts: readonly string[];
  readonly pps: readonly string[];
  readonly gradeId: number;
}

export interface MorphNounEntry {
  readonly singular: string;
  readonly plural: string;
  readonly gradeId: number;
}

export interface MorphStore {
  readonly verbs: readonly MorphVerbEntry[];
  readonly nouns: readonly MorphNounEntry[];
  readonly verbByBase: ReadonlyMap<string, number>;
  readonly nounByBase: ReadonlyMap<string, number>;
  readonly verbsByGrade: readonly (readonly number[])[];
  readonly nounsByGrade: readonly (readonly number[])[];
  readonly verbsUpToGrade: readonly (readonly number[])[];
  readonly nounsUpToGrade: readonly (readonly number[])[];
}

const DOUBLE_VERB_CVC = new Set([
  'stop',
  'plan',
  'shop',
  'drop',
  'chat',
  'clap',
  'nod',
  'hug',
  'jog',
  'skip',
  'slip',
  'run',
  'swim',
  'sit',
  'get',
  'put',
  'cut',
  'hit',
  'let',
  'set',
  'win',
  'begin',
  'forget',
]);

const DOUBLE_ADJ_CVC = new Set(['big', 'hot', 'fat', 'thin', 'sad', 'wet', 'red', 'fit']);

const IRREG_ADJ: Record<string, readonly [string, string]> = {
  good: ['better', 'best'],
  well: ['better', 'best'],
  bad: ['worse', 'worst'],
  ill: ['worse', 'worst'],
  many: ['more', 'most'],
  much: ['more', 'most'],
  little: ['less', 'least'],
  far: ['farther', 'farthest'],
};

const isConsonant = (ch: string): boolean => /^[bcdfghjklmnpqrstvwxyz]$/i.test(ch);

export function toPluralRegular(word: string): string {
  const low = word.toLowerCase();
  if (/(?:s|x|z|sh|ch)$/.test(low)) return `${word}es`;
  if (low.length >= 2 && low.endsWith('y') && isConsonant(low[low.length - 2]!)) {
    return `${word.slice(0, -1)}ies`;
  }
  return `${word}s`;
}

export function toPastRegular(word: string): string {
  const low = word.toLowerCase();
  if (low.endsWith('e')) return `${word}d`;
  if (low.length >= 2 && low.endsWith('y') && isConsonant(low[low.length - 2]!)) {
    return `${word.slice(0, -1)}ied`;
  }
  if (DOUBLE_VERB_CVC.has(low)) return `${word}${word[word.length - 1]!}ed`;
  return `${word}ed`;
}

export function toIngRegular(word: string): string {
  const low = word.toLowerCase();
  if (low.endsWith('ie')) return `${word.slice(0, -2)}ying`;
  if (low.endsWith('e') && !/(?:ee|ye|oe)$/.test(low)) return `${word.slice(0, -1)}ing`;
  if (DOUBLE_VERB_CVC.has(low)) return `${word}${word[word.length - 1]!}ing`;
  return `${word}ing`;
}

export function toComparativeForm(word: string): string {
  const low = word.toLowerCase();
  const irreg = IRREG_ADJ[low];
  if (irreg) return irreg[0];
  if (low.endsWith('e')) return `${word}r`;
  if (low.length >= 2 && low.endsWith('y') && isConsonant(low[low.length - 2]!)) {
    return `${word.slice(0, -1)}ier`;
  }
  if (DOUBLE_ADJ_CVC.has(low)) return `${word}${word[word.length - 1]!}er`;
  return `${word}er`;
}

export function toSuperlativeForm(word: string): string {
  const low = word.toLowerCase();
  const irreg = IRREG_ADJ[low];
  if (irreg) return irreg[1];
  if (low.endsWith('e')) return `${word}st`;
  if (low.length >= 2 && low.endsWith('y') && isConsonant(low[low.length - 2]!)) {
    return `${word.slice(0, -1)}iest`;
  }
  if (DOUBLE_ADJ_CVC.has(low)) return `${word}${word[word.length - 1]!}est`;
  return `${word}est`;
}

export function inflectPlural(word: string, morph?: MorphStore): string {
  const low = word.toLowerCase();
  const nIdx = morph?.nounByBase.get(low);
  if (nIdx !== undefined) return morph!.nouns[nIdx]!.plural;
  return toPluralRegular(word);
}

export function inflectLike(
  word: string,
  refLemma: string,
  refSurface: string,
  morph?: MorphStore,
): string {
  const lemLow = refLemma.toLowerCase();
  const surfLow = refSurface.toLowerCase();
  if (lemLow === surfLow) return word;
  if (surfLow.endsWith('ing') && !lemLow.endsWith('ing')) return toIngRegular(word);
  if (surfLow.endsWith('ed') && !lemLow.endsWith('ed')) {
    const vIdx = morph?.verbByBase.get(word.toLowerCase());
    if (vIdx !== undefined) return morph!.verbs[vIdx]!.pasts[0]!;
    return toPastRegular(word);
  }
  if (
    surfLow === `${lemLow}s` ||
    surfLow === `${lemLow}es` ||
    (lemLow.endsWith('y') && surfLow === `${lemLow.slice(0, -1)}ies`) ||
    morph?.nounByBase.has(lemLow)
  ) {
    return inflectPlural(word, morph);
  }
  return word;
}

export function decodeMorphPack(pack: PackPayload): MorphStore {
  if (pack.format !== 'tsv') {
    throw new Error(`Unsupported morph pack format: ${pack.format}`);
  }
  const verbs: MorphVerbEntry[] = [];
  const nouns: MorphNounEntry[] = [];
  const verbByBase = new Map<string, number>();
  const nounByBase = new Map<string, number>();
  const verbsByGrade: [number[], number[], number[]] = [[], [], []];
  const nounsByGrade: [number[], number[], number[]] = [[], [], []];

  const lines = pack.data.split('\n');
  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i]!;
    if (!line || line.charCodeAt(0) === 35) continue;
    const cols = line.split('\t');
    const kind = cols[0];
    const base = cols[1];
    if (!kind || !base) continue;
    const gradeId = parseGradeId(cols[4] ?? '2');
    if (kind === 'v') {
      const pasts = (cols[2] ?? '').split('/').filter(Boolean);
      const pps = (cols[3] ?? '').split('/').filter(Boolean);
      if (pasts.length === 0 || pps.length === 0) continue;
      const idx = verbs.length;
      verbByBase.set(base.toLowerCase(), idx);
      verbs.push({ base, pasts, pps, gradeId });
      verbsByGrade[gradeId]!.push(idx);
    } else if (kind === 'n') {
      const plural = cols[2];
      if (!plural) continue;
      const idx = nouns.length;
      nounByBase.set(base.toLowerCase(), idx);
      nouns.push({ singular: base, plural, gradeId });
      nounsByGrade[gradeId]!.push(idx);
    }
  }

  const verbsUpToGrade: [number[], number[], number[]] = [
    [...verbsByGrade[0]],
    [...verbsByGrade[0], ...verbsByGrade[1]],
    [...verbsByGrade[0], ...verbsByGrade[1], ...verbsByGrade[2]],
  ];
  const nounsUpToGrade: [number[], number[], number[]] = [
    [...nounsByGrade[0]],
    [...nounsByGrade[0], ...nounsByGrade[1]],
    [...nounsByGrade[0], ...nounsByGrade[1], ...nounsByGrade[2]],
  ];

  return {
    verbs,
    nouns,
    verbByBase,
    nounByBase,
    verbsByGrade,
    nounsByGrade,
    verbsUpToGrade,
    nounsUpToGrade,
  };
}

const REG_PLURALS: readonly (readonly [string, string, number])[] = [
  ['box', 'boxes', 0],
  ['bus', 'buses', 0],
  ['watch', 'watches', 0],
  ['dish', 'dishes', 0],
  ['class', 'classes', 0],
  ['story', 'stories', 1],
  ['baby', 'babies', 0],
  ['city', 'cities', 1],
  ['library', 'libraries', 1],
  ['family', 'families', 0],
  ['hobby', 'hobbies', 1],
  ['monkey', 'monkeys', 0],
  ['toy', 'toys', 0],
  ['day', 'days', 0],
  ['boy', 'boys', 0],
];

const REG_VERBS: readonly (readonly [string, number])[] = [
  ['play', 0],
  ['clean', 0],
  ['wash', 0],
  ['cook', 0],
  ['dance', 0],
  ['make', 0],
  ['smile', 0],
  ['study', 1],
  ['carry', 1],
  ['try', 1],
  ['cry', 1],
  ['stop', 1],
  ['plan', 1],
  ['shop', 1],
  ['visit', 1],
  ['listen', 0],
  ['open', 0],
  ['stay', 0],
];

const REG_ADJS: readonly (readonly [string, number])[] = [
  ['big', 0],
  ['small', 0],
  ['tall', 0],
  ['short', 0],
  ['long', 0],
  ['fast', 0],
  ['hot', 0],
  ['thin', 1],
  ['heavy', 1],
  ['happy', 0],
  ['busy', 1],
  ['nice', 0],
  ['large', 1],
  ['good', 1],
  ['bad', 2],
  ['many', 2],
  ['little', 2],
];

const REG_PLURALS_UP_TO: readonly (readonly (readonly [string, string, number])[])[] = [
  REG_PLURALS.filter((x) => x[2] <= 0),
  REG_PLURALS.filter((x) => x[2] <= 1),
  REG_PLURALS,
];

const REG_VERBS_UP_TO: readonly (readonly (readonly [string, number])[])[] = [
  REG_VERBS.filter((x) => x[1] <= 0),
  REG_VERBS.filter((x) => x[1] <= 1),
  REG_VERBS,
];

const REG_ADJS_UP_TO: readonly (readonly (readonly [string, number])[])[] = [
  REG_ADJS.filter((x) => x[1] <= 0),
  REG_ADJS.filter((x) => x[1] <= 1),
  REG_ADJS,
];

const MORPH_SECONDARY_SKILLS: readonly (readonly [string, string])[] = [
  ['morph:regular', 'cefr:A1'],
  ['morph:regular', 'cefr:A2'],
  ['morph:regular', 'cefr:B1'],
  ['morph:irregular', 'cefr:A1'],
  ['morph:irregular', 'cefr:A2'],
  ['morph:irregular', 'cefr:B1'],
];

const TASK_LABEL_ZH: Record<MorphTaskType, string> = {
  plural: '复数',
  past: '过去式',
  pastParticiple: '过去分词',
  ing: '现在分词(-ing)',
  comparative: '比较级',
  superlative: '最高级',
};

function appendMorphTraps(
  opts: QuestionOption[],
  optionCount: number,
  base: string,
  answer: string,
  task: MorphTaskType,
  aliases: readonly string[],
  morph?: MorphStore,
): void {
  const pushTrap = (val: string, trap: string): void => {
    if (opts.length >= optionCount || !val || val === answer) return;
    for (let i = 0; i < aliases.length; i += 1) {
      if (aliases[i] === val) return;
    }
    for (let i = 0; i < opts.length; i += 1) {
      if (opts[i]!.value === val) return;
    }
    opts.push({ value: val, isCorrect: false, trap });
  };

  if (task === 'plural') {
    pushTrap(`${base}s`, 'overregularized');
    pushTrap(`${base}es`, 'overregularized');
    if (base.endsWith('y')) {
      pushTrap(`${base}s`, 'y_rule_error');
      pushTrap(`${base.slice(0, -1)}ys`, 'y_rule_error');
      pushTrap(`${base.slice(0, -1)}es`, 'y_rule_error');
    }
    if (base.endsWith('fe')) pushTrap(`${base.slice(0, -2)}fs`, 'f_rule_error');
    if (base.endsWith('f')) pushTrap(`${base.slice(0, -1)}fs`, 'f_rule_error');
    if (base.endsWith('o')) pushTrap(`${base}s`, 'o_rule_error');
    pushTrap(base, 'base_form');
    if (answer.endsWith('en')) pushTrap(`${answer}s`, 'double_plural');
  } else if (task === 'past') {
    pushTrap(`${base}ed`, 'overregularized');
    pushTrap(toPastRegular(base), 'overregularized');
    const vIdx = morph?.verbByBase.get(base.toLowerCase());
    if (vIdx !== undefined) {
      pushTrap(morph!.verbs[vIdx]!.pps[0]!, 'participle_confusion');
    }
    if (base.endsWith('y')) pushTrap(`${base}ed`, 'y_rule_error');
    if (DOUBLE_VERB_CVC.has(base)) pushTrap(`${base}ed`, 'doubling_error');
    pushTrap(`${base}ing`, 'tense_confusion');
    pushTrap(base, 'base_form');
  } else if (task === 'pastParticiple') {
    const vIdx = morph?.verbByBase.get(base.toLowerCase());
    if (vIdx !== undefined) {
      pushTrap(morph!.verbs[vIdx]!.pasts[0]!, 'past_confusion');
    }
    pushTrap(`${base}ed`, 'overregularized');
    pushTrap(`${base}en`, 'suffix_confusion');
    pushTrap(toIngRegular(base), 'tense_confusion');
    pushTrap(base, 'base_form');
  } else if (task === 'ing') {
    pushTrap(`${base}ing`, 'e_drop_or_doubling_error');
    if (base.endsWith('e')) pushTrap(`${base.slice(0, -1)}eing`, 'e_drop_error');
    if (DOUBLE_VERB_CVC.has(base)) pushTrap(`${base}ing`, 'doubling_error');
    pushTrap(toPastRegular(base), 'tense_confusion');
    pushTrap(`${base}s`, 'tense_confusion');
    pushTrap(base, 'base_form');
  } else if (task === 'comparative') {
    pushTrap(`${base}er`, 'overregularized');
    pushTrap(`more ${base}`, 'analytic_confusion');
    pushTrap(toSuperlativeForm(base), 'superlative_confusion');
    if (base.endsWith('y')) pushTrap(`${base}er`, 'y_rule_error');
    if (DOUBLE_ADJ_CVC.has(base)) pushTrap(`${base}er`, 'doubling_error');
    pushTrap(base, 'base_form');
  } else {
    pushTrap(`${base}est`, 'overregularized');
    pushTrap(`most ${base}`, 'analytic_confusion');
    pushTrap(toComparativeForm(base), 'comparative_confusion');
    if (base.endsWith('y')) pushTrap(`${base}est`, 'y_rule_error');
    if (DOUBLE_ADJ_CVC.has(base)) pushTrap(`${base}est`, 'doubling_error');
    pushTrap(base, 'base_form');
  }
}

export interface GenerateMorphQuestionParams {
  readonly vocab: VocabStore;
  readonly morph?: MorphStore;
  readonly maxGradeId: number;
  readonly responseMode: ResponseMode;
  readonly optionCount: number;
  readonly rng: Rng;
}

const TASKS_G0: readonly MorphTaskType[] = ['plural', 'ing', 'comparative'];
const TASKS_G1: readonly MorphTaskType[] = ['plural', 'past', 'ing', 'comparative', 'superlative'];
const TASKS_G2: readonly MorphTaskType[] = ['plural', 'past', 'pastParticiple', 'ing', 'comparative', 'superlative'];

export function generateMorphologyQuestion(params: GenerateMorphQuestionParams): GeneratedQuestion {
  const { vocab, morph, maxGradeId, responseMode, optionCount, rng } = params;

  const availableTasks = maxGradeId === 0 ? TASKS_G0 : maxGradeId === 1 ? TASKS_G1 : TASKS_G2;
  const task = availableTasks[Math.floor(rng() * availableTasks.length)]!;
  let base = '';
  let canonical = '';
  let aliases: readonly string[] = [];
  let gradeId = maxGradeId;
  let isIrregular = false;

  if (task === 'plural') {
    const useIrreg = morph && morph.nouns.length > 0 && rng() < 0.65;
    if (useIrreg) {
      const pool = morph.nounsUpToGrade[maxGradeId] ?? morph.nounsUpToGrade[2]!;
      const chosen = pool.length > 0 ? morph.nouns[pool[Math.floor(rng() * pool.length)]!]! : morph.nouns[0]!;
      base = chosen.singular;
      canonical = chosen.plural;
      gradeId = chosen.gradeId;
      isIrregular = true;
    } else {
      const filtered = REG_PLURALS_UP_TO[maxGradeId] ?? REG_PLURALS;
      const picked = filtered[Math.floor(rng() * filtered.length)] ?? REG_PLURALS[0]!;
      base = picked[0];
      canonical = picked[1];
      gradeId = picked[2];
    }
  } else if (task === 'past' || task === 'pastParticiple') {
    const useIrreg = task === 'pastParticiple' || (morph && morph.verbs.length > 0 && rng() < 0.72);
    if (useIrreg && morph && morph.verbs.length > 0) {
      const pool = morph.verbsUpToGrade[maxGradeId] ?? morph.verbsUpToGrade[2]!;
      const chosen = pool.length > 0 ? morph.verbs[pool[Math.floor(rng() * pool.length)]!]! : morph.verbs[0]!;
      base = chosen.base;
      const forms = task === 'past' ? chosen.pasts : chosen.pps;
      canonical = forms[0]!;
      if (forms.length > 1) aliases = forms.slice(1);
      gradeId = chosen.gradeId;
      isIrregular = true;
    } else {
      const filtered = REG_VERBS_UP_TO[maxGradeId] ?? REG_VERBS;
      const picked = filtered[Math.floor(rng() * filtered.length)] ?? REG_VERBS[0]!;
      base = picked[0];
      canonical = toPastRegular(base);
      gradeId = picked[1];
    }
  } else if (task === 'ing') {
    const filtered = REG_VERBS_UP_TO[maxGradeId] ?? REG_VERBS;
    const picked = filtered[Math.floor(rng() * filtered.length)] ?? REG_VERBS[0]!;
    base = picked[0];
    canonical = toIngRegular(base);
    gradeId = picked[1];
  } else {
    const filtered = REG_ADJS_UP_TO[maxGradeId] ?? REG_ADJS;
    const picked = filtered[Math.floor(rng() * filtered.length)] ?? REG_ADJS[0]!;
    base = picked[0];
    canonical = task === 'comparative' ? toComparativeForm(base) : toSuperlativeForm(base);
    gradeId = picked[1];
    isIrregular = base in IRREG_ADJ;
  }

  const vocabIdx = findWordIndex(vocab, base);
  const zhHint = vocabIdx >= 0 ? vocab.zh[vocabIdx] : undefined;
  const labelZh = TASK_LABEL_ZH[task];
  const promptText = `${base} (${labelZh})`;

  const gradeBand: GradeBand = GRADE_BANDS[gradeId] ?? 'G4-6';
  const cefr: CefrLevel = gradeId === 0 ? 'A1' : gradeId === 1 ? 'A2' : 'B1';
  const cost = Number((2.5 + gradeId * 1.6 + (isIrregular ? 1.4 : 0.4) + (task === 'pastParticiple' ? 0.8 : 0)).toFixed(2));

  let options: QuestionOption[] | undefined;
  if (responseMode === 'choice') {
    const opts: QuestionOption[] = [{ value: canonical, isCorrect: true }];
    appendMorphTraps(opts, optionCount, base, canonical, task, aliases, morph);
    const padSuffixes = ['s', 'es', 'ed', 'ing', 'er', 'est'];
    for (let i = 0; i < padSuffixes.length && opts.length < optionCount; i += 1) {
      const val = `${base}${padSuffixes[i]!}`;
      if (val !== canonical && !aliases.includes(val)) {
        let seen = false;
        for (let k = 0; k < opts.length; k += 1) {
          if (opts[k]!.value === val) {
            seen = true;
            break;
          }
        }
        if (!seen) opts.push({ value: val, isCorrect: false, trap: 'suffix_confusion' });
      }
    }
    options = shuffleInPlace(rng, opts);
  }

  return {
    id: `word:morph:${task}:${base.toLowerCase()}`,
    subject: 'word',
    kind: 'word.morphology',
    responseMode,
    gradeBand,
    cefr,
    cost,
    prompt: {
      text: promptText,
      ...(zhHint ? { hint: zhHint } : {}),
    },
    answer: {
      canonical,
      display: canonical,
      ...(aliases.length > 0 ? { acceptedAliases: aliases } : {}),
    },
    ...(options ? { options } : {}),
    skills: {
      primary: `word:morph:${task}`,
      secondary: MORPH_SECONDARY_SKILLS[(isIrregular ? 3 : 0) + gradeId] ?? ['morph:regular', 'cefr:A2'],
    },
    meta: {
      base,
      task,
      irregular: isIrregular,
    },
  };
}
