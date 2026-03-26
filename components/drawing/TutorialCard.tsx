'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import type { DrawingTutorial } from '@/lib/drawing-data';
import { DRAWING_STAGE_CONFIG } from '@/lib/drawing-data';

interface TutorialCardProps {
  tutorial: DrawingTutorial;
  index: number;
}

export default function TutorialCard({ tutorial, index }: TutorialCardProps) {
  const stageConfig = DRAWING_STAGE_CONFIG[tutorial.stage];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08 }}
      whileTap={{ scale: 0.96 }}
    >
      <Link href={`/drawing/${tutorial.id}`}>
        <div className={`bg-gradient-to-br ${stageConfig.gradient} rounded-2xl p-4 shadow-md text-white cursor-pointer`}>
          <div className="text-3xl mb-2">{tutorial.emoji}</div>
          <h3 className="font-bold text-lg font-heebo leading-tight">{tutorial.hebrewTitle}</h3>
          <p className="text-sm opacity-80 mt-1 font-heebo">{tutorial.hebrewDescription}</p>
          <div className="mt-3 flex items-center justify-between">
            <span className="text-xs bg-white/20 rounded-full px-2 py-0.5 font-heebo">
              {tutorial.steps.length} שלבים
            </span>
            <span className="text-white text-lg">←</span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
