import assert from 'node:assert/strict';
import { computeMathCost, Rational, tableFamiliarityCost, type GeneratedMathQuestion } from '@question-kit/math';
import { Difficulty, GameTuning, NumberRangeMode, OperationFocus, Question, WavePhase } from '../types';
import {
  generateCoreMathQuestion,
  generateMathDistractorsForMistake,
  generateQuestion,
  getMathDifficultyShape,
  MathQuestionOptions,
  toLegacyMathQuestion,
} from '../services/mathService';
import { MATH_SKILL_TAGS } from '../src/game/mastery';
import { createSeededRng } from '../utils/random';

const sampleScores = [0, 1, 4, 8, 16, 32, 64];
const tuningCases: Array<{ name: string; tuning: GameTuning }> = [
  {
    name: 'balanced random',
    tuning: { operationFocus: OperationFocus.RANDOM, numberRange: NumberRangeMode.RANDOM, allowRemainder: false, allowNegative: false },
  },
  {
    name: 'quick 60 starter shape',
    tuning: { operationFocus: OperationFocus.RANDOM, numberRange: NumberRangeMode.WITHIN_20, allowRemainder: false, allowNegative: false },
  },
  {
    name: 'addition and subtraction under 20',
    tuning: { operationFocus: OperationFocus.ADD_SUB, numberRange: NumberRangeMode.WITHIN_20, allowRemainder: false, allowNegative: false },
  },
  {
    name: 'signed above 50',
    tuning: { operationFocus: OperationFocus.ADD_SUB, numberRange: NumberRangeMode.ABOVE_50, allowRemainder: false, allowNegative: true },
  },
  {
    name: 'division with remainder',
    tuning: { operationFocus: OperationFocus.MUL_DIV, numberRange: NumberRangeMode.WITHIN_20, allowRemainder: true, allowNegative: false },
  },
];

const expectedOptionCount: Record<Difficulty, number> = {
  [Difficulty.EASY]: 3,
  [Difficulty.NORMAL]: 4,
  [Difficulty.HARD]: 5,
  [Difficulty.DEVIL]: 5,
};

const parseTok = (tok: string): Rational => Rational.parse(tok.replace(/[()]/g, ''));

const evalLinear = (expr: string, xVal: number): Rational => {
  const cleaned = expr.replace(/\s+/g, '');
  const parenM = cleaned.match(/^(-?\d+)\(x([+-]\d+)\)$/);
  if (parenM) return new Rational(Number(parenM[1]) * (xVal + Number(parenM[2])), 1);
  const linM = cleaned.match(/^(-?\d*)x([+-]\d+)?$/);
  if (linM) {
    const coef = linM[1] === '' ? 1 : linM[1] === '-' ? -1 : Number(linM[1]);
    return new Rational(coef * xVal + (linM[2] ? Number(linM[2]) : 0), 1);
  }
  if (/^-?\d+$/.test(cleaned)) return new Rational(Number(cleaned), 1);
  throw new Error(`Unsupported linear expression: ${expr}`);
};

const verifyQuestionAnswer = (text: string, canonical: string): void => {
  assert.ok(!canonical.includes('NaN') && !canonical.includes('Infinity'), `Invalid answer ${canonical} for ${text}`);

  const linM = text.match(/^(.+) = (.+), x = \?$/);
  if (linM) {
    const xVal = Number(canonical);
    assert.ok(Number.isInteger(xVal), `Non-integer x solution ${canonical} for ${text}`);
    assert.ok(evalLinear(linM[1]!, xVal).equals(evalLinear(linM[2]!, xVal)), `Linear eq failed: ${text} -> ${canonical}`);
    return;
  }

  const pctMul = text.match(/^(\d+)% × (\d+) = \?$/);
  if (pctMul) {
    assert.ok(Rational.parse(canonical).equals(new Rational(Number(pctMul[1]), 100).mul(Number(pctMul[2]))), `Percent mul failed: ${text}`);
    return;
  }
  const toPct = text.match(/^([\d./]+) = \? \(%\)$/);
  if (toPct) {
    assert.equal(canonical, `${Rational.parse(toPct[1]!).mul(100).toString()}%`, `To percent failed: ${text}`);
    return;
  }

  const distM = text.match(/^(\d+) × (\d+) \+ (\d+) × (\d+) = \?$/);
  if (distM) {
    assert.equal(canonical, String(Number(distM[1]) * Number(distM[2]) + Number(distM[3]) * Number(distM[4])));
    return;
  }
  const tripleAdd = text.match(/^(\d+) \+ (\d+) \+ (\d+) = \?$/);
  if (tripleAdd) {
    assert.equal(canonical, String(Number(tripleAdd[1]) + Number(tripleAdd[2]) + Number(tripleAdd[3])));
    return;
  }

  const signedTwo = text.match(/^(\(-?\d+\)|-?\d+) × (\(-?\d+\)|-?\d+) - (\d+) = \?$/);
  if (signedTwo) {
    assert.ok(Rational.parse(canonical).equals(parseTok(signedTwo[1]!).mul(parseTok(signedTwo[2]!)).sub(parseTok(signedTwo[3]!))));
    return;
  }

  const parenStep = text.match(/^\((\d+) ([+\-]) (\d+)\) ([×÷]) (\d+) = \?$/);
  if (parenStep) {
    const a = Number(parenStep[1]), b = Number(parenStep[3]), c = Number(parenStep[5]);
    const inner = parenStep[2] === '+' ? a + b : a - b;
    const val = parenStep[4] === '×' ? inner * c : inner / c;
    assert.equal(canonical, String(val));
    return;
  }
  const flatStep = text.match(/^(\d+) ([+\-]) (\d+) ([×÷]) (\d+) = \?$/);
  if (flatStep) {
    const a = Number(flatStep[1]), b = Number(flatStep[3]), c = Number(flatStep[5]);
    const rhs = flatStep[4] === '×' ? b * c : b / c;
    assert.equal(canonical, String(flatStep[2] === '+' ? a + rhs : a - rhs));
    return;
  }

  const remMatch = canonical.match(/^(\d+)……(\d+)$/);
  if (remMatch) {
    const m = text.match(/^(\d+) ÷ (\d+) = \?$/);
    assert.ok(m, `Unexpected remainder prompt: ${text}`);
    const a = Number(m[1]), b = Number(m[2]);
    assert.equal(`${Math.floor(a / b)}……${a % b}`, canonical, `Remainder mismatch: ${text}`);
    return;
  }

  const invR = text.match(/^(\d+) ([+\-×÷]) \? = (-?\d+)$/);
  if (invR) {
    const a = Number(invR[1]), op = invR[2]!, c = Number(invR[3]), x = Number(canonical);
    const ok = op === '+' ? a + x === c : op === '-' ? a - x === c : op === '×' ? a * x === c : a / x === c;
    assert.ok(ok, `Inverse right failed: ${text} -> ${canonical}`);
    return;
  }
  const invL = text.match(/^\? ([+\-×÷]) (\d+) = (-?\d+)$/);
  if (invL) {
    const op = invL[1]!, b = Number(invL[2]), c = Number(invL[3]), x = Number(canonical);
    const ok = op === '+' ? x + b === c : op === '-' ? x - b === c : op === '×' ? x * b === c : x / b === c;
    assert.ok(ok, `Inverse left failed: ${text} -> ${canonical}`);
    return;
  }

  const bin = text.match(/^(\(-?\d+(?:\/\d+)?\)|-?\d+(?:[./]\d+)?) ([+\-×÷]) (\(-?\d+(?:\/\d+)?\)|-?\d+(?:[./]\d+)?) = \?$/);
  if (bin) {
    const l = parseTok(bin[1]!), op = bin[2]!, r = parseTok(bin[3]!);
    const exp = op === '+' ? l.add(r) : op === '-' ? l.sub(r) : op === '×' ? l.mul(r) : l.div(r);
    assert.ok(Rational.parse(canonical).equals(exp), `Binary mismatch: ${text} expected ${exp.toString()} got ${canonical}`);
    return;
  }

  throw new Error(`Unrecognized math prompt format: ${text} (ans=${canonical})`);
};

const assertQuestionInvariants = (
  difficulty: Difficulty,
  score: number,
  tuning: GameTuning,
  extra?: MathQuestionOptions,
  random: () => number = Math.random,
): Question => {
  const question = generateQuestion(score, difficulty, tuning, random, extra);
  const uniqueOptions = new Set(question.options);

  assert.equal(question.options.length, expectedOptionCount[difficulty], `${difficulty} option count drifted`);
  assert.equal(uniqueOptions.size, question.options.length, `Duplicate options for ${question.text}: ${question.options}`);
  assert.ok(question.options.includes(question.answer), `Missing answer ${question.answer} in options for ${question.text}`);
  assert.ok(question.options.every((o) => o.trim().length > 0 && !o.includes('NaN') && !o.includes('Infinity')), `Bad option in ${question.text}`);
  verifyQuestionAnswer(question.text, question.answer);
  assert.ok(question.skillTag, `Generated math question must carry skillTag for ${question.text}`);
  assert.ok(Number.isFinite(question.cost) && (question.cost ?? 0) > 0, `Cost missing/invalid for ${question.text}`);

  if (!tuning.allowNegative) {
    for (const option of question.options) {
      assert.ok(!option.startsWith('-'), `Negative option ${option} leaked without allowNegative on ${question.text}`);
    }
  }
  if (!tuning.allowRemainder) {
    assert.ok(!question.answer.includes('……'), `Remainder leaked without allowRemainder on ${question.text}`);
  }
  return question;
};

for (const difficulty of Object.values(Difficulty)) {
  let prevBD = -1;
  for (const score of sampleScores) {
    const shape = getMathDifficultyShape(score, difficulty);
    assert.equal(shape.optionCount, expectedOptionCount[difficulty]);
    assert.ok(shape.baseDifficulty >= prevBD);
    prevBD = shape.baseDifficulty;

    for (const { name, tuning } of tuningCases) {
      for (let sample = 0; sample < 25; sample += 1) {
        assertQuestionInvariants(difficulty, score, tuning);
      }
      process.stdout.write(`✓ ${difficulty} score=${score} ${name}\n`);
    }
  }
}

// Verify skillFocus & wavePhase invariants across skill tags
const phases: WavePhase[] = ['warm-up', 'ramp', 'pattern-spike', 'review-clutch'];
for (const skillFocus of MATH_SKILL_TAGS.slice(0, 9)) {
  for (const { tuning } of tuningCases) {
    for (const phase of phases) {
      for (let i = 0; i < 4; i += 1) {
        const q = assertQuestionInvariants(Difficulty.NORMAL, 10, tuning, { skillFocus, wavePhase: phase });
        assert.equal(q.wavePhase, phase);
        if (tuning.operationFocus === OperationFocus.ADD_SUB) assert.ok(!/[×÷%x]/.test(q.text), `Mul/div leaked into ADD_SUB: ${q.text}`);
        if (tuning.operationFocus === OperationFocus.MUL_DIV) assert.ok(!/\s[+-]\s/.test(q.text) && !/[%x]/.test(q.text), `Add/sub leaked into MUL_DIV: ${q.text}`);
      }
    }
  }
}

// Verify Q1 (score = 0) baseline separation across EASY < NORMAL < HARD < DEVIL
{
  const balanced = tuningCases[0]!.tuning;
  const median = (vals: number[]) => {
    const s = [...vals].sort((a, b) => a - b);
    return s[Math.floor(s.length / 2)]!;
  };
  const quantile = (vals: number[], q: number) => {
    const s = [...vals].sort((a, b) => a - b);
    return s[Math.floor((s.length - 1) * q)]!;
  };
  const medians: Record<Difficulty, number> = {} as Record<Difficulty, number>;
  const samplesByDiff: Record<Difficulty, number[]> = {} as Record<Difficulty, number[]>;
  for (const diff of [Difficulty.EASY, Difficulty.NORMAL, Difficulty.HARD, Difficulty.DEVIL]) {
    const costs: number[] = [];
    for (let i = 0; i < 80; i += 1) {
      const q = generateCoreMathQuestion(0, diff, balanced, createSeededRng(`math-q1-${diff}-${i}`), {
        wavePhase: diff === Difficulty.EASY || diff === Difficulty.NORMAL ? 'warm-up' : diff === Difficulty.HARD ? 'ramp' : 'pattern-spike',
      });
      verifyQuestionAnswer(q.prompt.text, q.answer.canonical);
      costs.push(q.cost);
    }
    samplesByDiff[diff] = costs;
    medians[diff] = median(costs);
  }
  assert.ok(medians[Difficulty.EASY] < medians[Difficulty.NORMAL], `Q1 EASY (${medians[Difficulty.EASY]}) must be < NORMAL (${medians[Difficulty.NORMAL]})`);
  assert.ok(medians[Difficulty.NORMAL] < medians[Difficulty.HARD], `Q1 NORMAL (${medians[Difficulty.NORMAL]}) must be < HARD (${medians[Difficulty.HARD]})`);
  assert.ok(medians[Difficulty.HARD] < medians[Difficulty.DEVIL], `Q1 HARD (${medians[Difficulty.HARD]}) must be < DEVIL (${medians[Difficulty.DEVIL]})`);
  assert.ok(medians[Difficulty.DEVIL] >= 6.5, `DEVIL Q1 median cost too low: ${medians[Difficulty.DEVIL]}`);
  assert.ok(quantile(samplesByDiff[Difficulty.DEVIL], 0.1) > quantile(samplesByDiff[Difficulty.NORMAL], 0.9), 'DEVIL Q1 p10 must strictly exceed NORMAL Q1 p90');
  process.stdout.write(`✓ Q1 (score=0) Math baseline strictly ordered: EASY=${medians[Difficulty.EASY]} < NORMAL=${medians[Difficulty.NORMAL]} < HARD=${medians[Difficulty.HARD]} < DEVIL=${medians[Difficulty.DEVIL]}\n`);
}

// Verify ABOVE_50 multiplication fallback has zero degenerate 1 x N products
{
  const above50Tuning: GameTuning = {
    operationFocus: OperationFocus.MUL_DIV,
    numberRange: NumberRangeMode.ABOVE_50,
    allowRemainder: false,
    allowNegative: false,
  };
  const rng = createSeededRng('above50-no-degenerate-regression');
  let multiplicationCount = 0;
  for (let i = 0; i < 1000; i += 1) {
    const q = generateQuestion(12, Difficulty.NORMAL, above50Tuning, rng, { skillFocus: 'op:mul_div', wavePhase: 'ramp' });
    if (!q.text.includes('×')) continue;
    multiplicationCount += 1;
    assert.ok(!/(^1 ×|× 1 = \?$)/.test(q.text), `Degenerate multiplication returned: ${q.text}`);
    const match = q.text.match(/^(\d+) × (\d+) = \?$/);
    if (match) assert.ok(Number(match[1]) * Number(match[2]) >= 50, `ABOVE_50 product fell below 50: ${q.text}`);
  }
  assert.ok(multiplicationCount > 400, `Expected broad multiplication coverage, got ${multiplicationCount}`);
  process.stdout.write(`✓ ABOVE_50 multiplication invariant verified (${multiplicationCount}/1000 multiplication probes)\n`);
}

// Remainder drill options & swap trap
{
  const drill = generateMathDistractorsForMistake('3 ÷ 2 = ?', '1……1', 5, createSeededRng('audit-baseline-remainder-drill'));
  assert.equal(drill.options.length, 5);
  assert.equal(new Set(drill.options).size, 5);
  assert.ok(drill.options.includes('1……1'));
  for (const option of drill.options) {
    const match = option.match(/^(\d+)……(\d+)$/);
    assert.ok(match && Number(match[2]) > 0 && Number(match[2]) < 2, `Malformed remainder option: ${option}`);
  }

  const swapDrill = generateMathDistractorsForMistake('23 ÷ 5 = ?', '4……3', 5, createSeededRng('regression-remainder-swap'));
  assert.ok(swapDrill.options.includes('3……4'), 'Remainder drill should include quotient/remainder swap misconception');
  for (const option of swapDrill.options) {
    const match = option.match(/^(\d+)……(\d+)$/);
    assert.ok(match && Number(match[2]) > 0 && Number(match[2]) < 5, `Invalid remainder option: ${option}`);
  }
  process.stdout.write('✓ Remainder-drill option & swap misconception verified\n');
}

// Verify @question-kit/math cost model, Core -> Legacy conversion, and misconception traps
{
  const balanced = tuningCases[0]!.tuning;
  const core: GeneratedMathQuestion = generateCoreMathQuestion(12, Difficulty.HARD, balanced, createSeededRng('core-contract-check'));
  assert.ok(core.id.length > 0 && core.cost > 0);
  assert.equal(core.options?.filter((o) => o.isCorrect).length, 1);

  const legacy = toLegacyMathQuestion(core, 'pattern-spike');
  assert.equal(legacy.text, core.prompt.text);
  assert.equal(legacy.answer, core.answer.canonical);
  assert.equal(legacy.wavePhase, 'pattern-spike');
  assert.equal(legacy.cost, core.cost);

  const noCarry = computeMathCost({ kind: 'math.arithmetic', operations: ['add'], operands: [41, 32], answerMagnitude: 73, unknownSlot: 'result', hasRemainder: false, hasNegative: false });
  const carry = computeMathCost({ kind: 'math.arithmetic', operations: ['add'], operands: [47, 38], answerMagnitude: 85, unknownSlot: 'result', hasRemainder: false, hasNegative: false });
  const borrow = computeMathCost({ kind: 'math.arithmetic', operations: ['subtract'], operands: [52, 17], answerMagnitude: 35, unknownSlot: 'result', hasRemainder: false, hasNegative: false });
  const direct = computeMathCost({ kind: 'math.arithmetic', operations: ['multiply'], operands: [7, 8], answerMagnitude: 56, unknownSlot: 'result', hasRemainder: false, hasNegative: false });
  const inverted = computeMathCost({ kind: 'math.inverse', operations: ['multiply'], operands: [7, 56], answerMagnitude: 8, unknownSlot: 'right', hasRemainder: false, hasNegative: false });
  assert.equal(noCarry.carryLoad, 0);
  assert.ok(carry.carryLoad > 0);
  assert.ok(borrow.borrowLoad > 0);
  assert.ok(tableFamiliarityCost(7) + tableFamiliarityCost(8) > tableFamiliarityCost(2) + tableFamiliarityCost(3));
  assert.ok(inverted.total > direct.total, 'Inverse missing-operand must cost more than direct recall');
  process.stdout.write('✓ @question-kit/math cost model & Core->Legacy contract verified\n');
}

console.log('Math question generation invariants (including Hell baseline & skillFocus) passed.');
