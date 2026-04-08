'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GlassPanel } from '@/components/ui/GlassPanel';
import type { Ritual } from '@/lib/types';
import { TRANSITIONS } from '@/lib/motion';

interface RitualCardProps {
  ritual: Ritual;
  onComplete: (id: string) => void;
  onEdit: (ritual: Ritual) => void;
  onDelete: (id: string) => void;
  onArchive: (id: string) => void;
}

const energyColors: Record<string, string> = {
  high: '#E8735A',
  medium: '#C9B99A',
  low: '#7DD3C0',
  restorative: '#8B5CF6',
};

export function RitualCard({ ritual, onComplete, onEdit, onDelete, onArchive }: RitualCardProps) {
  const [celebrating, setCelebrating] = useState(false);

  const handleComplete = () => {
    setCelebrating(true);
    setTimeout(() => {
      onComplete(ritual.id);
      setCelebrating(false);
    }, 800);
  };

  return (
    <motion.div layout transition={TRANSITIONS.panel}>
      <GlassPanel className="px-5 py-4 relative overflow-hidden">
        {/* Celebration pulse */}
        <AnimatePresence>
          {celebrating && (
            <motion.div
              className="absolute inset-0 rounded-[16px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, background: 'radial-gradient(circle, rgba(125, 211, 192, 0.15) 0%, transparent 70%)' }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
            />
          )}
        </AnimatePresence>

        <div className="flex items-start gap-4 relative z-10">
          {/* Complete button */}
          <button
            onClick={handleComplete}
            disabled={ritual.status === 'completed'}
            className={`
              mt-0.5 w-5 h-5 rounded-full border-2 flex-shrink-0
              transition-all duration-200
              ${ritual.status === 'completed'
                ? 'bg-aurora/30 border-aurora'
                : 'border-midnight hover:border-aurora/50'
              }
            `}
            aria-label={`Complete ${ritual.title}`}
          >
            {ritual.status === 'completed' && (
              <motion.span
                className="block w-full h-full rounded-full bg-aurora"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 400, damping: 15 }}
              />
            )}
          </button>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <p className={`text-sm font-body ${ritual.status === 'completed' ? 'text-champagne/40 line-through' : 'text-silver-mist'}`}>
                {ritual.title}
              </p>
              <span
                className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                style={{ backgroundColor: energyColors[ritual.energyType] || '#C9B99A' }}
              />
            </div>
            {ritual.description && (
              <p className="text-xs text-champagne/40 truncate">{ritual.description}</p>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={() => onEdit(ritual)}
              className="text-xs text-champagne/40 hover:text-champagne px-2 py-1 rounded-[8px] hover:bg-midnight transition-colors"
              aria-label="Edit ritual"
            >
              edit
            </button>
            <button
              onClick={() => onArchive(ritual.id)}
              className="text-xs text-champagne/40 hover:text-champagne px-2 py-1 rounded-[8px] hover:bg-midnight transition-colors"
              aria-label="Archive ritual"
            >
              archive
            </button>
            <button
              onClick={() => onDelete(ritual.id)}
              className="text-xs text-plasma-coral/40 hover:text-plasma-coral px-2 py-1 rounded-[8px] hover:bg-midnight transition-colors"
              aria-label="Delete ritual"
            >
              delete
            </button>
          </div>
        </div>
      </GlassPanel>
    </motion.div>
  );
}
