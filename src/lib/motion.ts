import type { Variants, Transition } from 'framer-motion';

// ── Easing Constants ───────────────────────────────

export const EASE = {
  smooth: [0.25, 0.1, 0.25, 1] as const,
  dramatic: [0.16, 1, 0.3, 1] as const,
  spring: [0.34, 1.56, 0.64, 1] as const,
  exit: [0.55, 0, 1, 0.45] as const,
};

// ── Transition Presets ─────────────────────────────

export const TRANSITIONS = {
  micro: { duration: 0.15, ease: EASE.smooth } satisfies Transition,
  panel: { duration: 0.35, ease: EASE.dramatic } satisfies Transition,
  page: { duration: 0.6, ease: EASE.dramatic } satisfies Transition,
  slow: { duration: 1.2, ease: EASE.smooth } satisfies Transition,
  ambient: { duration: 8, ease: 'linear', repeat: Infinity, repeatType: 'reverse' } satisfies Transition,
};

// ── Page Transition Variants ───────────────────────

export const pageVariants: Variants = {
  initial: {
    opacity: 0,
    filter: 'blur(8px)',
    y: 12,
  },
  animate: {
    opacity: 1,
    filter: 'blur(0px)',
    y: 0,
    transition: TRANSITIONS.page,
  },
  exit: {
    opacity: 0,
    filter: 'blur(6px)',
    y: -8,
    transition: { duration: 0.4, ease: EASE.exit },
  },
};

// ── Fade + Blur Variants ───────────────────────────

export const fadeBlurVariants: Variants = {
  hidden: {
    opacity: 0,
    filter: 'blur(6px)',
  },
  visible: {
    opacity: 1,
    filter: 'blur(0px)',
    transition: TRANSITIONS.panel,
  },
};

// ── Stagger Container ──────────────────────────────

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

// ── Stagger Item ───────────────────────────────────

export const staggerItem: Variants = {
  hidden: {
    opacity: 0,
    y: 16,
    filter: 'blur(4px)',
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: TRANSITIONS.panel,
  },
};

// ── Scale Tap ──────────────────────────────────────

export const scaleTap = {
  whileTap: { scale: 0.98 },
  transition: TRANSITIONS.micro,
};

// ── Glow Hover ─────────────────────────────────────

export const glowHover = {
  whileHover: {
    boxShadow: '0 0 40px rgba(125, 211, 192, 0.12)',
    y: -2,
    transition: TRANSITIONS.micro,
  },
};

// ── Float Animation ────────────────────────────────

export const floatVariants: Variants = {
  animate: {
    y: [0, -10, 0],
    transition: {
      duration: 8,
      ease: 'easeInOut',
      repeat: Infinity,
    },
  },
};

// ── Drift Animation ────────────────────────────────

export const driftVariants: Variants = {
  animate: {
    x: [0, 10, -5, -10, 0],
    y: [0, -5, 5, -3, 0],
    transition: {
      duration: 20,
      ease: 'linear',
      repeat: Infinity,
    },
  },
};

// ── Glow Pulse ─────────────────────────────────────

export const glowPulseVariants: Variants = {
  animate: {
    opacity: [0.4, 0.8, 0.4],
    transition: {
      duration: 3,
      ease: 'easeInOut',
      repeat: Infinity,
    },
  },
};
