'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ThemeSlider } from './ThemeSlider';
import { PaletteSelector } from './PaletteSelector';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { GlowButton } from '@/components/ui/GlowButton';
import { PageTransition } from '@/components/motion/PageTransition';
import { getPreferences, updatePreferences } from '@/lib/storage';
import type { Archetype, ContrastMode, TypographyTone } from '@/lib/types';
import { staggerContainer, staggerItem } from '@/lib/motion';

export function ThemeLab() {
  const [theme, setTheme] = useState<Archetype>('stillness');
  const [motionIntensity, setMotionIntensity] = useState(70);
  const [blurLevel, setBlurLevel] = useState(30);
  const [particleDensity, setParticleDensity] = useState(50);
  const [contrastMode, setContrastMode] = useState<ContrastMode>('default');
  const [typographyTone, setTypographyTone] = useState<TypographyTone>('elegant');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const prefs = getPreferences();
    if (prefs) {
      setTheme(prefs.theme);
      setMotionIntensity(prefs.motionIntensity);
      setBlurLevel(prefs.blurLevel);
      setParticleDensity(prefs.particleDensity);
      setContrastMode(prefs.contrastMode);
      setTypographyTone(prefs.typographyTone);
    }
  }, []);

  const handleSave = () => {
    updatePreferences({
      theme,
      motionIntensity,
      blurLevel,
      particleDensity,
      contrastMode,
      typographyTone,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <PageTransition className="min-h-[80vh] px-6 py-12">
      <div className="max-w-lg mx-auto">
        <motion.div
          className="flex flex-col gap-8"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.h2
            className="font-display text-3xl font-bold text-silver-mist tracking-[-0.03em]"
            variants={staggerItem}
          >
            Theme Lab
          </motion.h2>

          <motion.p className="text-sm text-champagne/50" variants={staggerItem}>
            Adjust the atmosphere of your universe
          </motion.p>

          {/* Palette */}
          <motion.div variants={staggerItem}>
            <PaletteSelector selected={theme} onSelect={setTheme} />
          </motion.div>

          {/* Sliders */}
          <motion.div variants={staggerItem}>
            <GlassPanel className="p-5 flex flex-col gap-5">
              <ThemeSlider label="Motion intensity" value={motionIntensity} onChange={setMotionIntensity} />
              <ThemeSlider label="Blur level" value={blurLevel} onChange={setBlurLevel} />
              <ThemeSlider label="Particle density" value={particleDensity} onChange={setParticleDensity} />
            </GlassPanel>
          </motion.div>

          {/* Contrast */}
          <motion.div variants={staggerItem}>
            <p className="text-xs text-champagne/60 tracking-wide uppercase mb-3">Contrast</p>
            <div className="flex gap-2">
              {(['default', 'high'] as ContrastMode[]).map((m) => (
                <button
                  key={m}
                  onClick={() => setContrastMode(m)}
                  className={`px-4 py-2 text-xs rounded-[12px] border transition-colors ${contrastMode === m ? 'border-aurora text-aurora bg-aurora/10' : 'border-midnight text-champagne/50 hover:border-champagne/30'}`}
                >
                  {m.charAt(0).toUpperCase() + m.slice(1)}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Typography tone */}
          <motion.div variants={staggerItem}>
            <p className="text-xs text-champagne/60 tracking-wide uppercase mb-3">Typography tone</p>
            <div className="flex gap-2">
              {(['sharp', 'elegant', 'minimal'] as TypographyTone[]).map((t) => (
                <button
                  key={t}
                  onClick={() => setTypographyTone(t)}
                  className={`px-4 py-2 text-xs rounded-[12px] border transition-colors ${typographyTone === t ? 'border-aurora text-aurora bg-aurora/10' : 'border-midnight text-champagne/50 hover:border-champagne/30'}`}
                >
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Save */}
          <motion.div className="flex items-center gap-4" variants={staggerItem}>
            <GlowButton onClick={handleSave}>
              {saved ? 'Saved' : 'Apply changes'}
            </GlowButton>
            {saved && (
              <motion.span
                className="text-xs text-aurora"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                Atmosphere updated
              </motion.span>
            )}
          </motion.div>
        </motion.div>
      </div>
    </PageTransition>
  );
}
