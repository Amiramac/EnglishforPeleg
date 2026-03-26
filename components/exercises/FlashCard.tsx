'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { VocabWord, Topic } from '@/lib/types';
import { TOPICS } from '@/lib/constants';
import { speakText } from '@/lib/utils';
import BigButton from '@/components/ui/BigButton';
import StarBadge from '@/components/ui/StarBadge';

interface FlashCardProps {
  words: VocabWord[];
  topic: Topic;
  onComplete: (starsEarned: number) => void;
}

export default function FlashCard({ words, topic, onComplete }: FlashCardProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const topicConfig = TOPICS.find((t) => t.id === topic)!;
  const word = words[currentIndex];

  async function handleSpeak(text: string, language: 'english' | 'hebrew') {
    setIsSpeaking(true);
    await speakText(text, language);
    setIsSpeaking(false);
  }

  function handleNext() {
    if (currentIndex < words.length - 1) {
      setIsFlipped(false);
      setTimeout(() => setCurrentIndex((i) => i + 1), 200);
    } else {
      onComplete(words.length); // 1 star per card
    }
  }

  return (
    <div className="flex flex-col items-center gap-6">
      {/* Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          className="w-full max-w-sm"
        >
          <div className="flip-card w-full h-64">
            <div className={`flip-card-inner ${isFlipped ? 'flipped' : ''}`}>
              {/* Front - Hebrew */}
              <div
                className={`flip-card-front rounded-3xl p-6 flex flex-col items-center justify-center gap-3 cursor-pointer shadow-xl bg-gradient-to-br ${topicConfig.gradient}`}
                onClick={() => setIsFlipped(true)}
              >
                <span className="text-7xl">{word.emoji}</span>
                <span className="text-white text-3xl font-bold">{word.hebrew}</span>
                <span className="text-white opacity-75 text-sm">לחץ לגלות באנגלית</span>
              </div>

              {/* Back - English */}
              <div
                className="flip-card-back rounded-3xl p-6 flex flex-col items-center justify-center gap-3 bg-white shadow-xl border-4 border-gray-100"
                style={{ direction: 'ltr' }}
              >
                <span className="text-7xl">{word.emoji}</span>
                <div className="flex items-center gap-2">
                  <span className="text-gray-800 text-3xl font-bold font-nunito">
                    {word.english}
                  </span>
                  <button
                    onClick={() => handleSpeak(word.english, 'english')}
                    disabled={isSpeaking}
                    className={`text-2xl transition-opacity ${isSpeaking ? 'opacity-50' : 'hover:scale-110'}`}
                    title="Listen"
                  >
                    🔊
                  </button>
                </div>
                <p className="text-gray-400 text-sm font-nunito text-center italic ltr">
                  &ldquo;{word.example}&rdquo;
                </p>
                <button
                  onClick={() => handleSpeak(word.example, 'english')}
                  className="text-xs text-blue-400 hover:text-blue-600 font-nunito"
                  disabled={isSpeaking}
                >
                  🔊 hear example
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Stars earned preview */}
      <div className="flex items-center gap-2 text-gray-400">
        <StarBadge size="sm" />
        <span className="text-sm">
          {currentIndex + 1} / {words.length} מילים
        </span>
      </div>

      {/* Action buttons */}
      <div className="flex gap-3 w-full max-w-sm">
        {!isFlipped ? (
          <BigButton
            onClick={() => setIsFlipped(true)}
            variant="primary"
            fullWidth
            className={`bg-gradient-to-r ${topicConfig.gradient} border-0 text-white`}
          >
            הפוך 🃏
          </BigButton>
        ) : (
          <BigButton onClick={handleNext} variant="success" fullWidth>
            {currentIndex < words.length - 1 ? 'הבא ➡️' : 'סיום! 🎉'}
          </BigButton>
        )}
      </div>
    </div>
  );
}
