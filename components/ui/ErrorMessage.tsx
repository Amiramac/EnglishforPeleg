'use client';

import { motion } from 'framer-motion';
import BigButton from './BigButton';

interface ErrorMessageProps {
  onRetry?: () => void;
  message?: string;
}

export default function ErrorMessage({
  onRetry,
  message = 'אופס! משהו השתבש. נסה שוב 🙈',
}: ErrorMessageProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 p-6 text-center">
      <motion.div
        animate={{ rotate: [0, -10, 10, 0] }}
        transition={{ duration: 0.5, repeat: 3 }}
        className="text-7xl"
      >
        😅
      </motion.div>
      <p className="text-gray-600 text-xl font-medium">{message}</p>
      {onRetry && (
        <BigButton onClick={onRetry} variant="primary">
          נסה שוב
        </BigButton>
      )}
    </div>
  );
}
