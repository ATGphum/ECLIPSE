'use client';

import { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SessionSetup } from './SessionSetup';
import { ActiveSession } from './ActiveSession';
import { SessionComplete } from './SessionComplete';
import { SessionHistory } from './SessionHistory';
import { sessions as sessionStore } from '@/lib/storage';
import type { FocusSession } from '@/lib/types';
import { PageTransition } from '@/components/motion/PageTransition';
import { EASE } from '@/lib/motion';

type Phase = 'setup' | 'active' | 'complete';

export function FocusChamber() {
  const [phase, setPhase] = useState<Phase>('setup');
  const [durationMinutes, setDurationMinutes] = useState(25);
  const [intention, setIntention] = useState('');
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);
  const [history, setHistory] = useState<FocusSession[]>([]);

  useEffect(() => {
    setHistory(sessionStore.getAll());
  }, []);

  const handleStart = (duration: number, intent: string) => {
    setDurationMinutes(duration);
    setIntention(intent);

    const session = sessionStore.create({
      intention: intent,
      durationMinutes: duration,
      actualDurationSeconds: 0,
      status: 'active',
      startedAt: new Date().toISOString(),
      endedAt: null,
      notes: '',
      createdAt: new Date().toISOString(),
    });
    setActiveSessionId(session.id);
    setPhase('active');
  };

  const handleComplete = useCallback((elapsed: number) => {
    setElapsedSeconds(elapsed);
    if (activeSessionId) {
      sessionStore.update(activeSessionId, {
        status: 'completed',
        actualDurationSeconds: elapsed,
        endedAt: new Date().toISOString(),
      });
    }
    setPhase('complete');
  }, [activeSessionId]);

  const handleAbandon = () => {
    if (activeSessionId) {
      sessionStore.update(activeSessionId, {
        status: 'abandoned',
        endedAt: new Date().toISOString(),
      });
    }
    resetToSetup();
  };

  const handleSave = (notes: string) => {
    if (activeSessionId) {
      sessionStore.update(activeSessionId, { notes });
    }
    resetToSetup();
  };

  const resetToSetup = () => {
    setPhase('setup');
    setActiveSessionId(null);
    setHistory(sessionStore.getAll());
  };

  return (
    <PageTransition className="min-h-[80vh] px-6 py-12">
      <AnimatePresence mode="wait">
        <motion.div
          key={phase}
          initial={{ opacity: 0, filter: 'blur(6px)' }}
          animate={{ opacity: 1, filter: 'blur(0px)' }}
          exit={{ opacity: 0, filter: 'blur(6px)' }}
          transition={{ duration: 0.4, ease: EASE.dramatic }}
        >
          {phase === 'setup' && (
            <div className="flex flex-col gap-12">
              <SessionSetup onStart={handleStart} />
              <SessionHistory sessions={history} />
            </div>
          )}
          {phase === 'active' && (
            <ActiveSession
              durationMinutes={durationMinutes}
              intention={intention}
              onComplete={handleComplete}
              onAbandon={handleAbandon}
            />
          )}
          {phase === 'complete' && (
            <SessionComplete
              elapsedSeconds={elapsedSeconds}
              intention={intention}
              onSave={handleSave}
              onDiscard={() => resetToSetup()}
            />
          )}
        </motion.div>
      </AnimatePresence>
    </PageTransition>
  );
}
