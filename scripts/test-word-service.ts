import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { PACK as VOCAB_MIDDLE } from '@question-kit/packs/vocab-middle';
import { PACK as VOCAB_PRIMARY } from '@question-kit/packs/vocab-primary';
import { decodeVocabPacks, GRADE_BANDS, CEFR_LEVELS } from '@question-kit/word';
import { Difficulty, WordDirectionMode, WordTuning } from '../types';
import {
  boundedEditDistance,
  generateWordDistractorsForMistake,
  generateWordQuestionWithTuning,
  getVocabStore,
  WORD_PROVIDER,
} from '../services/wordService';
import { createSeededRng } from '../utils/random';

const expectedOptionCount: Record<Difficulty, number> = {
  [Difficulty.EASY]: 3,
  [Difficulty.NORMAL]: 4,
  [Difficulty.HARD]: 5,
  [Difficulty.DEVIL]: 5,
};

const tuningCases: Array<{ name: string; tuning: WordTuning }> = [
  { name: 'mixed', tuning: { allowCloze: false, directionMode: WordDirectionMode.MIXED } },
  { name: 'en to zh', tuning: { allowCloze: false, directionMode: WordDirectionMode.EN_TO_ZH } },
  { name: 'zh to en', tuning: { allowCloze: false, directionMode: WordDirectionMode.ZH_TO_EN } },
];

const hasChinese = (value: string): boolean => /[\u4e00-\u9fff]/.test(value);
const hasAsciiLetter = (value: string): boolean => /[a-z]/i.test(value);
const isCleanText = (value: string): boolean => !/[`[\]\\]|\bp\.\s*\d+\b|\[[^\]]+\]/.test(value);

const FORBIDDEN_SENSITIVE_RE =
  /\b(?:beer|wine|alcohol|gun|kill|murder|crime|dead|death|die|kiss|marry|smoke|smoking|cigarette|war|blood|drunk|drug|sexy|naked|suicide|hell)\b/i;

const repoRoot = resolve('.');

// 1. Single-SOT & dead-content purge invariants
for (const deadRel of ['data/cloze.ts', 'data/vocab.ts', 'data/vocabMeta.ts', 'wechat-minigame/src/wx-word-pack.ts', 'src/data/word-pack.generated.ts']) {
  assert.equal(existsSync(join(repoRoot, deadRel)), false, `Dead file ${deadRel} must stay deleted`);
}
assert.ok(existsSync(join(repoRoot, 'question-kit.lock.json')), 'question-kit.lock.json must exist');

const wxMainSource = readFileSync(join(repoRoot, 'wechat-minigame/src/main.ts'), 'utf8');
assert.ok(wxMainSource.includes("from '../../services/wordService'"), 'WeChat must consume shared services/wordService');
assert.equal(WORD_PROVIDER.generateWordQuestionWithTuning, generateWordQuestionWithTuning);
assert.equal(WORD_PROVIDER.generateWordDistractorsForMistake, generateWordDistractorsForMistake);

// 2. Canonical @question-kit vocab store invariants (0 duplicates, 0 sensitive words, valid grades/CEFR)
const store = getVocabStore();
const directStore = decodeVocabPacks([VOCAB_PRIMARY, VOCAB_MIDDLE]);
assert.equal(store.count, directStore.count);
assert.ok(store.count >= 2800, `Expected >= 2800 canonical PEP words, got ${store.count}`);

const seenEnKeys = new Set<string>();
const gradeCounts: Record<number, number> = { 0: 0, 1: 0, 2: 0 };
for (let i = 0; i < store.count; i += 1) {
  const en = store.en[i]!.trim();
  const zh = store.zh[i]!.trim();
  assert.ok(en.length > 0 && en.length <= 22, `Invalid EN length: ${en}`);
  assert.ok(zh.length > 0 && zh.length <= 18, `Invalid ZH length: ${zh}`);
  assert.ok(hasChinese(zh), `ZH must contain Chinese characters: ${zh}`);
  assert.ok(isCleanText(en) && isCleanText(zh), `Source noise in ${en} / ${zh}`);
  assert.equal(FORBIDDEN_SENSITIVE_RE.test(en), false, `Sensitive word leaked into vocab store: ${en}`);
  const key = en.toLowerCase();
  assert.equal(seenEnKeys.has(key), false, `Duplicate English key in store: ${key}`);
  seenEnKeys.add(key);
  gradeCounts[store.gradeId[i]!] = (gradeCounts[store.gradeId[i]!] ?? 0) + 1;
}
assert.ok((gradeCounts[0] ?? 0) >= 600 && (gradeCounts[1] ?? 0) >= 400 && (gradeCounts[2] ?? 0) >= 1500, `Grade distribution skewed: ${JSON.stringify(gradeCounts)}`);

// 3. Seeded determinism between Web and WeChat providers
const seedA = createSeededRng('word-determinism-2026-12-09');
const seedB = createSeededRng('word-determinism-2026-12-09');
for (let i = 0; i < 20; i += 1) {
  const qa = WORD_PROVIDER.generateWordQuestionWithTuning(Difficulty.NORMAL, tuningCases[0]!.tuning, seedA, { score: i });
  const qb = generateWordQuestionWithTuning(Difficulty.NORMAL, tuningCases[0]!.tuning, seedB, { score: i });
  assert.deepEqual(qa, qb);
}

// 4. Q1 (score = 0) difficulty separation: EASY < NORMAL < HARD < DEVIL
{
  const median = (arr: number[]) => [...arr].sort((a, b) => a - b)[Math.floor(arr.length / 2)]!;
  const quantile = (arr: number[], q: number) => [...arr].sort((a, b) => a - b)[Math.floor((arr.length - 1) * q)]!;
  const samplesByDiff: Record<Difficulty, number[]> = { [Difficulty.EASY]: [], [Difficulty.NORMAL]: [], [Difficulty.HARD]: [], [Difficulty.DEVIL]: [] };

  for (const diff of [Difficulty.EASY, Difficulty.NORMAL, Difficulty.HARD, Difficulty.DEVIL]) {
    const rng = createSeededRng(`word-q1-${diff}`);
    for (let i = 0; i < 120; i += 1) {
      const q = generateWordQuestionWithTuning(diff, tuningCases[0]!.tuning, rng, { score: 0 });
      assert.ok(Number.isFinite(q.cost) && (q.cost ?? 0) > 0, `Missing word cost for ${q.text}`);
      samplesByDiff[diff].push(q.cost!);
      if (diff === Difficulty.EASY) {
        assert.equal(q.gradeBand, GRADE_BANDS[0], `EASY Q1 must draw from primary G1-3 (got ${q.gradeBand})`);
        assert.ok(q.secondarySkills?.includes(`cefr:${CEFR_LEVELS[0]}`), `EASY Q1 must be CEFR A1`);
      }
      if (diff === Difficulty.DEVIL) {
        assert.equal(q.gradeBand, GRADE_BANDS[2], `DEVIL Q1 must draw from middle G7-9 (got ${q.gradeBand})`);
        assert.ok(q.secondarySkills?.includes(`cefr:${CEFR_LEVELS[2]}`), `DEVIL Q1 must strictly be CEFR B1, got ${q.secondarySkills}`);
      }
    }
  }
  const medE = median(samplesByDiff[Difficulty.EASY]);
  const medN = median(samplesByDiff[Difficulty.NORMAL]);
  const medH = median(samplesByDiff[Difficulty.HARD]);
  const medD = median(samplesByDiff[Difficulty.DEVIL]);
  assert.ok(medE < medN && medN < medH && medH < medD, `Word Q1 medians not strictly ordered: E=${medE}, N=${medN}, H=${medH}, D=${medD}`);
  assert.ok(medD >= 6.5, `DEVIL Word Q1 median too low: ${medD}`);
  assert.ok(quantile(samplesByDiff[Difficulty.DEVIL], 0.1) > quantile(samplesByDiff[Difficulty.NORMAL], 0.9), 'DEVIL Word Q1 p10 must strictly exceed NORMAL p90');
  process.stdout.write(`✓ Q1 (score=0) Word baseline strictly ordered: EASY=${medE} < NORMAL=${medN} < HARD=${medH} < DEVIL=${medD}\n`);
}

// 5. Generation invariants across all difficulties and directions
const enToZhMap = new Map<string, string>();
for (let i = 0; i < store.count; i += 1) enToZhMap.set(store.en[i]!.toLowerCase(), store.zh[i]!);

for (const difficulty of Object.values(Difficulty)) {
  for (const { name, tuning } of tuningCases) {
    const rng = createSeededRng(`word-grid-${difficulty}-${name}`);
    for (let sample = 0; sample < 80; sample += 1) {
      const question = generateWordQuestionWithTuning(difficulty, tuning, rng, { score: sample % 20 });
      const uniqueOptions = new Set(question.options);

      assert.equal(question.options.length, expectedOptionCount[difficulty], `${difficulty}/${name} option count drifted`);
      assert.equal(uniqueOptions.size, question.options.length, `${difficulty}/${name} duplicate options on ${question.text}`);
      assert.ok(question.options.includes(question.answer), `${difficulty}/${name} missing answer on ${question.text}`);
      assert.ok(question.text.trim().length > 0 && question.answer.trim().length > 0);
      assert.ok(isCleanText(question.text) && question.options.every(isCleanText));
      assert.equal(FORBIDDEN_SENSITIVE_RE.test(question.text), false);

      if (tuning.directionMode === WordDirectionMode.EN_TO_ZH) {
        assert.ok(hasAsciiLetter(question.text), `EN_TO_ZH prompt should be English: ${question.text}`);
        assert.ok(question.options.every(hasChinese), `EN_TO_ZH options should be Chinese: ${question.options.join(' | ')}`);
      }
      if (tuning.directionMode === WordDirectionMode.ZH_TO_EN) {
        assert.ok(hasChinese(question.text), `ZH_TO_EN prompt should be Chinese: ${question.text}`);
        assert.ok(question.options.every(hasAsciiLetter), `ZH_TO_EN options should be English: ${question.options.join(' | ')}`);
        for (const opt of question.options) {
          if (opt !== question.answer) {
            assert.notEqual(enToZhMap.get(opt.toLowerCase()), question.text, `Distractor ${opt} shares ZH meaning ${question.text}`);
          }
        }
      }
    }
    process.stdout.write(`✓ ${difficulty} ${name}\n`);
  }
}

// 6. Algorithmic Confusion Distractor verification
assert.equal(boundedEditDistance('quiet', 'quit'), 1);
assert.equal(boundedEditDistance('quiet', 'quite'), 2);
assert.equal(boundedEditDistance('apple', 'train'), 3);

{
  const rngEn = createSeededRng('confusion-en-check');
  let enTraps = 0, enTotal = 0;
  for (let i = 0; i < 100; i += 1) {
    const q = generateWordQuestionWithTuning(Difficulty.HARD, tuningCases[2]!.tuning, rngEn);
    const ans = q.answer.toLowerCase();
    for (const opt of q.options) {
      if (opt === q.answer) continue;
      enTotal += 1;
      const o = opt.toLowerCase();
      if ((ans.length >= 2 && o.slice(0, 2) === ans.slice(0, 2)) || (ans.length >= 3 && o.slice(-2) === ans.slice(-2)) || boundedEditDistance(ans, o) <= 2) enTraps += 1;
    }
  }
  const enTrapRate = enTraps / Math.max(1, enTotal);
  assert.ok(enTrapRate >= 0.45, `Expected >=45% orthographic traps on HARD ZH->EN, got ${(enTrapRate * 100).toFixed(1)}%`);

  const rngZh = createSeededRng('confusion-zh-check');
  let zhTraps = 0, zhTotal = 0;
  for (let i = 0; i < 100; i += 1) {
    const q = generateWordQuestionWithTuning(Difficulty.HARD, tuningCases[1]!.tuning, rngZh);
    const ansChars = new Set([...q.answer].filter((c) => c >= '\u4e00' && c <= '\u9fff'));
    for (const opt of q.options) {
      if (opt === q.answer) continue;
      zhTotal += 1;
      if ([...opt].some((c) => ansChars.has(c))) zhTraps += 1;
    }
  }
  const zhTrapRate = zhTraps / Math.max(1, zhTotal);
  assert.ok(zhTrapRate >= 0.35, `Expected >=35% shared-hanzi traps on HARD EN->ZH, got ${(zhTrapRate * 100).toFixed(1)}%`);
  process.stdout.write(`✓ Confusion Engine verified (EN trap rate=${(enTrapRate * 100).toFixed(1)}%, ZH trap rate=${(zhTrapRate * 100).toFixed(1)}%)\n`);
}

console.log(`Word store (${store.count} unique words from @question-kit/packs) & Hell Q1 invariants passed.`);
