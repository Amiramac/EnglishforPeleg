'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { DRAWING_TUTORIALS } from '@/lib/drawing-data';
import GeneratedImage from '@/components/drawing/GeneratedImage';

export default function TutorialPage() {
  const { tutorialId } = useParams<{ tutorialId: string }>();
  const tutorial = DRAWING_TUTORIALS.find((t) => t.id === tutorialId);
  const [currentStep, setCurrentStep] = useState(0);

  if (!tutorial) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 font-heebo text-lg">הדרכה לא נמצאה</p>
          <Link href="/drawing" className="text-pink-500 font-heebo mt-2 block">חזור</Link>
        </div>
      </div>
    );
  }

  const step = tutorial.steps[currentStep];
  const isFirst = currentStep === 0;
  const isLast = currentStep === tutorial.steps.length - 1;

  return (
    <div className="min-h-screen p-6 max-w-lg mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3 mb-5"
      >
        <Link href="/drawing" className="text-gray-400 text-2xl leading-none">→</Link>
        <div className="flex-1 min-w-0">
          <h1 className="text-xl font-bold text-gray-800 font-heebo truncate">
            {tutorial.emoji} {tutorial.hebrewTitle}
          </h1>
          <p className="text-gray-400 text-sm font-heebo">{tutorial.hebrewDescription}</p>
        </div>
      </motion.div>

      {/* Progress dots */}
      <div className="flex gap-2 justify-center mb-5">
        {tutorial.steps.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentStep(i)}
            className={`h-2.5 rounded-full transition-all duration-200 ${
              i === currentStep
                ? 'bg-pink-500 w-6'
                : i < currentStep
                ? 'bg-pink-300 w-2.5'
                : 'bg-gray-200 w-2.5'
            }`}
          />
        ))}
      </div>

      {/* Step card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          transition={{ duration: 0.3 }}
        >
          {/* Step label */}
          <div className="bg-gradient-to-l from-pink-400 to-rose-500 rounded-2xl px-4 py-3 mb-4 text-white">
            <p className="text-sm opacity-80 font-heebo">שלב {step.stepNumber} מתוך {tutorial.steps.length}</p>
            <h2 className="text-xl font-bold font-heebo">{step.hebrewTitle}</h2>
            <p className="text-sm opacity-90 font-heebo mt-1">{step.hebrewDescription}</p>
          </div>

          {/* Generated image */}
          <GeneratedImage
            prompt={step.imagePrompt}
            cacheKey={`${tutorialId}-step${step.stepNumber}`}
            alt={`${tutorial.hebrewTitle} - שלב ${step.stepNumber}`}
          />
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <div className="flex justify-between gap-4 mt-6">
        <button
          onClick={() => setCurrentStep((s) => s - 1)}
          disabled={isFirst}
          className="flex-1 py-3 rounded-2xl font-bold font-heebo text-base transition-all disabled:opacity-30 disabled:cursor-not-allowed bg-gray-100 text-gray-700 active:scale-95"
        >
          הקודם ←
        </button>

        {isLast ? (
          <Link
            href="/drawing"
            className="flex-1 py-3 rounded-2xl font-bold font-heebo text-base text-center bg-gradient-to-l from-pink-400 to-rose-500 text-white active:scale-95"
          >
            🎉 סיימתי!
          </Link>
        ) : (
          <button
            onClick={() => setCurrentStep((s) => s + 1)}
            className="flex-1 py-3 rounded-2xl font-bold font-heebo text-base bg-gradient-to-l from-pink-400 to-rose-500 text-white active:scale-95 transition-transform"
          >
            → הבא
          </button>
        )}
      </div>
    </div>
  );
}
