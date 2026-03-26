'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { notFound } from 'next/navigation';
import ExerciseShell from '@/components/exercises/ExerciseShell';
import SentenceBuilder from '@/components/exercises/SentenceBuilder';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import ErrorMessage from '@/components/ui/ErrorMessage';
import SessionComplete from '@/components/feedback/SessionComplete';
import { fetchExercise } from '@/lib/claude';
import { addStars, completeSession } from '@/lib/progress';
import { TOPICS } from '@/lib/constants';
import type { SentenceBuilderExercise, Topic } from '@/lib/types';

interface PageProps {
  params: { topic: string };
}

export default function SentenceBuilderPage({ params }: PageProps) {
  const topicConfig = TOPICS.find((t) => t.id === params.topic);
  if (!topicConfig) notFound();

  const topic = params.topic as Topic;
  const router = useRouter();

  const [exercise, setExercise] = useState<SentenceBuilderExercise | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [starsEarned, setStarsEarned] = useState<number | null>(null);
  const [currentQ, setCurrentQ] = useState(0);

  async function load() {
    setLoading(true);
    setError(false);
    setCurrentQ(0);
    try {
      const ex = await fetchExercise('sentence-builder', topic);
      setExercise(ex as SentenceBuilderExercise);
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
      title="בניית משפטים"
      current={currentQ}
      total={exercise?.questions.length ?? 5}
    >
      {exercise && (
        <SentenceBuilder
          questions={exercise.questions}
          topic={topic}
          onComplete={handleComplete}
        />
      )}
    </ExerciseShell>
  );
}
