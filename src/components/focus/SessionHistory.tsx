'use client';

import { motion } from 'framer-motion';
import { GlassPanel } from '@/components/ui/GlassPanel';
import type { FocusSession } from '@/lib/types';
import { formatTime } from '@/lib/use-timer';
import { staggerContainer, staggerItem } from '@/lib/motion';

interface SessionHistoryProps {
  sessions: FocusSession[];
}

export function SessionHistory({ sessions }: SessionHistoryProps) {
  const completed = sessions
    .filter((s) => s.status === 'completed')
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  if (completed.length === 0) return null;

  return (
    <motion.div
      className="w-full max-w-md mx-auto"
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
    >
      <motion.p
        className="text-xs text-champagne/40 tracking-wide uppercase mb-4"
        variants={staggerItem}
      >
        Recent sessions
      </motion.p>

      <div className="flex flex-col gap-2">
        {completed.map((session) => (
          <motion.div key={session.id} variants={staggerItem}>
            <GlassPanel className="px-4 py-3 flex items-center justify-between">
              <div>
                <p className="text-sm text-silver-mist/80 truncate max-w-[200px]">
                  {session.intention || 'No intention set'}
                </p>
                <p className="text-xs text-champagne/40 mt-0.5">
                  {new Date(session.createdAt).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                  })}
                </p>
              </div>
              <p className="font-mono text-xs text-champagne/50">
                {formatTime(session.actualDurationSeconds)}
              </p>
            </GlassPanel>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
