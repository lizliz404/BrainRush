import assert from 'node:assert/strict';
import type { GeneratedMathQuestion } from '@question-kit/math';
import { Difficulty, NumberRangeMode, OperationFocus, type GameTuning, type MathSkillTag, type WavePhase } from '../types';
import { generateCoreMathQuestion, getMathDifficultyShape, generateMathDistractorsForMistake } from '../services/mathService';
import { createSeededRng } from '../utils/random';

const AUDIT_SEED = 'brainrush-question-quality-v2';
const SAMPLE_SCORES = [0, 1, 4, 8, 16, 32, 64];
const SAMPLES_PER_CELL = 2;
const DEFECT_PROBE_SAMPLES = 2000;
const phases: WavePhase[] = ['warm-up', 'ramp', 'pattern-spike', 'review-clutch'];
const skillFocuses: Array<MathSkillTag | undefined> = [
  undefined,
  'op:add_sub',
  'op:mul_div',
  'skill:carry',
  'skill:borrow',
  'skill:complement100',
  'skill:table_6_9',
  'skill:remainder',
  'skill:signed',
];

const tuningCases: Array<{ name: string; tuning: GameTuning }> = [
  { name: 'balanced-random', tuning: { operationFocus: OperationFocus.RANDOM, numberRange: NumberRangeMode.RANDOM, allowRemainder: false, allowNegative: false } },
  { name: 'within-20-random', tuning: { operationFocus: OperationFocus.RANDOM, numberRange: NumberRangeMode.WITHIN_20, allowRemainder: false, allowNegative: false } },
  { name: 'add-sub-within-20', tuning: { operationFocus: OperationFocus.ADD_SUB, numberRange: NumberRangeMode.WITHIN_20, allowRemainder: false, allowNegative: false } },
  { name: 'signed-above-50', tuning: { operationFocus: OperationFocus.ADD_SUB, numberRange: NumberRangeMode.ABOVE_50, allowRemainder: false, allowNegative: true } },
  { name: 'division-remainder-within-20', tuning: { operationFocus: OperationFocus.MUL_DIV, numberRange: NumberRangeMode.WITHIN_20, allowRemainder: true, allowNegative: false } },
  { name: 'mul-div-above-50', tuning: { operationFocus: OperationFocus.MUL_DIV, numberRange: NumberRangeMode.ABOVE_50, allowRemainder: false, allowNegative: false } },
];

interface SampleRecord {
  difficulty: Difficulty;
  score: number;
  baseDifficulty: number;
  tuningCase: string;
  wavePhase: WavePhase;
  skillFocus: string;
  question: GeneratedMathQuestion;
}

const round3 = (value: number): number => Math.round(value * 1000) / 1000;

const sortedCountObject = (values: string[]): Record<string, number> => {
  const counts = new Map<string, number>();
  for (const value of values) counts.set(value, (counts.get(value) ?? 0) + 1);
  return Object.fromEntries([...counts.entries()].sort(([a], [b]) => a.localeCompare(b)));
};

const quantile = (sorted: number[], q: number): number => {
  if (sorted.length === 0) return 0;
  const pos = (sorted.length - 1) * q;
  const lower = Math.floor(pos), upper = Math.ceil(pos);
  if (lower === upper) return sorted[lower]!;
  return sorted[lower]! + (sorted[upper]! - sorted[lower]!) * (pos - lower);
};

const summarize = (values: number[]) => {
  const sorted = [...values].sort((a, b) => a - b);
  const mean = values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : 0;
  return {
    count: values.length,
    min: round3(sorted[0] ?? 0),
    p10: round3(quantile(sorted, 0.1)),
    p50: round3(quantile(sorted, 0.5)),
    p90: round3(quantile(sorted, 0.9)),
    mean: round3(mean),
    max: round3(sorted[sorted.length - 1] ?? 0),
  };
};

const pearson = (xs: number[], ys: number[]): number | null => {
  if (xs.length !== ys.length || xs.length < 2) return null;
  const meanX = xs.reduce((s, v) => s + v, 0) / xs.length;
  const meanY = ys.reduce((s, v) => s + v, 0) / ys.length;
  let num = 0, dx2 = 0, dy2 = 0;
  for (let i = 0; i < xs.length; i += 1) {
    const dx = xs[i]! - meanX, dy = ys[i]! - meanY;
    num += dx * dy; dx2 += dx * dx; dy2 += dy * dy;
  }
  return dx2 === 0 || dy2 === 0 ? null : round3(num / Math.sqrt(dx2 * dy2));
};

const ranks = (values: number[]): number[] => {
  const indexed = values.map((value, index) => ({ value, index })).sort((a, b) => a.value - b.value);
  const out = new Array<number>(values.length);
  let i = 0;
  while (i < indexed.length) {
    let j = i + 1;
    while (j < indexed.length && indexed[j]!.value === indexed[i]!.value) j += 1;
    const rank = (i + 1 + j) / 2;
    for (let k = i; k < j; k += 1) out[indexed[k]!.index] = rank;
    i = j;
  }
  return out;
};

const spearman = (xs: number[], ys: number[]): number | null => pearson(ranks(xs), ranks(ys));

const samples: SampleRecord[] = [];
for (const difficulty of Object.values(Difficulty)) {
  for (const score of SAMPLE_SCORES) {
    for (const tuningCase of tuningCases) {
      for (const wavePhase of phases) {
        for (const skillFocus of skillFocuses) {
          for (let sample = 0; sample < SAMPLES_PER_CELL; sample += 1) {
            const seed = `${AUDIT_SEED}|${difficulty}|${score}|${tuningCase.name}|${wavePhase}|${skillFocus ?? 'unfocused'}|${sample}`;
            const { baseDifficulty } = getMathDifficultyShape(score, difficulty);
            const q = generateCoreMathQuestion(score, difficulty, tuningCase.tuning, createSeededRng(seed), { skillFocus, wavePhase });
            samples.push({ difficulty, score, baseDifficulty, tuningCase: tuningCase.name, wavePhase, skillFocus: skillFocus ?? 'unfocused', question: q });
          }
        }
      }
    }
  }
}

const defectTuning = tuningCases.find((entry) => entry.name === 'mul-div-above-50')!.tuning;
let multiplicationDenominator = 0;
let degenerateCount = 0;
const degenerateExamples: Array<Record<string, unknown>> = [];
for (let i = 0; i < DEFECT_PROBE_SAMPLES; i += 1) {
  const q = generateCoreMathQuestion(12, Difficulty.NORMAL, defectTuning, createSeededRng(`${AUDIT_SEED}|above50-defect|${i}`), {
    skillFocus: 'op:mul_div',
    wavePhase: 'ramp',
  });
  if (!q.prompt.text.includes('×')) continue;
  multiplicationDenominator += 1;
  const m = q.prompt.text.match(/^(\d+) × (\d+) = \?$/);
  if (m && (Number(m[1]) === 1 || Number(m[2]) === 1)) {
    degenerateCount += 1;
    if (degenerateExamples.length < 5) degenerateExamples.push({ id: q.id, prompt: q.prompt.text });
  }
}

const remainderDrillCases = [
  { questionText: '3 ÷ 2 = ?', correctAnswer: '1……1', optionCount: 5 },
  { questionText: '3 ÷ 2 = ?', correctAnswer: '1……1', optionCount: 4 },
  { questionText: '23 ÷ 5 = ?', correctAnswer: '4……3', optionCount: 5 },
  { questionText: '19 ÷ 6 = ?', correctAnswer: '3……1', optionCount: 5 },
];
let remainderDrillCount = 0;
let malformedRemainderCount = 0;
let malformedRemainderOptionCount = 0;
const malformedRemainderExamples: Array<Record<string, unknown>> = [];
for (const drillCase of remainderDrillCases) {
  for (let repeat = 0; repeat < 12; repeat += 1) {
    const drill = generateMathDistractorsForMistake(
      drillCase.questionText,
      drillCase.correctAnswer,
      drillCase.optionCount,
      createSeededRng(`${AUDIT_SEED}|remainder-drill|${drillCase.questionText}|${drillCase.correctAnswer}|${drillCase.optionCount}|${repeat}`),
    );
    remainderDrillCount += 1;
    const divisor = Number(drillCase.questionText.match(/÷\s*(\d+)/)?.[1]);
    const malformedOptions = drill.options.filter((option) => {
      const match = option.match(/^(\d+)……(\d+)$/);
      if (!match) return true;
      const remainder = Number(match[2]);
      return remainder < 1 || remainder >= divisor;
    });
    if (malformedOptions.length > 0) {
      malformedRemainderCount += 1;
      malformedRemainderOptionCount += malformedOptions.length;
      if (malformedRemainderExamples.length < 5) malformedRemainderExamples.push({ ...drillCase, malformedOptions, options: drill.options });
    }
  }
}

let duplicateOrNanOptions = 0;
for (const sample of samples) {
  const opts = (sample.question.options ?? []).map((o) => o.value);
  if (opts.length < 3 || new Set(opts).size !== opts.length || opts.some((v) => v.includes('NaN') || v.includes('Infinity'))) {
    duplicateOrNanOptions += 1;
  }
}

const balancedUnfocused = samples.filter((s) => s.tuningCase === 'balanced-random' && s.skillFocus === 'unfocused');
const balancedSpearman = spearman(
  balancedUnfocused.map((s) => s.baseDifficulty),
  balancedUnfocused.map((s) => s.question.cost),
);

const byDifficulty: Record<string, ReturnType<typeof summarize>> = {};
for (const difficulty of Object.values(Difficulty)) {
  byDifficulty[difficulty] = summarize(
    balancedUnfocused.filter((sample) => sample.difficulty === difficulty).map((sample) => sample.question.cost),
  );
}

const q1Summary: Record<string, ReturnType<typeof summarize>> = {};
for (const difficulty of Object.values(Difficulty)) {
  q1Summary[difficulty] = summarize(
    balancedUnfocused.filter((s) => s.difficulty === difficulty && s.score === 0).map((s) => s.question.cost),
  );
}

const adjacentBands: Record<string, unknown> = {};
const difficultyOrder = [Difficulty.EASY, Difficulty.NORMAL, Difficulty.HARD, Difficulty.DEVIL];
for (let i = 0; i < difficultyOrder.length - 1; i += 1) {
  const low = byDifficulty[difficultyOrder[i]!]!;
  const high = byDifficulty[difficultyOrder[i + 1]!]!;
  const overlap = Math.max(0, Math.min(low.p90, high.p90) - Math.max(low.p10, high.p10));
  const union = Math.max(0.001, Math.max(low.p90, high.p90) - Math.min(low.p10, high.p10));
  adjacentBands[`${difficultyOrder[i]}|${difficultyOrder[i + 1]}`] = {
    p10ToP90OverlapRatio: round3(overlap / union),
    lowP10: low.p10,
    lowP90: low.p90,
    highP10: high.p10,
    highP90: high.p90,
  };
}

const report = {
  auditVersion: 2,
  seed: AUDIT_SEED,
  engine: '@studio/question-kit',
  sampling: {
    questionSamples: samples.length,
    balancedUnfocusedSamples: balancedUnfocused.length,
    defectProbeSamples: DEFECT_PROBE_SAMPLES,
    remainderDrillSamples: remainderDrillCount,
  },
  defects: {
    degenerateAbove50Multiplication: { count: degenerateCount, denominator: multiplicationDenominator, examples: degenerateExamples },
    malformedRemainderDrillFillers: { samplesWithDefect: malformedRemainderCount, malformedOptionCount: malformedRemainderOptionCount, examples: malformedRemainderExamples },
    duplicateOrNanOptions,
  },
  costModel: {
    name: '@question-kit/math:computeMathCost',
    balancedSpearmanCostVsBaseDifficulty: balancedSpearman,
    balancedPearsonCostVsBaseDifficulty: pearson(balancedUnfocused.map((s) => s.baseDifficulty), balancedUnfocused.map((s) => s.question.cost)),
    overallSpearmanCostVsBaseDifficulty: spearman(samples.map((s) => s.baseDifficulty), samples.map((s) => s.question.cost)),
    byDifficulty,
    q1BaselineByDifficulty: q1Summary,
    adjacentBandP10ToP90Overlap: adjacentBands,
  },
  distributions: {
    kind: sortedCountObject(samples.map((sample) => sample.question.kind)),
    primarySkill: sortedCountObject(samples.map((sample) => sample.question.skills.primary)),
    distractorTrap: sortedCountObject(
      samples.flatMap((sample) => (sample.question.options ?? []).filter((o) => !o.isCorrect).map((o) => o.trap ?? 'untyped')),
    ),
  },
};

process.stdout.write(`${JSON.stringify(report, null, 2)}\n`);

if (process.argv.includes('--fail-on-defects')) {
  const defectTotal = degenerateCount + malformedRemainderCount + duplicateOrNanOptions;
  assert.equal(defectTotal, 0, `Audit detected ${defectTotal} question defects`);
  assert.ok((balancedSpearman ?? 0) >= 0.85, `Expected balanced Spearman >= 0.85, got ${balancedSpearman}`);
  assert.ok(q1Summary[Difficulty.EASY]!.p50 < q1Summary[Difficulty.NORMAL]!.p50, 'Q1 EASY p50 must be < NORMAL');
  assert.ok(q1Summary[Difficulty.NORMAL]!.p50 < q1Summary[Difficulty.HARD]!.p50, 'Q1 NORMAL p50 must be < HARD');
  assert.ok(q1Summary[Difficulty.HARD]!.p50 < q1Summary[Difficulty.DEVIL]!.p50, 'Q1 HARD p50 must be < DEVIL');
  assert.ok(q1Summary[Difficulty.DEVIL]!.p10 > q1Summary[Difficulty.NORMAL]!.p90, 'DEVIL Q1 p10 must strictly exceed NORMAL p90');
}
