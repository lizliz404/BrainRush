import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { Difficulty, WordDirectionMode, WordTuning } from '../types';
import {
  boundedEditDistance,
  generateWordDistractorsForMistake,
  generateWordQuestionWithTuning,
  WORD_PROVIDER,
} from '../services/wordService';
import {
  getWordPack,
  WORD_PACK_COUNT,
  WORD_PACK_SHA256,
  WORD_PACK_TSV,
} from '../src/data/word-pack.generated';
import { createSeededRng } from '../utils/random';
import {
  compileWordPackFromDir,
  DEFAULT_PEP_WORDS_DIR,
  sha256Hex,
  verifyCommittedWordPack,
} from './build-word-pack';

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
const isCleanText = (value: string): boolean => !/[`/[\]\\]|\bp\.\s*\d+\b|\[[^\]]+\]|\.{3,}|…|—/.test(value);

const repoRoot = resolve('.');

// 1. Single-SOT & dead-content purge invariants
assert.equal(existsSync(join(repoRoot, 'data/cloze.ts')), false, 'Dead data/cloze.ts must stay deleted');
assert.equal(existsSync(join(repoRoot, 'data/vocab.ts')), false, 'Legacy data/vocab.ts must stay deleted');
assert.equal(existsSync(join(repoRoot, 'data/vocabMeta.ts')), false, 'Legacy data/vocabMeta.ts must stay deleted');
assert.equal(
  existsSync(join(repoRoot, 'wechat-minigame/src/wx-word-pack.ts')),
  false,
  'Divergent wechat-minigame/src/wx-word-pack.ts must stay deleted',
);

const wxMainSource = readFileSync(join(repoRoot, 'wechat-minigame/src/main.ts'), 'utf8');
assert.ok(
  wxMainSource.includes("from '../../services/wordService'"),
  'WeChat Mini-Game must consume the shared single-SOT services/wordService',
);
assert.equal(
  WORD_PROVIDER.generateWordQuestionWithTuning,
  generateWordQuestionWithTuning,
  'WeChat WORD_PROVIDER and Web wordService must reference identical question generator',
);
assert.equal(
  WORD_PROVIDER.generateWordDistractorsForMistake,
  generateWordDistractorsForMistake,
  'WeChat WORD_PROVIDER and Web wordService must reference identical mistake distractor generator',
);

// 2. Compiled word pack invariants (0 duplicate English keys, 0 empty EN/ZH, checksum + determinism)
const verifiedArtifact = verifyCommittedWordPack(repoRoot);
assert.equal(verifiedArtifact.count, WORD_PACK_COUNT);
assert.equal(verifiedArtifact.sha256, WORD_PACK_SHA256);
assert.equal(sha256Hex(WORD_PACK_TSV), WORD_PACK_SHA256, 'Runtime TSV SHA-256 must match declared hash');

const pack = getWordPack();
assert.equal(pack.length, WORD_PACK_COUNT, 'Decoded word pack count must match WORD_PACK_COUNT');
assert.ok(pack.length >= 2500, `Expected >= 2500 compiled PEP words, got ${pack.length}`);

const seenEnKeys = new Set<string>();
const levelCounts: Record<Difficulty, number> = {
  [Difficulty.EASY]: 0,
  [Difficulty.NORMAL]: 0,
  [Difficulty.HARD]: 0,
  [Difficulty.DEVIL]: 0,
};

for (const entry of pack) {
  const en = entry.en.trim();
  const zh = entry.zh.trim();
  assert.ok(en.length > 0 && en.length <= 22, `Invalid EN length in compiled pack: ${JSON.stringify(entry)}`);
  assert.ok(zh.length > 0 && zh.length <= 18, `Invalid ZH length in compiled pack: ${JSON.stringify(entry)}`);
  assert.ok(hasChinese(zh), `Compiled ZH must contain Chinese characters: ${JSON.stringify(entry)}`);
  assert.ok(isCleanText(en), `Compiled EN contains source noise: ${en}`);
  assert.ok(isCleanText(zh), `Compiled ZH contains source noise: ${zh}`);
  assert.ok(
    entry.confidence > 0 && entry.confidence <= 1,
    `Compiled confidence out of (0,1]: ${JSON.stringify(entry)}`,
  );

  const key = en.toLowerCase();
  assert.equal(seenEnKeys.has(key), false, `Duplicate English key in compiled pack: ${key}`);
  seenEnKeys.add(key);
  levelCounts[entry.level] += 1;
}

for (const diff of Object.values(Difficulty)) {
  assert.ok(levelCounts[diff] >= 200, `Expected >= 200 entries for ${diff}, got ${levelCounts[diff]}`);
}

// 3. Deterministic compiler verification (both offline replay & live PEP source check when present)
const pepDir = process.env.PEP_WORDS_DATA_DIR || DEFAULT_PEP_WORDS_DIR;
if (existsSync(join(pepDir, 'primary_school.json')) && existsSync(join(pepDir, 'middle_school.json'))) {
  const firstRun = compileWordPackFromDir(pepDir);
  const secondRun = compileWordPackFromDir(pepDir);
  assert.equal(firstRun.stats.sha256, secondRun.stats.sha256, 'Compiler output must be deterministic across runs');
  assert.equal(firstRun.sourceTs, secondRun.sourceTs, 'Generated TS must be byte-identical across runs');
  assert.equal(firstRun.stats.sha256, WORD_PACK_SHA256, 'Committed word-pack.generated.ts drifted from pep-words source; run npm run build:words');
}

const seedA = createSeededRng('word-determinism-2026-12-09');
const seedB = createSeededRng('word-determinism-2026-12-09');
for (let i = 0; i < 20; i += 1) {
  const qa = WORD_PROVIDER.generateWordQuestionWithTuning(
    Difficulty.NORMAL,
    { allowCloze: false, directionMode: WordDirectionMode.MIXED },
    seedA,
  );
  const qb = generateWordQuestionWithTuning(
    Difficulty.NORMAL,
    { allowCloze: false, directionMode: WordDirectionMode.MIXED },
    seedB,
  );
  assert.deepEqual(qa, qb, 'Seeded Web and WeChat providers must produce identical questions');
}

// 4. Question generation invariants across all difficulties and directions
const enToZhMap = new Map(pack.map((item) => [item.en.toLowerCase(), item.zh]));

for (const difficulty of Object.values(Difficulty)) {
  for (const { name, tuning } of tuningCases) {
    for (let sample = 0; sample < 120; sample += 1) {
      const question = generateWordQuestionWithTuning(difficulty, tuning);
      const uniqueOptions = new Set(question.options);

      assert.equal(question.options.length, expectedOptionCount[difficulty], `${difficulty}/${name} option count drifted`);
      assert.equal(uniqueOptions.size, question.options.length, `${difficulty}/${name} options must be unique for ${question.text}`);
      assert.ok(question.options.includes(question.answer), `${difficulty}/${name} options must include answer for ${question.text}`);
      assert.ok(question.text.trim().length > 0, `${difficulty}/${name} question text must not be blank`);
      assert.ok(question.answer.trim().length > 0, `${difficulty}/${name} answer must not be blank`);
      assert.ok(question.text.length <= 24, `${difficulty}/${name} question text is too long: ${question.text}`);
      assert.ok(question.options.every((option) => (hasChinese(option) ? option.length <= 18 : option.length <= 22)), `${difficulty}/${name} option is too long for ${question.text}: ${question.options.join(' | ')}`);
      assert.ok(isCleanText(question.text), `${difficulty}/${name} question text contains source noise: ${question.text}`);
      assert.ok(question.options.every(isCleanText), `${difficulty}/${name} option contains source noise for ${question.text}: ${question.options.join(' | ')}`);

      if (tuning.directionMode === WordDirectionMode.EN_TO_ZH) {
        assert.ok(hasAsciiLetter(question.text), `${difficulty}/${name} prompt should be English: ${question.text}`);
        assert.ok(question.options.every(hasChinese), `${difficulty}/${name} options should be Chinese: ${question.options.join(' | ')}`);
      }

      if (tuning.directionMode === WordDirectionMode.ZH_TO_EN) {
        assert.ok(hasChinese(question.text), `${difficulty}/${name} prompt should be Chinese: ${question.text}`);
        assert.ok(question.options.every(hasAsciiLetter), `${difficulty}/${name} options should be English: ${question.options.join(' | ')}`);
        // Distractors must never share the prompt's exact Chinese meaning
        for (const opt of question.options) {
          if (opt !== question.answer) {
            assert.notEqual(
              enToZhMap.get(opt.toLowerCase()),
              question.text,
              `Distractor ${opt} shares exact Chinese meaning ${question.text} with answer ${question.answer}`,
            );
          }
        }
      }
    }
    process.stdout.write(`✓ ${difficulty} ${name}\n`);
  }
}

// 5. Algorithmic Confusion Distractor Engine quality verification (0 manual distractor authoring)
assert.equal(boundedEditDistance('quiet', 'quit'), 1);
assert.equal(boundedEditDistance('quiet', 'quite'), 2);
assert.equal(boundedEditDistance('apple', 'train'), 3);

{
  const rngEn = createSeededRng('confusion-en-check');
  let enTraps = 0;
  let enTotalDistractors = 0;
  for (let i = 0; i < 100; i += 1) {
    const q = generateWordQuestionWithTuning(
      Difficulty.HARD,
      { allowCloze: false, directionMode: WordDirectionMode.ZH_TO_EN },
      rngEn,
    );
    const ans = q.answer.toLowerCase();
    for (const opt of q.options) {
      if (opt === q.answer) continue;
      enTotalDistractors += 1;
      const o = opt.toLowerCase();
      if (
        (ans.length >= 2 && o.slice(0, 2) === ans.slice(0, 2)) ||
        (ans.length >= 3 && o.slice(-2) === ans.slice(-2)) ||
        boundedEditDistance(ans, o) <= 2
      ) {
        enTraps += 1;
      }
    }
  }
  const enTrapRate = enTraps / Math.max(1, enTotalDistractors);
  assert.ok(enTrapRate >= 0.65, `Expected >=65% orthographic confusion distractors on HARD ZH->EN, got ${(enTrapRate * 100).toFixed(1)}%`);

  const rngZh = createSeededRng('confusion-zh-check');
  let zhTraps = 0;
  let zhTotalDistractors = 0;
  for (let i = 0; i < 100; i += 1) {
    const q = generateWordQuestionWithTuning(
      Difficulty.HARD,
      { allowCloze: false, directionMode: WordDirectionMode.EN_TO_ZH },
      rngZh,
    );
    const ansChars = new Set([...q.answer].filter((c) => c >= '\u4e00' && c <= '\u9fff'));
    for (const opt of q.options) {
      if (opt === q.answer) continue;
      zhTotalDistractors += 1;
      if ([...opt].some((c) => ansChars.has(c))) zhTraps += 1;
    }
  }
  const zhTrapRate = zhTraps / Math.max(1, zhTotalDistractors);
  assert.ok(zhTrapRate >= 0.45, `Expected >=45% shared-hanzi confusion distractors on HARD EN->ZH, got ${(zhTrapRate * 100).toFixed(1)}%`);
  process.stdout.write(
    `✓ Algorithmic Confusion Engine verified (HARD EN orthographic trap rate=${(enTrapRate * 100).toFixed(1)}%, ZH shared-hanzi trap rate=${(zhTrapRate * 100).toFixed(1)}%)\n`,
  );
}

console.log(`Word pack (${pack.length} unique words, sha256=${WORD_PACK_SHA256.slice(0, 12)}) & single-SOT invariants passed.`);
