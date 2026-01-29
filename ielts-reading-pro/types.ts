
export type QuestionType = 'TRUE_FALSE_NOT_GIVEN' | 'YES_NO_NOT_GIVEN' | 'COMPLETION' | 'MULTIPLE_CHOICE' | 'MATCHING' | 'PICK_TWO';

export interface Question {
  id: number;
  number: string;
  type: QuestionType;
  questionText?: string;
  options?: string[];
  correctAnswers: string[]; // Can handle multiple accepted variants or multi-select
}

export interface QuestionGroup {
  id: string;
  title: string;
  instruction: string;
  introText?: string;
  imageUrl?: string;
  questions: Question[];
}

export interface Passage {
  id: number;
  title: string;
  subtitle?: string;
  content: string[]; // Array of paragraphs
  questionGroups: QuestionGroup[];
}

export interface TestData {
  passages: Passage[];
}

export type UserAnswers = Record<string, string>;
