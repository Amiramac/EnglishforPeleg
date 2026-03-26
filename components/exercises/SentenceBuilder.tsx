'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  horizontalListSortingStrategy,
  arrayMove,
} from '@dnd-kit/sortable';
import type { SentenceBuilderQuestion, Topic } from '@/lib/types';
import { TOPICS } from '@/lib/constants';
import { speakText, playCorrectSound, playWrongSound, shuffleArray } from '@/lib/utils';
import WordToken from './WordToken';
import CorrectAnimation from '@/components/feedback/CorrectAnimation';
import WrongAnimation from '@/components/feedback/WrongAnimation';
import BigButton from '@/components/ui/BigButton';

interface SentenceBuilderProps {
  questions: SentenceBuilderQuestion[];
  topic: Topic;
  onComplete: (starsEarned: number) => void;
}

type AnswerState = 'building' | 'correct' | 'wrong';

export default function SentenceBuilder({ questions, topic, onComplete }: SentenceBuilderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answerState, setAnswerState] = useState<AnswerState>('building');
  const [answer, setAnswer] = useState<string[]>([]);
  const [bank, setBank] = useState<string[]>([]);
  const [stars, setStars] = useState(0);
  const topicConfig = TOPICS.find((t) => t.id === topic)!;
  const question = questions[currentIndex];

  useEffect(() => {
    setAnswer([]);
    setBank(shuffleArray([...question.scrambledWords]));
    setAnswerState('building');
    speakText(question.hebrewHint, 'hebrew');
  }, [currentIndex]);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 100, tolerance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  // Tap-to-place: bank → answer
  function handleBankTap(word: string) {
    if (answerState !== 'building') return;
    setBank((b) => b.filter((w, i) => i !== b.indexOf(word) || b.indexOf(word) === -1 ? true : (b.splice(b.indexOf(word), 1), false)));
    setAnswer((a) => [...a, word]);
    setBank((b) => {
      const idx = b.indexOf(word);
      if (idx === -1) return b;
      return b.filter((_, i) => i !== idx);
    });
  }

  // Tap-to-remove: answer → bank
  function handleAnswerTap(word: string, idx: number) {
    if (answerState !== 'building') return;
    const newAnswer = answer.filter((_, i) => i !== idx);
    setAnswer(newAnswer);
    setBank((b) => [...b, word]);
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    // Both in answer zone
    const activeInAnswer = answer.includes(String(active.id));
    const overInAnswer = answer.includes(String(over.id));

    if (activeInAnswer && overInAnswer) {
      const oldIdx = answer.indexOf(String(active.id));
      const newIdx = answer.indexOf(String(over.id));
      setAnswer(arrayMove(answer, oldIdx, newIdx));
    }
  }

  function checkAnswer() {
    const isCorrect = answer.join(' ') === question.correctOrder.join(' ');
    if (isCorrect) {
      playCorrectSound();
      setAnswerState('correct');
      setStars((s) => s + 1);
      speakText(question.correctOrder.join(' '), 'english');
    } else {
      playWrongSound();
      setAnswerState('wrong');
    }

    setTimeout(() => {
      if (currentIndex < questions.length - 1) {
        setCurrentIndex((i) => i + 1);
      } else {
        const finalStars = isCorrect ? stars + 1 : stars;
        onComplete(finalStars);
      }
    }, 2000);
  }

  function handleBankWordClick(word: string) {
    if (answerState !== 'building') return;
    const idx = bank.indexOf(word);
    if (idx === -1) return;
    setBank((b) => b.filter((_, i) => i !== idx));
    setAnswer((a) => [...a, word]);
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Hebrew hint */}
      <motion.div
        key={currentIndex}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-3xl p-4 shadow-md border-2 border-gray-100 text-center"
      >
        <p className="text-gray-400 text-sm mb-2">סדר את המילים למשפט:</p>
        <div className="flex items-center justify-center gap-2">
          <button
            onClick={() => speakText(question.hebrewHint, 'hebrew')}
            className="text-xl hover:scale-110 transition-transform"
          >
            🔊
          </button>
          <p className="text-gray-700 text-lg font-bold">{question.hebrewHint}</p>
        </div>
      </motion.div>

      {/* Answer zone */}
      <div className="bg-blue-50 border-2 border-dashed border-blue-300 rounded-2xl p-4 min-h-[72px]">
        <p className="text-blue-400 text-xs mb-2 text-center">
          {answer.length === 0 ? 'לחץ על המילים למטה' : ''}
        </p>
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={answer} strategy={horizontalListSortingStrategy}>
            <div className="flex flex-wrap gap-2 min-h-[40px]">
              {answer.map((word, idx) => (
                <div key={`answer-${idx}`} onClick={() => handleAnswerTap(word, idx)}>
                  <WordToken
                    id={word}
                    word={word}
                    topicConfig={topicConfig}
                    isInAnswer
                    disabled={answerState !== 'building'}
                  />
                </div>
              ))}
            </div>
          </SortableContext>
        </DndContext>
      </div>

      {/* Feedback */}
      <AnimatePresence>
        {answerState === 'correct' && <CorrectAnimation />}
        {answerState === 'wrong' && (
          <WrongAnimation correctAnswer={question.correctOrder.join(' ')} />
        )}
      </AnimatePresence>

      {/* Word bank */}
      <div className="bg-gray-50 rounded-2xl p-4">
        <p className="text-gray-400 text-xs mb-3 text-center">מאגר מילים</p>
        <div className="flex flex-wrap gap-2 justify-center">
          {bank.map((word, idx) => (
            <div key={`bank-${idx}`} onClick={() => handleBankWordClick(word)}>
              <WordToken
                id={`bank-${word}-${idx}`}
                word={word}
                topicConfig={topicConfig}
                disabled={answerState !== 'building'}
              />
            </div>
          ))}
          {bank.length === 0 && answer.length > 0 && (
            <p className="text-gray-300 text-sm">כל המילים נבחרו!</p>
          )}
        </div>
      </div>

      {/* Check button */}
      {answerState === 'building' && (
        <BigButton
          onClick={checkAnswer}
          variant="primary"
          fullWidth
          disabled={answer.length !== question.correctOrder.length}
          className={`bg-gradient-to-r ${topicConfig.gradient} border-0 text-white`}
        >
          בדוק תשובה ✓
        </BigButton>
      )}
    </div>
  );
}
