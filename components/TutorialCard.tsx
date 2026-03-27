'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { STAGE_CONFIG, type Tutorial } from '@/lib/tutorials';

export default function TutorialCard({ tutorial, index }: { tutorial: Tutorial; index: number }) {
  const { gradient } = STAGE_CONFIG[tutorial.stage];
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07 }}
      whileTap={{ scale: 0.95 }}
    >
      <Link href={`/${tutorial.id}`}>
        <div className={`bg-gradient-to-br ${gradient} rounded-2xl p-4 shadow-md text-white h-full`}>
          <div className="text-3xl mb-2">{tutorial.emoji}</div>
          <h3 className="font-bold text-base leading-tight mb-1">{tutorial.title}</h3>
          <p className="text-xs opacity-80 mb-3">{tutorial.description}</p>
          <div className="flex items-center justify-between">
            <span className="text-xs bg-white/20 rounded-full px-2 py-0.5">
              {tutorial.steps.length} שלבים
            </span>
            <span className="text-lg">←</span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
