export type Topic = 'music' | 'football' | 'art';

export type ExerciseType =
  | 'flashcards'
  | 'sentence-builder'
  | 'fill-in-blank'
  | 'translation';

export interface TopicConfig {
  id: Topic;
  hebrewLabel: string;
  emoji: string;
  color: string;
  accentColor: string;
  bgLight: string;
  border: string;
  gradient: string;
}

export interface ExerciseTypeConfig {
  id: ExerciseType;
  hebrewLabel: string;
  emoji: string;
  description: string;
}

export interface VocabWord {
  english: string;
  hebrew: string;
  emoji: string;
  example: string;
}

export interface FlashcardsExercise {
  type: 'flashcards';
  topic: Topic;
  words: VocabWord[];
}

export interface SentenceBuilderQuestion {
  scrambledWords: string[];
  correctOrder: string[];
  hebrewHint: string;
}

export interface SentenceBuilderExercise {
  type: 'sentence-builder';
  topic: Topic;
  questions: SentenceBuilderQuestion[];
}

export interface FillInBlankQuestion {
  sentence: string;
  blank: string;
  options: string[];
  hebrewHint: string;
}

export interface FillInBlankExercise {
  type: 'fill-in-blank';
  topic: Topic;
  questions: FillInBlankQuestion[];
}

export interface TranslationQuestion {
  hebrewSentence: string;
  correctEnglish: string;
  options: string[];
}

export interface TranslationExercise {
  type: 'translation';
  topic: Topic;
  questions: TranslationQuestion[];
}

export type Exercise =
  | FlashcardsExercise
  | SentenceBuilderExercise
  | FillInBlankExercise
  | TranslationExercise;

export interface Progress {
  totalStars: number;
  wordsLearned: string[];
  sessionsCompleted: number;
  topicStats: Record<Topic, { stars: number; sessions: number }>;
}

export interface GenerateRequest {
  exerciseType: ExerciseType;
  topic: Topic;
}

export interface TTSRequest {
  text: string;
  language: 'english' | 'hebrew';
}
