'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { GlowButton } from '@/components/ui/GlowButton';
import { TextInput } from '@/components/ui/TextInput';
import { staggerContainer, staggerItem } from '@/lib/motion';

const durations = [5, 10, 15, 25, 45, 60];

interface SessionSetupProps {
  onStart: (durationMinutes: number, intention: string) => void;
}

export function SessionSetup({ onStart }: SessionSetupProps) {
  const [duration, setDuration] = useState(25);
  const [intention, setIntention] = useState('');

  return (
    <motion.div
      className="flex flex-col items-center gap-10 max-w-md mx-auto"
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
    >
      <motion.div className="text-center" variants={staggerItem}>
        <h2 className="font-display text-3xl font-bold text-silver-mist tracking-[-0.03em] mb-2">
          Begin a session
        </h2>
        <p className="text-champagne/60 text-sm">Choose your duration and set an intention</p>
      </motion.div>

      {/* Duration selector */}
      <motion.div className="flex flex-wrap justify-center gap-3" variants={staggerItem}>
        {durations.map((d) => (
          <button
            key={d}
            onClick={() => setDuration(d)}
            className={`
              px-4 py-2.5 rounded-[12px] font-mono text-sm transition-all duration-200
              ${duration === d
                ? 'bg-aurora/15 border border-aurora text-aurora'
                : 'bg-obsidian border border-midnight text-champagne/50 hover:border-champagne/30'
              }
            `}
          >
            {d}m
          </button>
        ))}
      </motion.div>

      {/* Intention input */}
      <motion.div className="w-full" variants={staggerItem}>
        <TextInput
          label="Intention"
          placeholder="What is this session for?"
          value={intention}
          onChange={(e) => setIntention(e.target.value)}
        />
      </motion.div>

      {/* Start button */}
      <motion.div variants={staggerItem}>
        <GlowButton onClick={() => onStart(duration, intention)} className="px-10 py-3 text-base">
          Drift into focus
        </GlowButton>
      </motion.div>
    </motion.div>
  );
}
