'use client';

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { useReducedMotion } from '@/contexts/ReducedMotionContext';

interface EclipseObjectProps {
  size?: number;
}

export function EclipseObject({ size = 280 }: EclipseObjectProps) {
  const { reducedMotion } = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 40, damping: 25 };
  const haloX = useSpring(useTransform(mouseX, [-400, 400], [-8, 8]), springConfig);
  const haloY = useSpring(useTransform(mouseY, [-400, 400], [-8, 8]), springConfig);
  const glowIntensity = useSpring(
    useTransform(mouseX, [-400, 0, 400], [0.3, 0.6, 0.3]),
    springConfig,
  );

  useEffect(() => {
    if (reducedMotion) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      mouseX.set(e.clientX - centerX);
      mouseY.set(e.clientY - centerY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY, reducedMotion]);

  return (
    <div ref={containerRef} className="relative" style={{ width: size, height: size }}>
      {/* Outer halo glow */}
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{
          x: reducedMotion ? 0 : haloX,
          y: reducedMotion ? 0 : haloY,
          background: `radial-gradient(circle, rgba(125, 211, 192, 0.12) 0%, rgba(139, 92, 246, 0.06) 40%, transparent 70%)`,
          filter: 'blur(40px)',
          scale: 1.8,
        }}
        animate={
          reducedMotion
            ? { opacity: 0.5 }
            : { opacity: [0.3, 0.6, 0.3] }
        }
        transition={
          reducedMotion
            ? undefined
            : { duration: 4, ease: 'easeInOut', repeat: Infinity }
        }
      />

      {/* Corona ring */}
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{
          background: `radial-gradient(circle, transparent 45%, rgba(125, 211, 192, 0.08) 50%, rgba(139, 92, 246, 0.04) 55%, transparent 65%)`,
          scale: 1.4,
        }}
        animate={
          reducedMotion
            ? undefined
            : { rotate: 360 }
        }
        transition={
          reducedMotion
            ? undefined
            : { duration: 60, ease: 'linear', repeat: Infinity }
        }
      />

      {/* Eclipse body — dark sphere */}
      <div
        className="absolute inset-[10%] rounded-full"
        style={{
          background: `radial-gradient(circle at 40% 35%, #1A1A2E 0%, #0A0A0F 60%, #050508 100%)`,
          boxShadow: `
            0 0 60px rgba(0, 0, 0, 0.8),
            inset 0 0 30px rgba(0, 0, 0, 0.5),
            0 0 120px rgba(125, 211, 192, 0.05)
          `,
        }}
      />

      {/* Light edge — crescent highlight */}
      <motion.div
        className="absolute inset-[10%] rounded-full overflow-hidden"
        style={{ opacity: reducedMotion ? 0.6 : glowIntensity }}
      >
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background: `conic-gradient(from 200deg, transparent 0deg, rgba(232, 232, 237, 0.15) 30deg, rgba(201, 185, 154, 0.1) 60deg, transparent 120deg, transparent 360deg)`,
          }}
        />
      </motion.div>
    </div>
  );
}
