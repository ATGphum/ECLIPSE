'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useReducedMotion } from '@/contexts/ReducedMotionContext';
import { TRANSITIONS } from '@/lib/motion';

interface WorldNodeProps {
  label: string;
  href: string;
  symbol: string;
  color: string;
  delay?: number;
}

export function WorldNode({ label, href, symbol, color, delay = 0 }: WorldNodeProps) {
  const { reducedMotion } = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, filter: 'blur(8px)' }}
      animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
      transition={{
        duration: reducedMotion ? 0.2 : 0.6,
        delay: reducedMotion ? 0 : delay,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <Link href={href} className="group block">
        <motion.div
          className="flex flex-col items-center gap-3 cursor-pointer"
          whileHover={{ scale: 1.08, y: -4 }}
          whileTap={{ scale: 0.95 }}
          transition={TRANSITIONS.micro}
        >
          <div
            className="w-14 h-14 rounded-full flex items-center justify-center border border-midnight group-hover:border-aurora/40 transition-colors duration-200"
            style={{
              background: `radial-gradient(circle, ${color}15 0%, transparent 70%)`,
              boxShadow: `0 0 30px ${color}08`,
            }}
          >
            <span className="text-xl" style={{ color }}>{symbol}</span>
          </div>
          <span className="text-xs text-champagne/60 group-hover:text-champagne transition-colors duration-200 tracking-wide">
            {label}
          </span>
        </motion.div>
      </Link>
    </motion.div>
  );
}
