'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GlowButton } from '@/components/ui/GlowButton';
import { GlowOrb } from '@/components/motion/GlowOrb';
import {
  type TimerSnapshot,
  tick,
  start,
  pause,
  formatTime,
  progressPercent,
  createSnapshot,
} from '@/lib/use-timer';
import { EASE } from '@/lib/motion';

interface ActiveSessionProps {
  durationMinutes: number;
  intention: string;
  onComplete: (elapsedSeconds: number) => void;
  onAbandon: () => void;
}

export function ActiveSession({ durationMinutes, intention, onComplete, onAbandon }: ActiveSessionProps) {
  const totalSeconds = durationMinutes * 60;
  const [timer, setTimer] = useState<TimerSnapshot>(() =>
    start(createSnapshot(totalSeconds, 0, 'idle')),
  );
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const clearTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (timer.state === 'running') {
      intervalRef.current = setInterval(() => {
        setTimer((prev) => {
          const next = tick(prev);
          if (next.state === 'completed') {
            clearTimer();
          }
          return next;
        });
      }, 1000);
    } else {
      clearTimer();
    }

    return clearTimer;
  }, [timer.state, clearTimer]);

  useEffect(() => {
    if (timer.state === 'completed') {
      onComplete(timer.elapsedSeconds);
    }
  }, [timer.state, timer.elapsedSeconds, onComplete]);

  const handlePauseResume = () => {
    setTimer((prev) =>
      prev.state === 'running' ? pause(prev) : start(prev),
    );
  };

  const progress = progressPercent(timer);
  const circumference = 2 * Math.PI * 120;
  const dashOffset = circumference - (progress / 100) * circumference;

  return (
    <div className="relative min-h-[80vh] flex flex-col items-center justify-center overflow-hidden">
      {/* Ambient overlay — contracts the world */}
      <motion.div
        className="fixed inset-0 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, ease: EASE.smooth }}
      >
        <GlowOrb
          color="rgba(125, 211, 192, 0.04)"
          size={600}
          blur={150}
          className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        />
      </motion.div>

      <motion.div
        className="relative z-10 flex flex-col items-center gap-8"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: EASE.dramatic }}
      >
        {/* Timer ring */}
        <div className="relative w-64 h-64 flex items-center justify-center">
          <svg className="absolute inset-0 -rotate-90" viewBox="0 0 260 260">
            {/* Track */}
            <circle
              cx="130" cy="130" r="120"
              fill="none" stroke="rgba(26, 26, 46, 0.6)" strokeWidth="2"
            />
            {/* Progress */}
            <motion.circle
              cx="130" cy="130" r="120"
              fill="none"
              stroke="rgba(125, 211, 192, 0.6)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              transition={{ duration: 0.5, ease: 'linear' }}
            />
          </svg>

          {/* Time display */}
          <div className="text-center">
            <p className="font-mono text-5xl font-light text-silver-mist tracking-wider">
              {formatTime(timer.remainingSeconds)}
            </p>
            <AnimatePresence>
              {timer.state === 'paused' && (
                <motion.p
                  className="text-xs text-champagne/50 mt-2 tracking-wide"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  paused
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Intention */}
        {intention && (
          <p className="text-champagne/40 text-sm text-center max-w-xs italic">
            {intention}
          </p>
        )}

        {/* Controls */}
        <div className="flex gap-4">
          <GlowButton variant="secondary" onClick={handlePauseResume}>
            {timer.state === 'running' ? 'Pause' : 'Resume'}
          </GlowButton>
          <GlowButton variant="ghost" onClick={onAbandon}>
            End
          </GlowButton>
        </div>
      </motion.div>
    </div>
  );
}
