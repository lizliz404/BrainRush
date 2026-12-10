import assert from 'node:assert/strict';
import { Difficulty, GameTuning, MathSkillTag, NumberRangeMode, OperationFocus, Question, WavePhase } from '../types';
import {
  generateMathDistractorsForMistake,
  generateQuestion,
  getMathDifficultyShape,
  MathQuestionOptions,
  toLegacyMathQuestion,
} from '../services/mathService';
import { analyzeMathQuestion, computeMathCost, generateMathQuestion } from '../services/question-engine';
import { MATH_SKILL_TAGS } from '../src/game/mastery';
import { createSeededRng } from '../utils/random';

const sampleScores = [0, 1, 4, 8, 16, 32, 64];
const tuningCases: Array<{ name: string; tuning: GameTuning }> = [
  {
    name: 'balanced random',
    tuning: {
      operationFocus: OperationFocus.RANDOM,
      numberRange: NumberRangeMode.RANDOM,
      allowRemainder: false,
      allowNegative: false,
    },
  },
  {
    name: 'quick 60 starter shape',
    tuning: {
      operationFocus: OperationFocus.RANDOM,
      numberRange: NumberRangeMode.WITHIN_20,
      allowRemainder: false,
      allowNegative: false,
    },
  },
  {
    name: 'addition and subtraction under 20',
    tuning: {
      operationFocus: OperationFocus.ADD_SUB,
      numberRange: NumberRangeMode.WITHIN_20,
      allowRemainder: false,
      allowNegative: false,
    },
  },
  {
    name: 'signed above 50',
    tuning: {
      operationFocus: OperationFocus.ADD_SUB,
      numberRange: NumberRangeMode.ABOVE_50,
      allowRemainder: false,
      allowNegative: true,
    },
  },
  {
    name: 'division with remainder',
    tuning: {
      operationFocus: OperationFocus.MUL_DIV,
      numberRange: NumberRangeMode.WITHIN_20,
      allowRemainder: true,
      allowNegative: false,
    },
  },
];

const expectedOptionCount: Record<Difficulty, number> = {
  [Difficulty.EASY]: 3,
  [Difficulty.NORMAL]: 4,
  [Difficulty.HARD]: 5,
  [Difficulty.DEVIL]: 5,
};

const parseInteger = (value: string): number => {
  const parsed = Number.parseInt(value, 10);
  assert.ok(Number.isFinite(parsed), `Expected integer answer, received ${value}`);
  return parsed;
};

const parseRemainder = (value: string): { quotient: number; remainder: number } => {
  const match = value.match(/^(\d+)……(\d+)$/);
  assert.ok(match, `Expected remainder answer, received ${value}`);
  return { quotient: Number(match[1]), remainder: Number(match[2]) };
};

const solveQuestionText = (text: string): string => {
  const mathMatch = text.match(/^(\d+) ([+\-×÷]) (\d+) = \?$/);
  if (mathMatch) {
    const [, leftRaw, operator, rightRaw] = mathMatch;
    const left = Number(leftRaw);
    const right = Number(rightRaw);

    switch (operator) {
      case '+':
        return String(left + right);
      case '-':
        return String(left - right);
      case '×':
        return String(left * right);
      case '÷': {
        const quotient = Math.floor(left / right);
        const remainder = left % right;
        return remainder === 0 ? String(quotient) : `${quotient}……${remainder}`;
      }
      default:
        throw new Error(`Unknown operator: ${operator}`);
    }
  }

  // Inverse missing-operand algebra templates: `a op ? = c` or `? + b = c`
  const rightMissing = text.match(/^(\d+) ([+\-×]) \? = (-?\d+)$/);
  if (rightMissing) {
    const a = Number(rightMissing[1]);
    const op = rightMissing[2];
    const c = Number(rightMissing[3]);
    if (op === '+') return String(c - a);
    if (op === '-') return String(a - c);
    if (op === '×') {
      assert.equal(c % a, 0, `Non-integer missing factor in ${text}`);
      return String(c / a);
    }
  }

  const leftMissing = text.match(/^\? \+ (\d+) = (-?\d+)$/);
  if (leftMissing) {
    return String(Number(leftMissing[2]) - Number(leftMissing[1]));
  }

  throw new Error(`Question text did not match expected math format: ${text}`);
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

  assert.equal(question.options.length, expectedOptionCount[difficulty], `${difficulty} should expose stable option count`);
  assert.equal(uniqueOptions.size, question.options.length, `Options must be unique for ${question.text}`);
  assert.ok(question.options.includes(question.answer), `Options must include answer for ${question.text}`);
  assert.equal(question.answer, solveQuestionText(question.text), `Answer must solve ${question.text}`);
  assert.ok(question.skillTag, `Generated math question must carry skillTag for ${question.text}`);

  if (!tuning.allowNegative) {
    for (const option of question.options) {
      if (!option.includes('……')) {
        assert.ok(parseInteger(option) >= 0, `Negative option leaked without allowNegative: ${option}`);
      }
    }
  }

  if (question.text.includes('÷') && question.answer.includes('……')) {
    const divisor = Number(question.text.match(/÷ (\d+) = \?$/)?.[1]);
    const { remainder } = parseRemainder(question.answer);
    assert.ok(remainder > 0 && remainder < divisor, `Remainder must be between 1 and divisor-1 for ${question.text}`);
  }

  return question;
};

for (const difficulty of Object.values(Difficulty)) {
  let previousBaseDifficulty = -1;

  for (const score of sampleScores) {
    const shape = getMathDifficultyShape(score, difficulty);
    assert.equal(shape.optionCount, expectedOptionCount[difficulty], `${difficulty} optionCount drifted`);
    assert.ok(shape.baseDifficulty >= previousBaseDifficulty, `${difficulty} baseDifficulty regressed at score ${score}`);
    previousBaseDifficulty = shape.baseDifficulty;

    for (const { name, tuning } of tuningCases) {
      for (let sample = 0; sample < 40; sample += 1) {
        assertQuestionInvariants(difficulty, score, tuning);
      }
      process.stdout.write(`✓ ${difficulty} score=${score} ${name}\n`);
    }
  }
}

// Verify skillFocus & wavePhase across all 8 MathSkillTags and 5 tuning presets
const phases: WavePhase[] = ['warm-up', 'ramp', 'pattern-spike', 'review-clutch'];
for (const skillFocus of MATH_SKILL_TAGS) {
  for (const { tuning } of tuningCases) {
    for (const phase of phases) {
      for (let i = 0; i < 8; i += 1) {
        const q = assertQuestionInvariants(Difficulty.NORMAL, 10, tuning, {
          skillFocus,
          wavePhase: phase,
        });
        assert.equal(q.wavePhase, phase, 'wavePhase should round-trip onto generated question');
        if (!tuning.allowRemainder) {
          assert.ok(!q.answer.includes('……'), `Remainder leaked under allowRemainder=false for ${skillFocus}`);
        }
        if (tuning.operationFocus === OperationFocus.ADD_SUB) {
          assert.ok(!q.text.includes('×') && !q.text.includes('÷'), `Mul/div leaked into ADD_SUB for ${skillFocus}`);
        }
        if (tuning.operationFocus === OperationFocus.MUL_DIV) {
          assert.ok(!q.text.includes(' + ') && !q.text.includes(' - '), `Add/sub leaked into MUL_DIV for ${skillFocus}`);
        }
      }
    }
  }
}

// Verify exact structural properties for focused skill tags under compatible balanced tuning
{
  const rng = createSeededRng('math-skill-focus-check');
  const balanced = tuningCases[0].tuning;
  const signedTuning = tuningCases[3].tuning;

  for (let i = 0; i < 20; i += 1) {
    const carryQ = generateQuestion(6, Difficulty.NORMAL, balanced, rng, { skillFocus: 'skill:carry', wavePhase: 'ramp' });
    assert.ok(carryQ.skillTag === 'skill:carry' || carryQ.skillTag === 'skill:complement100');

    const borrowQ = generateQuestion(8, Difficulty.NORMAL, balanced, rng, { skillFocus: 'skill:borrow', wavePhase: 'ramp' });
    assert.ok(borrowQ.skillTag === 'skill:borrow' || borrowQ.skillTag === 'skill:complement100');

    const compQ = generateQuestion(10, Difficulty.NORMAL, balanced, rng, { skillFocus: 'skill:complement100', wavePhase: 'pattern-spike' });
    assert.equal(compQ.skillTag, 'skill:complement100');

    const tableQ = generateQuestion(10, Difficulty.NORMAL, balanced, rng, { skillFocus: 'skill:table_6_9', wavePhase: 'pattern-spike' });
    assert.equal(tableQ.skillTag, 'skill:table_6_9');

    const signedQ = generateQuestion(10, Difficulty.NORMAL, signedTuning, rng, { skillFocus: 'skill:signed', wavePhase: 'review-clutch' });
    assert.equal(signedQ.skillTag, 'skill:signed');
    assert.ok(Number.parseInt(signedQ.answer, 10) < 0, `Signed focus must produce negative answer (got ${signedQ.answer})`);
  }

  // Verify procedural inverse missing-operand algebra appears on pattern-spike waves and solves cleanly
  let inverseCount = 0;
  for (let i = 0; i < 60; i += 1) {
    const q = assertQuestionInvariants(
      Difficulty.NORMAL,
      12,
      balanced,
      {
        skillFocus: i % 2 === 0 ? 'skill:table_6_9' : 'skill:carry',
        wavePhase: 'pattern-spike',
      },
      createSeededRng(`inverse-spike-probe-${i}`),
    );
    if (/\? = -?\d+$/.test(q.text) || /^\? \+ /.test(q.text)) inverseCount += 1;
  }
  assert.ok(inverseCount >= 5, `Expected missing-operand inverse algebra templates on spike waves, got ${inverseCount}`);
  process.stdout.write(`✓ Procedural inverse missing-operand algebra verified (${inverseCount}/60 spike waves)\n`);
}


{
  const above50Tuning: GameTuning = {
    operationFocus: OperationFocus.MUL_DIV,
    numberRange: NumberRangeMode.ABOVE_50,
    allowRemainder: false,
    allowNegative: false,
  };
  const exact = generateQuestion(12, Difficulty.NORMAL, above50Tuning, createSeededRng('regression-mul-45'), {
    skillFocus: 'op:mul_div',
    wavePhase: 'ramp',
  });
  assert.equal(exact.text, '7 × 11 = ?');
  assert.equal(exact.answer, '77');

  const rng = createSeededRng('above50-no-degenerate-regression');
  let multiplicationCount = 0;
  for (let i = 0; i < 2000; i += 1) {
    const q = generateQuestion(12, Difficulty.NORMAL, above50Tuning, rng, {
      skillFocus: 'op:mul_div',
      wavePhase: 'ramp',
    });
    if (!q.text.includes('×')) continue;
    multiplicationCount += 1;
    assert.ok(!/(^1 ×|× 1 = \?$)/.test(q.text), `Degenerate multiplication fallback returned: ${q.text}`);
    const match = q.text.match(/^(\d+) × (\d+) = \?$/);
    assert.ok(match, `Unexpected multiplication prompt: ${q.text}`);
    assert.ok(Number(match[1]) * Number(match[2]) >= 50, `ABOVE_50 multiplication fell below 50: ${q.text}`);
  }
  assert.ok(multiplicationCount > 1000, `Expected broad multiplication coverage, got ${multiplicationCount}`);
  process.stdout.write(`✓ ABOVE_50 multiplication fallback regression fixed (${multiplicationCount}/2000 multiplication probes)\n`);
}

{
  const drill = generateMathDistractorsForMistake('3 ÷ 2 = ?', '1……1', 5, createSeededRng('audit-baseline-remainder-drill'));
  assert.deepEqual(drill.options, ['0……1', '4……1', '3……1', '2……1', '1……1']);
  for (const option of drill.options) {
    const match = option.match(/^(\d+)……(\d+)$/);
    assert.ok(match, `Malformed remainder-drill option: ${option}`);
    assert.ok(Number(match[2]) > 0 && Number(match[2]) < 2, `Invalid remainder in option: ${option}`);
  }

  const swapDrill = generateMathDistractorsForMistake('23 ÷ 5 = ?', '4……3', 5, createSeededRng('regression-remainder-swap'));
  assert.ok(swapDrill.options.includes('3……4'), 'Remainder drill should include the quotient/remainder swap misconception');
  for (const option of swapDrill.options) {
    const match = option.match(/^(\d+)……(\d+)$/);
    assert.ok(match, `Malformed remainder-drill option: ${option}`);
    assert.ok(Number(match[2]) > 0 && Number(match[2]) < 5, `Invalid remainder in option: ${option}`);
  }
  process.stdout.write('✓ Remainder-drill malformed filler regression fixed\n');
}

{
  const balanced = tuningCases[0].tuning;
  const shape = getMathDifficultyShape(12, Difficulty.NORMAL);
  const core = analyzeMathQuestion(
    generateMathQuestion({
      score: 12,
      difficultyBand: Difficulty.NORMAL,
      baseDifficulty: shape.baseDifficulty,
      optionCount: shape.optionCount,
      tuning: balanced,
      random: createSeededRng('core-contract-check'),
      skillFocus: 'skill:carry',
      inverseAlgebraEligible: true,
    }),
  );

  assert.ok(core.id.startsWith('math|'), `Expected stable structured math ID, got ${core.id}`);
  assert.ok(core.kind === 'math.arithmetic' || core.kind === 'math.missing-operand');
  assert.equal(core.correctOptionId, 'correct');
  assert.equal(core.options.filter((option) => option.role === 'correct').length, 1);
  assert.ok(core.options.every((option) => option.role === 'correct' || Boolean(option.trap)), 'Every distractor must carry a trap role');
  assert.equal(core.skills.attribution, 'explicit');
  assert.equal(core.provenance.source, 'generated-math');
  assert.equal(core.provenance.revision, 'math-generator-v1');
  assert.equal(core.generator.name, 'brainrush-question-engine/math');
  assert.equal(core.generator.version, 1);
  assert.ok(core.math.cost.total > 0, 'Structural cost must be attached');
  assert.equal(Object.prototype.hasOwnProperty.call(core, 'wavePhase'), false, 'Core question must not contain game wave state');

  const legacy = toLegacyMathQuestion(core, 'pattern-spike');
  const correctOption = core.options.find((option) => option.id === core.correctOptionId)!;
  assert.equal(legacy.text, core.prompt.text);
  assert.equal(legacy.answer, correctOption.text);
  assert.deepEqual(legacy.options, core.options.map((option) => option.text));
  assert.equal(legacy.skillTag, core.skills.primary);
  assert.equal(legacy.wavePhase, 'pattern-spike');

  let inverse: typeof core | null = null;
  for (let i = 0; i < 80; i += 1) {
    const candidate = analyzeMathQuestion(
      generateMathQuestion({
        score: 12,
        difficultyBand: Difficulty.NORMAL,
        baseDifficulty: shape.baseDifficulty,
        optionCount: shape.optionCount,
        tuning: balanced,
        random: createSeededRng(`core-inverse-contract-${i}`),
        skillFocus: i % 2 === 0 ? 'skill:carry' : 'skill:table_6_9',
        inverseAlgebraEligible: true,
      }),
    );
    if (candidate.kind === 'math.missing-operand') {
      inverse = candidate;
      break;
    }
  }
  assert.ok(inverse, 'Expected deterministic inverse sample for structural contract check');
  assert.notEqual(inverse.math.unknown, 'result');
  assert.ok(inverse.prompt.text.includes('?'));
  assert.ok(inverse.math.cost.inverseLoad > 0, 'Missing-operand inversion must carry inverse reasoning cost');

  const noCarry = computeMathCost({
    operation: 'add',
    left: 41,
    right: 32,
    answer: { type: 'integer', value: 73 },
    unknown: 'result',
  });
  const carry = computeMathCost({
    operation: 'add',
    left: 47,
    right: 38,
    answer: { type: 'integer', value: 85 },
    unknown: 'result',
  });
  const borrow = computeMathCost({
    operation: 'subtract',
    left: 52,
    right: 17,
    answer: { type: 'integer', value: 35 },
    unknown: 'result',
  });
  const easyTable = computeMathCost({
    operation: 'multiply',
    left: 2,
    right: 3,
    answer: { type: 'integer', value: 6 },
    unknown: 'result',
  });
  const hardTable = computeMathCost({
    operation: 'multiply',
    left: 7,
    right: 8,
    answer: { type: 'integer', value: 56 },
    unknown: 'result',
  });
  const direct = computeMathCost({
    operation: 'multiply',
    left: 7,
    right: 8,
    answer: { type: 'integer', value: 56 },
    unknown: 'result',
  });
  const inverted = computeMathCost({
    operation: 'multiply',
    left: 7,
    right: 8,
    answer: { type: 'integer', value: 8 },
    unknown: 'right',
  });
  assert.equal(noCarry.carryLoad, 0);
  assert.ok(carry.carryLoad > 0, '47 + 38 must expose carry cost');
  assert.ok(borrow.borrowLoad > 0, '52 - 17 must expose borrow cost');
  assert.ok(hardTable.tableLoad > easyTable.tableLoad, '7 × 8 must cost more table familiarity than 2 × 3');
  assert.ok(inverted.total > direct.total, 'Missing-operand inversion must cost more than direct recall');

  const digitSwapCase = analyzeMathQuestion(
    generateMathQuestion({
      score: 12,
      difficultyBand: Difficulty.NORMAL,
      baseDifficulty: shape.baseDifficulty,
      optionCount: shape.optionCount,
      tuning: balanced,
      random: createSeededRng('digit-case-11'),
      skillFocus: 'skill:carry',
      inverseAlgebraEligible: false,
    }),
  );
  assert.equal(digitSwapCase.prompt.text, '28 + 28 = ?');
  const digitSwap = digitSwapCase.options.find((option) => option.trap?.kind === 'digit-swap');
  const forgotCarry = digitSwapCase.options.find((option) => option.trap?.kind === 'forgot-carry');
  assert.equal(digitSwap?.text, '65');
  assert.equal(forgotCarry?.text, '46');

  process.stdout.write('✓ Neutral question-core contract, explicit skills, structural cost, and misconception distractors verified\n');
}

console.log('Math question generation invariants (including skillFocus & wavePhase) passed.');
