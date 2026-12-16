import type { GradeBand, MathQuestionKind, Rng } from '@question-kit/core';
import {
  ALL_MATH_SKILLS, classifyMathSkills, computeMathCost, countAdditionCarries, countSubtractionBorrows,
  generateMathQuestion, type GeneratedMathQuestion, type MathOperation, type MathSkillTag as QKSkill, type MathUnknownSlot,
} from '@question-kit/math';
import { inferMathSkillTag } from '../src/game/mastery';
import { Difficulty, GameTuning, MathSkillTag, NumberRangeMode, OperationFocus, Question, WavePhase } from '../types';
import { shuffleArray } from '../utils/random';
import { getMathDifficultyShape, getTargetMathCostBand, isHardPlus, type MathCoreEngine, type MathQuestionOptions } from './mathCoreBridge';

const ri = (lo: number, hi: number, rng: Rng): number => Math.floor(rng() * (hi - lo + 1)) + lo;
const pk = <T>(a: readonly T[], rng: Rng): T => a[Math.floor(rng() * a.length)]!;
const { WITHIN_10: W10, WITHIN_20: W20, ABOVE_50: A50, RANDOM: NRR } = NumberRangeMode;
const { ADD_SUB: AS, MUL_DIV: MD, RANDOM: OPR } = OperationFocus;
const { EASY: DE, NORMAL: DN, DEVIL: DV } = Difficulty;
const [, S_MD, S_CAR, S_BOR, S_C100, S_T69, S_REM, , S_IMD, , S_PAR, , , , , , , , S_SIG] = ALL_MATH_SKILLS;
const [K_AR, K_IN, K_TS, K_MT, K_SG, K_DC, K_FR, K_PC, K_LN]: readonly MathQuestionKind[] = [
  'math.arithmetic', 'math.inverse', 'math.twostep', 'math.mental_trick', 'math.signed', 'math.decimal', 'math.fraction', 'math.percent', 'math.linear_eq',
];
const OPS4: readonly MathOperation[] = ['add', 'subtract', 'multiply', 'divide'];
const gbFor = (d: Difficulty, c: number): GradeBand => (d === DE || c <= 3.6 ? 'G1-3' : d === DV || c >= 6.75 ? 'G7-9' : 'G4-6');
const oa = Object.assign;

export const toLegacyMathQuestion = (q: GeneratedMathQuestion, wavePhase?: WavePhase): Question => ({
  text: q.prompt.text, answer: q.answer.canonical, options: q.options ? q.options.map((o) => o.value) : [q.answer.canonical],
  skillTag: q.skills.primary, wavePhase, questionId: q.id, cost: q.cost, kind: q.kind, gradeBand: q.gradeBand, secondarySkills: q.skills.secondary,
});

const fillOpts = (ans: string, base: string[], optCount: number, allowNeg: boolean, rng: Rng, qText = ''): string[] => {
  const opts = new Set<string>([ans]);
  for (const v of base) if (opts.size < optCount && v !== ans && (allowNeg || !v.startsWith('-'))) opts.add(v);
  const rem = ans.match(/^(\d+)……(\d+)$/), isF = !rem && /^-?\d+\/\d+$/.test(ans), isP = !rem && ans.endsWith('%');
  if (rem) {
    const q = +rem[1], r2 = +rem[2], dm = qText.match(/÷\s*(\d+)/), dv = +(dm ? dm[1] : Math.max(r2 + 1, 3));
    if (q > 0 && q < dv && q !== r2) opts.add(`${r2}……${q}`);
    for (let g = 0; opts.size < optCount && g < 60; g += 1) opts.add(`${Math.max(0, q + ri(-2, 2, rng))}……${ri(1, Math.max(1, dv - 1), rng)}`);
  } else if (isF) {
    const [n, d] = ans.split('/').map(Number);
    for (let p = 1; opts.size < optCount && p < 30; p += 1) opts.add(`${(n < 0 && allowNeg && p % 2 === 0 ? -1 : 1) * (Math.abs(n) + (p % 3) + 1)}/${Math.max(2, d) + Math.floor(p / 3)}`);
  } else {
    const sc = !isP && ans.includes('.') ? Math.min(4, ans.split('.')[1].length) : 0, num = parseFloat(ans), st = isP ? 5 : Math.pow(10, -sc);
    if (Number.isFinite(num)) for (const c of shuffleArray([num + st, num - st, num + 2 * st, num - 2 * st, num + 10 * st, num - 10 * st], rng)) if (opts.size < optCount && (c >= 0 || (!isP && allowNeg && num < 0))) opts.add(isP ? `${Math.round(c)}%` : String(+c.toFixed(sc)));
  }
  for (let p = 1; opts.size < optCount; p += 1) opts.add(rem ? `${+rem[1] + p + 2}……${rem[2]}` : isP ? `${p * 5}%` : isF ? `${p}/${p + 1}` : String(p));
  return shuffleArray([...opts], rng);
};

const pickOp = (d: Difficulty, t: GameTuning, rng: Rng, sf?: MathSkillTag): MathOperation => {
  const of = t.operationFocus;
  if (of === MD) return t.allowRemainder || (rng() < 0.42 && (d !== DE || t.numberRange !== W10)) ? 'divide' : 'multiply';
  if (of === AS) return sf === S_BOR || sf === S_SIG ? 'subtract' : sf === S_CAR ? 'add' : rng() < 0.5 ? 'add' : 'subtract';
  if (t.allowRemainder) return rng() < 0.45 ? 'divide' : rng() < 0.5 ? 'add' : 'subtract';
  if (sf === S_T69 || sf === S_MD || sf === S_IMD) return rng() < 0.35 && d !== DE ? 'divide' : 'multiply';
  if (sf === S_BOR || sf === S_SIG) return 'subtract';
  return d === DE ? (rng() < 0.55 ? 'add' : 'subtract') : pk(OPS4, rng);
};

const buildConstrained = (score: number, d: Difficulty, optCount: number, t: GameTuning, rng: Rng, sf?: MathSkillTag): GeneratedMathQuestion => {
  const bd = getMathDifficultyShape(score, d).baseDifficulty, rm = t.numberRange, op = pickOp(d, t, rng, sf);
  const cap = rm === W10 ? 10 : rm === W20 ? 20 : rm === A50 ? 140 + bd * 12 : 18 + bd * 10;
  let a = 0, b = 0, ans = 0, rem = 0, slot: MathUnknownSlot = 'result', text = '';
  const inv = isHardPlus(d) && rm !== A50 && rng() < 0.35;
  if (op === 'add' || op === 'subtract') {
    const sub = op === 'subtract', lo = rm === A50 ? 50 : d === DE ? 1 : 3;
    if (sf === S_C100 && (rm === NRR || rm === A50)) { a = sub ? 100 : ri(14, 86, rng); b = sub ? ri(12, 88, rng) : 100 - a; }
    else if (sub && t.allowNegative && (sf === S_SIG || d === DV || rng() < 0.5)) { a = ri(lo, cap - 2, rng); b = ri(a + 1, cap, rng); }
    else { a = ri(sub && rm === A50 ? 95 : lo, cap, rng); b = ri(sub && rm === A50 ? 50 : lo, sub ? Math.max(lo, a - 1) : cap, rng); }
    ans = sub ? a - b : a + b;
    if (inv && ans >= 0) { slot = !sub && rng() < 0.5 ? 'left' : 'right'; text = slot === 'left' ? `? + ${b} = ${ans}` : `${a} ${sub ? '-' : '+'} ? = ${ans}`; ans = slot === 'left' ? a : b; }
    else text = `${a} ${sub ? '-' : '+'} ${b} = ?`;
  } else if (op === 'multiply') {
    const lo = sf === S_T69 ? 6 : rm === A50 ? 8 : d === DE ? 2 : d === DN ? 4 : 7, hi = rm === W10 ? 10 : rm === W20 ? 12 : rm === A50 ? 18 : Math.min(24, 8 + bd);
    a = ri(lo, hi, rng); b = sf === S_T69 ? ri(2, 9, rng) : ri(lo, hi, rng);
    if (rm === A50 && a * b < 50) { a = 8; b = 9; }
    ans = a * b; text = inv ? ((slot = 'right'), `${a} × ? = ${ans}`) : `${a} × ${b} = ?`; if (inv) ans = b;
  } else {
    const t69 = sf === S_T69 && !t.allowRemainder, dm = rm === W10 ? 10 : rm === W20 ? 12 : 18;
    b = t69 ? ri(6, 9, rng) : ri(Math.min(d === DV ? 6 : 2, dm - 1), dm, rng);
    ans = t69 ? ri(2, 9, rng) : ri(rm === A50 ? 50 : d === DV ? 8 : 2, rm === W10 ? 10 : rm === W20 ? 20 : rm === A50 ? 120 + bd * 5 : 12 + bd, rng);
    rem = t.allowRemainder ? ri(1, Math.max(1, b - 1), rng) : 0; a = ans * b + rem; text = `${a} ÷ ${b} = ?`;
  }
  const hasRem = rem > 0, canonical = hasRem ? `${ans}……${rem}` : String(ans), kind: MathQuestionKind = slot === 'result' ? K_AR : K_IN;
  const cost = computeMathCost({ kind, operations: [op], operands: [a, b], answerMagnitude: hasRem ? ans + rem / 10 : Math.abs(ans), unknownSlot: slot, hasRemainder: hasRem, hasNegative: ans < 0 });
  const skills = classifyMathSkills({ kind, operation: op, left: a, right: b, answerValue: ans, unknownSlot: slot, hasRemainder: hasRem, hasCarry: op === 'add' && countAdditionCarries(a, b) > 0, hasBorrow: op === 'subtract' && countSubtractionBorrows(a, b) > 0 });
  const opts = fillOpts(canonical, hasRem ? [] : [String(ans + 1), String(ans + 10)], optCount, t.allowNegative, rng, text);
  return { id: `m|${op}|${a}|${b}|${slot}${hasRem ? '|r' : ''}`, subject: 'math', kind, responseMode: 'choice', gradeBand: gbFor(d, cost.total), cost: cost.total, prompt: { text }, answer: { canonical, display: canonical }, options: opts.map((v) => ({ value: v, display: v, isCorrect: v === canonical })), skills, costBreakdown: cost };
};

const KINDS: Record<Difficulty, readonly MathQuestionKind[]> = {
  [DE]: [K_AR], [DN]: [K_AR, K_IN, K_MT, K_TS], [Difficulty.HARD]: [K_AR, K_IN, K_TS, K_MT, K_DC, K_PC], [DV]: [K_DC, K_PC, K_LN],
};
const K1: readonly MathQuestionKind[] = [K_AR], K2: readonly MathQuestionKind[] = [K_AR, K_IN];

export const generateCoreMathQuestion = (
  score: number, d: Difficulty = DN, t: GameTuning = { operationFocus: OPR, numberRange: NRR, allowRemainder: false, allowNegative: false }, rng: () => number = Math.random, extra?: MathQuestionOptions,
): GeneratedMathQuestion => {
  const { optionCount } = getMathDifficultyShape(score, d), tc = getTargetMathCostBand(score, d), sf = extra ? extra.skillFocus : undefined;
  if (t.numberRange !== NRR) return buildConstrained(score, d, optionCount, t, rng, sf);
  const g13 = sf === S_T69 || (sf === S_C100 && d !== DV);
  const tcUse: readonly [number, number] = sf === S_C100 && g13 ? [1.5, 3.6] : sf === S_T69 ? [2.2, 3.6] : sf === S_SIG ? (d === DV ? [7, 9.8] : [4.5, 7.5]) : tc;
  const gb = g13 ? 'G1-3' : sf === S_SIG ? 'G7-9' : gbFor(d, (tc[0] + tc[1]) * 0.5);
  const fk: MathQuestionKind | undefined = sf === S_SIG && t.allowNegative ? K_SG : sf === S_PAR && d === DV ? K_LN : g13 || sf === S_CAR || sf === S_BOR ? K_AR : undefined;
  const kinds = sf ? undefined
    : t.operationFocus !== OPR ? (d === DE || (d === DN && score < 6) ? K1 : d === DN ? K2 : t.allowNegative ? [K_AR, K_IN, K_SG] : [K_AR, K_IN, K_DC])
    : d === DE ? ((extra && extra.wavePhase === 'warm-up') || score < 6 ? K1 : [K_AR, K_IN, K_MT])
    : d === DN && score < 4 ? [K_AR, K_MT]
    : t.allowNegative && isHardPlus(d) ? KINDS[d].concat(K_SG, K_FR) : KINDS[d];

  for (let i = 0; i < 10; i += 1) {
    const q = generateMathQuestion({ rng, gradeBand: gb, kind: fk || (kinds ? pk(kinds, rng) : undefined), targetCost: tcUse, optionCount, skillFocus: sf === S_SIG ? undefined : (sf as QKSkill | undefined), allowRemainder: t.allowRemainder, allowNegative: t.allowNegative });
    const s = q.prompt.text, a = q.answer.canonical;
    if (s.includes('最简分数') || (!t.allowRemainder && (a.includes('……') || q.skills.primary === S_REM)) || (!t.allowNegative && (q.kind === K_SG || a[0] === '-' || /\(-\d/.test(s) || q.costBreakdown.signedLoad > 0)) || (t.operationFocus === AS && /[×÷%x]/.test(s)) || (t.operationFocus === MD && (/\s[+-]\s/.test(s) || /[%x]/.test(s)))) continue;
    if ((sf === S_T69 || sf === S_BOR || sf === S_C100 || sf === S_CAR) && q.skills.primary !== sf && !(sf === S_CAR && q.skills.primary === S_C100) && i < 6) continue;
    return !t.allowNegative && q.options && q.options.some((o) => o.value[0] === '-') ? oa({}, q, { options: fillOpts(a, q.options.map((o) => o.value), optionCount, false, rng, s).map((v) => ({ value: v, display: v, isCorrect: v === a })) }) : q;
  }
  return buildConstrained(score, d, optionCount, t, rng, sf);
};

export const generateMathDistractorsForMistake = (qText: string, ans: string, optCount = 4, rng: () => number = Math.random): Question => ({
  text: qText, answer: ans, options: fillOpts(ans, [], optCount, parseFloat(ans) < 0, rng, qText), skillTag: inferMathSkillTag(qText, ans),
});

export const CORE_MATH_ENGINE: MathCoreEngine = { l: toLegacyMathQuestion, g: generateCoreMathQuestion, m: generateMathDistractorsForMistake };
