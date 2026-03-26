'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import type { TopicConfig } from '@/lib/types';

interface HeaderProps {
  topic: TopicConfig;
  backHref?: string;
  title: string;
}

export default function Header({ topic, backHref, title }: HeaderProps) {
  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center gap-3 mb-6"
    >
      <Link
        href={backHref ?? `/topic/${topic.id}`}
        className="text-gray-400 hover:text-gray-700 text-2xl transition-colors leading-none"
      >
        ←
      </Link>
      <div
        className={`w-10 h-10 rounded-xl bg-gradient-to-br ${topic.gradient} flex items-center justify-center text-xl shadow`}
      >
        {topic.emoji}
      </div>
      <h1 className={`text-xl font-bold ${topic.accentColor}`}>{title}</h1>
    </motion.header>
  );
}
