'use client';

import Header from '@/components/layout/Header';
import ProgressBar from '@/components/layout/ProgressBar';
import { TOPICS } from '@/lib/constants';
import type { Topic } from '@/lib/types';

interface ExerciseShellProps {
  topic: Topic;
  title: string;
  current: number;
  total: number;
  children: React.ReactNode;
}

export default function ExerciseShell({
  topic,
  title,
  current,
  total,
  children,
}: ExerciseShellProps) {
  const topicConfig = TOPICS.find((t) => t.id === topic)!;

  return (
    <div className="min-h-screen p-6 flex flex-col">
      <Header topic={topicConfig} title={title} />
      {total > 0 && (
        <ProgressBar current={current} total={total} topic={topicConfig} />
      )}
      <div className="flex-1">{children}</div>
    </div>
  );
}
