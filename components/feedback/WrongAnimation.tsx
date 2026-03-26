'use client';

import { motion } from 'framer-motion';

interface WrongAnimationProps {
  correctAnswer: string;
  message?: string;
}

export default function WrongAnimation({
  correctAnswer,
  message = 'לא נכון, אבל זה בסדר!',
}: WrongAnimationProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center gap-3 py-4"
    >
      <motion.div
        animate={{ x: [-10, 10, -10, 10, 0] }}
        transition={{ duration: 0.4 }}
        className="text-6xl"
      >
        ❌
      </motion.div>
      <p className="text-red-500 font-bold text-xl">{message}</p>
      <div className="bg-green-50 border-2 border-green-300 rounded-2xl px-6 py-3 text-center">
        <p className="text-gray-500 text-sm mb-1">התשובה הנכונה:</p>
        <p className="text-green-700 font-bold text-xl ltr">{correctAnswer}</p>
      </div>
    </motion.div>
  );
}
