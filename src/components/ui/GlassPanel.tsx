'use client';

import { motion } from 'framer-motion';
import { glowHover } from '@/lib/motion';
import type { ReactNode } from 'react';

interface GlassPanelProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  as?: 'div' | 'section' | 'article';
  onClick?: () => void;
}

export function GlassPanel({
  children,
  className = '',
  hover = false,
  as: Tag = 'div',
  onClick,
}: GlassPanelProps) {
  const baseClasses =
    'bg-obsidian border border-midnight rounded-[16px] transition-colors duration-150';

  if (hover) {
    return (
      <motion.div
        className={`${baseClasses} cursor-pointer ${className}`}
        {...glowHover}
        whileTap={{ scale: 0.98 }}
        onClick={onClick}
        role={onClick ? 'button' : undefined}
        tabIndex={onClick ? 0 : undefined}
        onKeyDown={onClick ? (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick(); } } : undefined}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <Tag className={`${baseClasses} ${className}`} onClick={onClick}>
      {children}
    </Tag>
  );
}
