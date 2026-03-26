'use client';

import { motion } from 'framer-motion';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { cn } from '@/lib/utils';
import type { TopicConfig } from '@/lib/types';

interface WordTokenProps {
  id: string;
  word: string;
  topicConfig: TopicConfig;
  disabled?: boolean;
  isInAnswer?: boolean;
}

export default function WordToken({ id, word, topicConfig, disabled, isInAnswer }: WordTokenProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id, disabled });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      whileHover={disabled ? {} : { scale: 1.05 }}
      whileTap={disabled ? {} : { scale: 0.95 }}
      className={cn(
        'word-token px-4 py-2 rounded-xl font-bold text-lg font-nunito ltr',
        'border-2 shadow-sm select-none',
        isInAnswer
          ? `${topicConfig.color} text-white border-transparent`
          : `bg-white ${topicConfig.border} ${topicConfig.accentColor}`,
        isDragging && 'opacity-50 shadow-xl scale-105 z-50',
        disabled && 'opacity-30 cursor-not-allowed'
      )}
    >
      {word}
    </motion.div>
  );
}
