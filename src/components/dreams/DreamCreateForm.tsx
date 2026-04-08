'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { GlowButton } from '@/components/ui/GlowButton';
import { TextInput } from '@/components/ui/TextInput';
import { EASE } from '@/lib/motion';

interface DreamCreateFormProps {
  onSave: (data: { title: string; body: string; colorTag: string }) => void;
  onCancel: () => void;
}

const colorOptions = ['#7DD3C0', '#8B5CF6', '#E8735A', '#C9B99A', '#4A90D9', '#E8E8ED'];

export function DreamCreateForm({ onSave, onCancel }: DreamCreateFormProps) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [colorTag, setColorTag] = useState('#7DD3C0');

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center px-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="absolute inset-0 bg-void/80 backdrop-blur-sm" onClick={onCancel} />

      <motion.div
        className="relative z-10 w-full max-w-md"
        initial={{ scale: 0.95, y: 20, filter: 'blur(8px)' }}
        animate={{ scale: 1, y: 0, filter: 'blur(0px)' }}
        exit={{ scale: 0.95, y: 20, filter: 'blur(8px)' }}
        transition={{ duration: 0.4, ease: EASE.dramatic }}
      >
        <GlassPanel className="p-6 flex flex-col gap-4">
          <p className="font-display text-lg font-bold text-silver-mist">New fragment</p>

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

          <TextInput
            label="Title"
            placeholder="A room made of reflected rain"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            className="w-full bg-obsidian border border-midnight rounded-[12px] px-4 py-3 text-sm text-silver-mist placeholder:text-champagne/30 focus:border-aurora focus:outline-none resize-none transition-all duration-150"
            rows={3}
            placeholder="The fragment..."
            value={body}
            onChange={(e) => setBody(e.target.value)}
          />

          <div className="flex gap-3">
            <GlowButton onClick={() => { if (title.trim()) onSave({ title, body, colorTag }); }} disabled={!title.trim()}>
              Create
            </GlowButton>
            <GlowButton variant="ghost" onClick={onCancel}>Cancel</GlowButton>
          </div>
        </GlassPanel>
      </motion.div>
    </motion.div>
  );
}
