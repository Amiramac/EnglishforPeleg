'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface BigButtonProps {
  onClick?: () => void;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'success' | 'danger';
  disabled?: boolean;
  className?: string;
  fullWidth?: boolean;
}

const variants = {
  primary: 'bg-blue-500 hover:bg-blue-600 text-white border-blue-600',
  secondary: 'bg-gray-100 hover:bg-gray-200 text-gray-700 border-gray-300',
  success: 'bg-green-500 hover:bg-green-600 text-white border-green-600',
  danger: 'bg-red-500 hover:bg-red-600 text-white border-red-600',
};

export default function BigButton({
  onClick,
  children,
  variant = 'primary',
  disabled = false,
  className,
  fullWidth = false,
}: BigButtonProps) {
  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      whileTap={disabled ? {} : { scale: 0.95 }}
      whileHover={disabled ? {} : { scale: 1.02 }}
      className={cn(
        'py-4 px-8 rounded-2xl font-bold text-xl border-b-4 transition-colors',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        variants[variant],
        fullWidth && 'w-full',
        className
      )}
    >
      {children}
    </motion.button>
  );
}
