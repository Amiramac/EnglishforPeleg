'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { TUTORIALS } from '@/lib/tutorials';
import GeneratedImage from '@/components/GeneratedImage';

export default function TutorialPage() {
  const { tutorialId } = useParams<{ tutorialId: string }>();
  const tutorial = TUTORIALS.find(t => t.id === tutorialId);
  const [current, setCurrent] = useState(0);

  if (!tutorial) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <p className="text-gray-500 mb-3">הדרכה לא נמצאה</p>
        <Link href="/" className="text-pink-500 font-bold">← חזור לדף הבית</Link>
      </div>
    </div>
  );

  const step = tutorial.steps[current];
  const isFirst = current === 0;
  const isLast = current === tutorial.steps.length - 1;

  return (
    <div className="min-h-screen p-6 max-w-lg mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3 mb-5"
      >
        <Link href="/" className="text-gray-400 text-2xl">→</Link>
        <div className="flex-1 min-w-0">
          <h1 className="text-xl font-black text-gray-800 truncate">
            {tutorial.emoji} {tutorial.title}
          </h1>
          <p className="text-gray-400 text-sm">{tutorial.description}</p>
        </div>
      </motion.div>

      {/* Progress dots */}
      <div className="flex gap-2 justify-center mb-5">
        {tutorial.steps.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-2.5 rounded-full transition-all duration-200 ${
              i === current ? 'bg-pink-500 w-6' : i < current ? 'bg-pink-300 w-2.5' : 'bg-gray-200 w-2.5'
            }`}
          />
        ))}
      </div>

      {/* Step */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 16 }}
          transition={{ duration: 0.25 }}
        >
          <div className="bg-gradient-to-l from-pink-400 to-rose-500 rounded-2xl px-4 py-3 mb-4 text-white">
            <p className="text-xs opacity-75 mb-0.5">שלב {step.number} מתוך {tutorial.steps.length}</p>
            <h2 className="text-xl font-bold">{step.title}</h2>
            <p className="text-sm opacity-90 mt-1">{step.description}</p>
          </div>

          <GeneratedImage
            prompt={step.prompt}
            cacheKey={`${tutorialId}-${step.number}`}
            alt={`${tutorial.title} שלב ${step.number}`}
          />
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <div className="flex gap-3 mt-6">
        <button
          onClick={() => setCurrent(c => c - 1)}
          disabled={isFirst}
          className="flex-1 py-3 rounded-2xl font-bold bg-gray-100 text-gray-700 disabled:opacity-30 active:scale-95 transition-transform"
        >
          הקודם ←
        </button>
        {isLast ? (
          <Link
            href="/"
            className="flex-1 py-3 rounded-2xl font-bold text-center bg-gradient-to-l from-pink-400 to-rose-500 text-white active:scale-95 transition-transform"
          >
            🎉 סיימתי!
          </Link>
        ) : (
          <button
            onClick={() => setCurrent(c => c + 1)}
            className="flex-1 py-3 rounded-2xl font-bold bg-gradient-to-l from-pink-400 to-rose-500 text-white active:scale-95 transition-transform"
          >
            → הבא
          </button>
        )}
      </div>
    </div>
  );
}
