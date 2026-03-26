import type { Progress, Topic } from './types';

const STORAGE_KEY = 'peleg_progress_v1';

function defaultProgress(): Progress {
  return {
    totalStars: 0,
    wordsLearned: [],
    sessionsCompleted: 0,
    topicStats: {
      music: { stars: 0, sessions: 0 },
      football: { stars: 0, sessions: 0 },
      art: { stars: 0, sessions: 0 },
    },
  };
}

export function loadProgress(): Progress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProgress();
    return JSON.parse(raw) as Progress;
  } catch {
    return defaultProgress();
  }
}

export function saveProgress(progress: Progress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // silently fail (private browsing)
  }
}

export function addStars(count: number, topic: Topic): void {
  const p = loadProgress();
  p.totalStars += count;
  p.topicStats[topic].stars += count;
  saveProgress(p);
}

export function addLearnedWords(words: string[]): void {
  const p = loadProgress();
  const existing = new Set(p.wordsLearned);
  words.forEach((w) => existing.add(w.toLowerCase()));
  p.wordsLearned = Array.from(existing);
  saveProgress(p);
}

export function completeSession(topic: Topic): void {
  const p = loadProgress();
  p.sessionsCompleted += 1;
  p.topicStats[topic].sessions += 1;
  saveProgress(p);
}

export function resetProgress(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // silently fail
  }
}
