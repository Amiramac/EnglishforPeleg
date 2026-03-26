'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import StageSection from '@/components/drawing/StageSection';
import { DRAWING_TUTORIALS, type DrawingStage } from '@/lib/drawing-data';

const STAGES: DrawingStage[] = ['faces', 'fullbody', 'advanced'];

export default function DrawingPage() {
  return (
    <div className="min-h-screen p-6">
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex items-center gap-3 mb-6"
      >
        <Link href="/" className="text-gray-400 text-2xl leading-none">→</Link>
        <div>
          <h1 className="text-3xl font-bold text-gray-800 font-heebo">ציור אנימה 🎌</h1>
          <p className="text-gray-500 text-sm font-heebo">בחר הדרכה וצייר על נייר!</p>
        </div>
      </motion.div>

      {STAGES.map((stage) => {
        const tutorials = DRAWING_TUTORIALS.filter((t) => t.stage === stage);
        return (
          <StageSection key={stage} stage={stage} tutorials={tutorials} />
        );
      })}
    </div>
  );
}
