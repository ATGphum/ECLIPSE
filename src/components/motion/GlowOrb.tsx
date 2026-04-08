'use client';

import { motion } from 'framer-motion';
import { useReducedMotion } from '@/contexts/ReducedMotionContext';

interface GlowOrbProps {
  color?: string;
  size?: number;
  className?: string;
  blur?: number;
  delay?: number;
}

export function GlowOrb({
  color = 'rgba(125, 211, 192, 0.15)',
  size = 200,
  className = '',
  blur = 80,
  delay = 0,
}: GlowOrbProps) {
  const { reducedMotion } = useReducedMotion();

  const style = {
    width: size,
    height: size,
    background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
    filter: `blur(${blur}px)`,
  };

  if (reducedMotion) {
    return (
      <div
        className={`absolute rounded-full pointer-events-none ${className}`}
        style={{ ...style, opacity: 0.6 }}
      />
    );
  }

  return (
    <motion.div
      className={`absolute rounded-full pointer-events-none ${className}`}
      style={style}
      animate={{
        opacity: [0.3, 0.7, 0.3],
        scale: [1, 1.1, 1],
      }}
      transition={{
        duration: 6,
        ease: 'easeInOut',
        repeat: Infinity,
        delay,
      }}
    />
  );
}
