'use client';

import { motion } from 'framer-motion';
import type { DrawingStage, DrawingTutorial } from '@/lib/drawing-data';
import { DRAWING_STAGE_CONFIG } from '@/lib/drawing-data';
import TutorialCard from './TutorialCard';

interface StageSectionProps {
  stage: DrawingStage;
  tutorials: DrawingTutorial[];
}

export default function StageSection({ stage, tutorials }: StageSectionProps) {
  const config = DRAWING_STAGE_CONFIG[stage];

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mb-8"
    >
      <div className={`bg-gradient-to-l ${config.gradient} rounded-2xl px-4 py-3 mb-4 flex items-center gap-3`}>
        <span className="text-2xl">{config.emoji}</span>
        <div>
          <h2 className="text-white font-bold text-xl font-heebo">{config.hebrewLabel}</h2>
          <p className="text-white/80 text-sm font-heebo">{config.description}</p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {tutorials.map((tutorial, i) => (
          <TutorialCard key={tutorial.id} tutorial={tutorial} index={i} />
        ))}
      </div>
    </motion.section>
  );
}
