'use client';

import { motion } from 'framer-motion';
import type { TopicConfig } from '@/lib/types';

interface ProgressBarProps {
  current: number;
  total: number;
  topic: TopicConfig;
}

export default function ProgressBar({ current, total, topic }: ProgressBarProps) {
  const percentage = (current / total) * 100;

  return (
    <div className="mb-6">
      <div className="flex justify-between items-center mb-2">
        <span className="text-gray-400 text-sm">
          שאלה {current} מתוך {total}
        </span>
        <div className="flex gap-1">
          {Array.from({ length: total }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0.8 }}
              animate={{ scale: i < current ? 1 : 0.8 }}
              className={`w-3 h-3 rounded-full ${
                i < current ? topic.color : 'bg-gray-200'
              }`}
            />
          ))}
        </div>
      </div>
      <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
        <motion.div
          className={`h-full bg-gradient-to-r ${topic.gradient} rounded-full`}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}
