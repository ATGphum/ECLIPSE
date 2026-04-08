'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { GlowButton } from '@/components/ui/GlowButton';
import { GlowOrb } from '@/components/motion/GlowOrb';
import { formatTime } from '@/lib/use-timer';
import { staggerContainer, staggerItem, EASE } from '@/lib/motion';

interface SessionCompleteProps {
  elapsedSeconds: number;
  intention: string;
  onSave: (notes: string) => void;
  onDiscard: () => void;
}

export function SessionComplete({ elapsedSeconds, intention, onSave, onDiscard }: SessionCompleteProps) {
  const [notes, setNotes] = useState('');

  return (
    <div className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
      {/* Completion glow */}
      <GlowOrb
        color="rgba(125, 211, 192, 0.1)"
        size={400}
        blur={100}
        className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
      />

      <motion.div
        className="relative z-10 flex flex-col items-center gap-8 max-w-md w-full px-6"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        {/* Completion pulse */}
        <motion.div
          className="w-20 h-20 rounded-full border border-aurora/30 flex items-center justify-center"
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{
            scale: [0.5, 1.2, 1],
            opacity: [0, 1, 1],
            boxShadow: ['0 0 0 rgba(125, 211, 192, 0)', '0 0 60px rgba(125, 211, 192, 0.2)', '0 0 30px rgba(125, 211, 192, 0.1)'],
          }}
          transition={{ duration: 1.2, ease: EASE.dramatic }}
        >
          <span className="text-aurora text-2xl">&#10003;</span>
        </motion.div>

        <motion.div className="text-center" variants={staggerItem}>
          <p className="font-display text-2xl font-bold text-silver-mist mb-1">Session complete</p>
          <p className="font-mono text-sm text-champagne/50">{formatTime(elapsedSeconds)}</p>
          {intention && (
            <p className="text-xs text-champagne/40 mt-2 italic">{intention}</p>
          )}
        </motion.div>

        {/* Reflection */}
        <motion.div className="w-full" variants={staggerItem}>
          <textarea
            className="w-full bg-obsidian border border-midnight rounded-[12px] px-4 py-3 text-sm text-silver-mist placeholder:text-champagne/30 focus:border-aurora focus:shadow-[0_0_12px_rgba(125,211,192,0.15)] focus:outline-none resize-none transition-all duration-150"
            rows={3}
            placeholder="Reflect on this session..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </motion.div>

        <motion.div className="flex gap-4" variants={staggerItem}>
          <GlowButton onClick={() => onSave(notes)}>Archive this moment</GlowButton>
          <GlowButton variant="ghost" onClick={onDiscard}>Skip</GlowButton>
        </motion.div>
      </motion.div>
    </div>
  );
}
