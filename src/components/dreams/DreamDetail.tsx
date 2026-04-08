'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { GlowButton } from '@/components/ui/GlowButton';
import type { DreamEntry } from '@/lib/types';
import { EASE } from '@/lib/motion';

interface DreamDetailProps {
  dream: DreamEntry;
  onClose: () => void;
  onSave: (id: string, updates: { title: string; body: string; colorTag: string }) => void;
  onArchive: (id: string) => void;
  onDelete: (id: string) => void;
}

const colorOptions = ['#7DD3C0', '#8B5CF6', '#E8735A', '#C9B99A', '#4A90D9', '#E8E8ED'];

export function DreamDetail({ dream, onClose, onSave, onArchive, onDelete }: DreamDetailProps) {
  const [title, setTitle] = useState(dream.title);
  const [body, setBody] = useState(dream.body);
  const [colorTag, setColorTag] = useState(dream.colorTag);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center px-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-void/80 backdrop-blur-sm" onClick={onClose} />

      <motion.div
        className="relative z-10 w-full max-w-md"
        initial={{ scale: 0.95, y: 20, filter: 'blur(8px)' }}
        animate={{ scale: 1, y: 0, filter: 'blur(0px)' }}
        exit={{ scale: 0.95, y: 20, filter: 'blur(8px)' }}
        transition={{ duration: 0.4, ease: EASE.dramatic }}
      >
        <GlassPanel className="p-6 flex flex-col gap-4">
          {/* Color picker */}
          <div className="flex gap-2">
            {colorOptions.map((c) => (
              <button
                key={c}
                className={`w-6 h-6 rounded-full border-2 transition-all ${colorTag === c ? 'border-silver-mist scale-110' : 'border-transparent'}`}
                style={{ backgroundColor: c }}
                onClick={() => setColorTag(c)}
                aria-label={`Color ${c}`}
              />
            ))}
          </div>

          {/* Title */}
          <input
            className="bg-transparent text-lg text-silver-mist font-body focus:outline-none border-b border-midnight focus:border-aurora pb-2 transition-colors"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Title"
          />

          {/* Body */}
          <textarea
            className="bg-transparent text-sm text-champagne/70 font-body focus:outline-none resize-none min-h-[100px]"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Write your fragment..."
          />

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <GlowButton onClick={() => { onSave(dream.id, { title, body, colorTag }); onClose(); }}>
              Save
            </GlowButton>
            <GlowButton variant="ghost" onClick={() => { onArchive(dream.id); onClose(); }}>
              Archive
            </GlowButton>
            <GlowButton variant="ghost" onClick={() => { onDelete(dream.id); onClose(); }}>
              Delete
            </GlowButton>
            <div className="flex-1" />
            <GlowButton variant="ghost" onClick={onClose}>
              Close
            </GlowButton>
          </div>
        </GlassPanel>
      </motion.div>
    </motion.div>
  );
}
