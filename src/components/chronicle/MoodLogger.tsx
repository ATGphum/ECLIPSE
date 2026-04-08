'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { GlowButton } from '@/components/ui/GlowButton';
import type { MoodLabel } from '@/lib/types';
import { fadeBlurVariants } from '@/lib/motion';

const moodOptions: { value: MoodLabel; emoji: string }[] = [
  { value: 'serene', emoji: '○' },
  { value: 'focused', emoji: '◉' },
  { value: 'energized', emoji: '✦' },
  { value: 'reflective', emoji: '◎' },
  { value: 'restless', emoji: '◇' },
  { value: 'heavy', emoji: '●' },
  { value: 'luminous', emoji: '☆' },
  { value: 'drifting', emoji: '~' },
];

interface MoodLoggerProps {
  onLog: (label: MoodLabel, intensity: number, reflection: string) => void;
}

export function MoodLogger({ onLog }: MoodLoggerProps) {
  const [label, setLabel] = useState<MoodLabel | null>(null);
  const [intensity, setIntensity] = useState(3);
  const [reflection, setReflection] = useState('');
  const [expanded, setExpanded] = useState(false);

  const handleSubmit = () => {
    if (!label) return;
    onLog(label, intensity, reflection);
    setLabel(null);
    setIntensity(3);
    setReflection('');
    setExpanded(false);
  };

  if (!expanded) {
    return (
      <GlowButton variant="secondary" onClick={() => setExpanded(true)} className="text-sm">
        Log mood
      </GlowButton>
    );
  }

  return (
    <motion.div variants={fadeBlurVariants} initial="hidden" animate="visible">
      <GlassPanel className="p-5 flex flex-col gap-4 max-w-sm">
        <p className="text-xs text-champagne/50 tracking-wide uppercase">How are you?</p>

        <div className="flex flex-wrap gap-2">
          {moodOptions.map((m) => (
            <button
              key={m.value}
              onClick={() => setLabel(m.value)}
              className={`px-3 py-1.5 text-xs rounded-full border transition-colors flex items-center gap-1.5 ${label === m.value ? 'border-aurora text-aurora bg-aurora/10' : 'border-midnight text-champagne/50 hover:border-champagne/30'}`}
            >
              <span>{m.emoji}</span>
              {m.value}
            </button>
          ))}
        </div>

        <div>
          <p className="text-xs text-champagne/40 mb-2">Intensity: {intensity}</p>
          <input
            type="range"
            min={1}
            max={5}
            value={intensity}
            onChange={(e) => setIntensity(Number(e.target.value))}
            className="w-full accent-aurora"
          />
        </div>

        <textarea
          className="w-full bg-obsidian border border-midnight rounded-[12px] px-3 py-2 text-sm text-silver-mist placeholder:text-champagne/30 focus:border-aurora focus:outline-none resize-none transition-colors"
          rows={2}
          placeholder="A brief reflection..."
          value={reflection}
          onChange={(e) => setReflection(e.target.value)}
        />

        <div className="flex gap-3">
          <GlowButton onClick={handleSubmit} disabled={!label}>Save</GlowButton>
          <GlowButton variant="ghost" onClick={() => setExpanded(false)}>Cancel</GlowButton>
        </div>
      </GlassPanel>
    </motion.div>
  );
}
