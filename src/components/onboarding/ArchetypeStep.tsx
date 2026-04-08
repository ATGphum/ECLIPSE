'use client';

import { motion } from 'framer-motion';
import type { Archetype } from '@/lib/types';
import { staggerContainer, staggerItem, EASE } from '@/lib/motion';

interface ArchetypeOption {
  value: Archetype;
  label: string;
  description: string;
  gradient: string;
}

const archetypes: ArchetypeOption[] = [
  {
    value: 'stillness',
    label: 'Stillness',
    description: 'Calm precision, quiet depth',
    gradient: 'from-[#1a2a3a] to-[#0a1520]',
  },
  {
    value: 'fire',
    label: 'Fire',
    description: 'Focused intensity, driven energy',
    gradient: 'from-[#3a1a1a] to-[#1a0a0a]',
  },
  {
    value: 'drift',
    label: 'Drift',
    description: 'Fluid exploration, creative wandering',
    gradient: 'from-[#1a2a2a] to-[#0a1515]',
  },
  {
    value: 'clarity',
    label: 'Clarity',
    description: 'Sharp focus, lucid awareness',
    gradient: 'from-[#2a2a3a] to-[#12121a]',
  },
  {
    value: 'velvet-night',
    label: 'Velvet Night',
    description: 'Deep immersion, rich darkness',
    gradient: 'from-[#1a1a2e] to-[#0a0a14]',
  },
];

interface ArchetypeStepProps {
  selected: Archetype | null;
  onSelect: (archetype: Archetype) => void;
}

export function ArchetypeStep({ selected, onSelect }: ArchetypeStepProps) {
  return (
    <motion.div
      className="flex flex-col items-center gap-10"
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
    >
      <motion.div className="text-center" variants={staggerItem}>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-silver-mist tracking-[-0.03em] mb-3">
          Choose your atmosphere
        </h2>
        <p className="text-champagne/70 text-sm">
          This shapes the tone of your universe
        </p>
      </motion.div>

      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full max-w-2xl"
        variants={staggerContainer}
      >
        {archetypes.map((a) => (
          <motion.button
            key={a.value}
            variants={staggerItem}
            className={`
              relative p-6 rounded-[16px] text-left
              bg-gradient-to-br ${a.gradient}
              border transition-all duration-200
              ${selected === a.value
                ? 'border-aurora shadow-[0_0_30px_rgba(125,211,192,0.15)]'
                : 'border-midnight hover:border-champagne/30'
              }
            `}
            whileTap={{ scale: 0.97 }}
            onClick={() => onSelect(a.value)}
          >
            <span className="block font-display text-lg font-bold text-silver-mist mb-1">
              {a.label}
            </span>
            <span className="block text-xs text-champagne/60">
              {a.description}
            </span>
          </motion.button>
        ))}
      </motion.div>
    </motion.div>
  );
}
