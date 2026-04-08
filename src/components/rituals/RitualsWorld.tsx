'use client';

import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RitualGroup } from './RitualGroup';
import { RitualForm } from './RitualForm';
import { GlowButton } from '@/components/ui/GlowButton';
import { PageTransition } from '@/components/motion/PageTransition';
import { rituals as ritualStore } from '@/lib/storage';
import type { Ritual, TimeOfDay, EnergyType } from '@/lib/types';
import { EASE, staggerContainer, staggerItem } from '@/lib/motion';

type View = 'list' | 'create' | 'edit';

const timeGroups: TimeOfDay[] = ['morning', 'day', 'evening', 'anytime'];

export function RitualsWorld() {
  const [allRituals, setAllRituals] = useState<Ritual[]>([]);
  const [view, setView] = useState<View>('list');
  const [editingRitual, setEditingRitual] = useState<Ritual | null>(null);
  const [filter, setFilter] = useState<string>('all');

  const reload = () => setAllRituals(ritualStore.getAll());

  useEffect(() => {
    reload();
  }, []);

  const activeRituals = allRituals.filter((r) => !r.archived);
  const filtered = filter === 'all'
    ? activeRituals
    : activeRituals.filter((r) => r.energyType === filter);

  const handleComplete = (id: string) => {
    ritualStore.update(id, {
      status: 'completed',
      completedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
    reload();
  };

  const handleCreate = (data: { title: string; description: string; category: string; timeOfDay: TimeOfDay; energyType: EnergyType }) => {
    const now = new Date().toISOString();
    ritualStore.create({
      ...data,
      status: 'active',
      sortOrder: activeRituals.length,
      archived: false,
      createdAt: now,
      updatedAt: now,
      completedAt: null,
    });
    setView('list');
    reload();
  };

  const handleEdit = (data: { title: string; description: string; category: string; timeOfDay: TimeOfDay; energyType: EnergyType }) => {
    if (!editingRitual) return;
    ritualStore.update(editingRitual.id, {
      ...data,
      updatedAt: new Date().toISOString(),
    });
    setEditingRitual(null);
    setView('list');
    reload();
  };

  const handleDelete = (id: string) => {
    ritualStore.delete(id);
    reload();
  };

  const handleArchive = (id: string) => {
    ritualStore.update(id, { archived: true, updatedAt: new Date().toISOString() });
    reload();
  };

  const startEdit = (ritual: Ritual) => {
    setEditingRitual(ritual);
    setView('edit');
  };

  return (
    <PageTransition className="min-h-[80vh] px-6 py-12">
      <AnimatePresence mode="wait">
        {(view === 'create' || view === 'edit') ? (
          <motion.div
            key="form"
            initial={{ opacity: 0, filter: 'blur(6px)' }}
            animate={{ opacity: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, filter: 'blur(6px)' }}
            transition={{ duration: 0.3, ease: EASE.dramatic }}
          >
            <RitualForm
              initial={view === 'edit' ? editingRitual ?? undefined : undefined}
              onSave={view === 'edit' ? handleEdit : handleCreate}
              onCancel={() => { setView('list'); setEditingRitual(null); }}
            />
          </motion.div>
        ) : (
          <motion.div
            key="list"
            initial={{ opacity: 0, filter: 'blur(6px)' }}
            animate={{ opacity: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, filter: 'blur(6px)' }}
            transition={{ duration: 0.3, ease: EASE.dramatic }}
            className="max-w-lg mx-auto"
          >
            <motion.div
              className="flex flex-col gap-8"
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
            >
              {/* Header */}
              <motion.div className="flex items-center justify-between" variants={staggerItem}>
                <h2 className="font-display text-3xl font-bold text-silver-mist tracking-[-0.03em]">
                  Rituals
                </h2>
                <GlowButton onClick={() => setView('create')} className="text-sm">
                  New ritual
                </GlowButton>
              </motion.div>

              {/* Filters */}
              <motion.div className="flex gap-2 flex-wrap" variants={staggerItem}>
                {['all', 'high', 'medium', 'low', 'restorative'].map((f) => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`px-3 py-1.5 text-xs rounded-full border transition-colors ${filter === f ? 'border-aurora text-aurora bg-aurora/10' : 'border-midnight text-champagne/50 hover:border-champagne/30'}`}
                  >
                    {f === 'all' ? 'All' : f.charAt(0).toUpperCase() + f.slice(1)}
                  </button>
                ))}
              </motion.div>

              {/* Groups */}
              {timeGroups.map((tg) => (
                <RitualGroup
                  key={tg}
                  timeOfDay={tg}
                  rituals={filtered.filter((r) => r.timeOfDay === tg)}
                  onComplete={handleComplete}
                  onEdit={startEdit}
                  onDelete={handleDelete}
                  onArchive={handleArchive}
                />
              ))}

              {filtered.length === 0 && (
                <motion.p
                  className="text-center text-champagne/30 text-sm py-12"
                  variants={staggerItem}
                >
                  No rituals yet. Create one to begin.
                </motion.p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
