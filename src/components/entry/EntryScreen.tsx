'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { EclipseObject } from './EclipseObject';
import { GlowButton } from '@/components/ui/GlowButton';
import { GlowOrb } from '@/components/motion/GlowOrb';
import { useReducedMotion } from '@/contexts/ReducedMotionContext';
import { EASE } from '@/lib/motion';

export function EntryScreen() {
  const router = useRouter();
  const { reducedMotion } = useReducedMotion();
  const [exiting, setExiting] = useState(false);

  const handleEnter = () => {
    setExiting(true);
    setTimeout(() => {
      router.push('/onboarding');
    }, 800);
  };

  return (
    <div className="fixed inset-0 bg-void flex items-center justify-center overflow-hidden">
      {/* Atmospheric orbs */}
      <GlowOrb
        color="rgba(125, 211, 192, 0.08)"
        size={400}
        blur={100}
        className="top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2"
        delay={0}
      />
      <GlowOrb
        color="rgba(139, 92, 246, 0.06)"
        size={350}
        blur={90}
        className="bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2"
        delay={2}
      />

      <AnimatePresence>
        {!exiting && (
          <motion.div
            className="flex flex-col items-center gap-12 z-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, filter: 'blur(12px)', scale: 1.05 }}
            transition={{ duration: 0.8, ease: EASE.dramatic }}
          >
            {/* Eclipse object — delays its entrance */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, filter: 'blur(20px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              transition={{
                duration: reducedMotion ? 0.3 : 1.5,
                ease: EASE.dramatic,
                delay: reducedMotion ? 0 : 0.3,
              }}
            >
              <EclipseObject size={280} />
            </motion.div>

            {/* Title */}
            <motion.h1
              className="font-display text-5xl md:text-6xl font-bold text-silver-mist tracking-[-0.04em] select-none"
              initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{
                duration: reducedMotion ? 0.2 : 0.8,
                ease: EASE.dramatic,
                delay: reducedMotion ? 0 : 1.0,
              }}
            >
              ECLIPSE
            </motion.h1>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reducedMotion ? 0.2 : 0.6,
                ease: EASE.dramatic,
                delay: reducedMotion ? 0 : 1.6,
              }}
            >
              <GlowButton onClick={handleEnter} className="text-base px-8 py-3">
                Enter
              </GlowButton>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
