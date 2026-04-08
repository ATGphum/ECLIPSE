'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { GlowButton } from '@/components/ui/GlowButton';
import { TextInput } from '@/components/ui/TextInput';
import type { Ritual, TimeOfDay, EnergyType } from '@/lib/types';
import { fadeBlurVariants } from '@/lib/motion';

interface RitualFormProps {
  initial?: Ritual;
  onSave: (data: { title: string; description: string; category: string; timeOfDay: TimeOfDay; energyType: EnergyType }) => void;
  onCancel: () => void;
}

const timeOptions: { value: TimeOfDay; label: string }[] = [
  { value: 'morning', label: 'Morning' },
  { value: 'day', label: 'Day' },
  { value: 'evening', label: 'Evening' },
  { value: 'anytime', label: 'Anytime' },
];

const energyOptions: { value: EnergyType; label: string }[] = [
  { value: 'high', label: 'High' },
  { value: 'medium', label: 'Medium' },
  { value: 'low', label: 'Low' },
  { value: 'restorative', label: 'Restorative' },
];

export function RitualForm({ initial, onSave, onCancel }: RitualFormProps) {
  const [title, setTitle] = useState(initial?.title ?? '');
  const [description, setDescription] = useState(initial?.description ?? '');
  const [category, setCategory] = useState(initial?.category ?? '');
  const [timeOfDay, setTimeOfDay] = useState<TimeOfDay>(initial?.timeOfDay ?? 'anytime');
  const [energyType, setEnergyType] = useState<EnergyType>(initial?.energyType ?? 'medium');

  const handleSubmit = () => {
    if (!title.trim()) return;
    onSave({ title: title.trim(), description: description.trim(), category: category.trim(), timeOfDay, energyType });
  };

  return (
    <motion.div variants={fadeBlurVariants} initial="hidden" animate="visible">
      <GlassPanel className="p-6 flex flex-col gap-4 max-w-md mx-auto">
        <p className="font-display text-lg font-bold text-silver-mist">
          {initial ? 'Edit ritual' : 'Create ritual'}
        </p>

        <TextInput label="Title" placeholder="Name the ritual" value={title} onChange={(e) => setTitle(e.target.value)} />
        <TextInput label="Description" placeholder="Optional description" value={description} onChange={(e) => setDescription(e.target.value)} />
        <TextInput label="Category" placeholder="e.g. mindfulness, focus, creative" value={category} onChange={(e) => setCategory(e.target.value)} />

        <div>
          <p className="text-xs text-champagne/70 tracking-wide uppercase mb-2">Time of day</p>
          <div className="flex gap-2">
            {timeOptions.map((t) => (
              <button
                key={t.value}
                onClick={() => setTimeOfDay(t.value)}
                className={`px-3 py-1.5 text-xs rounded-full border transition-colors ${timeOfDay === t.value ? 'border-aurora text-aurora bg-aurora/10' : 'border-midnight text-champagne/50 hover:border-champagne/30'}`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs text-champagne/70 tracking-wide uppercase mb-2">Energy</p>
          <div className="flex gap-2">
            {energyOptions.map((e) => (
              <button
                key={e.value}
                onClick={() => setEnergyType(e.value)}
                className={`px-3 py-1.5 text-xs rounded-full border transition-colors ${energyType === e.value ? 'border-aurora text-aurora bg-aurora/10' : 'border-midnight text-champagne/50 hover:border-champagne/30'}`}
              >
                {e.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-3 mt-2">
          <GlowButton onClick={handleSubmit} disabled={!title.trim()}>
            {initial ? 'Save' : 'Create'}
          </GlowButton>
          <GlowButton variant="ghost" onClick={onCancel}>Cancel</GlowButton>
        </div>
      </GlassPanel>
    </motion.div>
  );
}
