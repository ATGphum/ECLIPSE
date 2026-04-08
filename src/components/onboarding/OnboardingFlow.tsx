'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { v4 as uuid } from 'uuid';
import { ArchetypeStep } from './ArchetypeStep';
import { OrbitStep } from './OrbitStep';
import { NameStep } from './NameStep';
import { ArrivalStep } from './ArrivalStep';
import { GlowButton } from '@/components/ui/GlowButton';
import { setPreferences, setOnboarded } from '@/lib/storage';
import { loadSeedData } from '@/lib/seed-data';
import type { Archetype, Orbit } from '@/lib/types';
import { EASE } from '@/lib/motion';

type Step = 'archetype' | 'orbit' | 'name' | 'arrival';

export function OnboardingFlow() {
  const router = useRouter();
  const [step, setStep] = useState<Step>('archetype');
  const [archetype, setArchetype] = useState<Archetype | null>(null);
  const [orbit, setOrbit] = useState<Orbit | null>(null);
  const [universeName, setUniverseName] = useState('');

  const handleNext = () => {
    if (step === 'archetype' && archetype) setStep('orbit');
    else if (step === 'orbit' && orbit) setStep('name');
    else if (step === 'name') {
      // Save preferences and seed data
      const now = new Date().toISOString();
      loadSeedData();
      setPreferences({
        id: uuid(),
        universeName,
        selectedArchetype: archetype!,
        selectedOrbit: orbit!,
        theme: archetype!,
        motionIntensity: 70,
        particleDensity: 50,
        blurLevel: 30,
        contrastMode: 'default',
        typographyTone: 'elegant',
        reducedMotion: false,
        createdAt: now,
        updatedAt: now,
      });
      setOnboarded(true);
      setStep('arrival');

      // Navigate to universe after arrival plays
      setTimeout(() => {
        router.push('/universe');
      }, 3000);
    }
  };

  const canProceed =
    (step === 'archetype' && archetype !== null) ||
    (step === 'orbit' && orbit !== null) ||
    step === 'name';

  if (step === 'arrival') {
    return <ArrivalStep universeName={universeName} />;
  }

  return (
    <div className="fixed inset-0 bg-void flex flex-col items-center justify-center px-6 overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 40, filter: 'blur(6px)' }}
          animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, x: -40, filter: 'blur(6px)' }}
          transition={{ duration: 0.4, ease: EASE.dramatic }}
          className="w-full max-w-2xl"
        >
          {step === 'archetype' && (
            <ArchetypeStep selected={archetype} onSelect={setArchetype} />
          )}
          {step === 'orbit' && (
            <OrbitStep selected={orbit} onSelect={setOrbit} />
          )}
          {step === 'name' && (
            <NameStep value={universeName} onChange={setUniverseName} />
          )}
        </motion.div>
      </AnimatePresence>

      <motion.div
        className="fixed bottom-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.4, ease: EASE.dramatic }}
      >
        <GlowButton
          onClick={handleNext}
          disabled={!canProceed}
          className="text-base px-10 py-3"
        >
          {step === 'name' ? 'Begin' : 'Continue'}
        </GlowButton>
      </motion.div>
    </div>
  );
}
