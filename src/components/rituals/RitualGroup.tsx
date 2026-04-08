'use client';

import { motion } from 'framer-motion';
import { RitualCard } from './RitualCard';
import type { Ritual } from '@/lib/types';
import { staggerContainer, staggerItem } from '@/lib/motion';

const groupLabels: Record<string, string> = {
  morning: 'Morning',
  day: 'Day',
  evening: 'Evening',
  anytime: 'Anytime',
};

interface RitualGroupProps {
  timeOfDay: string;
  rituals: Ritual[];
  onComplete: (id: string) => void;
  onEdit: (ritual: Ritual) => void;
  onDelete: (id: string) => void;
  onArchive: (id: string) => void;
}

export function RitualGroup({ timeOfDay, rituals, onComplete, onEdit, onDelete, onArchive }: RitualGroupProps) {
  if (rituals.length === 0) return null;

  return (
    <motion.div
      className="w-full"
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
    >
      <motion.p
        className="text-xs text-champagne/40 tracking-[0.15em] uppercase mb-3"
        variants={staggerItem}
      >
        {groupLabels[timeOfDay] || timeOfDay}
      </motion.p>

      <div className="flex flex-col gap-2">
        {rituals
          .sort((a, b) => a.sortOrder - b.sortOrder)
          .map((ritual) => (
            <motion.div key={ritual.id} variants={staggerItem} className="group">
              <RitualCard
                ritual={ritual}
                onComplete={onComplete}
                onEdit={onEdit}
                onDelete={onDelete}
                onArchive={onArchive}
              />
            </motion.div>
          ))}
      </div>
    </motion.div>
  );
}
