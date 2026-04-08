'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { fadeBlurVariants } from '@/lib/motion';

export function DateDisplay() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const interval = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(interval);
  }, []);

  if (!now) return null;

  const day = now.toLocaleDateString('en-US', { weekday: 'long' });
  const date = now.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
  const time = now.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  return (
    <motion.div
      className="text-center select-none"
      variants={fadeBlurVariants}
      initial="hidden"
      animate="visible"
    >
      <p className="font-mono text-xs text-champagne/50 tracking-[0.2em] uppercase mb-1">
        {day}
      </p>
      <p className="font-display text-lg text-silver-mist/80 tracking-tight">
        {date}
      </p>
      <p className="font-mono text-3xl font-light text-silver-mist/40 tracking-wider mt-1">
        {time}
      </p>
    </motion.div>
  );
}
