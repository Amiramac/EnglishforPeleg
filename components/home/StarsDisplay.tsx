'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { loadProgress } from '@/lib/progress';

export default function StarsDisplay() {
  const [stars, setStars] = useState(0);

  useEffect(() => {
    setStars(loadProgress().totalStars);
  }, []);

  if (stars === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex items-center gap-2 bg-yellow-100 border-2 border-yellow-300 rounded-full px-4 py-2"
    >
      <motion.span
        animate={{ rotate: [0, 20, -20, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2 }}
        className="text-2xl"
      >
        ⭐
      </motion.span>
      <span className="text-yellow-700 font-bold text-lg">{stars} כוכבים</span>
    </motion.div>
  );
}
