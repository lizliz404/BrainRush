import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { layoutAnswerTileText } from '../src/game/renderer';
import {
  ANSWER_TILE_MIN_LANE_GAP_PX,
  ANSWER_TILE_MIN_FONT_PX,
  ANSWER_TILE_TEXT_INSET_PX,
  answerBreakParts,
  answerLaneTextCapacityUnits,
  answerTileHeightRatio,
  ARENA_TILE_TOP_PAD_PX,
  ARENA_SPAWN_COMFORT_Y_PCT,
  ARENA_SPACE_PX,
  computeArenaMetrics,
  DEFAULT_ARENA_INSETS,
  normalizeAnswerLabelText,
  planAnswerContainerLayout,
  resolveAnswerTileBounds,
  resolveArenaBands,
  RushSimulation,
  type ArenaChromeInsets,
  type SimEvent,
} from '../src/game/simulation';
import { PACK as VOCAB_MIDDLE } from '@question-kit/packs/vocab-middle';
import { PACK as VOCAB_PRIMARY } from '@question-kit/packs/vocab-primary';
import { decodeVocabPacks } from '@question-kit/word';
import { DEFAULT_FEEL_TUNING, DEFAULT_TUNING, DEFAULT_WORD_TUNING } from '../src/game/constants';
import { Difficulty, PlayMode, SubjectMode, type BlockEntity, type Question } from '../types';

const measureMockTextWidth = (text: string, fontPx: number): number => {
  let units = 0;
  for (const ch of text) {
    const code = ch.charCodeAt(0);
    if (code >= 0x2e80) units += 1;
    else if (ch === ' ') units += 0.32;
    else if (ch === '-') units += 0.38;
    else if (ch >= '0' && ch <= '9') units += 0.58;
    else if (ch >= 'A' && ch <= 'Z') units += 0.66;
    else units += 0.54;
  }
  return units * fontPx;
};

const createMeasureOnlyContext = (): CanvasRenderingContext2D => {
  const ctx = {
    font: '',
    measureText(text: string) {
      const match = /([0-9.]+)px/.exec(ctx.font);
      return { width: measureMockTextWidth(text, match ? Number(match[1]) : 16) };
    },
  };
  return ctx as unknown as CanvasRenderingContext2D;
};

/**
 * Real per-glyph advances captured from the production sans stack (see
 * docs/evidence/2026-12-10-answer-tile-geometry/font-metrics-noto-sans-bold.json).
 * The flat per-character mock above under-estimates bold text by ~4%, which is exactly
 * how the previous shrink-to-fit regression slipped past this script.
 */
interface FontMetricsFixture {
  advances: Record<string, number>;
  unknownCharEmWidth: number;
  inflation: number;
}

const fontMetrics = JSON.parse(
  readFileSync(
    fileURLToPath(
      new URL(
        '../docs/evidence/2026-12-10-answer-tile-geometry/font-metrics-noto-sans-bold.json',
        import.meta.url,
      ),
    ),
    'utf8',
  ),
) as FontMetricsFixture;

const measureRealTextWidth = (text: string, fontPx: number): number => {
  let emWidth = 0;
  for (const ch of text) emWidth += fontMetrics.advances[ch] ?? fontMetrics.unknownCharEmWidth;
  return emWidth * fontPx * fontMetrics.inflation;
};

const createRealMetricsContext = (): CanvasRenderingContext2D => {
  const ctx = {
    font: '',
    measureText(text: string) {
      const match = /([0-9.]+)px/.exec(ctx.font);
      return { width: measureRealTextWidth(text, match ? Number(match[1]) : 16) };
    },
  };
  return ctx as unknown as CanvasRenderingContext2D;
};

const planCore = (plan: ReturnType<typeof planAnswerContainerLayout>) => ({
  layout: plan.layout,
  laneCap: plan.laneCap,
});

const compactPlan = planAnswerContainerLayout(['cat', 'dog', 'pig'], false);
assert.deepEqual(planCore(compactPlan), { layout: { widthMode: 'compact', maxLines: 1 }, laneCap: 5 });
assert.deepEqual(
  planCore(planAnswerContainerLayout(['listening to music', 'refrigerator', 'environment', 'dustbin'], false)),
  { layout: { widthMode: 'wide', maxLines: 2 }, laneCap: 3 },
);
assert.deepEqual(
  planAnswerContainerLayout(['communication', 'pronunciation', 'congratulation'], false).laneCap,
  3,
  'visually wide unbroken words must reduce waves to three lanes',
);
assert.deepEqual(
  planAnswerContainerLayout(['selfimprovement', 'communication'], false).laneCap,
  2,
  'extreme-width unbroken words must reduce waves to two lanes',
);
assert.deepEqual(
  planCore(planAnswerContainerLayout(['用于祈使句以鼓励某人做某事', '英国广播公司'], false)),
  { layout: { widthMode: 'wide', maxLines: 3 }, laneCap: 5 },
);
assert.deepEqual(
  planCore(planAnswerContainerLayout(['12', '48', '96'], true)),
  { layout: { widthMode: 'compact', maxLines: 1 }, laneCap: 5 },
  'math answers must keep the existing compact one-line contract',
);
for (const label of ['development', 'independence', 'stomachache', 'have a stomachache']) {
  assert.equal(
    planAnswerContainerLayout([label], false).laneCap,
    3,
    `${label} must move to three lanes instead of rendering below the mobile readability floor`,
  );
}
assert.deepEqual(
  planCore(planAnswerContainerLayout(['hamburger'], false)),
  { layout: { widthMode: 'wide', maxLines: 1 }, laneCap: 5 },
  'narrower nine-letter words should widen within four lanes rather than needlessly reduce options',
);
assert.deepEqual(
  planCore(planAnswerContainerLayout(['junior high school'], false)),
  { layout: { widthMode: 'wide', maxLines: 2 }, laneCap: 5 },
  'balanced short-word phrases should widen within four lanes when that is enough for readability',
);
{
  const extremePlan = planAnswerContainerLayout(['selfimprovement'], false);
  assert.ok(
    answerLaneTextCapacityUnits(3, 390, 844, true) < extremePlan.requiredUnits,
    'three mobile lanes must be insufficient for the extreme unbroken word',
  );
  assert.ok(
    answerLaneTextCapacityUnits(2, 390, 844, true) >= extremePlan.requiredUnits,
    'two mobile lanes must satisfy the extreme unbroken word readability floor',
  );
  assert.ok(
    answerLaneTextCapacityUnits(5, 1280, 720, true) >= extremePlan.requiredUnits,
    'desktop lanes are wide enough that the same word must not force a desktop lane reduction',
  );
}
console.log('✓ wave container classes match compact, phrase, long-word, long-gloss, and math contracts');

for (const [viewportW, viewportH, laneCounts] of [
  [390, 844, [2, 3, 4, 5]],
  [1280, 720, [2, 3, 4, 5]],
] as const) {
  for (const laneCount of laneCounts) {
    const metrics = computeArenaMetrics(viewportW, viewportH, laneCount);
    const laneWidthPx = (metrics.laneWidthPct / 100) * viewportW;
    const block = {
      x: 0,
      y: 0,
      tileLayout: { widthMode: 'wide', maxLines: 3 },
    } as BlockEntity;
    const bounds = resolveAnswerTileBounds(block, metrics, viewportW);
    const widthPx = (bounds.widthPct / 100) * viewportW;
    const baseWidthPx = (metrics.blockWidthPct / 100) * viewportW;
    assert.ok(widthPx >= baseWidthPx - 0.01, 'wide tiles must never shrink below the legacy base width');
    assert.ok(
      widthPx <= laneWidthPx - ANSWER_TILE_MIN_LANE_GAP_PX + 0.01,
      `${viewportW}x${viewportH}/${laneCount}: width ${widthPx.toFixed(2)} violates lane gap in lane ${laneWidthPx.toFixed(2)}`,
    );
    assert.ok(bounds.bottomPct - bounds.topPct === bounds.heightPct, 'tile bounds must be internally consistent');
  }
}
console.log(`✓ worst wide tiles preserve at least ${ANSWER_TILE_MIN_LANE_GAP_PX}px lane-to-lane gap on mobile portrait and desktop`);

// --- Arena band contract ----------------------------------------------------------------
// hud -> question board -> arena (play field) -> bottom cue. Every band is ordered, every
// gap comes from the 4/8 scale, and no band may consume another.
const BAND_VIEWPORTS = [
  { width: 320, height: 480, name: '320x480 floor' },
  { width: 360, height: 640, name: '360x640 small phone' },
  { width: 390, height: 480, name: '390x480 shortest supported' },
  { width: 390, height: 540, name: '390x540 short perspective' },
  { width: 390, height: 844, name: '390x844 portrait' },
  { width: 430, height: 932, name: '430x932 tall phone' },
  { width: 844, height: 390, name: '844x390 mobile landscape' },
  { width: 1280, height: 600, name: '1280x600 short desktop' },
  { width: 1280, height: 800, name: '1280x800 desktop' },
  { width: 1440, height: 900, name: '1440x900 desktop' },
] as const;

const INSET_CASES: ReadonlyArray<{ name: string; insets: ArenaChromeInsets }> = [
  { name: 'web default', insets: DEFAULT_ARENA_INSETS },
  { name: 'notched portrait', insets: { safeTop: 47, safeBottom: 34, capsuleBottom: 96 } },
  { name: 'wechat capsule', insets: { safeTop: 20, safeBottom: 8, capsuleBottom: 90 } },
];

for (const viewport of BAND_VIEWPORTS) {
  for (const { name, insets } of INSET_CASES) {
    const bands = resolveArenaBands(viewport.width, viewport.height, insets);
    const label = `${viewport.name} / ${name}`;
    const portrait = viewport.height > viewport.width;
    if (portrait) {
      // Portrait stacks the board under the HUD row; landscape shares one chrome row.
      assert.ok(bands.questionTop >= bands.hudBottom, `${label}: portrait HUD and question bands overlap`);
    }
    assert.ok(bands.questionBottom > bands.questionTop, `${label}: question band must have height`);
    assert.ok(bands.questionBottom < bands.arenaTop, `${label}: question band must end above the arena band`);
    assert.ok(bands.arenaTop < bands.trackTop, `${label}: the lane frame must start inside the arena band`);
    assert.ok(bands.trackTop < bands.arenaBottom, `${label}: the arena band must contain the play field`);
    assert.ok(bands.arenaBottom <= bands.cueTop - ARENA_SPACE_PX.tight, `${label}: arena band must clear the cue band`);
    assert.ok(bands.cueTop < bands.cueBottom, `${label}: cue band must have height`);
    assert.ok(bands.cueBottom <= viewport.height - insets.safeBottom, `${label}: cue band must stay inside the safe area`);
    assert.ok(bands.cueBaseline <= bands.cueBottom, `${label}: cue baseline must sit inside the cue band`);
    if (viewport.height > viewport.width) {
      assert.ok(
        bands.questionTop >= insets.capsuleBottom + ARENA_SPACE_PX.tight,
        `${label}: portrait question board must clear the capsule`,
      );
    }
  }
}
console.log('✓ hud/question/arena/cue bands are ordered and cue-safe on every viewport and inset case');

// Spawn is expressed inside the arena band, so it can never land in the chrome band.
for (const viewport of BAND_VIEWPORTS) {
  const bands = resolveArenaBands(viewport.width, viewport.height);
  for (const laneCount of [2, 3, 4, 5]) {
    for (const maxLines of [1, 2, 3]) {
      const metrics = computeArenaMetrics(viewport.width, viewport.height, laneCount);
      const ratio = answerTileHeightRatio(maxLines);
      const safeH = Math.max(320, viewport.height);
      const bandMinBaseY =
        ((bands.trackTop + ARENA_TILE_TOP_PAD_PX) / safeH) * 100 + metrics.blockHeightPct * (ratio - 1);
      const comfortY = metrics.isPortrait ? ARENA_SPAWN_COMFORT_Y_PCT.portrait : ARENA_SPAWN_COMFORT_Y_PCT.wide;
      const block = {
        x: 0,
        y: Math.max(comfortY, bandMinBaseY),
        tileLayout: { widthMode: 'wide', maxLines },
      } as BlockEntity;
      const bounds = resolveAnswerTileBounds(block, metrics, viewport.width);
      const tileTopPx = (bounds.topPct / 100) * viewport.height;
      const tileBottomPx = (bounds.bottomPct / 100) * viewport.height;
      const label = `${viewport.name}/${laneCount} lanes/${maxLines} lines`;
      assert.ok(tileTopPx >= bands.arenaTop - 0.5, `${label}: spawned tile enters the chrome band (${tileTopPx.toFixed(1)} < ${bands.arenaTop})`);
      assert.ok(tileTopPx >= bands.trackTop - 0.5, `${label}: spawned tile starts above the lane frame`);
      assert.ok(tileBottomPx <= bands.arenaBottom, `${label}: spawned tile already crosses the arena bottom`);
      assert.ok(tileBottomPx + 0.001 < bands.cueTop, `${label}: spawned tile reaches the cue band`);
      assert.ok(ratio > 0 && bounds.heightPct > 0, `${label}: tile height must be positive`);
    }
  }
}
console.log('✓ every spawn row lands inside the arena band for 1/2/3-line tiles at 2-5 lanes on all viewports');

// Adjacent tiles never come closer than the declared minimum gap, measured edge to edge on
// the rendered bounds (the same numbers render, tap and catch consume).
for (const viewport of BAND_VIEWPORTS) {
  for (const laneCount of [2, 3, 4, 5]) {
    for (const layout of [
      { widthMode: 'compact', maxLines: 1 } as const,
      { widthMode: 'wide', maxLines: 1 } as const,
      { widthMode: 'wide', maxLines: 2 } as const,
      { widthMode: 'wide', maxLines: 3 } as const,
    ]) {
      const metrics = computeArenaMetrics(viewport.width, viewport.height, laneCount);
      const laneCenter = (index: number) =>
        ((metrics.horizontalPaddingPct + metrics.laneWidthPct * (index + 0.5)) / 100) * viewport.width;
      let minGapPx = Infinity;
      for (let lane = 0; lane < laneCount - 1; lane += 1) {
        const left = resolveAnswerTileBounds({ x: 0, y: 0, tileLayout: layout } as BlockEntity, metrics, viewport.width);
        const right = resolveAnswerTileBounds({ x: 0, y: 0, tileLayout: layout } as BlockEntity, metrics, viewport.width);
        const gapPx = laneCenter(lane + 1) - (right.widthPct / 100) * viewport.width / 2 - (laneCenter(lane) + (left.widthPct / 100) * viewport.width / 2);
        minGapPx = Math.min(minGapPx, gapPx);
      }
      assert.ok(
        minGapPx >= ANSWER_TILE_MIN_LANE_GAP_PX - 0.01,
        `${viewport.name}/${laneCount} lanes/${layout.maxLines}-line ${layout.widthMode}: adjacent tiles only ${minGapPx.toFixed(2)}px apart`,
      );
    }
  }
}
console.log(`✓ adjacent tiles keep >= ${ANSWER_TILE_MIN_LANE_GAP_PX}px edge-to-edge air at 2-5 lanes on every viewport`);

// The arena frame and the top chrome share one content edge on portrait.
for (const viewport of BAND_VIEWPORTS) {
  const bands = resolveArenaBands(viewport.width, viewport.height);
  const metrics = computeArenaMetrics(viewport.width, viewport.height, 4);
  const runwayInsetPx = (metrics.horizontalPaddingPct / 100) * viewport.width;
  if (metrics.isPortrait) {
    assert.ok(
      Math.abs(runwayInsetPx - bands.contentInset) < 0.5,
      `${viewport.name}: play field edge ${runwayInsetPx.toFixed(1)}px does not match chrome edge ${bands.contentInset}px`,
    );
  }
}
console.log('✓ portrait play field shares the top chrome\'s content edge (one ruler)');

// --- Production readability scan ---------------------------------------------------------
// Every shipped answer label must render at or above the mobile readability floor. This reads
// the real word pack (3002 English + 3002 Chinese labels) and the wave container production
// would choose for it, measured with the captured bold font metrics of the live sans stack.
const productionStore = decodeVocabPacks([VOCAB_PRIMARY, VOCAB_MIDDLE]);
const productionEnglish = Array.from(productionStore.en).filter(Boolean);
const productionChinese = Array.from(productionStore.zh).filter(Boolean);
assert.equal(productionEnglish.length, productionStore.count, 'production word pack import must be complete');
assert.ok(productionStore.count >= 2500, `expected >= 2500 canonical words, got ${productionStore.count}`);

const resolveLaneCount = (
  plan: ReturnType<typeof planAnswerContainerLayout>,
  viewportW: number,
  viewportH: number,
  maxLanes: number,
): number => {
  for (let count = Math.min(maxLanes, plan.laneCap); count >= 2; count -= 1) {
    const capacityUnits = answerLaneTextCapacityUnits(
      count,
      viewportW,
      viewportH,
      plan.layout.widthMode === 'wide',
    );
    if (capacityUnits >= plan.requiredUnits) return count;
  }
  return 2;
};

const measureProductionLabel = (label: string, viewportW: number, viewportH: number, maxLanes: number) => {
  const plan = planAnswerContainerLayout([label], false);
  const laneCount = resolveLaneCount(plan, viewportW, viewportH, maxLanes);
  const metrics = computeArenaMetrics(viewportW, viewportH, laneCount);
  const block = { x: 0, y: 0, tileLayout: plan.layout } as BlockEntity;
  const bounds = resolveAnswerTileBounds(block, metrics, viewportW);
  const layout = layoutAnswerTileText(
    createRealMetricsContext(),
    label,
    false,
    (bounds.widthPct / 100) * viewportW,
    (bounds.heightPct / 100) * viewportH,
    (metrics.blockHeightPct / 100) * viewportH,
    plan.layout.maxLines,
  );
  return { plan, laneCount, layout };
};

const assertLinesReassemble = (label: string, layout: ReturnType<typeof layoutAnswerTileText>) => {
  const clean = normalizeAnswerLabelText(label);
  const joiner = answerBreakParts(clean)?.joiner ?? '';
  assert.equal(
    layout.lines.join(joiner),
    clean,
    `${clean}: wrapped lines must break on word or CJK boundaries, never mid-word`,
  );
};

const READABILITY_VIEWPORTS = [
  { width: 390, height: 844, maxLanes: 4, name: 'mobile portrait' },
  { width: 1280, height: 720, maxLanes: 5, name: 'desktop landscape' },
] as const;

for (const viewport of READABILITY_VIEWPORTS) {
  for (const [scriptName, labels] of [
    ['English', productionEnglish],
    ['Chinese', productionChinese],
  ] as const) {
    let minFontPx = Infinity;
    let laneReduced = 0;
    for (const label of labels) {
      const { laneCount, layout } = measureProductionLabel(label, viewport.width, viewport.height, viewport.maxLanes);
      minFontPx = Math.min(minFontPx, layout.fontPx);
      if (laneCount < viewport.maxLanes) laneReduced += 1;
      assert.ok(
        layout.fontPx >= ANSWER_TILE_MIN_FONT_PX,
        `${label} @ ${viewport.name} renders at ${layout.fontPx}px, below the ${ANSWER_TILE_MIN_FONT_PX}px readability floor`,
      );
      assert.equal(
        layout.textScaleX,
        1,
        `${label} @ ${viewport.name} must not be horizontally squashed to fit`,
      );
      assertLinesReassemble(label, layout);
    }
    assert.ok(minFontPx >= ANSWER_TILE_MIN_FONT_PX);
    console.log(
      `  ${viewport.name} ${scriptName}: ${labels.length} labels, smallest ${minFontPx}px, ${laneReduced} with reduced lanes`,
    );
  }
}
console.log('✓ no production answer label resolves below the 12px readability floor');

{
  // Measured on the container production would actually choose: the wider tile shape, the
  // lane count its own capacity gate resolves to, no hand-picked lane fixture.
  const cases = [
    { label: 'listening to music', lines: 2 },
    { label: 'refrigerator', lines: 1 },
    { label: 'environment', lines: 1 },
    { label: 'dustbin', lines: 1 },
  ];
  for (const testCase of cases) {
    const { laneCount, layout } = measureProductionLabel(testCase.label, 390, 844, 4);
    assert.equal(layout.lines.length, testCase.lines, `${testCase.label} line count`);
    assert.ok(layout.fontPx >= ANSWER_TILE_MIN_FONT_PX, `${testCase.label} font floor`);
    assert.equal(layout.textScaleX, 1, `${testCase.label} must not use horizontal squashing`);
    assert.ok(laneCount <= 4, `${testCase.label} must not exceed the portrait lane cap`);
  }

  const longGloss = measureProductionLabel('用于祈使句以鼓励某人做某事', 390, 844, 4);
  assert.equal(longGloss.layout.lines.length, 3, 'long Chinese gloss must use three natural CJK lines');
  assert.equal(longGloss.layout.textScaleX, 1, 'long Chinese gloss must not use horizontal squashing');

  const metrics = computeArenaMetrics(390, 844, 4);
  const baseHeightPx = (metrics.blockHeightPct / 100) * 844;
  const wideBlock = {
    x: 0,
    y: 0,
    tileLayout: { widthMode: 'wide', maxLines: 2 },
  } as BlockEntity;

  const twoLaneMetrics = computeArenaMetrics(390, 844, 2);
  const extremeBounds = resolveAnswerTileBounds(wideBlock, twoLaneMetrics, 390);
  const extremeLayout = layoutAnswerTileText(
    createMeasureOnlyContext(),
    'selfimprovement',
    false,
    (extremeBounds.widthPct / 100) * 390,
    (extremeBounds.heightPct / 100) * 844,
    (twoLaneMetrics.blockHeightPct / 100) * 844,
    2,
  );
  assert.equal(extremeLayout.lines.length, 1, 'unbroken long English words must not be split mid-word');
  assert.equal(extremeLayout.textScaleX, 1, 'unbroken long English words must not be squashed in ordinary content');

  const phraseLayout = layoutAnswerTileText(
    createMeasureOnlyContext(),
    'play computer games',
    false,
    (extremeBounds.widthPct / 100) * 390,
    (extremeBounds.heightPct / 100) * 844,
    (twoLaneMetrics.blockHeightPct / 100) * 844,
    2,
  );
  assert.deepEqual(
    phraseLayout.lines,
    ['play computer', 'games'],
    'balanced wrapping must preserve natural left-to-right word order',
  );
  console.log('✓ required and worst real labels fit without mid-word splits or horizontal squashing');
}

// The exact labels the previous shrink-to-fit wave rendered at 11px.
for (const label of [
  'communicate',
  'development',
  'documentary',
  'embarrassing',
  'have a stomachache',
  'independence',
  'midsummer',
  'neighborhood',
  'policewoman',
  'southwestern',
  'stomachache',
  'visit grandparents',
]) {
  const { laneCount, layout } = measureProductionLabel(label, 390, 844, 4);
  assert.ok(laneCount < 4, `${label} must drop below four lanes instead of shrinking glyphs`);
  assert.ok(
    layout.fontPx >= ANSWER_TILE_MIN_FONT_PX,
    `${label} regressed to ${layout.fontPx}px after the shrink-to-fit fix`,
  );
}
console.log('✓ the twelve previously unreadable production labels now fit by reducing lanes');

// Hard floor: an over-wide label clamps at 12px instead of shrinking below it.
{
  const metrics = computeArenaMetrics(390, 844, 2);
  const block = { x: 0, y: 0, tileLayout: { widthMode: 'wide', maxLines: 1 } } as BlockEntity;
  const bounds = resolveAnswerTileBounds(block, metrics, 390);
  const layout = layoutAnswerTileText(
    createRealMetricsContext(),
    'supercalifragilisticexpialidocious',
    false,
    (bounds.widthPct / 100) * 390,
    (bounds.heightPct / 100) * 844,
    (metrics.blockHeightPct / 100) * 844,
    1,
  );
  assert.equal(
    layout.fontPx,
    ANSWER_TILE_MIN_FONT_PX,
    'an over-wide label must clamp at the readability floor instead of shrinking below it',
  );
  console.log('✓ the shrink-to-fit path is gone: font size cannot drop below 12px');
}

const createWordSim = (question: Question): RushSimulation =>
  new RushSimulation(
    {
      difficulty: Difficulty.NORMAL,
      playMode: PlayMode.QUICK_60,
      subjectMode: SubjectMode.WORD,
      tuning: DEFAULT_TUNING,
      wordTuning: DEFAULT_WORD_TUNING,
      feelTuning: { ...DEFAULT_FEEL_TUNING, blockLoad: 'high' },
      initialLives: 3,
      seedOverride: 'answer-container-test',
      wordProvider: {
        generateWordQuestionWithTuning: () => question,
        generateWordDistractorsForMistake: () => question,
      },
    },
    390,
    844,
  );

{
  const question = {
    text: '自我改进',
    answer: 'selfimprovement',
    options: ['selfimprovement', 'communication', 'pronunciation', 'English-speaking'],
  };
  const sim = createWordSim(question);
  assert.equal(sim.laneCount, 2, 'extreme unbroken-word wave must spawn two lanes in portrait');
  assert.ok(sim.blocks.every((block) => block.tileLayout?.widthMode === 'wide'));
  console.log('✓ spawn logic applies the long-word lane cap to real waves');
}

{
  const question = {
    text: '猫',
    answer: 'cat',
    options: ['cat', 'dog', 'pig', 'selfimprovement'],
  };
  const sim = createWordSim(question);
  assert.equal(
    sim.laneCount,
    3,
    'spawning must choose the largest self-consistent lane count rather than over-adapting to an omitted distractor',
  );
  assert.ok(
    sim.blocks.every((block) => block.value !== 'selfimprovement'),
    'the optional extreme distractor should be omitted in the larger three-lane configuration',
  );
  console.log('✓ lane-count adaptation is based on visible labels, not omitted distractors');
}

{
  const question = {
    text: '测试',
    answer: 'listening to music',
    options: ['listening to music', 'refrigerator', 'environment', 'dustbin'],
  };
  const sim = createWordSim(question);
  const metrics = computeArenaMetrics(390, 844, sim.laneCount);
  const block = sim.blocks.find((candidate) => candidate.isCorrect) ?? sim.blocks[0];
  block.y = 91.5;
  block.speed = 0;
  block.tileLayout = { widthMode: 'wide', maxLines: 2 };
  sim.blocks = [block];
  sim.playerX = block.x;
  sim.targetPointerX = null;
  const bounds = resolveAnswerTileBounds(block, metrics, 390);
  assert.ok(block.y > metrics.playerFeetYPct + 1.5, 'fixture must be outside the legacy fixed-height hit window');
  assert.ok(bounds.topPct <= metrics.playerFeetYPct + 1.5, 'fixture must overlap only because of the taller visual tile');
  const events = sim.step(16, 390, 844);
  assert.equal(sim.score, 1, 'extended visual tile must use matching collision bounds');
  assert.ok(events.some((event) => event.type === 'catch'), 'extended visual tile collision must emit catch');
  console.log('✓ collision bounds match the taller visual tile exactly');
}

{
  const question = {
    text: '测试',
    answer: 'listening to music',
    options: ['listening to music', 'refrigerator', 'environment', 'dustbin'],
  };
  const sim = createWordSim(question);
  const metrics = computeArenaMetrics(390, 844, 4);
  const block = {
    ...(sim.blocks.find((candidate) => candidate.isCorrect) ?? sim.blocks[0]),
    x: 50,
    y: 30,
    speed: 0,
    tileLayout: { widthMode: 'wide', maxLines: 2 },
  } as BlockEntity;
  sim.laneCount = 4;
  sim.blocks = [block];
  sim.playerX = 20;
  sim.targetPointerX = null;
  const bounds = resolveAnswerTileBounds(block, metrics, 390);
  const legacyTapHalfWidth = metrics.blockWidthPct * 0.62;
  const adaptiveTapHalfWidth = bounds.widthPct * 0.62;
  const tapOffset = (legacyTapHalfWidth + adaptiveTapHalfWidth) / 2;
  assert.ok(tapOffset > legacyTapHalfWidth, 'fixture must be outside the legacy compact tap width');
  assert.ok(tapOffset < adaptiveTapHalfWidth, 'fixture must be inside the adaptive visual tap width');
  const events: SimEvent[] = [];
  sim.handleArenaTap(block.x + tapOffset, bounds.bottomPct - 1, 390, 844, events);
  assert.equal(sim.targetPointerX, block.x, 'wide visual tile must use matching tap bounds');
  assert.ok(events.some((event) => event.type === 'laneSnap'), 'wide tile tap must trigger lane snap');
  console.log('✓ tap bounds match the wider visual tile exactly');
}

console.log('PASS: answer container geometry verification satisfied.');
