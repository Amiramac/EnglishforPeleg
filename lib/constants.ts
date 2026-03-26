import type { TopicConfig, ExerciseTypeConfig } from './types';

export const TOPICS: TopicConfig[] = [
  {
    id: 'music',
    hebrewLabel: 'מוזיקה',
    emoji: '🎵',
    color: 'bg-purple-500',
    accentColor: 'text-purple-600',
    bgLight: 'bg-purple-100',
    border: 'border-purple-300',
    gradient: 'from-purple-400 to-purple-600',
  },
  {
    id: 'football',
    hebrewLabel: 'כדורגל',
    emoji: '⚽',
    color: 'bg-green-500',
    accentColor: 'text-green-600',
    bgLight: 'bg-green-100',
    border: 'border-green-300',
    gradient: 'from-green-400 to-green-600',
  },
  {
    id: 'art',
    hebrewLabel: 'ציור ואמנות',
    emoji: '🎨',
    color: 'bg-orange-500',
    accentColor: 'text-orange-600',
    bgLight: 'bg-orange-100',
    border: 'border-orange-300',
    gradient: 'from-orange-400 to-orange-600',
  },
];

export const EXERCISE_TYPES: ExerciseTypeConfig[] = [
  {
    id: 'flashcards',
    hebrewLabel: 'כרטיסיות מילים',
    emoji: '🃏',
    description: 'למד מילים חדשות',
  },
  {
    id: 'sentence-builder',
    hebrewLabel: 'בניית משפטים',
    emoji: '🔤',
    description: 'סדר את המילים',
  },
  {
    id: 'fill-in-blank',
    hebrewLabel: 'השלם את החסר',
    emoji: '✏️',
    description: 'מה המילה החסרה?',
  },
  {
    id: 'translation',
    hebrewLabel: 'אתגר תרגום',
    emoji: '🌍',
    description: 'תרגם לאנגלית',
  },
];

export const STARS_PER_CORRECT = 1;
export const BONUS_STARS_PERFECT_SESSION = 3;
export const QUESTIONS_PER_SESSION = 5;
