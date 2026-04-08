'use client';

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useEffect, type ReactNode } from 'react';
import { useReducedMotion } from '@/contexts/ReducedMotionContext';

interface ParallaxLayerProps {
  children: ReactNode;
  className?: string;
  intensity?: number; // 0–1, how much this layer reacts to cursor
}

export function ParallaxLayer({ children, className, intensity = 0.02 }: ParallaxLayerProps) {
  const { reducedMotion } = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 50, damping: 30, mass: 1 };
  const x = useSpring(useTransform(mouseX, (v) => v * intensity), springConfig);
  const y = useSpring(useTransform(mouseY, (v) => v * intensity), springConfig);

  useEffect(() => {
    if (reducedMotion) return;

    const handleMouseMove = (e: MouseEvent) => {
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      mouseX.set(e.clientX - centerX);
      mouseY.set(e.clientY - centerY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY, reducedMotion]);

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div className={className} style={{ x, y }}>
      {children}
    </motion.div>
  );
}
