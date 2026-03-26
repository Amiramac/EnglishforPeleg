'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { notFound } from 'next/navigation';
import ExerciseShell from '@/components/exercises/ExerciseShell';
import FlashCard from '@/components/exercises/FlashCard';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import ErrorMessage from '@/components/ui/ErrorMessage';
import SessionComplete from '@/components/feedback/SessionComplete';
import { fetchExercise } from '@/lib/claude';
import { addStars, addLearnedWords, completeSession } from '@/lib/progress';
import { TOPICS } from '@/lib/constants';
import type { FlashcardsExercise, Topic } from '@/lib/types';

interface PageProps {
  params: { topic: string };
}

export default function FlashcardsPage({ params }: PageProps) {
  const topicConfig = TOPICS.find((t) => t.id === params.topic);
  if (!topicConfig) notFound();

  const topic = params.topic as Topic;
  const router = useRouter();

  const [exercise, setExercise] = useState<FlashcardsExercise | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [starsEarned, setStarsEarned] = useState<number | null>(null);

  async function load() {
    setLoading(true);
    setError(false);
    try {
      const ex = await fetchExercise('flashcards', topic);
      setExercise(ex as FlashcardsExercise);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, [topic]);

  function handleComplete(stars: number) {
    addStars(stars, topic);
    if (exercise) {
      addLearnedWords(exercise.words.map((w) => w.english));
    }
    completeSession(topic);
    setStarsEarned(stars);
  }

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage onRetry={load} />;

  if (starsEarned !== null) {
    return (
      <SessionComplete
        starsEarned={starsEarned}
        topic={topic}
        onPlayAgain={() => {
          setStarsEarned(null);
          setExercise(null);
          load();
        }}
        onHome={() => router.push('/')}
      />
    );
  }

  return (
    <ExerciseShell
      topic={topic}
      title="כרטיסיות מילים"
      current={0}
      total={0}
    >
      {exercise && (
        <FlashCard
          words={exercise.words}
          topic={topic}
          onComplete={handleComplete}
        />
      )}
    </ExerciseShell>
  );
}
