'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TimelineEntry } from './TimelineEntry';
import { MoodLogger } from './MoodLogger';
import { PageTransition } from '@/components/motion/PageTransition';
import {
  sessions as sessionStore,
  rituals as ritualStore,
  moods as moodStore,
} from '@/lib/storage';
import type { MoodLabel } from '@/lib/types';
import { staggerContainer, staggerItem } from '@/lib/motion';

interface TimelineItem {
  id: string;
  type: 'session' | 'ritual' | 'mood';
  title: string;
  subtitle?: string;
  date: Date;
  accent: string;
}

export function ChronicleTimeline() {
  const [items, setItems] = useState<TimelineItem[]>([]);

  const loadItems = () => {
    const all: TimelineItem[] = [];

    sessionStore.getAll()
      .filter((s) => s.status === 'completed')
      .forEach((s) => {
        all.push({
          id: s.id,
          type: 'session',
          title: s.intention || 'Focus session',
          subtitle: `${s.durationMinutes} min`,
          date: new Date(s.createdAt),
          accent: '#7DD3C0',
        });
      });

    ritualStore.getAll()
      .filter((r) => r.status === 'completed')
      .forEach((r) => {
        all.push({
          id: r.id,
          type: 'ritual',
          title: r.title,
          subtitle: 'Completed',
          date: new Date(r.completedAt || r.updatedAt),
          accent: '#C9B99A',
        });
      });

    moodStore.getAll().forEach((m) => {
      all.push({
        id: m.id,
        type: 'mood',
        title: m.label.charAt(0).toUpperCase() + m.label.slice(1),
        subtitle: m.reflection || undefined,
        date: new Date(m.createdAt),
        accent: '#E8735A',
      });
    });

    all.sort((a, b) => b.date.getTime() - a.date.getTime());
    setItems(all);
  };

  useEffect(() => {
    loadItems();
  }, []);

  const handleLogMood = (label: MoodLabel, intensity: number, reflection: string) => {
    moodStore.create({
      label,
      intensity,
      reflection,
      createdAt: new Date().toISOString(),
    });
    loadItems();
  };

  // Group by date
  const grouped = items.reduce<Record<string, TimelineItem[]>>((acc, item) => {
    const key = item.date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
    if (!acc[key]) acc[key] = [];
    acc[key].push(item);
    return acc;
  }, {});

  return (
    <PageTransition className="min-h-[80vh] px-6 py-12">
      <div className="max-w-lg mx-auto">
        <motion.div
          className="flex flex-col gap-8"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.div className="flex items-center justify-between" variants={staggerItem}>
            <h2 className="font-display text-3xl font-bold text-silver-mist tracking-[-0.03em]">
              Chronicle
            </h2>
            <MoodLogger onLog={handleLogMood} />
          </motion.div>

          {Object.entries(grouped).map(([dateLabel, dateItems]) => (
            <motion.div key={dateLabel} variants={staggerItem}>
              <p className="text-xs text-champagne/40 tracking-[0.15em] uppercase mb-4">
                {dateLabel}
              </p>
              <motion.div variants={staggerContainer} initial="hidden" animate="visible">
                {dateItems.map((item) => (
                  <TimelineEntry
                    key={item.id}
                    type={item.type}
                    title={item.title}
                    subtitle={item.subtitle}
                    time={item.date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false })}
                    accent={item.accent}
                  />
                ))}
              </motion.div>
            </motion.div>
          ))}

          {items.length === 0 && (
            <motion.p className="text-center text-champagne/30 text-sm py-20" variants={staggerItem}>
              No history yet. Complete sessions, rituals, or log your mood.
            </motion.p>
          )}
        </motion.div>
      </div>
    </PageTransition>
  );
}
