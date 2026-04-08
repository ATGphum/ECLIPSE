'use client';

import { motion } from 'framer-motion';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { staggerItem } from '@/lib/motion';

interface ArchiveCardProps {
  type: string;
  title: string;
  preview: string;
  date: string;
  accent: string;
}

const typeLabels: Record<string, string> = {
  session: 'Session',
  ritual: 'Ritual',
  dream: 'Dream',
  mood: 'Mood',
};

export function ArchiveCard({ type, title, preview, date, accent }: ArchiveCardProps) {
  return (
    <motion.div variants={staggerItem}>
      <GlassPanel className="p-5 h-full flex flex-col gap-3" hover>
        <div className="flex items-center gap-2">
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ backgroundColor: accent }}
          />
          <span className="text-[10px] text-champagne/40 tracking-[0.15em] uppercase">
            {typeLabels[type] || type}
          </span>
        </div>

        <p className="text-sm text-silver-mist font-body leading-relaxed">
          {title}
        </p>

        {preview && (
          <p className="text-xs text-champagne/40 line-clamp-2">{preview}</p>
        )}

        <p className="text-[10px] text-champagne/30 font-mono mt-auto">
          {new Date(date).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          })}
        </p>
      </GlassPanel>
    </motion.div>
  );
}
