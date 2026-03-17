export type ISODateString = string;

export type PromptType =
  | 'instruction'
  | 'correction'
  | 'explanation'
  | 'encouragement';

export type PracticeType = 'quiz' | 'write';

export type RubricScore = 0 | 1 | 2 | 3 | 4 | 5;

export interface User {
  id: string;
  displayName: string;
}

export interface Card {
  id: string;
  english: string;
  spanish_note: string;
  tags: string[];
  level: number;
}

export interface Prompt {
  id: string;
  prompt_es: string;
  prompt_type: PromptType;
  tags: string[];
  level: number;
  ideal_answers_en: string[];
}

export interface RubricScores {
  clarity: RubricScore;
  teacher_tone: RubricScore;
  tango_accuracy: RubricScore;
  grammar: RubricScore;
  brevity: RubricScore;
}

export interface GlossarySuggestion {
  used: string;
  preferred: string;
  note_es: string;
}

export interface CorrectionFeedback {
  corrected_version_en: string;
  explanation_es: string[];
  alternatives_en: string[];
  rubric_scores: RubricScores;
  glossary_suggestions: GlossarySuggestion[];
}

export interface Attempt {
  id: string;
  user_id: string;
  type: PracticeType;
  created_at: ISODateString;
  prompt_id?: string;
  card_ids?: string[];
  input_text?: string;
  score?: number;
  result_json?: CorrectionFeedback | Record<string, unknown>;
}
