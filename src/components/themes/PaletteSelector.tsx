'use client';

import { motion } from 'framer-motion';
import type { Archetype } from '@/lib/types';
import { staggerContainer, staggerItem } from '@/lib/motion';

const palettes: { value: Archetype; label: string; colors: string[] }[] = [
  { value: 'stillness', label: 'Stillness', colors: ['#0A0A0F', '#1a2a3a', '#7DD3C0', '#E8E8ED'] },
  { value: 'fire', label: 'Fire', colors: ['#0A0A0F', '#3a1a1a', '#E8735A', '#C9B99A'] },
  { value: 'drift', label: 'Drift', colors: ['#0A0A0F', '#1a2a2a', '#8B5CF6', '#7DD3C0'] },
  { value: 'clarity', label: 'Clarity', colors: ['#0A0A0F', '#2a2a3a', '#E8E8ED', '#C9B99A'] },
  { value: 'velvet-night', label: 'Velvet Night', colors: ['#0A0A0F', '#1a1a2e', '#8B5CF6', '#E8735A'] },
];

interface PaletteSelectorProps {
  selected: Archetype;
  onSelect: (archetype: Archetype) => void;
}

export function PaletteSelector({ selected, onSelect }: PaletteSelectorProps) {
  return (
    <motion.div
      className="flex flex-col gap-3"
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
    >
      <p className="text-xs text-champagne/60 tracking-wide uppercase">Palette</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {palettes.map((p) => (
          <motion.button
            key={p.value}
            variants={staggerItem}
            onClick={() => onSelect(p.value)}
            className={`flex items-center gap-3 p-3 rounded-[12px] border transition-all ${selected === p.value ? 'border-aurora bg-aurora/5' : 'border-midnight hover:border-champagne/30'}`}
          >
            <div className="flex gap-1">
              {p.colors.map((c, i) => (
                <div
                  key={i}
                  className="w-4 h-4 rounded-full"
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
            <span className="text-sm text-silver-mist">{p.label}</span>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}
