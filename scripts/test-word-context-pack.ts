import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { gzipSync } from 'node:zlib';
import {
  ENTRY_FIELDS,
  SENTENCE_FIELDS,
  WORD_CONTEXT_FORMAT,
  WORD_CONTEXT_OUTPUT_REL,
  WORD_CONTEXT_REVIEW_SAMPLE_REL,
  WORD_CONTEXT_VALIDATION_REL,
} from './build-word-context-pack';
import {
  assessChineseSentence,
  assessEnglishSentence,
  canonicalJson,
  computeArtifactChecksum,
  findTargetMatch,
  generateTargetVariants,
  lookupCefrLevel,
  QUALITY_FLAGS,
  SCRIPT_STATUS_VOCABULARY,
  TARGET_MATCH_VOCABULARY,
  tokenizeEnglish,
} from './word-context-text';

const repoRoot = resolve('.');
const artifactPath = join(repoRoot, WORD_CONTEXT_OUTPUT_REL);
const reviewSamplePath = join(repoRoot, WORD_CONTEXT_REVIEW_SAMPLE_REL);
const validationPath = join(repoRoot, WORD_CONTEXT_VALIDATION_REL);
const noticesPath = join(repoRoot, 'THIRD_PARTY_NOTICES.md');

// 1. Pure tokenizer/matching/filter fixtures
{
  const text = "It's a well-known fact.";
  const tokens = tokenizeEnglish(text);
  assert.deepEqual(
    tokens.map((token) => token.normalized),
    ["it's", 'a', 'well-known', 'fact'],
  );
  for (const token of tokens) assert.equal(text.slice(token.start, token.end), token.text);

  const variants = generateTargetVariants('look');
  for (const expected of ['look', 'looks', 'looked', 'looking']) {
    assert.ok(variants.includes(expected), `expected look variant ${expected}`);
  }

  const inflected = findTargetMatch('look', tokenizeEnglish('I am looking forward to it.'));
  assert.ok(inflected, 'expected inflected look match');
  assert.equal(inflected.matchType, 'inflected');
  assert.equal(inflected.surface, 'looking');

  const phrase = findTargetMatch('a pair of', tokenizeEnglish('There is a pair of scissors here.'));
  assert.ok(phrase, 'expected exact phrase match');
  assert.equal(phrase.matchType, 'exact');
  assert.equal(phrase.tokenEnd - phrase.tokenStart, 2);

  assert.equal(
    findTargetMatch('Miss', tokenizeEnglish('We shall all miss you when you go away.')),
    null,
    'capitalized title Miss must not match lowercase verb miss',
  );
  assert.ok(findTargetMatch('Miss', tokenizeEnglish('Miss Li is our teacher.')), 'capitalized title Miss should match itself');
  assert.equal(
    findTargetMatch('New York', tokenizeEnglish('I visited new york last year.')),
    null,
    'proper place New York must not match lowercase informal tokens',
  );
  assert.ok(
    findTargetMatch('this afternoon', tokenizeEnglish('We will leave this afternoon.')),
    'non-proper capitalized source phrases should remain case-insensitive',
  );
}

// 2. Noise gates and Chinese script conversion fixtures
{
  assert.equal(assessEnglishSentence('').accepted, false, 'blank English must be rejected');
  assert.equal(assessEnglishSentence('Go home.').accepted, false, '2-token English must be rejected');
  assert.equal(
    assessEnglishSentence(`This sentence is deliberately made far too long ${'with many repeated words '.repeat(8)}.`).accepted,
    false,
    'overlong English must be rejected',
  );
  assert.equal(
    assessEnglishSentence('The quick brown fox jumps over the lazy dog.').accepted,
    true,
    'ordinary 9-token sentence should pass quality gates',
  );
  assert.equal(
    assessEnglishSentence('There is a bottle of wine on the table.').accepted,
    false,
    'alcohol content must be rejected for the school-age pilot',
  );
  assert.equal(assessChineseSentence('桌子上有一瓶葡萄酒。').accepted, false, 'Chinese alcohol content must be rejected');

  const traditional = assessChineseSentence('我們試試看！');
  assert.equal(traditional.accepted, true);
  assert.equal(traditional.scriptStatus, 'traditional');
  assert.equal(traditional.zh, '我们试试看！');
  assert.equal(traditional.zhOriginal, '我們試試看！');
  assert.ok(traditional.flags.includes('traditional-converted'));

  const simplified = assessChineseSentence('我们应该试试看。');
  assert.equal(simplified.accepted, true);
  assert.equal(simplified.scriptStatus, 'simplified');
  assert.equal(simplified.zhOriginal, null);

  const formerlyFalseMixed = assessChineseSentence('有什么你想要但是没有的东西吗？');
  assert.equal(formerlyFalseMixed.scriptStatus, 'simplified', 'standalone 么 must not cause a false mixed-script flag');
}

// 3. Deterministic canonicalization and CEFR stemming helpers
{
  assert.equal(canonicalJson({ b: 1, a: { d: [true, null], c: 'x' } }), '{"a":{"c":"x","d":[true,null]},"b":1}');
  const cefr = new Map<string, 'A1' | 'A2' | 'B1'>([
    ['look', 'A1'],
    ['baby', 'A1'],
    ['observe', 'B1'],
  ]);
  assert.equal(lookupCefrLevel('look', cefr), 'A1');
  assert.equal(lookupCefrLevel('looking', cefr), 'A1');
  assert.equal(lookupCefrLevel('babies', cefr), 'A1');
  assert.equal(lookupCefrLevel('observed', cefr), 'B1');
  assert.equal(lookupCefrLevel('not-in-list', cefr), null);
}

// 4. Committed artifact structure, provenance, checksum, coverage, and row-level invariants
assert.equal(existsSync(artifactPath), true, `missing ${WORD_CONTEXT_OUTPUT_REL}`);
const artifactText = readFileSync(artifactPath, 'utf8');
const artifact = JSON.parse(artifactText) as Record<string, any>;
assert.equal(artifact.format, WORD_CONTEXT_FORMAT);
assert.equal(computeArtifactChecksum(artifact), artifact.checksum, 'artifact checksum must match canonical payload');
assert.match(artifact.checksum, /^[a-f0-9]{64}$/);
assert.match(artifact.revision, /^tatoeba-[a-f0-9]{12}-cefrj-[a-f0-9]{12}$/);
assert.deepEqual(artifact.entryFields, ENTRY_FIELDS);
assert.deepEqual(artifact.sentenceFields, SENTENCE_FIELDS);
assert.deepEqual(artifact.vocabularies.qualityFlags, QUALITY_FLAGS);
assert.deepEqual(artifact.vocabularies.scriptStatuses, SCRIPT_STATUS_VOCABULARY);
assert.deepEqual(artifact.vocabularies.targetMatches, TARGET_MATCH_VOCABULARY);

const tatoebaSource = artifact.sources.find((source: any) => source.id === 'tatoeba-eng-cmn');
assert.ok(tatoebaSource, 'Tatoeba provenance block missing');
assert.equal(tatoebaSource.license, 'CC BY 2.0 FR');
assert.ok(tatoebaSource.files.length >= 3, 'Tatoeba input file provenance incomplete');
for (const file of tatoebaSource.files) {
  assert.match(file.sha256, /^[a-f0-9]{64}$/, `missing input hash for ${file.file}`);
  assert.ok(file.bytes > 0, `missing input byte size for ${file.file}`);
}
assert.ok(
  artifact.requiredNotices.some((notice: string) => notice.includes('CC BY 2.0 FR') && notice.includes('Attribution')),
  'artifact must carry visible Tatoeba attribution obligations',
);
assert.ok(
  artifact.requiredNotices.some((notice: string) => notice.includes('Traditional') && notice.includes('Simplified')),
  'artifact must disclose Traditional-to-Simplified conversion',
);

const entries = artifact.entries as any[][];
const sentences = artifact.sentences as any[][];
assert.equal(entries.length, 500, 'pilot should contain exactly 500 selected entries');
assert.equal(artifact.stats.selectedSingleWordEntries, 450, 'pilot single-word lane drifted');
assert.equal(artifact.stats.selectedPhraseEntries, 50, 'pilot phrase lane drifted');
assert.equal(sentences.length, artifact.stats.artifactSentenceCount);
assert.equal(entries.length, artifact.stats.artifactEntryCount);
assert.equal(artifact.stats.uniqueTatoebaPairs, sentences.length);
assert.equal(artifact.stats.sharedSentenceRows, 0);
assert.equal(artifact.stats.entriesWithoutSentences, 0);
assert.ok(artifact.stats.singleWordEntriesWithCoverage >= 2000, 'single-word coverage regression');
assert.ok(artifact.stats.phraseEntriesWithCoverage >= 400, 'phrase coverage regression');
assert.ok(artifact.stats.duplicateEnglishSentences > 1000, 'duplicate rejection stats missing or implausibly low');
assert.ok(artifact.stats.traditionalConversionChangedRows > 1000, 'Traditional conversion stats missing or implausibly low');

const entryIds = new Set<string>();
const entryKeys = new Set<string>();
for (const row of entries) {
  assert.equal(row.length, ENTRY_FIELDS.length);
  assert.ok(row[0] && row[2] && row[3], `blank entry field in ${JSON.stringify(row)}`);
  assert.equal(entryIds.has(row[0]), false, `duplicate stable entry id ${row[0]}`);
  assert.equal(entryKeys.has(String(row[2]).toLowerCase()), false, `duplicate entry English key ${row[2]}`);
  entryIds.add(row[0]);
  entryKeys.add(String(row[2]).toLowerCase());
  assert.ok(Number.isInteger(row[8]) && row[8] > 0, `coverage count invalid for ${row[2]}`);
  assert.ok(Number.isInteger(row[9]) && row[9] >= 1 && row[9] <= entries.length, `rank invalid for ${row[2]}`);
}

const sentenceCountsByEntry = new Map<number, number>();
const pairKeys = new Set<string>();
const englishByEntry = new Map<number, Set<string>>();
const qualityFlagCount = artifact.vocabularies.qualityFlags.length;

for (const row of sentences) {
  assert.equal(row.length, SENTENCE_FIELDS.length);
  const [entryIndex, engId, cmnId, en, zh, zhOriginal, scriptIndex, start, end, surface, matchIndex, quality, flagIndexes, reviewIndex, engUserIndex, cmnUserIndex] = row;
  assert.ok(Number.isInteger(entryIndex) && entryIndex >= 0 && entryIndex < entries.length, `invalid entryIndex in sentence ${engId}/${cmnId}`);
  assert.ok(Number.isSafeInteger(engId) && engId > 0, 'English Tatoeba id must be a positive integer');
  assert.ok(Number.isSafeInteger(cmnId) && cmnId > 0, 'Chinese Tatoeba id must be a positive integer');
  assert.ok(en.trim().length > 0, 'blank English sentence reached artifact');
  assert.ok(/[\u3400-\u9fff\uf900-\ufaff]/.test(zh), 'Chinese sentence must contain Han characters');
  if (zhOriginal !== null) assert.notEqual(zhOriginal, zh, 'zhOriginal should only be stored when conversion changed text');
  assert.ok(scriptIndex >= 0 && scriptIndex < SCRIPT_STATUS_VOCABULARY.length, 'script status index out of range');

  const tokenCount = tokenizeEnglish(en).length;
  assert.ok(tokenCount >= 4 && tokenCount <= 16, `sentence outside 4–16 token gate: ${en}`);
  assert.equal(en.slice(start, end), surface, `target offsets do not slice target surface in ${en}`);

  const entry = entries[entryIndex];
  const entryEn = String(entry[2]).toLowerCase();
  const matchKind = TARGET_MATCH_VOCABULARY[matchIndex];
  if (matchKind === 'exact') {
    assert.equal(surface.toLowerCase(), entryEn, `exact target mismatch for ${entryEn}: ${surface}`);
  } else {
    assert.ok(
      generateTargetVariants(entryEn).includes(surface.toLowerCase()),
      `inflected target ${surface} is not a generated variant of ${entryEn}`,
    );
  }

  assert.ok(Number.isInteger(quality) && quality >= 0 && quality <= 100, `invalid quality score for ${engId}`);
  assert.equal(new Set(flagIndexes).size, flagIndexes.length, `duplicate quality flags for ${engId}`);
  for (const flagIndex of flagIndexes) {
    assert.ok(Number.isInteger(flagIndex) && flagIndex >= 0 && flagIndex < qualityFlagCount, `quality flag index out of range for ${engId}`);
  }
  assert.equal(reviewIndex, 0, 'all pilot rows must remain explicitly unreviewed');
  assert.ok(engUserIndex >= 0 && engUserIndex < artifact.users.length, `missing English contributor for ${engId}`);
  assert.ok(cmnUserIndex >= 0 && cmnUserIndex < artifact.users.length, `missing Chinese contributor for ${cmnId}`);

  sentenceCountsByEntry.set(entryIndex, (sentenceCountsByEntry.get(entryIndex) ?? 0) + 1);
  const pairKey = `${engId}:${cmnId}`;
  assert.equal(pairKeys.has(pairKey), false, `Tatoeba pair reused across artifact rows: ${pairKey}`);
  pairKeys.add(pairKey);

  if (!englishByEntry.has(entryIndex)) englishByEntry.set(entryIndex, new Set());
  const normalizedEn = en.toLowerCase();
  assert.equal(englishByEntry.get(entryIndex)!.has(normalizedEn), false, `duplicate English context within entry ${entryEn}`);
  englishByEntry.get(entryIndex)!.add(normalizedEn);
}

for (let entryIndex = 0; entryIndex < entries.length; entryIndex += 1) {
  const count = sentenceCountsByEntry.get(entryIndex) ?? 0;
  assert.ok(count >= 1, `selected entry ${entries[entryIndex][2]} has no context sentence`);
  assert.ok(count <= 2, `selected entry ${entries[entryIndex][2]} exceeds the cap of 2 sentences`);
}

// 5. Validation report exact size/checksum agreement and honest budget accounting
assert.equal(existsSync(validationPath), true, `missing ${WORD_CONTEXT_VALIDATION_REL}`);
const validation = JSON.parse(readFileSync(validationPath, 'utf8')) as Record<string, any>;
assert.equal(validation.checksum, artifact.checksum);
assert.equal(validation.sizes.rawBytes, Buffer.byteLength(artifactText, 'utf8'));
assert.equal(validation.sizes.gzipBytes, gzipSync(Buffer.from(artifactText, 'utf8')).length);
assert.equal(validation.coverage.selectedEntries, entries.length);
assert.equal(validation.coverage.selectedSentences, sentences.length);
assert.equal(validation.coverage.uniqueTatoebaPairsInArtifact, sentences.length);
assert.equal(validation.coverage.sharedSentenceRowsInArtifact, 0);
assert.equal(typeof validation.budgetComparison.pilotRawWithinWechatTotalBudget, 'boolean');
assert.ok(validation.projections.fullPackCap2.rawBytes > validation.sizes.rawBytes, 'full-pack projection missing');
assert.ok(validation.licensing.tatoeba.includes('CC BY 2.0 FR'));
assert.ok(validation.remainingDataQualityRisks.length >= 4, 'data-quality risks must remain explicit');

// 6. Human-review sample shape and non-approval wording
assert.equal(existsSync(reviewSamplePath), true, `missing ${WORD_CONTEXT_REVIEW_SAMPLE_REL}`);
const reviewSample = JSON.parse(readFileSync(reviewSamplePath, 'utf8')) as Record<string, any>;
assert.equal(reviewSample.checksum, artifact.checksum);
assert.equal(reviewSample.itemCount, 50);
assert.equal(reviewSample.items.length, 50);
assert.ok(reviewSample.selectionMethod.includes('no manual correctness'), 'sample must not claim manual approval');
const sampleEntryRanks = new Set<number>();
for (const item of reviewSample.items) {
  assert.ok(item.entry.id && item.entry.en, 'review sample entry incomplete');
  assert.ok(item.sentence.en && item.sentence.zh, 'review sample sentence incomplete');
  assert.ok(Array.isArray(item.sentence.qualityFlags), 'review sample flags must be expanded to names');
  assert.ok(item.clozePreview.includes('_____'), 'review sample cloze preview missing blank');
  assert.match(item.humanReviewStatus, /^unreviewed/, 'review sample must stay unreviewed');
  assert.equal(sampleEntryRanks.has(item.entry.rank), false, `duplicate review sample rank ${item.entry.rank}`);
  sampleEntryRanks.add(item.entry.rank);
}

// 7. Attribution notices remain visible and contributor-aware
assert.equal(existsSync(noticesPath), true, 'missing THIRD_PARTY_NOTICES.md');
const notices = readFileSync(noticesPath, 'utf8');
for (const required of [
  'Tatoeba Project',
  'CC BY 2.0 FR',
  'creativecommons.org/licenses/by/2.0/fr/',
  'contributor usernames',
  'Traditional Chinese input was converted to Simplified Chinese',
  'The CEFR-J Wordlist Version 1.5',
  'Yukio Tono',
  'opencc-js',
]) {
  assert.ok(notices.includes(required), `THIRD_PARTY_NOTICES.md missing required notice: ${required}`);
}

console.log(
  `Word context pilot artifact passed: ${entries.length} entries, ${sentences.length} unique sentences, ` +
    `${validation.sizes.rawBytes} B raw / ${validation.sizes.gzipBytes} B gzip, checksum=${artifact.checksum.slice(0, 12)}`,
);
