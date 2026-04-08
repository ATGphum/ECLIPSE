'use client';

import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ArchiveCard } from './ArchiveCard';
import { PageTransition } from '@/components/motion/PageTransition';
import {
  sessions as sessionStore,
  rituals as ritualStore,
  dreams as dreamStore,
  moods as moodStore,
} from '@/lib/storage';
import { staggerContainer, staggerItem } from '@/lib/motion';

interface ArchiveEntry {
  id: string;
  type: string;
  title: string;
  preview: string;
  date: string;
  accent: string;
}

const typeAccents: Record<string, string> = {
  session: '#7DD3C0',
  ritual: '#C9B99A',
  dream: '#8B5CF6',
  mood: '#E8735A',
};

export function ArchiveGallery() {
  const [filter, setFilter] = useState<string>('all');
  const [entries, setEntries] = useState<ArchiveEntry[]>([]);

  useEffect(() => {
    const items: ArchiveEntry[] = [];

    // Completed sessions
    sessionStore.getAll()
      .filter((s) => s.status === 'completed')
      .forEach((s) => {
        items.push({
          id: s.id,
          type: 'session',
          title: s.intention || 'Focus session',
          preview: s.notes || `${s.durationMinutes} min session`,
          date: s.createdAt,
          accent: typeAccents.session,
        });
      });

    // Completed/archived rituals
    ritualStore.getAll()
      .filter((r) => r.status === 'completed' || r.archived)
      .forEach((r) => {
        items.push({
          id: r.id,
          type: 'ritual',
          title: r.title,
          preview: r.description,
          date: r.completedAt || r.updatedAt,
          accent: typeAccents.ritual,
        });
      });

    // Archived dreams
    dreamStore.getAll()
      .filter((d) => d.archived)
      .forEach((d) => {
        items.push({
          id: d.id,
          type: 'dream',
          title: d.title,
          preview: d.body,
          date: d.createdAt,
          accent: typeAccents.dream,
        });
      });

    // All moods
    moodStore.getAll().forEach((m) => {
      items.push({
        id: m.id,
        type: 'mood',
        title: m.label.charAt(0).toUpperCase() + m.label.slice(1),
        preview: m.reflection,
        date: m.createdAt,
        accent: typeAccents.mood,
      });
    });

    // Sort by date, newest first
    items.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    setEntries(items);
  }, []);

  const filtered = useMemo(() => {
    if (filter === 'all') return entries;
    return entries.filter((e) => e.type === filter);
  }, [entries, filter]);

  return (
    <PageTransition className="min-h-[80vh] px-6 py-12">
      <motion.div
        className="max-w-4xl mx-auto"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        {/* Header */}
        <motion.div className="flex items-center justify-between mb-8" variants={staggerItem}>
          <h2 className="font-display text-3xl font-bold text-silver-mist tracking-[-0.03em]">
            Archive
          </h2>
        </motion.div>

        {/* Filter bar */}
        <motion.div className="flex gap-2 mb-8 flex-wrap" variants={staggerItem}>
          {['all', 'session', 'ritual', 'dream', 'mood'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 text-xs rounded-full border transition-colors ${filter === f ? 'border-aurora text-aurora bg-aurora/10' : 'border-midnight text-champagne/50 hover:border-champagne/30'}`}
            >
              {f === 'all' ? 'All' : f.charAt(0).toUpperCase() + f.slice(1) + 's'}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          variants={staggerContainer}
        >
          {filtered.map((entry) => (
            <ArchiveCard
              key={entry.id}
              type={entry.type}
              title={entry.title}
              preview={entry.preview}
              date={entry.date}
              accent={entry.accent}
            />
          ))}
        </motion.div>

        {filtered.length === 0 && (
          <motion.p
            className="text-center text-champagne/30 text-sm py-20"
            variants={staggerItem}
          >
            Nothing archived yet. Complete sessions, archive rituals, or log moods.
          </motion.p>
        )}
      </motion.div>
    </PageTransition>
  );
}
