import { Difficulty, NumberRangeMode, OperationFocus, type GameTuning, type MathSkillTag, type WavePhase } from '../types';
import { getMathDifficultyShape, generateMathDistractorsForMistake } from '../services/mathService';
import { analyzeMathQuestion, generateMathQuestion, type AnalyzedMathQuestion } from '../services/question-engine';
import { createSeededRng } from '../utils/random';

const AUDIT_SEED = 'brainrush-question-quality-v1';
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
  {
    name: 'balanced-random',
    tuning: {
      operationFocus: OperationFocus.RANDOM,
      numberRange: NumberRangeMode.RANDOM,
      allowRemainder: false,
      allowNegative: false,
    },
  },
  {
    name: 'within-20-random',
    tuning: {
      operationFocus: OperationFocus.RANDOM,
      numberRange: NumberRangeMode.WITHIN_20,
      allowRemainder: false,
      allowNegative: false,
    },
  },
  {
    name: 'add-sub-within-20',
    tuning: {
      operationFocus: OperationFocus.ADD_SUB,
      numberRange: NumberRangeMode.WITHIN_20,
      allowRemainder: false,
      allowNegative: false,
    },
  },
  {
    name: 'signed-above-50',
    tuning: {
      operationFocus: OperationFocus.ADD_SUB,
      numberRange: NumberRangeMode.ABOVE_50,
      allowRemainder: false,
      allowNegative: true,
    },
  },
  {
    name: 'division-remainder-within-20',
    tuning: {
      operationFocus: OperationFocus.MUL_DIV,
      numberRange: NumberRangeMode.WITHIN_20,
      allowRemainder: true,
      allowNegative: false,
    },
  },
  {
    name: 'mul-div-above-50',
    tuning: {
      operationFocus: OperationFocus.MUL_DIV,
      numberRange: NumberRangeMode.ABOVE_50,
      allowRemainder: false,
      allowNegative: false,
    },
  },
];

interface SampleRecord {
  difficulty: Difficulty;
  score: number;
  baseDifficulty: number;
  tuningCase: string;
  wavePhase: WavePhase;
  skillFocus: string;
  question: AnalyzedMathQuestion;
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
  const lower = Math.floor(pos);
  const upper = Math.ceil(pos);
  if (lower === upper) return sorted[lower];
  return sorted[lower] + (sorted[upper] - sorted[lower]) * (pos - lower);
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
  const meanX = xs.reduce((sum, value) => sum + value, 0) / xs.length;
  const meanY = ys.reduce((sum, value) => sum + value, 0) / ys.length;
  let numerator = 0;
  let denomX = 0;
  let denomY = 0;
  for (let i = 0; i < xs.length; i += 1) {
    const dx = xs[i] - meanX;
    const dy = ys[i] - meanY;
    numerator += dx * dy;
    denomX += dx * dx;
    denomY += dy * dy;
  }
  if (denomX === 0 || denomY === 0) return null;
  return round3(numerator / Math.sqrt(denomX * denomY));
};

const ranks = (values: number[]): number[] => {
  const indexed = values.map((value, index) => ({ value, index })).sort((a, b) => a.value - b.value);
  const out = new Array<number>(values.length);
  let i = 0;
  while (i < indexed.length) {
    let j = i + 1;
    while (j < indexed.length && indexed[j].value === indexed[i].value) j += 1;
    const rank = (i + 1 + j) / 2;
    for (let k = i; k < j; k += 1) out[indexed[k].index] = rank;
    i = j;
  }
  return out;
};

const spearman = (xs: number[], ys: number[]): number | null => pearson(ranks(xs), ranks(ys));

const generateAuditQuestion = (
  score: number,
  difficulty: Difficulty,
  tuning: GameTuning,
  random: () => number,
  skillFocus: MathSkillTag | undefined,
  wavePhase: WavePhase,
) => {
  const { baseDifficulty, optionCount } = getMathDifficultyShape(score, difficulty);
  return generateMathQuestion({
    score,
    difficultyBand: difficulty,
    baseDifficulty,
    optionCount,
    tuning,
    random,
    skillFocus,
    inverseAlgebraEligible: wavePhase === 'pattern-spike' || wavePhase === 'review-clutch',
    warmup: wavePhase === 'warm-up',
    randomRangeCap:
      wavePhase === 'warm-up' && tuning.numberRange === NumberRangeMode.RANDOM
        ? difficulty === Difficulty.EASY
          ? 12
          : 24
        : undefined,
  });
};

const samples: SampleRecord[] = [];
for (const difficulty of Object.values(Difficulty)) {
  for (const score of SAMPLE_SCORES) {
    for (const tuningCase of tuningCases) {
      for (const wavePhase of phases) {
        for (const skillFocus of skillFocuses) {
          for (let sample = 0; sample < SAMPLES_PER_CELL; sample += 1) {
            const seed = `${AUDIT_SEED}|${difficulty}|${score}|${tuningCase.name}|${wavePhase}|${skillFocus ?? 'unfocused'}|${sample}`;
            const { baseDifficulty } = getMathDifficultyShape(score, difficulty);
            samples.push({
              difficulty,
              score,
              baseDifficulty,
              tuningCase: tuningCase.name,
              wavePhase,
              skillFocus: skillFocus ?? 'unfocused',
              question: analyzeMathQuestion(
                generateAuditQuestion(
                  score,
                  difficulty,
                  tuningCase.tuning,
                  createSeededRng(seed),
                  skillFocus,
                  wavePhase,
                ),
              ),
            });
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
  const question = generateAuditQuestion(
    12,
    Difficulty.NORMAL,
    defectTuning,
    createSeededRng(`${AUDIT_SEED}|above50-defect|${i}`),
    'op:mul_div',
    'ramp',
  );
  if (question.math.operation !== 'multiply') continue;
  multiplicationDenominator += 1;
  if (question.math.operands.left === 1 || question.math.operands.right === 1) {
    degenerateCount += 1;
    if (degenerateExamples.length < 5) {
      degenerateExamples.push({
        id: question.id,
        prompt: question.prompt.text,
        operands: question.math.operands,
      });
    }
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
      if (malformedRemainderExamples.length < 5) {
        malformedRemainderExamples.push({
          questionText: drillCase.questionText,
          correctAnswer: drillCase.correctAnswer,
          optionCount: drillCase.optionCount,
          malformedOptions,
          options: drill.options,
        });
      }
    }
  }
}

const costs = samples.map((sample) => sample.question.math.cost.total);
const baseDifficulties = samples.map((sample) => sample.baseDifficulty);
const byDifficulty: Record<string, unknown> = {};
for (const difficulty of Object.values(Difficulty)) {
  byDifficulty[difficulty] = summarize(
    samples.filter((sample) => sample.difficulty === difficulty).map((sample) => sample.question.math.cost.total),
  );
}

const byBaseDifficulty: Record<string, unknown> = {};
for (const baseDifficulty of [...new Set(baseDifficulties)].sort((a, b) => a - b)) {
  byBaseDifficulty[String(baseDifficulty)] = summarize(
    samples.filter((sample) => sample.baseDifficulty === baseDifficulty).map((sample) => sample.question.math.cost.total),
  );
}

const correlationSummary = (subset: SampleRecord[]) => ({
  count: subset.length,
  pearsonCostVsBaseDifficulty: pearson(
    subset.map((sample) => sample.baseDifficulty),
    subset.map((sample) => sample.question.math.cost.total),
  ),
  spearmanCostVsBaseDifficulty: spearman(
    subset.map((sample) => sample.baseDifficulty),
    subset.map((sample) => sample.question.math.cost.total),
  ),
  cost: summarize(subset.map((sample) => sample.question.math.cost.total)),
});

const correlationsBySkillFocus: Record<string, unknown> = {};
for (const focus of skillFocuses) {
  const label = focus ?? 'unfocused';
  correlationsBySkillFocus[label] = correlationSummary(samples.filter((sample) => sample.skillFocus === label));
}

const adjacentBands: Record<string, unknown> = {};
const difficultyOrder = [Difficulty.EASY, Difficulty.NORMAL, Difficulty.HARD, Difficulty.DEVIL];
for (let i = 0; i < difficultyOrder.length - 1; i += 1) {
  const low = byDifficulty[difficultyOrder[i]] as ReturnType<typeof summarize>;
  const high = byDifficulty[difficultyOrder[i + 1]] as ReturnType<typeof summarize>;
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
  auditVersion: 1,
  seed: AUDIT_SEED,
  sampling: {
    kind: 'stratified-generator-sample',
    questionSamples: samples.length,
    samplesPerCell: SAMPLES_PER_CELL,
    defectProbeSamples: DEFECT_PROBE_SAMPLES,
    remainderDrillSamples: remainderDrillCount,
  },
  defects: {
    degenerateAbove50Multiplication: {
      count: degenerateCount,
      denominator: multiplicationDenominator,
      rate: multiplicationDenominator ? round3(degenerateCount / multiplicationDenominator) : 0,
      examples: degenerateExamples,
    },
    malformedRemainderDrillFillers: {
      samplesWithDefect: malformedRemainderCount,
      malformedOptionCount: malformedRemainderOptionCount,
      denominator: remainderDrillCount,
      rate: remainderDrillCount ? round3(malformedRemainderCount / remainderDrillCount) : 0,
      examples: malformedRemainderExamples,
    },
  },
  costModel: {
    name: 'clean-room-structural-math-cost-v1',
    latencyUsed: false,
    components: ['digits', 'operation', 'carries', 'borrows', 'table-familiarity', 'inverse-reasoning', 'remainder', 'signed-result'],
  },
  costVsLegacyBands: {
    pearsonCostVsBaseDifficulty: pearson(baseDifficulties, costs),
    spearmanCostVsBaseDifficulty: spearman(baseDifficulties, costs),
    byDifficulty,
    byBaseDifficulty,
    adjacentBandP10ToP90Overlap: adjacentBands,
    bySkillFocus: correlationsBySkillFocus,
  },
  distributions: {
    kind: sortedCountObject(samples.map((sample) => sample.question.kind)),
    operation: sortedCountObject(samples.map((sample) => sample.question.math.operation)),
    template: sortedCountObject(samples.map((sample) => sample.question.math.template)),
    primarySkill: sortedCountObject(samples.map((sample) => sample.question.skills.primary)),
    intendedSkill: sortedCountObject(samples.map((sample) => sample.question.math.intendedSkill ?? 'unfocused')),
    distractorTrap: sortedCountObject(
      samples.flatMap((sample) =>
        sample.question.options.filter((option) => option.role === 'distractor').map((option) => option.trap?.kind ?? 'untyped'),
      ),
    ),
    difficulty: sortedCountObject(samples.map((sample) => sample.difficulty)),
    wavePhase: sortedCountObject(samples.map((sample) => sample.wavePhase)),
    tuningCase: sortedCountObject(samples.map((sample) => sample.tuningCase)),
  },
};

process.stdout.write(`${JSON.stringify(report, null, 2)}\n`);

if (process.argv.includes('--fail-on-defects')) {
  const defectTotal = report.defects.degenerateAbove50Multiplication.count + report.defects.malformedRemainderDrillFillers.samplesWithDefect;
  if (defectTotal > 0) process.exit(1);
}
