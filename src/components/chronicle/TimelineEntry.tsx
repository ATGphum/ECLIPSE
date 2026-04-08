'use client';

import { motion } from 'framer-motion';
import { staggerItem } from '@/lib/motion';

interface TimelineEntryProps {
  type: 'session' | 'ritual' | 'mood';
  title: string;
  subtitle?: string;
  time: string;
  accent: string;
}

export function TimelineEntry({ type, title, subtitle, time, accent }: TimelineEntryProps) {
  return (
    <motion.div
      className="flex gap-4 items-start group"
      variants={staggerItem}
    >
      {/* Timeline line + dot */}
      <div className="flex flex-col items-center pt-1.5">
        <div
          className="w-2.5 h-2.5 rounded-full flex-shrink-0 transition-all group-hover:scale-125"
          style={{ backgroundColor: accent, boxShadow: `0 0 12px ${accent}40` }}
        />
        <div className="w-px flex-1 bg-midnight mt-2 min-h-[24px]" />
      </div>

      {/* Content */}
      <div className="pb-6 flex-1">
        <div className="flex items-baseline gap-2">
          <p className="text-sm text-silver-mist">{title}</p>
          <span className="text-[10px] text-champagne/30 font-mono">{time}</span>
        </div>
        {subtitle && (
          <p className="text-xs text-champagne/40 mt-0.5">{subtitle}</p>
        )}
      </div>
    </motion.div>
  );
}
