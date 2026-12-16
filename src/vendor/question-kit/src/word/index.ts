export { boundedEditDistance } from './edit-distance.ts';

export {
  CEFR_LEVELS,
  CEFR_SKILLS,
  compareAsciiIgnoreCase,
  decodeClozePack,
  decodeVocabPacks,
  encodeGram2,
  findWordIndex,
  GRADE_BANDS,
  lookupHanziBucket,
  parseCefrId,
  parseGradeId,
  parsePosId,
  POS_LABELS,
  POS_SKILLS,
  STOP_HANZI_MAX_FREQ,
  type ClozeStore,
  type VocabStore,
} from './decode.ts';

export {
  buildChoiceOptions,
  createDistractorWorkspace,
  equalsAsciiIgnoreCase,
  TRAP_LABELS,
  type DistractorWorkspace,
  type GenerateDistractorParams,
  type TrapLevel,
} from './distractors.ts';

export {
  decodeMorphPack,
  generateMorphologyQuestion,
  inflectLike,
  inflectPlural,
  toComparativeForm,
  toIngRegular,
  toPastRegular,
  toPluralRegular,
  toSuperlativeForm,
  type MorphNounEntry,
  type MorphStore,
  type MorphTaskType,
  type MorphVerbEntry,
} from './morphology.ts';

export {
  createWordEngine,
  type CreateWordEngineOptions,
  type WordDistractorRequest,
  type WordEngine,
  type WordQuestionQuery,
} from './engine.ts';
