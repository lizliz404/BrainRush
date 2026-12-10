import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { extname, join, resolve } from 'node:path';
import { gzipSync } from 'node:zlib';
import {
  computeArtifactChecksum,
  QUALITY_FLAGS,
  SCRIPT_STATUS_VOCABULARY,
  TARGET_MATCH_VOCABULARY,
  tokenizeEnglish,
} from './word-context-text';
import {
  STRICT_ENTRY_FIELDS,
  STRICT_RAW_BUDGET_BYTES,
  STRICT_REVIEW_STATES,
  STRICT_SELECTION_REASONS,
  STRICT_SENTENCE_FIELDS,
  STRICT_TARGET_ENTRY_COUNT,
  STRICT_WORD_CONTEXT_FORMAT,
  STRICT_WORD_CONTEXT_OUTPUT_REL,
  STRICT_WORD_CONTEXT_REVIEW_REL,
  STRICT_WORD_CONTEXT_VALIDATION_REL,
  strictSensitiveReasons,
  strictZhCueHitForEntry,
  strictZhCuesForEntry,
} from './word-context-strict';

const repoRoot = resolve('.');
const strictArtifactPath = join(repoRoot, STRICT_WORD_CONTEXT_OUTPUT_REL);
const strictReviewPath = join(repoRoot, STRICT_WORD_CONTEXT_REVIEW_REL);
const strictValidationPath = join(repoRoot, STRICT_WORD_CONTEXT_VALIDATION_REL);

// 1. Controlled Chinese cue and sensitive-context fixtures
{
  const book = { key: 'book', zh: '书' };
  assert.ok(strictZhCuesForEntry(book).includes('书'));
  assert.equal(strictZhCueHitForEntry('这是一本书。', strictZhCuesForEntry(book), book)?.cue, '书');
  assert.equal(
    strictZhCueHitForEntry('我经常去图书馆。', strictZhCuesForEntry(book), book),
    null,
    'book cue must not false-positive inside 图书馆',
  );

  const water = { key: 'water', zh: '水' };
  assert.equal(
    strictZhCueHitForEntry('我喜欢吃水果。', strictZhCuesForEntry(water), water),
    null,
    'water cue must not false-positive inside 水果',
  );
  assert.equal(strictZhCueHitForEntry('我喝水。', strictZhCuesForEntry(water), water)?.cue, '水');

  const sister = { key: 'sister', zh: '姐' };
  assert.ok(!strictZhCuesForEntry(sister).includes('姐妹'), 'singular sister cue must not use collective/plural 姐妹');
  assert.ok(!strictZhCuesForEntry(sister).includes('妹妹'), 'elder-sister gloss must not treat 妹妹 as equivalent');
  assert.equal(strictZhCueHitForEntry('她是我妹妹。', strictZhCuesForEntry(sister), sister), null);
  assert.equal(strictZhCueHitForEntry('她是我姐姐。', strictZhCuesForEntry(sister), sister)?.cue, '姐姐');

  const brother = { key: 'brother', zh: '兄' };
  assert.ok(!strictZhCuesForEntry(brother).includes('兄弟'), 'singular brother cue must not use collective/plural 兄弟');
  assert.ok(!strictZhCuesForEntry(brother).includes('弟弟'), 'elder-brother gloss must not treat 弟弟 as equivalent');
  assert.equal(strictZhCueHitForEntry('他是我弟弟。', strictZhCuesForEntry(brother), brother), null);

  assert.ok(
    strictSensitiveReasons({ en: 'Do not drink on an empty stomach.', zh: '不要空腹喝酒。' }).includes('strict-sensitive-context-en'),
    'empty-stomach alcohol implication must be rejected in English',
  );
  assert.ok(
    strictSensitiveReasons({ en: 'Do not drink on an empty stomach.', zh: '不要空腹喝酒。' }).includes('strict-sensitive-context-zh'),
    'empty-stomach alcohol implication must be rejected in Chinese',
  );
  assert.equal(strictSensitiveReasons({ en: 'I drink water every day.', zh: '我每天喝水。' }).length, 0);
}

// 2. Strict artifact structure, checksum, provenance, budget, and row-level precision invariants
assert.equal(existsSync(strictArtifactPath), true, `missing ${STRICT_WORD_CONTEXT_OUTPUT_REL}`);
const strictArtifactText = readFileSync(strictArtifactPath, 'utf8');
const strictArtifact = JSON.parse(strictArtifactText) as Record<string, any>;
assert.equal(strictArtifact.format, STRICT_WORD_CONTEXT_FORMAT);
assert.equal(computeArtifactChecksum(strictArtifact), strictArtifact.checksum, 'strict artifact checksum must match canonical payload');
assert.match(strictArtifact.checksum, /^[a-f0-9]{64}$/);
assert.match(strictArtifact.revision, /^tatoeba-[a-f0-9]{12}-cefrj-[a-f0-9]{12}$/);
assert.deepEqual(strictArtifact.entryFields, STRICT_ENTRY_FIELDS);
assert.deepEqual(strictArtifact.sentenceFields, STRICT_SENTENCE_FIELDS);
assert.deepEqual(strictArtifact.vocabularies.reviewStates, STRICT_REVIEW_STATES);
assert.deepEqual(strictArtifact.vocabularies.selectionReasons, STRICT_SELECTION_REASONS);
assert.deepEqual(strictArtifact.vocabularies.qualityFlags, QUALITY_FLAGS);
assert.ok(strictArtifact.selection.reviewStateMeaning.includes('not human approval'));

const strictTatoebaSource = strictArtifact.sources.find((source: any) => source.id === 'tatoeba-eng-cmn');
assert.ok(strictTatoebaSource, 'strict Tatoeba provenance block missing');
assert.equal(strictTatoebaSource.license, 'CC BY 2.0 FR');
assert.ok(strictTatoebaSource.attribution.includes('Tatoeba Project'));
assert.ok(strictTatoebaSource.files.length >= 3, 'strict Tatoeba input file provenance incomplete');
for (const file of strictTatoebaSource.files) {
  assert.match(file.sha256, /^[a-f0-9]{64}$/);
  assert.ok(file.bytes > 0);
}
const strictCefrSource = strictArtifact.sources.find((source: any) => source.id === 'cefrj-vocabulary-profile-1.5');
assert.ok(strictCefrSource, 'strict CEFR-J provenance block missing');
assert.ok(strictCefrSource.citation.includes('Yukio Tono'));

const strictEntries = strictArtifact.entries as any[][];
const strictSentences = strictArtifact.sentences as any[][];
assert.equal(strictEntries.length, STRICT_TARGET_ENTRY_COUNT);
assert.equal(strictSentences.length, STRICT_TARGET_ENTRY_COUNT, 'strict slice must keep exactly one sentence per entry');
assert.equal(strictArtifact.stats.selectedEntryCount, STRICT_TARGET_ENTRY_COUNT);
assert.equal(strictArtifact.stats.selectedSentenceCount, STRICT_TARGET_ENTRY_COUNT);
assert.equal(strictArtifact.stats.entriesWithoutSentences, 0);
assert.deepEqual(strictArtifact.stats.targetTypeCounts, { noun: 110, adjective: 15, verb: 15 });
assert.ok(Buffer.byteLength(strictArtifactText, 'utf8') <= STRICT_RAW_BUDGET_BYTES, 'strict artifact exceeds raw budget');
assert.equal(strictArtifact.stats.reviewStateCounts['strict-auto-selected'], STRICT_TARGET_ENTRY_COUNT);
assert.ok(strictArtifact.stats.reviewStateCounts['needs-review'] > 1000, 'needs-review evidence unexpectedly small');
assert.ok(strictArtifact.stats.reviewStateCounts.quarantined > 1000, 'quarantine evidence unexpectedly small');

const strictEntryIds = new Set<string>();
const strictEntryKeys = new Set<string>();
for (const row of strictEntries) {
  assert.equal(row.length, STRICT_ENTRY_FIELDS.length);
  assert.equal(strictEntryIds.has(row[0]), false, `duplicate strict entry id ${row[0]}`);
  assert.equal(strictEntryKeys.has(String(row[2]).toLowerCase()), false, `duplicate strict entry key ${row[2]}`);
  strictEntryIds.add(row[0]);
  strictEntryKeys.add(String(row[2]).toLowerCase());
  assert.ok(['noun', 'verb', 'adjective'].includes(row[8]), `unsupported strict POS ${row[8]} for ${row[2]}`);
  assert.ok(['A1', 'A2'].includes(row[7]), `strict CEFR level outside A1/A2 for ${row[2]}`);
  assert.ok(Number.isInteger(row[10]) && row[10] > 0, `strict accepted-candidate count invalid for ${row[2]}`);
}

const sentenceCounts = new Map<number, number>();
const strictPairKeys = new Set<string>();
const strictEnglish = new Set<string>();
const selectionVocabulary = strictArtifact.vocabularies.selectionReasons as string[];
for (const row of strictSentences) {
  assert.equal(row.length, STRICT_SENTENCE_FIELDS.length);
  const [entryIndex, engId, cmnId, en, zh, zhOriginal, scriptIndex, start, end, surface, matchIndex, quality, flagIndexes, reviewIndex, selectionIndexes, engUserIndex, cmnUserIndex] = row;
  assert.ok(Number.isInteger(entryIndex) && entryIndex >= 0 && entryIndex < strictEntries.length, `invalid strict entryIndex in ${engId}/${cmnId}`);
  assert.ok(Number.isSafeInteger(engId) && engId > 0, 'strict English Tatoeba id must be a positive integer');
  assert.ok(Number.isSafeInteger(cmnId) && cmnId > 0, 'strict Chinese Tatoeba id must be a positive integer');
  assert.ok(en.trim().length > 0, 'blank strict English sentence reached artifact');
  assert.ok(/[\u3400-\u9fff\uf900-\ufaff]/.test(zh), 'strict Chinese sentence must contain Han characters');
  assert.equal(zhOriginal, null, 'strict rows must not depend on Traditional conversion');
  assert.ok(scriptIndex >= 0 && scriptIndex < SCRIPT_STATUS_VOCABULARY.length, 'strict script status index out of range');

  const tokens = tokenizeEnglish(en);
  assert.ok(tokens.length >= 6 && tokens.length <= 12, `strict sentence outside 6–12 token gate: ${en}`);
  assert.equal(en.slice(start, end), surface, `strict target offsets do not slice target surface in ${en}`);
  const entry = strictEntries[entryIndex];
  const entryEn = String(entry[2]).toLowerCase();
  assert.equal(TARGET_MATCH_VOCABULARY[matchIndex], 'exact', `strict target must be exact for ${entryEn}`);
  assert.equal(surface.toLowerCase(), entryEn, `strict target surface mismatch for ${entryEn}`);
  assert.equal(
    tokens.filter((token) => token.normalized === entryEn).length,
    1,
    `strict target must occur exactly once for ${entryEn}: ${en}`,
  );

  assert.ok(Number.isInteger(quality) && quality >= 0 && quality <= 100, `invalid strict quality score for ${engId}`);
  assert.equal(flagIndexes.length, 0, `strict row has baseline machine quality flags: ${en}`);
  assert.equal(reviewIndex, STRICT_REVIEW_STATES.indexOf('strict-auto-selected'), 'strict artifact row must be machine-selected');
  assert.ok(engUserIndex >= 0 && engUserIndex < strictArtifact.users.length, `missing strict English contributor for ${engId}`);
  assert.ok(cmnUserIndex >= 0 && cmnUserIndex < strictArtifact.users.length, `missing strict Chinese contributor for ${cmnId}`);

  const reasons = (selectionIndexes as number[]).map((index) => selectionVocabulary[index]);
  for (const required of ['exact-single-target', 'clean-machine-quality', 'strict-context-length-in-range', 'cefr-pos-level-match', 'school-age-safe-screen']) {
    assert.ok(reasons.includes(required), `strict row missing ${required}: ${entryEn}`);
  }
  assert.ok(
    reasons.includes('zh-gloss-expressed') || reasons.includes('controlled-zh-variant-expressed'),
    `strict row missing Chinese cue evidence: ${entryEn}`,
  );
  const literalReason = { noun: 'literal-noun-usage', verb: 'literal-verb-usage', adjective: 'literal-adjective-usage' }[entry[8] as string];
  assert.ok(literalReason && reasons.includes(literalReason), `strict row missing literal POS evidence: ${entryEn}`);
  if (entry[8] === 'noun') assert.ok(reasons.includes('concrete-noun-evidence'), `strict noun missing concrete evidence: ${entryEn}`);

  const cueEntry = { key: entryEn, zh: String(entry[3]) };
  const cues = strictZhCuesForEntry(cueEntry);
  assert.ok(cues.length > 0, `strict entry has no controlled Chinese cues: ${entryEn}`);
  assert.ok(strictZhCueHitForEntry(zh, cues, cueEntry), `strict Chinese sentence does not express a controlled cue for ${entryEn}: ${zh}`);

  sentenceCounts.set(entryIndex, (sentenceCounts.get(entryIndex) ?? 0) + 1);
  const pairKey = `${engId}:${cmnId}`;
  assert.equal(strictPairKeys.has(pairKey), false, `strict Tatoeba pair reused: ${pairKey}`);
  strictPairKeys.add(pairKey);
  const normalizedEnglish = en.toLowerCase();
  assert.equal(strictEnglish.has(normalizedEnglish), false, `strict English context reused: ${en}`);
  strictEnglish.add(normalizedEnglish);
}
assert.equal(sentenceCounts.size, strictEntries.length, 'some strict entries lack a sentence');
for (const count of sentenceCounts.values()) assert.equal(count, 1, 'strict entries must have exactly one sentence');

// 3. Regression exclusions and explicit machine-review evidence
assert.equal(existsSync(strictReviewPath), true, `missing ${STRICT_WORD_CONTEXT_REVIEW_REL}`);
const strictReview = JSON.parse(readFileSync(strictReviewPath, 'utf8')) as Record<string, any>;
assert.equal(strictReview.checksum, strictArtifact.checksum);
assert.ok(strictReview.humanReviewStatus.includes('No row is manually approved'));
assert.equal(strictReview.counts.selected, STRICT_TARGET_ENTRY_COUNT);
assert.equal(strictReview.acceptedExamples.length, 30);
assert.equal(strictReview.quarantinedExamples.length, 30);
assert.equal(strictReview.needsReviewExamples.length, 30);
for (const item of strictReview.acceptedExamples) {
  assert.equal(item.candidateEvidenceType, 'accepted-machine-candidate');
  assert.deepEqual(item.sentence.rejectionReasons, []);
}

const regressionTerms = ['to', 'by', 'turn', 'watch', 'really', 'good', 'drink'];
for (const term of regressionTerms) {
  assert.equal(strictEntryKeys.has(term), false, `regression target ${term} must not be strict-selected`);
}
const reviewExamples = [...strictReview.quarantinedExamples, ...strictReview.needsReviewExamples] as any[];
const reviewByTerm = new Map(regressionTerms.map((term) => [term, reviewExamples.find((item) => item.entry.en === term)]));
for (const [term, item] of reviewByTerm) {
  assert.ok(item, `strict review evidence missing regression probe ${term}`);
  assert.notEqual(item.reviewState, 'strict-auto-selected', `regression probe ${term} must not be auto-selected`);
}

const toProbe = reviewByTerm.get('to')!;
assert.match(toProbe.sentence.en, /looking forward to/i);
assert.ok(toProbe.sentence.rejectionReasons.includes('zh-gloss-cue-not-expressed'));
assert.ok(toProbe.reasons.includes('closed-class-or-light-target'));

const byProbe = reviewByTerm.get('by')!;
assert.match(byProbe.sentence.en, /step by step/i);
assert.ok(byProbe.sentence.rejectionReasons.includes('fixed-idiom-step-by-step'));

const turnProbe = reviewByTerm.get('turn')!;
assert.match(turnProbe.sentence.en, /turn off/i);
assert.ok(turnProbe.sentence.rejectionReasons.includes('phrasal-verb-context'));

const watchProbe = reviewByTerm.get('watch')!;
assert.match(watchProbe.sentence.en, /gold watch/i);
assert.ok(watchProbe.sentence.rejectionReasons.includes('zh-gloss-cue-not-expressed'));
assert.ok(watchProbe.reasons.includes('pos-gloss-type-conflict'));

const reallyProbe = reviewByTerm.get('really')!;
assert.ok(reallyProbe.reasons.includes('closed-class-or-light-target'));
assert.ok(reallyProbe.sentence.rejectionReasons.includes('unsupported-target-type'));

const goodProbe = reviewByTerm.get('good')!;
assert.ok(goodProbe.reasons.includes('malformed-curriculum-gloss'));
assert.ok(goodProbe.sentence.rejectionReasons.includes('fixed-idiom-good-time-care'));

const drinkProbe = reviewByTerm.get('drink')!;
assert.ok(drinkProbe.reasons.includes('pos-gloss-type-conflict'));
assert.ok(
  drinkProbe.sentence.rejectionReasons.some((reason: string) => reason.startsWith('strict-sensitive-context')),
  'drink probe must show sensitive alcohol-related filtering',
);

// 4. Strict validation evidence agrees with artifact and documents precision policy honestly
assert.equal(existsSync(strictValidationPath), true, `missing ${STRICT_WORD_CONTEXT_VALIDATION_REL}`);
const strictValidation = JSON.parse(readFileSync(strictValidationPath, 'utf8')) as Record<string, any>;
assert.equal(strictValidation.checksum, strictArtifact.checksum);
assert.equal(strictValidation.sizes.rawBytes, Buffer.byteLength(strictArtifactText, 'utf8'));
assert.equal(strictValidation.sizes.gzipBytes, gzipSync(Buffer.from(strictArtifactText, 'utf8')).length);
assert.equal(strictValidation.sizes.withinStrictRawBudget, true);
assert.equal(strictValidation.coverage.selectedEntries, strictEntries.length);
assert.equal(strictValidation.coverage.selectedSentences, strictSentences.length);
assert.deepEqual(strictValidation.reviewStates, strictArtifact.stats.reviewStateCounts);
assert.ok(strictValidation.filtering.candidateRejectionReasons['zh-gloss-cue-not-expressed'] > 0);
assert.ok(strictValidation.filtering.candidateRejectionReasons['phrasal-verb-context'] > 0);
assert.ok(strictValidation.filtering.candidateRejectionReasons['strict-sensitive-context-en'] > 0);
assert.ok(strictValidation.filtering.candidateRejectionReasons['strict-sensitive-context-zh'] > 0);
assert.ok(strictValidation.filtering.entryReasonCounts['pos-gloss-type-conflict'] > 0);
assert.ok(strictValidation.filtering.entryReasonCounts['malformed-curriculum-gloss'] > 0);
assert.ok(strictValidation.precisionPolicy.some((line: string) => line.includes('empty stomach')));
assert.ok(strictValidation.precisionPolicy.some((line: string) => line.includes('not human approval')));
assert.ok(strictValidation.remainingSemanticRisks.length >= 5, 'strict semantic risks must remain explicit');

// 5. Static runtime boundary: no runtime code imports or references the strict artifact
{
  const runtimeRoots = ['src', 'services', 'wechat-minigame'];
  const codeExtensions = new Set(['.ts', '.tsx', '.js', '.jsx', '.mts', '.cts', '.vue', '.svelte', '.html']);
  const offenders: string[] = [];
  const walk = (directory: string): void => {
    if (!existsSync(directory)) return;
    for (const item of readdirSync(directory)) {
      const path = join(directory, item);
      if (['node_modules', 'dist', '.git'].includes(item)) continue;
      if (statSync(path).isDirectory()) {
        walk(path);
      } else if (codeExtensions.has(extname(path))) {
        const text = readFileSync(path, 'utf8');
        if (text.includes('word-context-strict')) offenders.push(path);
      }
    }
  };
  for (const root of runtimeRoots) walk(join(repoRoot, root));
  assert.deepEqual(offenders, [], `strict artifact referenced by runtime code: ${offenders.join(', ')}`);
}

console.log(
  `Word context strict artifact passed: ${strictEntries.length} entries, ${strictSentences.length} unique sentences, ` +
    `${strictValidation.sizes.rawBytes} B raw / ${strictValidation.sizes.gzipBytes} B gzip, checksum=${strictArtifact.checksum.slice(0, 12)}`,
);
