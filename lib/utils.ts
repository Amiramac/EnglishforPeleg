import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function shuffleArray<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

let audioCache: Map<string, HTMLAudioElement> | null = null;

function getCache(): Map<string, HTMLAudioElement> {
  if (!audioCache) audioCache = new Map();
  return audioCache;
}

export async function speakText(text: string, language: 'english' | 'hebrew'): Promise<void> {
  try {
    const cacheKey = `${language}:${text}`;
    const cache = getCache();

    if (cache.has(cacheKey)) {
      const cached = cache.get(cacheKey)!;
      cached.currentTime = 0;
      await cached.play();
      return;
    }

    const response = await fetch('/api/tts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, language }),
    });

    if (!response.ok) return; // silently fail if TTS not available

    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const audio = new Audio(url);
    cache.set(cacheKey, audio);
    await audio.play();
  } catch {
    // silently fail
  }
}

export function playCorrectSound(): void {
  try {
    const audio = new Audio('/sounds/correct.mp3');
    audio.volume = 0.6;
    audio.play().catch(() => {});
  } catch {
    // silently fail
  }
}

export function playWrongSound(): void {
  try {
    const audio = new Audio('/sounds/wrong.mp3');
    audio.volume = 0.6;
    audio.play().catch(() => {});
  } catch {
    // silently fail
  }
}
