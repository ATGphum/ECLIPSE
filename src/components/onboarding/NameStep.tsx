'use client';

import { motion } from 'framer-motion';
import { staggerContainer, staggerItem } from '@/lib/motion';
import { TextInput } from '@/components/ui/TextInput';

interface NameStepProps {
  value: string;
  onChange: (value: string) => void;
}

export function NameStep({ value, onChange }: NameStepProps) {
  return (
    <motion.div
      className="flex flex-col items-center gap-10"
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
    >
      <motion.div className="text-center" variants={staggerItem}>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-silver-mist tracking-[-0.03em] mb-3">
          Name your universe
        </h2>
        <p className="text-champagne/70 text-sm">
          Optional. Leave empty and it remains unnamed.
        </p>
      </motion.div>

      <motion.div variants={staggerItem} className="w-full max-w-xs">
        <TextInput
          placeholder="e.g. The Stillpoint"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="text-center text-lg"
        />
      </motion.div>
    </motion.div>
  );
}
