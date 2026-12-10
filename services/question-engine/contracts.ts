export type QuestionKind =
  | 'math.arithmetic'
  | 'math.missing-operand'
  | 'word.translation'
  | 'word.cloze';

export type QuestionOptionRole = 'correct' | 'distractor';

export interface QuestionTrap {
  kind: string;
  strength: number;
}

export interface QuestionOption {
  id: string;
  text: string;
  role: QuestionOptionRole;
  trap?: QuestionTrap;
}

export interface GeneratedQuestion {
  id: string;
  kind: QuestionKind;
  prompt: {
    text: string;
    hint?: string;
    blankToken?: string;
  };
  options: QuestionOption[];
  correctOptionId: string;
  skills: {
    primary: string;
    secondary: string[];
    attribution: 'explicit' | 'inferred';
  };
  provenance: {
    source: string;
    itemId?: string;
    revision: string;
  };
  generator: {
    name: string;
    version: number;
  };
}
