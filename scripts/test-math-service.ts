import assert from 'node:assert/strict';
import { Difficulty, GameTuning, MathSkillTag, NumberRangeMode, OperationFocus, Question, WavePhase } from '../types';
import { generateQuestion, getMathDifficultyShape, MathQuestionOptions } from '../services/mathService';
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
): Question => {
  const question = generateQuestion(score, difficulty, tuning, Math.random, extra);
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
    const q = assertQuestionInvariants(Difficulty.NORMAL, 12, balanced, {
      skillFocus: i % 2 === 0 ? 'skill:table_6_9' : 'skill:carry',
      wavePhase: 'pattern-spike',
    });
    if (/\? = -?\d+$/.test(q.text) || /^\? \+ /.test(q.text)) inverseCount += 1;
  }
  assert.ok(inverseCount >= 5, `Expected missing-operand inverse algebra templates on spike waves, got ${inverseCount}`);
  process.stdout.write(`✓ Procedural inverse missing-operand algebra verified (${inverseCount}/60 spike waves)\n`);
}

console.log('Math question generation invariants (including skillFocus & wavePhase) passed.');
