'use client';

import { motion } from 'framer-motion';
import StageSection from '@/components/StageSection';

export default function Home() {
  return (
    <div className="min-h-screen p-6 max-w-lg mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="text-center mb-8"
      >
        <motion.div
          animate={{ rotate: [0, -10, 10, -10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 4 }}
          className="text-6xl mb-3"
        >
          🎌
        </motion.div>
        <h1 className="text-3xl font-black text-gray-800 mb-1">ציור אנימה עם פלג</h1>
        <p className="text-gray-500">בחר הדרכה וצייר על נייר!</p>
      </motion.div>

      <StageSection stage="faces" />
      <StageSection stage="fullbody" />
      <StageSection stage="advanced" />
    </div>
  );
}
