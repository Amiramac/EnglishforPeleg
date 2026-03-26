'use client';

import { motion } from 'framer-motion';
import BigButton from '@/components/ui/BigButton';
import { TOPICS, BONUS_STARS_PERFECT_SESSION, QUESTIONS_PER_SESSION } from '@/lib/constants';
import type { Topic } from '@/lib/types';

interface SessionCompleteProps {
  starsEarned: number;
  topic: Topic;
  onPlayAgain: () => void;
  onHome: () => void;
}

const confettiColors = ['#ff6b6b', '#ffd93d', '#6bcb77', '#4d96ff', '#ff6bef', '#ffb347'];

export default function SessionComplete({
  starsEarned,
  topic,
  onPlayAgain,
  onHome,
}: SessionCompleteProps) {
  const topicConfig = TOPICS.find((t) => t.id === topic)!;
  const isPerfect = starsEarned >= QUESTIONS_PER_SESSION;
  const totalStars = isPerfect ? starsEarned + BONUS_STARS_PERFECT_SESSION : starsEarned;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Confetti */}
      {Array.from({ length: 16 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-4 h-4 rounded-full pointer-events-none"
          style={{ backgroundColor: confettiColors[i % confettiColors.length] }}
          initial={{
            x: '50vw',
            y: '50vh',
            scale: 0,
            opacity: 1,
          }}
          animate={{
            x: `${Math.random() * 100}vw`,
            y: `${Math.random() * 100}vh`,
            scale: [0, 1, 0.5],
            opacity: [1, 1, 0],
          }}
          transition={{
            duration: 1.5,
            delay: i * 0.05,
            ease: 'easeOut',
          }}
        />
      ))}

      {/* Content */}
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
        className="text-center z-10"
      >
        <motion.div
          animate={{ rotate: [0, -10, 10, -10, 10, 0] }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-8xl mb-4"
        >
          {isPerfect ? '🏆' : '🎉'}
        </motion.div>

        <h2 className="text-3xl font-bold text-gray-800 mb-2">
          {isPerfect ? 'מושלם! מדהים פלג!' : 'כל הכבוד פלג!'}
        </h2>

        <p className="text-gray-500 text-lg mb-6">
          {isPerfect ? 'ענית נכון על הכל!' : `ענית נכון על ${starsEarned} שאלות`}
        </p>

        {/* Stars earned */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="bg-yellow-50 border-2 border-yellow-200 rounded-3xl p-6 mb-8 inline-block"
        >
          <div className="flex items-center justify-center gap-2 mb-2">
            {Array.from({ length: Math.min(totalStars, 8) }).map((_, i) => (
              <motion.span
                key={i}
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.1 * i + 0.5, type: 'spring' }}
                className="text-3xl"
              >
                ⭐
              </motion.span>
            ))}
            {totalStars > 8 && (
              <span className="text-yellow-600 font-bold text-xl">+{totalStars - 8}</span>
            )}
          </div>
          <p className="text-yellow-700 font-bold text-xl">
            +{totalStars} כוכבים!
            {isPerfect && (
              <span className="text-sm font-normal block text-yellow-600">
                (כולל {BONUS_STARS_PERFECT_SESSION} בונוס על ציון מושלם!)
              </span>
            )}
          </p>
        </motion.div>

        {/* Topic badge */}
        <div className="mb-8">
          <span
            className={`inline-block px-4 py-2 rounded-full text-white font-bold bg-gradient-to-r ${topicConfig.gradient}`}
          >
            {topicConfig.emoji} {topicConfig.hebrewLabel}
          </span>
        </div>

        {/* Buttons */}
        <div className="flex flex-col gap-3 w-full max-w-xs mx-auto">
          <BigButton onClick={onPlayAgain} variant="success" fullWidth>
            שחק שוב 🔄
          </BigButton>
          <BigButton onClick={onHome} variant="secondary" fullWidth>
            תפריט ראשי 🏠
          </BigButton>
        </div>
      </motion.div>
    </div>
  );
}
