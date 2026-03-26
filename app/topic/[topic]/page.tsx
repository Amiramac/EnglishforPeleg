'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { TOPICS, EXERCISE_TYPES } from '@/lib/constants';
import type { Topic } from '@/lib/types';

interface TopicPageProps {
  params: { topic: string };
}

export default function TopicPage({ params }: TopicPageProps) {
  const topicConfig = TOPICS.find((t) => t.id === params.topic);
  if (!topicConfig) notFound();

  const topic = params.topic as Topic;

  return (
    <div className="min-h-screen p-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3 mb-8"
      >
        <Link
          href="/"
          className="text-gray-500 hover:text-gray-700 text-2xl transition-colors"
        >
          ←
        </Link>
        <div
          className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${topicConfig.gradient} flex items-center justify-center text-2xl shadow-md`}
        >
          {topicConfig.emoji}
        </div>
        <h1 className="text-2xl font-bold text-gray-800">{topicConfig.hebrewLabel}</h1>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="text-gray-500 text-lg mb-6 text-center"
      >
        איזה תרגיל נעשה?
      </motion.p>

      <div className="grid grid-cols-1 gap-4 max-w-sm mx-auto">
        {EXERCISE_TYPES.map((exercise, index) => (
          <motion.div
            key={exercise.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.08 + 0.2 }}
          >
            <Link href={`/exercise/${exercise.id}/${topic}`}>
              <motion.div
                whileHover={{ scale: 1.02, x: -4 }}
                whileTap={{ scale: 0.98 }}
                className={`
                  flex items-center gap-4 p-4 rounded-2xl
                  bg-white border-2 ${topicConfig.border}
                  shadow-sm hover:shadow-md transition-shadow cursor-pointer
                `}
              >
                <span className="text-4xl">{exercise.emoji}</span>
                <div className="flex-1 text-right">
                  <div className={`font-bold text-lg ${topicConfig.accentColor}`}>
                    {exercise.hebrewLabel}
                  </div>
                  <div className="text-gray-500 text-sm">{exercise.description}</div>
                </div>
                <span className="text-gray-300 text-xl">←</span>
              </motion.div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
