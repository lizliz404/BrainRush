/**
 * Core domain contracts for @studio/question-kit (Contract v2).
 * Strictly platform-agnostic: zero DOM/BOM/wx/React/Node dependencies.
 */

export const QUESTION_KIT_CONTRACT_VERSION = '2.0.0' as const;

export type Subject = 'math' | 'word';

export type MathQuestionKind =
  | 'math.arithmetic'
  | 'math.inverse'
  | 'math.twostep'
  | 'math.decimal'
  | 'math.fraction'
  | 'math.percent'
  | 'math.mental_trick'
  | 'math.signed'
  | 'math.linear_eq';

export type WordQuestionKind =
  | 'word.translation'
  | 'word.cloze'
  | 'word.spelling'
  | 'word.morphology';

export type QuestionKind = MathQuestionKind | WordQuestionKind;

export type ResponseMode = 'choice' | 'input' | 'match';

export type GradeBand = 'G1-3' | 'G4-6' | 'G7-9';

export type CefrLevel = 'A1' | 'A2' | 'B1';

export type WordDirection = 'en2zh' | 'zh2en';

export type PackId =
  | 'vocab-primary'
  | 'vocab-middle'
  | 'cloze-core'
  | 'morph-irregular';

export interface PackPayload {
  readonly id: PackId;
  readonly version: string;
  readonly format: 'tsv' | 'json';
  readonly data: string;
  readonly attribution?: string;
}

export interface QuestionPackLoader {
  load(packId: PackId): Promise<PackPayload>;
}

export interface QuestionOption {
  readonly value: string;
  readonly display?: string;
  readonly isCorrect: boolean;
  readonly trap?: string;
}

export interface ClozePromptPayload {
  readonly sentence: string;
  readonly blank: string;
  readonly zhHint?: string;
  readonly attribution?: string;
}

export interface QuestionPrompt {
  readonly text: string;
  readonly displayText?: string;
  readonly cloze?: ClozePromptPayload;
  readonly ipa?: string;
  readonly audioKey?: string;
  readonly hint?: string;
  readonly direction?: WordDirection;
}

export interface QuestionAnswer {
  readonly canonical: string;
  readonly display: string;
  readonly acceptedAliases?: readonly string[];
}

export interface QuestionSkills {
  readonly primary: string;
  readonly secondary: readonly string[];
}

export interface GeneratedQuestion {
  /**
   * Stable deterministic question identity used by SRS/mastery tracking.
   * Consumers must key mastery records by `id`, never by regex-parsing `prompt.text`.
   */
  readonly id: string;
  readonly subject: Subject;
  readonly kind: QuestionKind;
  readonly responseMode: ResponseMode;
  readonly gradeBand: GradeBand;
  readonly cefr?: CefrLevel;
  /** Continuous cognitive cost score (typically 1.0 - 10.0). */
  readonly cost: number;
  readonly prompt: QuestionPrompt;
  readonly answer: QuestionAnswer;
  readonly options?: readonly QuestionOption[];
  readonly skills: QuestionSkills;
  readonly meta?: Readonly<Record<string, string | number | boolean>>;
}

/** Deterministic PRNG function returning a float in [0, 1). */
export type Rng = () => number;

/** Minimal storage protocol compatible with localStorage, wx.getStorageSync, or in-memory Map. */
export interface KeyValueStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem?(key: string): void;
}

/**
 * FSRS-6 compatible review ratings:
 * 1 = Again (wrong), 2 = Hard (slow/hesitant), 3 = Good (normal), 4 = Easy (fast/fluent)
 */
export type ReviewRating = 1 | 2 | 3 | 4;
