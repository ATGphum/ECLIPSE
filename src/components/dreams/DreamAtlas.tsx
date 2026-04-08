'use client';

import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { DreamCard } from './DreamCard';
import { DreamDetail } from './DreamDetail';
import { DreamCreateForm } from './DreamCreateForm';
import { GlowButton } from '@/components/ui/GlowButton';
import { GlowOrb } from '@/components/motion/GlowOrb';
import { PageTransition } from '@/components/motion/PageTransition';
import { dreams as dreamStore } from '@/lib/storage';
import type { DreamEntry } from '@/lib/types';

export function DreamAtlas() {
  const [allDreams, setAllDreams] = useState<DreamEntry[]>([]);
  const [selectedDream, setSelectedDream] = useState<DreamEntry | null>(null);
  const [creating, setCreating] = useState(false);

  const reload = () => setAllDreams(dreamStore.getAll().filter((d) => !d.archived));

  useEffect(() => {
    reload();
  }, []);

  const handleDragEnd = (id: string, x: number, y: number) => {
    dreamStore.update(id, {
      xPosition: Math.max(0, x),
      yPosition: Math.max(0, y),
      updatedAt: new Date().toISOString(),
    });
    reload();
  };

  const handleCreate = (data: { title: string; body: string; colorTag: string }) => {
    const now = new Date().toISOString();
    dreamStore.create({
      ...data,
      xPosition: 100 + Math.random() * 400,
      yPosition: 80 + Math.random() * 300,
      zIndex: allDreams.length + 1,
      archived: false,
      createdAt: now,
      updatedAt: now,
    });
    setCreating(false);
    reload();
  };

  const handleSave = (id: string, updates: { title: string; body: string; colorTag: string }) => {
    dreamStore.update(id, { ...updates, updatedAt: new Date().toISOString() });
    reload();
  };

  const handleArchive = (id: string) => {
    dreamStore.update(id, { archived: true, updatedAt: new Date().toISOString() });
    setSelectedDream(null);
    reload();
  };

  const handleDelete = (id: string) => {
    dreamStore.delete(id);
    setSelectedDream(null);
    reload();
  };

  return (
    <PageTransition className="min-h-[80vh]">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4">
        <h2 className="font-display text-3xl font-bold text-silver-mist tracking-[-0.03em]">
          Dream Atlas
        </h2>
        <GlowButton onClick={() => setCreating(true)} className="text-sm">
          New fragment
        </GlowButton>
      </div>

      {/* Canvas */}
      <div className="relative w-full min-h-[70vh] overflow-hidden">
        {/* Ambient background */}
        <GlowOrb
          color="rgba(139, 92, 246, 0.04)"
          size={400}
          blur={100}
          className="top-1/3 left-1/4"
        />
        <GlowOrb
          color="rgba(125, 211, 192, 0.03)"
          size={300}
          blur={80}
          className="bottom-1/4 right-1/3"
          delay={4}
        />

        {/* Dream cards */}
        {allDreams.map((dream) => (
          <DreamCard
            key={dream.id}
            dream={dream}
            onDragEnd={handleDragEnd}
            onClick={setSelectedDream}
          />
        ))}

        {allDreams.length === 0 && (
          <div className="flex items-center justify-center h-[60vh]">
            <p className="text-champagne/30 text-sm">
              No fragments yet. Create one to begin composing.
            </p>
          </div>
        )}
      </div>

      {/* Detail overlay */}
      <AnimatePresence>
        {selectedDream && (
          <DreamDetail
            dream={selectedDream}
            onClose={() => setSelectedDream(null)}
            onSave={handleSave}
            onArchive={handleArchive}
            onDelete={handleDelete}
          />
        )}
      </AnimatePresence>

      {/* Create form */}
      <AnimatePresence>
        {creating && (
          <DreamCreateForm
            onSave={handleCreate}
            onCancel={() => setCreating(false)}
          />
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
