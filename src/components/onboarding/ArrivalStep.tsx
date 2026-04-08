'use client';

import { motion } from 'framer-motion';
import { GlowOrb } from '@/components/motion/GlowOrb';
import { EclipseObject } from '@/components/entry/EclipseObject';
import { useReducedMotion } from '@/contexts/ReducedMotionContext';
import { EASE } from '@/lib/motion';

interface ArrivalStepProps {
  universeName: string;
}

export function ArrivalStep({ universeName }: ArrivalStepProps) {
  const { reducedMotion } = useReducedMotion();

  return (
    <div className="fixed inset-0 bg-void flex items-center justify-center overflow-hidden">
      <GlowOrb
        color="rgba(125, 211, 192, 0.1)"
        size={500}
        blur={120}
        className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
      />

      <motion.div
        className="flex flex-col items-center gap-8 z-10"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: reducedMotion ? 0.3 : 1.5,
          ease: EASE.dramatic,
        }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.7, filter: 'blur(20px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{
            duration: reducedMotion ? 0.3 : 2,
            ease: EASE.dramatic,
            delay: reducedMotion ? 0 : 0.3,
          }}
        >
          <EclipseObject size={200} />
        </motion.div>

        <motion.p
          className="font-display text-2xl md:text-3xl font-bold text-silver-mist tracking-[-0.03em] text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reducedMotion ? 0.2 : 0.8,
            ease: EASE.dramatic,
            delay: reducedMotion ? 0 : 1.2,
          }}
        >
          {universeName
            ? `Welcome to ${universeName}`
            : 'Your universe is forming'}
        </motion.p>
      </motion.div>
    </div>
  );
}
