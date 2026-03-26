'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import TopicCard from '@/components/home/TopicCard';
import StarsDisplay from '@/components/home/StarsDisplay';
import { TOPICS } from '@/lib/constants';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-8"
      >
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
          className="text-6xl mb-3"
        >
          ✨
        </motion.div>
        <h1 className="text-4xl font-bold text-gray-800 mb-2">
          אנגלית עם פלג
        </h1>
        <p className="text-gray-500 text-lg">בחר נושא ונתחיל ללמוד!</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="mb-6"
      >
        <StarsDisplay />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="grid grid-cols-2 gap-4 w-full max-w-sm"
      >
        {TOPICS.map((topic, index) => (
          <motion.div
            key={topic.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * index + 0.3 }}
            className={topic.id === 'art' ? 'col-span-2' : ''}
          >
            <TopicCard topic={topic} />
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.5 }}
        className="w-full max-w-sm mt-4"
      >
        <Link href="/drawing">
          <div className="bg-gradient-to-l from-pink-400 to-rose-500 rounded-2xl p-4 shadow-md text-white flex items-center gap-4 cursor-pointer active:scale-95 transition-transform">
            <span className="text-4xl">🎌</span>
            <div>
              <h3 className="font-bold text-xl font-heebo">ציור אנימה</h3>
              <p className="text-sm opacity-80 font-heebo">לומד לצייר נארוטו ופוקימון!</p>
            </div>
            <span className="mr-auto text-2xl">←</span>
          </div>
        </Link>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
        className="mt-6 text-gray-400 text-sm"
      >
        🌍 לומדים אנגלית בטיול!
      </motion.p>
    </div>
  );
}
