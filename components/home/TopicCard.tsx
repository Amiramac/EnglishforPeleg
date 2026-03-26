'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import type { TopicConfig } from '@/lib/types';

interface TopicCardProps {
  topic: TopicConfig;
}

export default function TopicCard({ topic }: TopicCardProps) {
  return (
    <Link href={`/topic/${topic.id}`}>
      <motion.div
        whileHover={{ scale: 1.05, y: -4 }}
        whileTap={{ scale: 0.95 }}
        className={`
          relative overflow-hidden rounded-3xl p-6 cursor-pointer
          bg-gradient-to-br ${topic.gradient}
          shadow-lg hover:shadow-xl transition-shadow
          flex flex-col items-center gap-3
          min-h-[160px] justify-center
        `}
      >
        <motion.span
          className="text-6xl"
          animate={{ rotate: [0, -5, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
        >
          {topic.emoji}
        </motion.span>
        <span className="text-white text-2xl font-bold drop-shadow-sm">
          {topic.hebrewLabel}
        </span>

        {/* Decorative circles */}
        <div className="absolute -top-4 -right-4 w-16 h-16 bg-white opacity-10 rounded-full" />
        <div className="absolute -bottom-6 -left-4 w-20 h-20 bg-white opacity-10 rounded-full" />
      </motion.div>
    </Link>
  );
}
