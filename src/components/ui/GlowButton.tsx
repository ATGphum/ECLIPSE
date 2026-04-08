'use client';

import { motion } from 'framer-motion';
import { TRANSITIONS } from '@/lib/motion';
import type { ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'ghost';

interface GlowButtonProps {
  variant?: Variant;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  'aria-label'?: string;
}

const variantStyles: Record<Variant, string> = {
  primary:
    'bg-aurora text-void hover:shadow-[0_0_30px_rgba(125,211,192,0.2)] font-medium',
  secondary:
    'bg-transparent border border-aurora text-aurora hover:bg-aurora/10 font-medium',
  ghost:
    'bg-transparent text-champagne hover:bg-midnight font-normal',
};

export function GlowButton({
  variant = 'primary',
  children,
  className = '',
  onClick,
  disabled,
  type = 'button',
  'aria-label': ariaLabel,
}: GlowButtonProps) {
  return (
    <motion.button
      className={`
        inline-flex items-center justify-center gap-2
        px-5 py-2.5 rounded-[12px]
        text-sm tracking-wide
        transition-all duration-150
        focus-visible:outline-2 focus-visible:outline-aurora focus-visible:outline-offset-2
        focus-visible:shadow-[0_0_12px_rgba(125,211,192,0.25)]
        disabled:opacity-40 disabled:cursor-not-allowed
        ${variantStyles[variant]}
        ${className}
      `}
      whileTap={{ scale: 0.98 }}
      transition={TRANSITIONS.micro}
      onClick={onClick}
      disabled={disabled}
      type={type}
      aria-label={ariaLabel}
    >
      {children}
    </motion.button>
  );
}
