'use client';

import { motion } from 'framer-motion';
import { useReducedMotion } from '@/contexts/ReducedMotionContext';

export function CelestialCore() {
  const { reducedMotion } = useReducedMotion();

  return (
    <div className="relative w-24 h-24">
      {/* Outer glow */}
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(125, 211, 192, 0.15) 0%, transparent 70%)',
          filter: 'blur(20px)',
          scale: 2.5,
        }}
        animate={reducedMotion ? undefined : { opacity: [0.4, 0.7, 0.4] }}
        transition={reducedMotion ? undefined : { duration: 4, ease: 'easeInOut', repeat: Infinity }}
      />

      {/* Core sphere */}
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background: 'radial-gradient(circle at 40% 35%, #1A1A2E 0%, #0A0A0F 70%)',
          boxShadow: '0 0 40px rgba(0,0,0,0.6), 0 0 80px rgba(125, 211, 192, 0.05)',
        }}
      />

      {/* Edge highlight */}
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background: 'conic-gradient(from 200deg, transparent 0deg, rgba(232, 232, 237, 0.12) 30deg, transparent 90deg, transparent 360deg)',
        }}
      />
    </div>
  );
}
