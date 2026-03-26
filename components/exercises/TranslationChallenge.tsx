'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { TranslationQuestion, Topic } from '@/lib/types';
import { TOPICS } from '@/lib/constants';
import { speakText, playCorrectSound, playWrongSound } from '@/lib/utils';
import CorrectAnimation from '@/components/feedback/CorrectAnimation';
import WrongAnimation from '@/components/feedback/WrongAnimation';

interface TranslationChallengeProps {
  questions: TranslationQuestion[];
  topic: Topic;
  onComplete: (starsEarned: number) => void;
}

type AnswerState = 'unanswered' | 'correct' | 'wrong';

export default function TranslationChallenge({
  questions,
  topic,
  onComplete,
}: TranslationChallengeProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answerState, setAnswerState] = useState<AnswerState>('unanswered');
  const [chosenOption, setChosenOption] = useState<string | null>(null);
  const [stars, setStars] = useState(0);
  const topicConfig = TOPICS.find((t) => t.id === topic)!;
  const question = questions[currentIndex];

  useEffect(() => {
    speakText(question.hebrewSentence, 'hebrew');
  }, [currentIndex]);

  function handleAnswer(option: string) {
    if (answerState !== 'unanswered') return;
    setChosenOption(option);

    const isCorrect = option === question.correctEnglish;
    if (isCorrect) {
      playCorrectSound();
      setAnswerState('correct');
      setStars((s) => s + 1);
      speakText(question.correctEnglish, 'english');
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
        const finalStars = isCorrect ? stars + 1 : stars;
        onComplete(finalStars);
      }
    }, 1800);
  }

  function getOptionStyle(option: string) {
    if (answerState === 'unanswered') {
      return `bg-white border-2 ${topicConfig.border} text-gray-800`;
    }
    if (option === question.correctEnglish) return 'bg-green-500 border-2 border-green-600 text-white';
    if (option === chosenOption) return 'bg-red-500 border-2 border-red-600 text-white';
    return 'bg-gray-100 border-2 border-gray-200 text-gray-400';
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Hebrew sentence card */}
      <motion.div
        key={currentIndex}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-3xl p-6 shadow-md border-2 border-gray-100 text-center"
      >
        <p className="text-gray-400 text-sm mb-3">תרגם לאנגלית:</p>
        <div className="flex items-center justify-center gap-3">
          <button
            onClick={() => speakText(question.hebrewSentence, 'hebrew')}
            className="text-2xl hover:scale-110 transition-transform"
            title="שמע בעברית"
          >
            🔊
          </button>
          <p className="text-gray-800 text-2xl font-bold">{question.hebrewSentence}</p>
        </div>
      </motion.div>

      {/* Feedback */}
      <AnimatePresence>
        {answerState === 'correct' && <CorrectAnimation />}
        {answerState === 'wrong' && (
          <WrongAnimation correctAnswer={question.correctEnglish} />
        )}
      </AnimatePresence>

      {/* Options */}
      <div className="flex flex-col gap-3">
        {question.options.map((option, i) => (
          <motion.button
            key={i}
            onClick={() => handleAnswer(option)}
            disabled={answerState !== 'unanswered'}
            whileTap={answerState === 'unanswered' ? { scale: 0.98 } : {}}
            className={`
              py-4 px-5 rounded-2xl font-bold text-base transition-all
              font-nunito ltr text-left cursor-pointer
              disabled:cursor-not-allowed
              ${getOptionStyle(option)}
            `}
          >
            <span className="flex items-center gap-2">
              <span className={`text-xs font-bold px-2 py-1 rounded-full ${topicConfig.bgLight} ${topicConfig.accentColor}`}>
                {String.fromCharCode(65 + i)}
              </span>
              {option}
            </span>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
