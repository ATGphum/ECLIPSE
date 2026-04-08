'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CelestialCore } from './CelestialCore';
import { WorldNode } from './WorldNode';
import { DateDisplay } from './DateDisplay';
import { GlowOrb } from '@/components/motion/GlowOrb';
import { ParallaxLayer } from '@/components/motion/ParallaxLayer';
import { getPreferences } from '@/lib/storage';
import { sessions as sessionStore, rituals as ritualStore } from '@/lib/storage';
import { staggerContainer } from '@/lib/motion';

const worlds = [
  { label: 'Focus', href: '/universe/focus', symbol: '◉', color: '#7DD3C0' },
  { label: 'Rituals', href: '/universe/rituals', symbol: '✦', color: '#C9B99A' },
  { label: 'Dream Atlas', href: '/universe/dreams', symbol: '◎', color: '#8B5CF6' },
  { label: 'Archive', href: '/universe/archive', symbol: '▫', color: '#E8E8ED' },
  { label: 'Chronicle', href: '/universe/chronicle', symbol: '◷', color: '#E8735A' },
  { label: 'Theme Lab', href: '/universe/themes', symbol: '◈', color: '#7DD3C0' },
];

export function UniverseHome() {
  const [universeName, setUniverseName] = useState('');
  const [sessionCount, setSessionCount] = useState(0);
  const [ritualCount, setRitualCount] = useState(0);

  useEffect(() => {
    const prefs = getPreferences();
    if (prefs?.universeName) setUniverseName(prefs.universeName);

    setSessionCount(
      sessionStore.getAll().filter((s) => s.status === 'completed').length,
    );
    setRitualCount(
      ritualStore.getAll().filter((r) => r.status === 'active').length,
    );
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden">
      {/* Atmospheric background */}
      <ParallaxLayer intensity={0.01} className="fixed inset-0 pointer-events-none">
        <GlowOrb
          color="rgba(125, 211, 192, 0.06)"
          size={500}
          blur={120}
          className="top-[20%] left-[15%]"
        />
        <GlowOrb
          color="rgba(139, 92, 246, 0.05)"
          size={400}
          blur={100}
          className="bottom-[20%] right-[15%]"
          delay={3}
        />
        <GlowOrb
          color="rgba(232, 115, 90, 0.03)"
          size={300}
          blur={80}
          className="top-[60%] left-[60%]"
          delay={5}
        />
      </ParallaxLayer>

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center gap-12 max-w-xl w-full">
        {/* Date */}
        <DateDisplay />

        {/* Central core */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <CelestialCore />
        </motion.div>

        {/* Universe name */}
        {universeName && (
          <motion.p
            className="font-display text-sm text-champagne/50 tracking-[0.15em] uppercase"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
          >
            {universeName}
          </motion.p>
        )}

        {/* World nodes */}
        <motion.div
          className="grid grid-cols-3 gap-8 md:gap-12"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          {worlds.map((world, i) => (
            <WorldNode
              key={world.href}
              label={world.label}
              href={world.href}
              symbol={world.symbol}
              color={world.color}
              delay={0.4 + i * 0.1}
            />
          ))}
        </motion.div>

        {/* State summary */}
        <motion.div
          className="flex gap-8 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          <div>
            <p className="font-mono text-2xl font-light text-silver-mist/30">{sessionCount}</p>
            <p className="text-xs text-champagne/40 mt-1">sessions</p>
          </div>
          <div>
            <p className="font-mono text-2xl font-light text-silver-mist/30">{ritualCount}</p>
            <p className="text-xs text-champagne/40 mt-1">active rituals</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
