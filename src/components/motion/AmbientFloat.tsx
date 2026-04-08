'use client';

import { motion } from 'framer-motion';
import { floatVariants } from '@/lib/motion';
import { useReducedMotion } from '@/contexts/ReducedMotionContext';
import type { ReactNode } from 'react';

interface AmbientFloatProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
}

export function AmbientFloat({ children, className, delay = 0, duration = 8 }: AmbientFloatProps) {
  const { reducedMotion } = useReducedMotion();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      variants={{
        animate: {
          y: [0, -10, 0],
          transition: {
            duration,
            ease: 'easeInOut',
            repeat: Infinity,
            delay,
          },
        },
      }}
      animate="animate"
    >
      {children}
    </motion.div>
  );
}
