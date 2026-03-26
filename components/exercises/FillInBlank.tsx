'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { FillInBlankQuestion, Topic } from '@/lib/types';
import { TOPICS } from '@/lib/constants';
import { speakText, playCorrectSound, playWrongSound } from '@/lib/utils';
import CorrectAnimation from '@/components/feedback/CorrectAnimation';
import WrongAnimation from '@/components/feedback/WrongAnimation';

interface FillInBlankProps {
  questions: FillInBlankQuestion[];
  topic: Topic;
  onComplete: (starsEarned: number) => void;
}

type AnswerState = 'unanswered' | 'correct' | 'wrong';

export default function FillInBlank({ questions, topic, onComplete }: FillInBlankProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answerState, setAnswerState] = useState<AnswerState>('unanswered');
  const [chosenOption, setChosenOption] = useState<string | null>(null);
  const [stars, setStars] = useState(0);
  const topicConfig = TOPICS.find((t) => t.id === topic)!;
  const question = questions[currentIndex];

  useEffect(() => {
    // Auto-read hint in Hebrew when question loads
    speakText(question.hebrewHint, 'hebrew');
  }, [currentIndex]);

  function handleAnswer(option: string) {
    if (answerState !== 'unanswered') return;
    setChosenOption(option);

    if (option === question.blank) {
      playCorrectSound();
      setAnswerState('correct');
      setStars((s) => s + 1);
    } else {
      playWrongSound();
      setAnswerState('wrong');
    }

    setTimeout(() => {
      if (currentIndex < questions.length - 1) {
        setCurrentIndex((i) => i + 1);
        setAnswerState('unanswered');
        setChosenOption(null);
      } else {
        const finalStars = option === question.blank ? stars + 1 : stars;
        onComplete(finalStars);
      }
    }, 1800);
  }

  function getOptionStyle(option: string) {
    if (answerState === 'unanswered') {
      return `bg-white border-2 ${topicConfig.border} text-gray-800 hover:${topicConfig.bgLight}`;
    }
    if (option === question.blank) return 'bg-green-500 border-2 border-green-600 text-white';
    if (option === chosenOption) return 'bg-red-500 border-2 border-red-600 text-white';
    return 'bg-gray-100 border-2 border-gray-200 text-gray-400';
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Sentence with blank */}
      <motion.div
        key={currentIndex}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-3xl p-6 shadow-md border-2 border-gray-100"
      >
        <div className="flex items-start gap-2 mb-4">
          <button
            onClick={() => speakText(question.sentence.replace('___', question.blank), 'english')}
            className="text-2xl hover:scale-110 transition-transform mt-1"
            title="Listen"
          >
            🔊
          </button>
          <p className="text-gray-800 text-2xl font-bold ltr leading-relaxed font-nunito">
            {question.sentence.split('___').map((part, i, arr) => (
              <span key={i}>
                {part}
                {i < arr.length - 1 && (
                  <span
                    className={`inline-block min-w-[80px] border-b-4 mx-2 rounded ${
                      answerState === 'unanswered'
                        ? `border-${topic}-500 ${topicConfig.accentColor}`
                        : answerState === 'correct'
                        ? 'border-green-500 text-green-600'
                        : 'border-red-500 text-red-500'
                    } text-center`}
                  >
                    {answerState !== 'unanswered' ? question.blank : '  '}
                  </span>
                )}
              </span>
            ))}
          </p>
        </div>
        <p className="text-gray-400 text-sm">{question.hebrewHint}</p>
      </motion.div>

      {/* Feedback */}
      <AnimatePresence>
        {answerState === 'correct' && <CorrectAnimation />}
        {answerState === 'wrong' && <WrongAnimation correctAnswer={question.blank} />}
      </AnimatePresence>

      {/* Options */}
      <div className="grid grid-cols-2 gap-3">
        {question.options.map((option) => (
          <motion.button
            key={option}
            onClick={() => handleAnswer(option)}
            disabled={answerState !== 'unanswered'}
            whileTap={answerState === 'unanswered' ? { scale: 0.95 } : {}}
            className={`
              py-4 px-4 rounded-2xl font-bold text-lg transition-all
              font-nunito ltr cursor-pointer
              disabled:cursor-not-allowed
              ${getOptionStyle(option)}
            `}
          >
            {option}
          </motion.button>
        ))}
      </div>
    </div>
  );
}
