import type { GradeBand, MathQuestionKind, Rng } from '../core/contracts.ts';
import { createSeededRng, pickOne, randomInt } from '../core/rng.ts';
import {
  addWithoutCarryBug,
  buildChoiceOptions,
  classifyFallbackNumericTrap,
  reverseTwoDigits,
  smallerFromLargerBug,
} from './analysis.ts';
import {
  computeMathCost,
  countAdditionCarries,
  countSubtractionBorrows,
  hasBorrowAcrossZero,
} from './cost.ts';
import type {
  DistractorCandidate,
  GeneratedMathQuestion,
  MathCostInput,
  MathDistractorTrap,
  MathGenerationSpec,
  MathOperation,
  MathSkillTag,
  MathUnknownSlot,
  ScaledDecimal,
} from './model.ts';
import { Rational, lcm } from './rational.ts';
import {
  DEFAULT_KIND_GRADE_BAND,
  GRADE_BAND_COST_RANGES,
  GRADE_BAND_KINDS,
  classifyMathSkills,
} from './skills.ts';

type DifficultyTier = 'low' | 'mid' | 'high';

interface CandidateBlueprint {
  readonly id: string;
  readonly kind: MathQuestionKind;
  readonly promptText: string;
  readonly hint?: string;
  readonly canonical: string;
  readonly acceptedAliases?: readonly string[];
  readonly costInput: MathCostInput;
  readonly skills: { readonly primary: MathSkillTag; readonly secondary: readonly MathSkillTag[] };
  readonly traps: readonly DistractorCandidate[];
  readonly fallbackBuilder: (attempt: number) => DistractorCandidate | null;
  readonly isEquivalent?: (a: string, b: string) => boolean;
}

const POW10: readonly number[] = [1, 10, 100, 1000, 10000];
const DEFAULT_SEED = 'question-kit-math-default';

const TP = {
  fc: 'forgot-carry',
  fb: 'forgot-borrow',
  sfl: 'smaller-from-larger',
  baz: 'borrow-across-zero-skip',
  ttn: 'times-table-neighbor',
  ds: 'digit-swap',
  pv: 'place-value-off-by-ten',
  qs: 'quotient-slip',
  rs: 'remainder-slip',
  rsw: 'remainder-swap',
  inv: 'inverse-op-confusion',
  oc: 'operand-confusion',
  abm: 'add-before-mul',
  ip: 'ignore-parens',
  dpm: 'decimal-point-misalign',
  dmc: 'decimal-mul-count-error',
  dds: 'decimal-div-shift-error',
  ftb: 'frac-add-tops-bottoms',
  fkd: 'frac-keep-first-den',
  fni: 'frac-div-no-invert',
  fcm: 'frac-cross-mul',
  p10: 'pct-decimal-10x',
  pc: 'pct-complement',
  mtc: 'mental-trick-carry-miss',
  nms: 'neg-mul-sign-flip',
  ss: 'sign-slip',
  eqm: 'eq-move-term-no-sign-flip',
  eqd: 'eq-div-before-sub',
  eqf: 'eq-forgot-coef-div',
  cs: 'close-slip',
  nm: 'near-miss',
} as const satisfies Record<string, MathDistractorTrap>;

const KIND_BOUNDS: Readonly<Record<MathQuestionKind, readonly [number, number]>> = {
  'math.arithmetic': [1.05, 7.8],
  'math.inverse': [1.8, 6.8],
  'math.twostep': [2.8, 9.2],
  'math.decimal': [3.7, 8.8],
  'math.fraction': [3.7, 9.2],
  'math.percent': [3.7, 8.6],
  'math.mental_trick': [2.4, 8.4],
  'math.signed': [6.4, 9.8],
  'math.linear_eq': [6.8, 9.8],
};

function kindsForSkill(skill: MathSkillTag): readonly MathQuestionKind[] {
  if (skill === 'skill:complement100') return ['math.arithmetic', 'math.mental_trick'];
  if (skill === 'skill:parens') return ['math.twostep', 'math.linear_eq'];
  if (skill.startsWith('skill:inverse')) return ['math.inverse'];
  if (skill === 'skill:twostep_order') return ['math.twostep'];
  if (skill.startsWith('skill:decimal')) return ['math.decimal'];
  if (skill.startsWith('skill:fraction')) return ['math.fraction'];
  if (skill === 'skill:percent') return ['math.percent'];
  if (skill === 'skill:mental_trick') return ['math.mental_trick'];
  if (skill === 'skill:signed') return ['math.signed'];
  if (skill === 'skill:linear_eq') return ['math.linear_eq'];
  return ['math.arithmetic'];
}

const PCT_CONVERSIONS: ReadonlyArray<readonly [string, number]> = [
  ['0.25', 25], ['0.5', 50], ['0.75', 75], ['0.2', 20], ['0.4', 40],
  ['0.6', 60], ['0.8', 80], ['0.08', 8], ['0.12', 12], ['1.25', 125],
  ['3/4', 75], ['1/4', 25], ['3/5', 60], ['2/5', 40],
];

const tr = (val: string | number, trap: MathDistractorTrap, strength = 0.9): DistractorCandidate => ({
  value: String(val),
  trap,
  strength,
});

const fmtSigned = (n: number): string => (n < 0 ? `(${n})` : String(n));
const fmtOffset = (n: number): string => (n >= 0 ? `+ ${n}` : `- ${Math.abs(n)}`);
const opSym = (op: MathOperation): string =>
  op === 'add' ? '+' : op === 'subtract' ? '-' : op === 'multiply' ? '×' : '÷';

function normDec(intVal: number, scale: number): ScaledDecimal {
  if (intVal === 0) return { intVal: 0, scale: 0 };
  let v = intVal;
  let s = scale;
  while (s > 0 && v % 10 === 0) {
    v = Math.trunc(v / 10);
    s -= 1;
  }
  return { intVal: v, scale: s };
}

function fmtDec(intVal: number, scale: number): string {
  const n = normDec(intVal, scale);
  if (n.scale === 0) return String(n.intVal);
  const digits = String(Math.abs(n.intVal)).padStart(n.scale + 1, '0');
  const split = digits.length - n.scale;
  return `${n.intVal < 0 ? '-' : ''}${digits.slice(0, split)}.${digits.slice(split)}`;
}

function addDec(a: ScaledDecimal, b: ScaledDecimal, sub = false): ScaledDecimal {
  const ms = Math.max(a.scale, b.scale);
  const av = a.intVal * (POW10[ms - a.scale] ?? 1);
  const bv = b.intVal * (POW10[ms - b.scale] ?? 1);
  return normDec(sub ? av - bv : av + bv, ms);
}

function mulDec(a: ScaledDecimal, b: ScaledDecimal): ScaledDecimal {
  return normDec(a.intVal * b.intVal, a.scale + b.scale);
}

const ratEq = (a: string, b: string): boolean => {
  try {
    return Rational.parse(a).equals(Rational.parse(b));
  } catch {
    return a === b;
  }
};

function intFallback(
  ans: number,
  rng: Rng,
  allowNeg: boolean,
  step = 1,
): (attempt: number) => DistractorCandidate | null {
  return (attempt) => {
    const cap = attempt < 15 ? 4 : attempt < 40 ? 12 : 30;
    const val = ans + (randomInt(rng, 1, cap) + Math.floor(attempt / 25)) * step * (rng() < 0.5 ? 1 : -1);
    return !allowNeg && val < 0 ? null : { value: String(val), trap: classifyFallbackNumericTrap(val, ans) };
  };
}

function buildArithmetic(
  tier: DifficultyTier,
  mid: number,
  rng: Rng,
  spec: MathGenerationSpec,
): CandidateBlueprint {
  const sf = spec.skillFocus;
  const opPool: MathOperation[] =
    sf === 'skill:remainder' ? ['divide']
    : sf === 'skill:carry' || sf === 'op:add_sub' ? ['add', 'subtract']
    : sf === 'skill:borrow' ? ['subtract']
    : sf === 'skill:complement100' ? [rng() < 0.6 ? 'subtract' : 'add']
    : sf === 'skill:table_6_9' || sf === 'op:mul_div' ? ['multiply', 'divide']
    : tier === 'low' && mid < 2.2 ? ['add', 'subtract', 'multiply']
    : tier === 'high' ? ['multiply', 'divide']
    : ['add', 'subtract', 'multiply', 'divide'];

  const op = pickOne(rng, opPool);
  let a = 0, b = 0, ans = 0, rem = 0, hasRem = false, canonical = '';
  const traps: DistractorCandidate[] = [];

  if (op === 'add') {
    if (sf === 'skill:complement100') {
      a = randomInt(rng, 14, 86);
      b = 100 - a;
    } else if (tier === 'low') {
      a = randomInt(rng, mid < 2.1 ? 2 : 12, mid < 2.1 ? 9 : 79);
      b = randomInt(rng, mid < 2.1 ? 2 : 12, mid < 2.1 ? 9 : 79);
      if (sf === 'skill:carry' && countAdditionCarries(a, b) === 0) {
        const ao = randomInt(rng, 4, 9);
        a = randomInt(rng, 1, 6) * 10 + ao;
        b = randomInt(rng, 1, 5) * 10 + randomInt(rng, 10 - ao, 9);
      }
    } else {
      a = randomInt(rng, tier === 'mid' ? 125 : 1250, tier === 'mid' ? 689 : 4890);
      b = randomInt(rng, tier === 'mid' ? 118 : 1180, tier === 'mid' ? 579 : 4790);
    }
    ans = a + b;
    canonical = String(ans);
    const nc = addWithoutCarryBug(a, b);
    if (nc !== null) traps.push(tr(nc, TP.fc, 1));
    if (countAdditionCarries(a, b) > 0) traps.push(tr(ans - 10, TP.fc, 0.95));
    traps.push(tr(ans + 10, TP.pv, 0.8));
    const rv = reverseTwoDigits(ans);
    if (rv !== null) traps.push(tr(rv, TP.ds, 0.85));
  } else if (op === 'subtract') {
    if (sf === 'skill:complement100') {
      a = 100;
      b = randomInt(rng, 12, 88);
      if (b % 10 === 0) b += randomInt(rng, 1, 7);
    } else if (tier === 'low') {
      if (mid < 2.1) {
        a = randomInt(rng, 6, 18);
        b = randomInt(rng, 1, a - 1);
      } else {
        const at = randomInt(rng, 3, 9), ao = randomInt(rng, 0, 6);
        a = at * 10 + ao;
        b = randomInt(rng, 1, at - 1) * 10 + randomInt(rng, ao + 1, 9);
      }
    } else if (tier === 'mid' && rng() < 0.45) {
      const h = randomInt(rng, 2, 7), o = randomInt(rng, 1, 6);
      a = h * 100 + o;
      b = randomInt(rng, 1, h - 1) * 100 + randomInt(rng, 2, 8) * 10 + randomInt(rng, o + 1, 9);
    } else {
      a = randomInt(rng, tier === 'mid' ? 240 : 2005, tier === 'mid' ? 890 : 8004);
      b = randomInt(rng, tier === 'mid' ? 115 : 689, a - (tier === 'mid' ? 25 : 250));
    }
    ans = a - b;
    canonical = String(ans);
    const sl = smallerFromLargerBug(a, b);
    if (sl !== null) traps.push(tr(sl, TP.sfl, 1));
    if (hasBorrowAcrossZero(a, b)) traps.push(tr(ans + 10, TP.baz, 0.95), tr(ans + 100, TP.baz, 0.9));
    else if (countSubtractionBorrows(a, b) > 0) traps.push(tr(ans + 10, TP.fb, 0.95));
    const rv = reverseTwoDigits(ans);
    if (rv !== null) traps.push(tr(rv, TP.ds, 0.85));
  } else if (op === 'multiply') {
    if (tier === 'low') {
      a = sf === 'skill:table_6_9' ? randomInt(rng, 6, 9) : randomInt(rng, mid < 2.2 ? 2 : 3, mid < 2.2 ? 5 : 9);
      b = randomInt(rng, mid < 2.2 ? 2 : 4, mid < 2.2 ? 6 : 9);
    } else {
      a = randomInt(rng, tier === 'mid' ? 12 : 26, tier === 'mid' ? 34 : 84);
      b = randomInt(rng, tier === 'mid' ? 6 : 18, tier === 'mid' ? 24 : 49);
    }
    ans = a * b;
    canonical = String(ans);
    traps.push(tr((a + 1) * b, TP.ttn, 1), tr((a - 1) * b, TP.ttn, 1), tr(a * (b + 1), TP.ttn, 0.95), tr(a * (b - 1), TP.ttn, 0.95), tr(ans + 10, TP.pv, 0.75));
    const rv = reverseTwoDigits(ans);
    if (rv !== null) traps.push(tr(rv, TP.ds, 0.85));
  } else {
    const useRem = sf === 'skill:remainder' || spec.allowRemainder === true || (spec.allowRemainder !== false && tier === 'low' && mid >= 3 && rng() < 0.45);
    b = randomInt(rng, tier === 'low' ? 3 : tier === 'mid' ? 6 : 14, tier === 'low' ? 9 : tier === 'mid' ? 18 : 34);
    ans = randomInt(rng, tier === 'low' ? 2 : tier === 'mid' ? 8 : 22, tier === 'low' ? 9 : tier === 'mid' ? 28 : 68);
    rem = useRem ? randomInt(rng, 1, b - 1) : 0;
    hasRem = rem > 0;
    a = ans * b + rem;
    if (hasRem) {
      canonical = `${ans}……${rem}`;
      if (ans >= 1 && ans < b && ans !== rem) traps.push(tr(`${rem}……${ans}`, TP.rsw, 0.95));
      if (ans > 1) traps.push(tr(`${ans - 1}……${rem}`, TP.qs, 0.9));
      traps.push(tr(`${ans + 1}……${rem}`, TP.qs, 0.9));
      if (b > 2) traps.push(tr(`${ans}……${rem > 1 ? rem - 1 : rem + 1}`, TP.rs, 0.9));
    } else {
      canonical = String(ans);
      if (ans > 1) traps.push(tr(ans - 1, TP.qs, 0.95));
      traps.push(tr(ans + 1, TP.qs, 0.95), tr(ans + 2, TP.cs, 0.7));
      if (ans > 2) traps.push(tr(ans - 2, TP.cs, 0.7));
    }
  }

  return {
    id: `math|arith|${op}|${a}|${b}${hasRem ? '|rem' : ''}`,
    kind: 'math.arithmetic',
    promptText: `${a} ${opSym(op)} ${b} = ?`,
    canonical,
    acceptedAliases: hasRem ? [`${ans}...${rem}`, `${ans}余${rem}`] : undefined,
    costInput: {
      kind: 'math.arithmetic',
      operations: [op],
      operands: [a, b],
      answerMagnitude: hasRem ? ans + rem / 10 : Math.abs(ans),
      unknownSlot: 'result',
      hasRemainder: hasRem,
      hasNegative: ans < 0,
    },
    skills: classifyMathSkills({
      kind: 'math.arithmetic',
      operation: op,
      left: a,
      right: b,
      answerValue: ans,
      hasRemainder: hasRem,
      hasCarry: op === 'add' && countAdditionCarries(a, b) > 0,
      hasBorrow: op === 'subtract' && countSubtractionBorrows(a, b) > 0,
    }),
    traps,
    fallbackBuilder: hasRem
      ? (attempt) => {
          const qc = Math.max(0, ans + (1 + Math.floor(attempt / 2)) * (attempt % 2 === 0 ? 1 : -1));
          const rc = b > 2 ? ((rem + attempt) % (b - 1)) + 1 : 1;
          const v = `${qc}……${rc}`;
          return v === canonical ? null : tr(v, qc === ans ? TP.rs : TP.qs);
        }
      : intFallback(ans, rng, spec.allowNegative ?? false),
  };
}

function buildInverse(tier: DifficultyTier, rng: Rng, spec: MathGenerationSpec): CandidateBlueprint {
  const ops: MathOperation[] =
    spec.skillFocus === 'skill:inverse_add_sub' ? ['add', 'subtract']
    : spec.skillFocus === 'skill:inverse_mul_div' ? ['multiply', 'divide']
    : ['add', 'subtract', 'multiply', 'divide'];
  const op = pickOne(rng, ops);
  const slot: Exclude<MathUnknownSlot, 'result'> = rng() < 0.5 ? 'left' : 'right';
  const md = op === 'multiply' || op === 'divide';
  const lo = md ? (tier === 'low' ? 2 : tier === 'mid' ? 4 : 8) : (tier === 'low' ? 2 : tier === 'mid' ? 22 : 85);
  const hi = md ? (tier === 'low' ? 9 : tier === 'mid' ? 16 : 24) : (tier === 'low' ? 35 : tier === 'mid' ? 210 : 460);

  let a = 0, b = 0, c = 0, ans = 0;
  const traps: DistractorCandidate[] = [];

  if (op === 'add') {
    a = randomInt(rng, lo, hi); b = randomInt(rng, lo, hi); c = a + b;
    ans = slot === 'right' ? b : a;
    traps.push(tr((slot === 'right' ? a : b) + c, TP.inv, 1), tr(ans + 10, TP.pv, 0.85), tr(Math.max(1, ans - 10), TP.pv, 0.85));
  } else if (op === 'subtract') {
    b = randomInt(rng, lo, hi); c = randomInt(rng, lo, hi); a = b + c;
    ans = slot === 'right' ? b : a;
    traps.push(
      slot === 'right' ? tr(a + c, TP.inv, 1) : tr(Math.abs(c - b), TP.inv, 1),
      slot === 'right' ? tr(c, TP.oc, 0.85) : tr(ans - 10, TP.fc, 0.85),
      tr(ans + 10, TP.pv, 0.8),
    );
  } else if (op === 'multiply') {
    a = randomInt(rng, lo, hi); b = randomInt(rng, lo, hi); c = a * b;
    ans = slot === 'right' ? b : a;
    const known = slot === 'right' ? a : b;
    traps.push(tr(known * c, TP.inv, 0.95), tr(ans + 1, TP.ttn, 1), tr(Math.max(1, ans - 1), TP.ttn, 1), tr(known, TP.oc, 0.8));
  } else {
    b = randomInt(rng, lo, hi); c = randomInt(rng, lo, hi); a = b * c;
    ans = slot === 'right' ? b : a;
    if (slot === 'right') {
      traps.push(tr(a * c, TP.inv, 1), tr(b + 1, TP.qs, 0.95), tr(Math.max(1, b - 1), TP.qs, 0.95), tr(c, TP.oc, 0.8));
    } else {
      traps.push(tr(b + c, TP.inv, 0.95), tr(Math.max(1, Math.round(Math.max(b, c) / Math.min(b, c))), TP.inv, 1), tr((c + 1) * b, TP.ttn, 0.9), tr(Math.max(1, (c - 1) * b), TP.ttn, 0.9));
    }
  }

  return {
    id: `math|inv|${slot}|${op}|${a}|${b}|${c}`,
    kind: 'math.inverse',
    promptText: slot === 'right' ? `${a} ${opSym(op)} ? = ${c}` : `? ${opSym(op)} ${b} = ${c}`,
    canonical: String(ans),
    costInput: { kind: 'math.inverse', operations: [op], operands: [a, b], answerMagnitude: Math.abs(ans), unknownSlot: slot },
    skills: classifyMathSkills({
      kind: 'math.inverse', operation: op, left: a, right: b, answerValue: ans, unknownSlot: slot,
      hasCarry: op === 'add' && countAdditionCarries(a, b) > 0,
      hasBorrow: op === 'subtract' && countSubtractionBorrows(a, b) > 0,
    }),
    traps,
    fallbackBuilder: intFallback(ans, rng, false),
  };
}

function buildTwostep(tier: DifficultyTier, rng: Rng, spec: MathGenerationSpec): CandidateBlueprint {
  const v = pickOne(
    rng,
    spec.skillFocus === 'skill:parens'
      ? (['pam', 'psm', 'pad'] as const)
      : (['am', 'sm', 'pam', 'psm', 'pad', 'ad'] as const),
  );
  const fMin = tier === 'low' ? 2 : tier === 'mid' ? 3 : 7;
  const fMax = tier === 'low' ? 5 : tier === 'mid' ? 11 : 18;
  const aMin = tier === 'low' ? 2 : tier === 'mid' ? 6 : 24;
  const aMax = tier === 'low' ? 12 : tier === 'mid' ? 42 : 120;

  let a = 0, b = 0, c = 0, ans = 0, promptText = '';
  const hasParens = v[0] === 'p';
  const ops: MathOperation[] = [v === 'sm' || v === 'psm' ? 'subtract' : 'add', v.endsWith('d') ? 'divide' : 'multiply'];
  const traps: DistractorCandidate[] = [];

  if (v === 'am' || v === 'sm') {
    b = randomInt(rng, fMin, fMax);
    c = randomInt(rng, fMin, fMax);
    a = v === 'am' ? randomInt(rng, aMin, aMax) : b * c + randomInt(rng, aMin, aMax);
    ans = v === 'am' ? a + b * c : a - b * c;
    promptText = `${a} ${v === 'am' ? '+' : '-'} ${b} × ${c} = ?`;
    if (v === 'am' || a > b) traps.push(tr((v === 'am' ? a + b : a - b) * c, TP.abm, 1));
    traps.push(tr(v === 'am' ? a + b + c : a + b * c, v === 'am' ? TP.cs : TP.inv, 0.8), tr(ans + 10, TP.pv, 0.75));
  } else if (v === 'pam' || v === 'psm') {
    b = randomInt(rng, 2, tier === 'low' ? 9 : 26);
    a = v === 'pam' ? randomInt(rng, aMin, Math.min(aMax, 45)) : b + randomInt(rng, 3, tier === 'low' ? 10 : 35);
    c = randomInt(rng, fMin, fMax);
    ans = (v === 'pam' ? a + b : a - b) * c;
    promptText = `(${a} ${v === 'pam' ? '+' : '-'} ${b}) × ${c} = ?`;
    const sgn = v === 'pam' ? 1 : -1;
    traps.push(tr(a + sgn * b * c, TP.ip, 1), tr(a * c + sgn * b, TP.ip, 0.9), tr((a + sgn * b) * (c + 1), TP.ttn, 0.8));
  } else if (v === 'pad') {
    c = randomInt(rng, fMin, Math.min(fMax, 12));
    ans = randomInt(rng, 3, tier === 'low' ? 9 : tier === 'mid' ? 18 : 34);
    const total = ans * c;
    a = randomInt(rng, 2, total - 2);
    if (a % c === 0 && total > 4) a -= 1;
    b = total - a;
    promptText = `(${a} + ${b}) ÷ ${c} = ?`;
    traps.push(tr(a + Math.max(1, Math.round(b / c)), TP.ip, 1), tr(ans + 1, TP.qs, 0.85), tr(Math.max(1, ans - 1), TP.qs, 0.85));
  } else {
    c = randomInt(rng, fMin, Math.min(fMax, 12));
    const q = randomInt(rng, 2, tier === 'low' ? 8 : 16);
    b = q * c;
    a = randomInt(rng, aMin, aMax);
    ans = a + q;
    promptText = `${a} + ${b} ÷ ${c} = ?`;
    traps.push(tr(Math.max(1, Math.round((a + b) / c)), TP.abm, 1), tr(a + b, TP.cs, 0.7), tr(ans + 1, TP.qs, 0.8));
  }

  return {
    id: `math|twostep|${v}|${a}|${b}|${c}`,
    kind: 'math.twostep',
    promptText,
    canonical: String(ans),
    costInput: { kind: 'math.twostep', operations: ops, operands: [a, b, c], answerMagnitude: Math.abs(ans), hasParens, mixedPrecedence: !hasParens },
    skills: classifyMathSkills({ kind: 'math.twostep', operation: ops[0]!, hasParens }),
    traps,
    fallbackBuilder: intFallback(ans, rng, false),
  };
}

function buildDecimal(tier: DifficultyTier, rng: Rng, spec: MathGenerationSpec): CandidateBlueprint {
  const ops: MathOperation[] =
    spec.skillFocus === 'skill:decimal_add_sub' ? ['add', 'subtract']
    : spec.skillFocus === 'skill:decimal_mul_div' ? ['multiply', 'divide']
    : ['add', 'subtract', 'multiply', 'divide'];
  const op = pickOne(rng, ops);

  let d1: ScaledDecimal, d2: ScaledDecimal, ans: ScaledDecimal;
  let misaligned = false;
  const traps: DistractorCandidate[] = [];

  if (op === 'add' || op === 'subtract') {
    const s1 = tier === 'high' ? randomInt(rng, 1, 2) : 1;
    const s2 = tier === 'mid' && rng() < 0.35 ? 1 : 2;
    misaligned = s1 !== s2;
    const r1 = normDec(randomInt(rng, 11, s1 === 1 ? (tier === 'high' ? 245 : 95) : 995), s1);
    const r2 = normDec(randomInt(rng, 11, s2 === 1 ? (tier === 'high' ? 195 : 85) : 495), s2);
    if (op === 'subtract' && addDec(r1, r2, true).intVal <= 0) {
      d1 = r1.intVal === r2.intVal && r1.scale === r2.scale ? addDec(r2, { intVal: 5, scale: 1 }) : r2;
      d2 = r1;
    } else {
      d1 = r1;
      d2 = r2;
    }
    ans = addDec(d1, d2, op === 'subtract');
    const mis = fmtDec(op === 'add' ? d1.intVal + d2.intVal : Math.abs(d1.intVal - d2.intVal), Math.max(d1.scale, d2.scale));
    if (mis !== fmtDec(ans.intVal, ans.scale)) traps.push(tr(mis, TP.dpm, 1));
    traps.push(tr(fmtDec(ans.intVal, ans.scale + 1), TP.dpm, 0.9), tr(fmtDec(ans.intVal * 10, ans.scale), TP.dpm, 0.9));
  } else if (op === 'multiply') {
    d1 = normDec(randomInt(rng, 2, tier === 'high' ? 36 : 18), 1);
    d2 = normDec(randomInt(rng, 2, tier === 'high' ? 45 : 15), tier === 'high' ? 2 : 1);
    ans = mulDec(d1, d2);
    traps.push(tr(fmtDec(ans.intVal * 10, ans.scale), TP.dmc, 1), tr(fmtDec(ans.intVal, ans.scale + 1), TP.dmc, 0.95), tr(fmtDec(ans.intVal + (POW10[ans.scale] ?? 1), ans.scale), TP.cs, 0.7));
  } else {
    d2 = normDec(randomInt(rng, 2, tier === 'high' ? 24 : 12), 1);
    ans = normDec(randomInt(rng, 3, tier === 'high' ? 45 : 16), tier === 'high' ? 1 : 0);
    d1 = mulDec(d2, ans);
    traps.push(tr(fmtDec(ans.intVal * 10, ans.scale), TP.dds, 1), tr(fmtDec(ans.intVal, ans.scale + 1), TP.dds, 1), tr(fmtDec(ans.intVal + 1, ans.scale), TP.qs, 0.8));
  }

  return {
    id: `math|dec|${op}|${d1.intVal}e-${d1.scale}|${d2.intVal}e-${d2.scale}`,
    kind: 'math.decimal',
    promptText: `${fmtDec(d1.intVal, d1.scale)} ${opSym(op)} ${fmtDec(d2.intVal, d2.scale)} = ?`,
    canonical: fmtDec(ans.intVal, ans.scale),
    costInput: {
      kind: 'math.decimal',
      operations: [op],
      operands: [Math.abs(d1.intVal), Math.abs(d2.intVal)],
      answerMagnitude: Math.abs(ans.intVal) / (POW10[ans.scale] ?? 1),
      decimalPlaces: Math.max(d1.scale, d2.scale, ans.scale),
      decimalMisaligned: misaligned,
    },
    skills: classifyMathSkills({ kind: 'math.decimal', operation: op }),
    traps,
    isEquivalent: (aStr, bStr) => Number(aStr) === Number(bStr),
    fallbackBuilder: (attempt) => {
      const ci = ans.intVal + (1 + Math.floor(attempt / 2)) * (attempt % 2 === 0 ? 1 : -1);
      return ci < 0 ? null : tr(fmtDec(ci, Math.max(1, ans.scale)), TP.cs);
    },
  };
}

function buildFraction(tier: DifficultyTier, rng: Rng, spec: MathGenerationSpec): CandidateBlueprint {
  const dens = tier === 'high' ? [3, 4, 5, 6, 8, 9, 10, 12] : [2, 3, 4, 5, 6, 8, 10, 12];
  const ops: MathOperation[] =
    spec.skillFocus === 'skill:fraction_same_den' || spec.skillFocus === 'skill:fraction_diff_den' ? ['add', 'subtract']
    : spec.skillFocus === 'skill:fraction_mul_div' ? ['multiply', 'divide']
    : ['add', 'subtract', 'multiply', 'divide'];
  const op = pickOne(rng, ops);
  const sameDen = spec.skillFocus === 'skill:fraction_same_den' || (spec.skillFocus !== 'skill:fraction_diff_den' && (op === 'add' || op === 'subtract') && tier === 'mid' && rng() < 0.25);

  const d1 = pickOne(rng, dens);
  const d2 = sameDen ? d1 : pickOne(rng, dens.filter((d) => d !== d1));
  let f1 = new Rational(randomInt(rng, 1, d1 - 1), d1);
  let f2 = new Rational(randomInt(rng, 1, d2 - 1), d2);
  if (op === 'subtract' && tier !== 'high' && f1.compare(f2) <= 0) {
    [f1, f2] = [f2, f1];
    if (f1.equals(f2)) f1 = f1.add(new Rational(1, f1.den));
  }
  const hasSigned = tier === 'high';
  if (hasSigned) {
    if (rng() < 0.7) f1 = f1.neg();
    if (f1.num > 0 || rng() < 0.4) f2 = f2.neg();
  }

  const ans = op === 'add' ? f1.add(f2) : op === 'subtract' ? f1.sub(f2) : op === 'multiply' ? f1.mul(f2) : f1.div(f2);
  const traps: DistractorCandidate[] = [];
  if (op === 'add' || op === 'subtract') {
    const nt = op === 'add' ? f1.num + f2.num : f1.num - f2.num;
    const dt = op === 'add' ? f1.den + f2.den : Math.abs(f1.den - f2.den);
    if (dt > 0 && nt !== 0) traps.push(tr(new Rational(nt, dt).toString(), TP.ftb, 1));
    if (f1.den !== f2.den && nt !== 0) traps.push(tr(new Rational(nt, f1.den).toString(), TP.fkd, 0.95), tr(new Rational(nt, f2.den).toString(), TP.fkd, 0.9));
  } else if (op === 'divide') {
    traps.push(tr(f1.mul(f2).toString(), TP.fni, 1), tr(new Rational(f1.den * f2.den, f1.num * f2.num).toString(), TP.fcm, 0.95));
  } else {
    traps.push(tr(f1.div(f2).toString(), TP.fcm, 1), tr(new Rational(f1.num + f2.num, f1.den + f2.den).toString(), TP.ftb, 0.95));
  }
  if (ans.num !== 0) traps.push(tr(ans.neg().toString(), TP.ss, 0.85));

  const unlikeDen = f1.den !== f2.den;
  const fmtF = (r: Rational) => (r.num < 0 ? `(${r.toString()})` : r.toString());

  return {
    id: `math|frac|${op}|${f1.toString()}|${f2.toString()}`,
    kind: 'math.fraction',
    promptText: `${fmtF(f1)} ${opSym(op)} ${fmtF(f2)} = ?`,
    hint: '结果化为最简分数',
    canonical: ans.toString(),
    acceptedAliases: ans.den > 1 && Math.abs(ans.num) > ans.den ? [ans.toMixedString()] : undefined,
    costInput: {
      kind: 'math.fraction', operations: [op], operands: [f1.num, f1.den, f2.num, f2.den],
      answerMagnitude: Math.abs(ans.toNumber()), fractionUnlikeDen: unlikeDen,
      fractionNeedsReduce: ans.den < lcm(f1.den, f2.den), maxDenominator: Math.max(f1.den, f2.den),
      hasNegative: hasSigned, doubleNegative: f1.num < 0 && f2.num < 0,
    },
    skills: classifyMathSkills({ kind: 'math.fraction', operation: op, unlikeDen }),
    traps,
    isEquivalent: ratEq,
    fallbackBuilder: (attempt) => {
      const sign = hasSigned && attempt % 2 === 1 ? -1 : 1;
      const cand = new Rational(sign * Math.max(1, Math.abs(ans.num) + (attempt % 3) + 1), Math.max(2, ans.den + (attempt % 4) + Math.floor(attempt / 12)));
      return cand.equals(ans) ? null : tr(cand.toString(), TP.cs);
    },
  };
}

function buildPercent(tier: DifficultyTier, rng: Rng): CandidateBlueprint {
  const mode = pickOne(rng, ['mul', 'to_pct', 'to_frac'] as const);
  if (mode === 'mul') {
    const p = pickOne(rng, tier === 'high' ? [12, 15, 35, 45, 75, 85, 125] : [10, 20, 25, 30, 40, 50, 60, 75, 80]);
    const step = p % 25 === 0 ? 4 : p % 20 === 0 ? 5 : p % 10 === 0 ? 10 : 20;
    const base = step * randomInt(rng, tier === 'high' ? 3 : 2, tier === 'high' ? 14 : 9);
    const ansNum = new Rational(p, 100).mul(base).toNumber();
    const traps: DistractorCandidate[] = [tr(ansNum * 10, TP.p10, 1)];
    if (ansNum >= 10 && ansNum % 10 === 0) traps.push(tr(ansNum / 10, TP.p10, 1));
    if (p < 100) traps.push(tr(new Rational(100 - p, 100).mul(base).toString(), TP.pc, 0.9));
    return {
      id: `math|pct|mul|${p}|${base}`,
      kind: 'math.percent',
      promptText: `${p}% × ${base} = ?`,
      canonical: String(ansNum),
      costInput: { kind: 'math.percent', operations: ['multiply'], operands: [p, base], answerMagnitude: ansNum },
      skills: classifyMathSkills({ kind: 'math.percent', operation: 'multiply' }),
      traps,
      fallbackBuilder: intFallback(Math.round(ansNum), rng, false),
    };
  }
  if (mode === 'to_pct') {
    const [prompt, pct] = pickOne(rng, PCT_CONVERSIONS);
    const traps = [tr(`${pct * 10}%`, TP.p10, 1), tr(`${pct / 10}%`, TP.p10, 1)];
    if (pct < 100) traps.push(tr(`${100 - pct}%`, TP.pc, 0.9));
    return {
      id: `math|pct|to_pct|${prompt}`,
      kind: 'math.percent',
      promptText: `${prompt} = ? (%)`,
      canonical: `${pct}%`,
      acceptedAliases: [String(pct)],
      costInput: { kind: 'math.percent', operations: ['multiply'], operands: [pct, 100], answerMagnitude: pct, decimalPlaces: prompt.includes('.') ? 1 : 0 },
      skills: classifyMathSkills({ kind: 'math.percent', operation: 'multiply' }),
      traps,
      fallbackBuilder: (attempt) => {
        const offsets = [5, -5, 10, -10, 15, -15, 2, -2];
        const cand = pct + (offsets[attempt % offsets.length] ?? attempt + 1);
        return cand <= 0 ? null : tr(`${cand}%`, TP.cs);
      },
    };
  }
  const p = pickOne(rng, tier === 'high' ? [15, 35, 45, 65, 85, 125] : [10, 20, 25, 30, 40, 50, 60, 75, 80]);
  const ans = new Rational(p, 100);
  const traps = [tr(new Rational(p, 10).toString(), TP.p10, 0.95), tr(new Rational(1, Math.max(2, Math.round(p / 5))).toString(), TP.nm, 0.7)];
  if (p < 100) traps.push(tr(new Rational(100 - p, 100).toString(), TP.pc, 0.9));
  return {
    id: `math|pct|to_frac|${p}`,
    kind: 'math.percent',
    promptText: `${p}% = ? (最简分数)`,
    canonical: ans.toString(),
    costInput: { kind: 'math.percent', operations: ['divide'], operands: [p, 100], answerMagnitude: ans.toNumber(), fractionNeedsReduce: true },
    skills: classifyMathSkills({ kind: 'math.percent', operation: 'divide' }),
    traps,
    isEquivalent: ratEq,
    fallbackBuilder: (attempt) => {
      const cand = new Rational(Math.max(1, ans.num + (attempt % 3) + 1), Math.max(2, ans.den + Math.floor(attempt / 3)));
      return cand.equals(ans) ? null : tr(cand.toString(), TP.cs);
    },
  };
}

function buildMentalTrick(tier: DifficultyTier, rng: Rng): CandidateBlueprint {
  const v = tier === 'low' ? 'comp100_triple' : pickOne(rng, ['golden_pair', 'dist_99', 'dist_101', 'common_factor', 'comp100_triple'] as const);
  let promptText = '', ans = 0, op: MathOperation = 'multiply', operands: number[] = [], key = '';
  const traps: DistractorCandidate[] = [];

  if (v === 'comp100_triple') {
    op = 'add';
    const base = tier === 'low' ? 100 : 1000;
    const a = randomInt(rng, tier === 'low' ? 14 : 135, tier === 'low' ? 86 : 865);
    const c = base - a;
    const b = randomInt(rng, tier === 'low' ? 12 : 115, tier === 'low' ? 79 : 485);
    ans = base + b; promptText = `${a} + ${b} + ${c} = ?`; operands = [a, b, c]; key = `${a}|${b}|${c}`;
    traps.push(tr(ans - 10, TP.mtc, 1), tr(ans + 10, TP.mtc, 0.95), tr(ans + 100, TP.pv, 0.85));
  } else if (v === 'golden_pair') {
    const u125 = rng() < 0.45;
    const l = u125 ? 125 : 25;
    const r = u125 ? 8 * randomInt(rng, 1, tier === 'high' ? 9 : 4) : 4 * randomInt(rng, 2, tier === 'high' ? 18 : 9);
    ans = l * r; promptText = `${l} × ${r} = ?`; operands = [l, r]; key = `${l}|${r}`;
    traps.push(tr(ans * 10, TP.pv, 0.95), tr(Math.max(10, Math.round(ans / 10)), TP.pv, 0.95), tr(l * (r + 2), TP.ttn, 0.9), tr(ans - 100, TP.mtc, 0.85));
  } else if (v === 'dist_99' || v === 'dist_101') {
    const base = v === 'dist_99' ? 99 : 101;
    const k = randomInt(rng, tier === 'high' ? 24 : 6, tier === 'high' ? 78 : 32);
    ans = base * k; promptText = `${base} × ${k} = ?`; operands = [base, k]; key = `${base}|${k}`;
    traps.push(tr(v === 'dist_99' ? 100 * k + k : 100 * k - k, TP.ss, 1), tr(v === 'dist_99' ? 100 * k - 1 : 100 * k + 1, TP.mtc, 0.95), tr(90 * k, TP.pv, 0.85));
  } else {
    const a = randomInt(rng, tier === 'high' ? 23 : 12, tier === 'high' ? 68 : 39);
    const b = randomInt(rng, 24, 76);
    const c = 100 - b;
    ans = a * 100; promptText = `${a} × ${b} + ${a} × ${c} = ?`; operands = [a, b, c]; key = `${a}|${b}|${c}`;
    traps.push(tr(a * 90, TP.mtc, 0.95), tr(a * 110, TP.mtc, 0.95), tr(a * 10, TP.pv, 0.9));
  }

  return {
    id: `math|trick|${v}|${key}`,
    kind: 'math.mental_trick',
    promptText,
    canonical: String(ans),
    costInput: { kind: 'math.mental_trick', operations: [op], operands, answerMagnitude: ans, mentalTrickDiscount: 0.65 },
    skills: classifyMathSkills({ kind: 'math.mental_trick', operation: op }),
    traps,
    fallbackBuilder: intFallback(ans, rng, false, ans >= 500 ? 10 : 1),
  };
}

function buildSigned(tier: DifficultyTier, rng: Rng): CandidateBlueprint {
  const twoStep = tier === 'high' && rng() < 0.3;
  const op = pickOne(rng, ['multiply', 'divide', 'add', 'subtract'] as const);
  let a = 0, b = 0, c = 0, ans = 0, promptText = '', doubleNeg = false;
  const traps: DistractorCandidate[] = [];

  if (twoStep) {
    a = -randomInt(rng, 4, 15); b = -randomInt(rng, 3, 12); c = randomInt(rng, 5, 28);
    ans = a * b - c; promptText = `${fmtSigned(a)} × ${fmtSigned(b)} - ${c} = ?`; doubleNeg = true;
    traps.push(tr(-(Math.abs(a) * Math.abs(b)) - c, TP.nms, 1), tr(Math.abs(a) * Math.abs(b) + c, TP.ss, 0.9), tr(-ans, TP.ss, 0.85));
  } else if (op === 'multiply') {
    const sA = rng() < 0.7 ? -1 : 1;
    const sB = sA === 1 ? -1 : rng() < 0.6 ? -1 : 1;
    a = sA * randomInt(rng, 3, 14); b = sB * randomInt(rng, 3, 14);
    doubleNeg = a < 0 && b < 0; ans = a * b;
    promptText = `${fmtSigned(a)} × ${fmtSigned(b)} = ?`;
    traps.push(tr(-ans, TP.nms, 1), tr((a + (a < 0 ? -1 : 1)) * b, TP.ttn, 0.85), tr(a + b, TP.cs, 0.7));
  } else if (op === 'divide') {
    const sQ = rng() < 0.6 ? -1 : 1;
    const sB = sQ === 1 ? -1 : rng() < 0.5 ? -1 : 1;
    b = sB * randomInt(rng, 2, 12);
    ans = sQ * randomInt(rng, 3, 14);
    a = ans * b; doubleNeg = a < 0 && b < 0;
    promptText = `${fmtSigned(a)} ÷ ${fmtSigned(b)} = ?`;
    traps.push(tr(-ans, TP.nms, 1), tr(ans + 1, TP.qs, 0.85), tr(ans - 1, TP.qs, 0.85));
  } else if (op === 'add') {
    a = -randomInt(rng, 6, 48); b = rng() < 0.55 ? -randomInt(rng, 6, 48) : randomInt(rng, 6, 48);
    doubleNeg = a < 0 && b < 0; ans = a + b;
    promptText = `${fmtSigned(a)} + ${fmtSigned(b)} = ?`;
    traps.push(tr(-ans, TP.ss, 1), tr(a - b, TP.inv, 0.9), tr(-(Math.abs(a) - Math.abs(b)), TP.ss, 0.85));
  } else {
    a = rng() < 0.5 ? -randomInt(rng, 8, 45) : randomInt(rng, 6, 35);
    b = -randomInt(rng, 7, 45);
    doubleNeg = a < 0 && b < 0; ans = a - b;
    promptText = `${fmtSigned(a)} - ${fmtSigned(b)} = ?`;
    traps.push(tr(a + b, TP.ss, 1), tr(-ans, TP.ss, 0.95), tr(Math.abs(a) - Math.abs(b), TP.ss, 0.85));
  }

  return {
    id: `math|signed|${twoStep ? 'twostep' : op}|${a}|${b}|${c}`,
    kind: 'math.signed',
    promptText,
    canonical: String(ans),
    costInput: { kind: 'math.signed', operations: twoStep ? ['multiply', 'subtract'] : [op], operands: twoStep ? [a, b, c] : [a, b], answerMagnitude: Math.abs(ans), hasNegative: true, doubleNegative: doubleNeg },
    skills: classifyMathSkills({ kind: 'math.signed', operation: op }),
    traps,
    fallbackBuilder: intFallback(ans, rng, true),
  };
}

function buildLinearEq(tier: DifficultyTier, rng: Rng, spec: MathGenerationSpec): CandidateBlueprint {
  const v =
    spec.skillFocus === 'skill:parens' ? 'parens'
    : tier === 'high' ? pickOne(rng, ['ax_b_c', 'parens', 'both_sides'] as const)
    : pickOne(rng, ['ax_b_c', 'parens'] as const);

  let a = 2, b = 3, c = 11, d = 0, x = 4, promptText = '';
  const traps: DistractorCandidate[] = [];

  if (v === 'ax_b_c') {
    a = randomInt(rng, 2, 7); x = randomInt(rng, 2, 12);
    b = (rng() < 0.5 ? 1 : -1) * (rng() < 0.6 ? a * randomInt(rng, 1, 4) : randomInt(rng, 2, 15));
    c = a * x + b;
    promptText = `${a}x ${fmtOffset(b)} = ${c}, x = ?`;
    if ((c + b) % a === 0 && (c + b) / a !== x) traps.push(tr((c + b) / a, TP.eqm, 1));
    if (c % a === 0 && c / a - b !== x) traps.push(tr(c / a - b, TP.eqd, 0.95));
    traps.push(tr(c - b, TP.eqf, 0.95), tr(x + 1, TP.cs, 0.8), tr(-x, TP.ss, 0.85));
  } else if (v === 'parens') {
    a = randomInt(rng, 2, 6); x = randomInt(rng, 2, 11);
    b = (rng() < 0.5 ? 1 : -1) * randomInt(rng, 1, 7);
    if (x + b <= 1) b = Math.abs(b);
    c = a * (x + b);
    promptText = `${a}(x ${fmtOffset(b)}) = ${c}, x = ?`;
    traps.push(tr(c / a + b, TP.eqm, 1), tr(c - b, TP.eqf, 0.9), tr(x + 1, TP.cs, 0.8));
    if ((c - b) % a === 0 && (c - b) / a !== x) traps.push(tr((c - b) / a, TP.ip, 0.95));
  } else {
    c = randomInt(rng, 1, 4);
    const diff = randomInt(rng, 2, 5);
    a = c + diff; x = randomInt(rng, 2, 11);
    b = (rng() < 0.5 ? 1 : -1) * randomInt(rng, 2, 12);
    d = diff * x + b;
    promptText = `${a}x ${fmtOffset(b)} = ${c === 1 ? '' : c}x ${fmtOffset(d)}, x = ?`;
    if ((d - b) % (a + c) === 0 && (d - b) / (a + c) !== x) traps.push(tr((d - b) / (a + c), TP.eqm, 1));
    if ((d + b) % diff === 0 && (d + b) / diff !== x) traps.push(tr((d + b) / diff, TP.eqm, 0.95));
    traps.push(tr(diff * x, TP.eqf, 0.9), tr(-x, TP.ss, 0.85));
  }

  return {
    id: `math|eq|${v}|${a}|${b}|${c}|${d}`,
    kind: 'math.linear_eq',
    promptText,
    canonical: String(x),
    acceptedAliases: [`x=${x}`, `x = ${x}`],
    costInput: { kind: 'math.linear_eq', operations: ['multiply', 'add'], operands: [a, b, c], answerMagnitude: Math.abs(x), hasParens: v === 'parens', equationVariant: v, hasNegative: x < 0 || b < 0 },
    skills: classifyMathSkills({ kind: 'math.linear_eq', operation: 'multiply', hasParens: v === 'parens' }),
    traps,
    fallbackBuilder: intFallback(x, rng, x < 0),
  };
}

function resolveGradeBand(spec: MathGenerationSpec): GradeBand {
  if (spec.gradeBand) return spec.gradeBand;
  if (spec.targetCost) {
    const mid = (spec.targetCost[0] + spec.targetCost[1]) / 2;
    return mid <= 3.65 ? 'G1-3' : mid <= 6.75 ? 'G4-6' : 'G7-9';
  }
  if (spec.kind && !Array.isArray(spec.kind)) return DEFAULT_KIND_GRADE_BAND[spec.kind as MathQuestionKind];
  if (spec.skillFocus) return DEFAULT_KIND_GRADE_BAND[kindsForSkill(spec.skillFocus)[0]!];
  return 'G4-6';
}

export function generateMathQuestion(spec: MathGenerationSpec = {}): GeneratedMathQuestion {
  const rng = spec.rng ?? createSeededRng(spec.seed ?? DEFAULT_SEED);
  const gradeBand = resolveGradeBand(spec);
  const targetBand: readonly [number, number] = spec.targetCost
    ? [Math.max(1, Math.min(spec.targetCost[0], spec.targetCost[1])), Math.min(10, Math.max(spec.targetCost[0], spec.targetCost[1]))]
    : GRADE_BAND_COST_RANGES[gradeBand];
  const targetMid = (targetBand[0] + targetBand[1]) / 2;
  const responseMode = spec.responseMode ?? 'choice';
  const optionCount = Math.max(3, Math.min(5, Math.floor(spec.optionCount ?? 4)));

  const baseKinds: readonly MathQuestionKind[] = spec.kind
    ? Array.isArray(spec.kind) ? spec.kind : [spec.kind as MathQuestionKind]
    : spec.skillFocus ? kindsForSkill(spec.skillFocus) : GRADE_BAND_KINDS[gradeBand];
  const compat = spec.kind
    ? baseKinds
    : baseKinds.filter((k) => KIND_BOUNDS[k][1] >= targetBand[0] - 0.25 && KIND_BOUNDS[k][0] <= targetBand[1] + 0.25);
  const kindPool = compat.length > 0 ? compat : baseKinds;

  let bestBp: CandidateBlueprint | null = null;
  let bestCost = null as ReturnType<typeof computeMathCost> | null;
  let bestDist = Infinity;

  for (let attempt = 0; attempt < 24; attempt += 1) {
    const k = pickOne(rng, kindPool);
    const tier: DifficultyTier =
      k === 'math.signed' || k === 'math.linear_eq' ? (targetMid >= 8.2 ? 'high' : 'mid')
      : targetMid <= 3.65 ? 'low' : targetMid <= 6.75 ? 'mid' : 'high';
    const bp =
      k === 'math.arithmetic' ? buildArithmetic(tier, targetMid, rng, spec)
      : k === 'math.inverse' ? buildInverse(tier, rng, spec)
      : k === 'math.twostep' ? buildTwostep(tier, rng, spec)
      : k === 'math.decimal' ? buildDecimal(tier, rng, spec)
      : k === 'math.fraction' ? buildFraction(tier, rng, spec)
      : k === 'math.percent' ? buildPercent(tier, rng)
      : k === 'math.mental_trick' ? buildMentalTrick(tier, rng)
      : k === 'math.signed' ? buildSigned(tier, rng)
      : buildLinearEq(tier, rng, spec);

    const breakdown = computeMathCost(bp.costInput);
    if (breakdown.total >= targetBand[0] && breakdown.total <= targetBand[1]) {
      bestBp = bp;
      bestCost = breakdown;
      break;
    }
    const dist = breakdown.total < targetBand[0] ? targetBand[0] - breakdown.total : breakdown.total - targetBand[1];
    if (dist < bestDist) {
      bestDist = dist;
      bestBp = bp;
      bestCost = breakdown;
    }
  }

  const bp = bestBp!;
  const cost = bestCost!;
  const options =
    responseMode === 'choice'
      ? buildChoiceOptions({
          correctValue: bp.canonical,
          optionCount,
          rng,
          structuredTraps: bp.traps,
          fallbackBuilder: bp.fallbackBuilder,
          isEquivalent: bp.isEquivalent,
        })
      : undefined;

  return {
    id: bp.id,
    subject: 'math',
    kind: bp.kind,
    responseMode,
    gradeBand,
    cost: cost.total,
    prompt: { text: bp.promptText, ...(bp.hint ? { hint: bp.hint } : {}) },
    answer: {
      canonical: bp.canonical,
      display: bp.canonical,
      ...(bp.acceptedAliases ? { acceptedAliases: bp.acceptedAliases } : {}),
    },
    ...(options ? { options } : {}),
    skills: bp.skills,
    costBreakdown: cost,
    meta: {
      digitLoad: cost.digitLoad,
      operationLoad: cost.operationLoad,
      inverseLoad: cost.inverseLoad,
      algebraLoad: cost.algebraLoad,
    },
  };
}

export function generateMathBatch(
  spec: MathGenerationSpec,
  count: number,
): GeneratedMathQuestion[] {
  const safeCount = Math.max(0, Math.floor(count));
  if (safeCount === 0) return [];
  const sharedRng = spec.rng ?? createSeededRng(spec.seed ?? DEFAULT_SEED);
  const out: GeneratedMathQuestion[] = [];
  for (let i = 0; i < safeCount; i += 1) {
    out.push(generateMathQuestion({ ...spec, rng: sharedRng }));
  }
  return out;
}
