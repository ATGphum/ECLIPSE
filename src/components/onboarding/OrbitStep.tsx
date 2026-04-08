'use client';

import { motion } from 'framer-motion';
import type { Orbit } from '@/lib/types';
import { staggerContainer, staggerItem } from '@/lib/motion';

interface OrbitOption {
  value: Orbit;
  label: string;
  symbol: string;
}

const orbits: OrbitOption[] = [
  { value: 'focus', label: 'Focus', symbol: '◉' },
  { value: 'reflection', label: 'Reflection', symbol: '◎' },
  { value: 'creation', label: 'Creation', symbol: '✦' },
  { value: 'calm', label: 'Calm', symbol: '○' },
  { value: 'momentum', label: 'Momentum', symbol: '▸' },
];

interface OrbitStepProps {
  selected: Orbit | null;
  onSelect: (orbit: Orbit) => void;
}

export function OrbitStep({ selected, onSelect }: OrbitStepProps) {
  return (
    <motion.div
      className="flex flex-col items-center gap-10"
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
    >
      <motion.div className="text-center" variants={staggerItem}>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-silver-mist tracking-[-0.03em] mb-3">
          Choose your orbit
        </h2>
        <p className="text-champagne/70 text-sm">
          What do you want more of?
        </p>
      </motion.div>

      <motion.div
        className="flex flex-wrap justify-center gap-4 max-w-lg"
        variants={staggerContainer}
      >
        {orbits.map((o) => (
          <motion.button
            key={o.value}
            variants={staggerItem}
            className={`
              flex flex-col items-center gap-2 px-6 py-5 rounded-[16px]
              border transition-all duration-200 min-w-[120px]
              ${selected === o.value
                ? 'border-aurora bg-aurora/5 shadow-[0_0_24px_rgba(125,211,192,0.1)]'
                : 'border-midnight bg-obsidian hover:border-champagne/30'
              }
            `}
            whileTap={{ scale: 0.97 }}
            onClick={() => onSelect(o.value)}
          >
            <span className="text-2xl">{o.symbol}</span>
            <span className="text-sm font-body text-silver-mist">{o.label}</span>
          </motion.button>
        ))}
      </motion.div>
    </motion.div>
  );
}
