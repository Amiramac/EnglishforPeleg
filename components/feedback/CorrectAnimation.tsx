'use client';

import { motion } from 'framer-motion';

interface CorrectAnimationProps {
  message?: string;
}

export default function CorrectAnimation({ message = 'כל הכבוד! 🎉' }: CorrectAnimationProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.5 }}
      className="flex flex-col items-center gap-3 py-4"
    >
      <motion.div
        animate={{ rotate: [0, -10, 10, -10, 10, 0], scale: [1, 1.2, 1] }}
        transition={{ duration: 0.6 }}
        className="text-6xl"
      >
        ✅
      </motion.div>
      <motion.p
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-green-600 font-bold text-2xl"
      >
        {message}
      </motion.p>
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.3, type: 'spring', stiffness: 300 }}
        className="text-4xl"
      >
        ⭐
      </motion.div>
    </motion.div>
  );
}
