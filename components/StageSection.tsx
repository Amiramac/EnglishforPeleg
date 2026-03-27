'use client';

import { motion } from 'framer-motion';
import { STAGE_CONFIG, TUTORIALS, type Stage } from '@/lib/tutorials';
import TutorialCard from './TutorialCard';

export default function StageSection({ stage }: { stage: Stage }) {
  const config = STAGE_CONFIG[stage];
  const tutorials = TUTORIALS.filter(t => t.stage === stage);

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="mb-8"
    >
      <div className={`bg-gradient-to-l ${config.gradient} rounded-2xl px-4 py-3 mb-4 flex items-center gap-3`}>
        <span className="text-2xl">{config.emoji}</span>
        <div>
          <h2 className="text-white font-bold text-xl">{config.label}</h2>
          <p className="text-white/80 text-sm">{config.description}</p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {tutorials.map((t, i) => <TutorialCard key={t.id} tutorial={t} index={i} />)}
      </div>
    </motion.section>
  );
}
