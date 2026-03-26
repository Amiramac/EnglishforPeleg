'use client';

import { motion } from 'framer-motion';

interface StarBadgeProps {
  count?: number;
  size?: 'sm' | 'md' | 'lg';
  animate?: boolean;
}

const sizes = { sm: 'text-2xl', md: 'text-4xl', lg: 'text-6xl' };

export default function StarBadge({ count, size = 'md', animate = false }: StarBadgeProps) {
  return (
    <div className="flex items-center gap-1">
      <motion.span
        className={sizes[size]}
        initial={animate ? { scale: 0, rotate: -180 } : {}}
        animate={animate ? { scale: 1, rotate: 0 } : {}}
        transition={animate ? { type: 'spring', stiffness: 300, damping: 15 } : {}}
      >
        ⭐
      </motion.span>
      {count !== undefined && (
        <span className={`font-bold text-yellow-600 ${size === 'lg' ? 'text-3xl' : 'text-xl'}`}>
          {count > 0 ? `+${count}` : count}
        </span>
      )}
    </div>
  );
}
