# Domain: foundation-motion-system

## DOMAIN PURPOSE

Framer Motion primitives, page transition wrapper, ambient animation components, parallax hook, and reduced-motion context provider. The motion backbone for the entire app.

## COMPONENTS

- `src/lib/motion.ts` — Shared animation variants and transition presets
- `src/components/motion/PageTransition.tsx` — Animated route wrapper (blur crossfade)
- `src/components/motion/AmbientFloat.tsx` — Wrapper that applies slow float animation
- `src/components/motion/ParallaxLayer.tsx` — Cursor-reactive parallax layer
- `src/components/motion/GlowOrb.tsx` — Ambient glowing orb for atmospheric decoration
- `src/contexts/ReducedMotionContext.tsx` — Context provider for motion preferences

## CONTEXT & DECISIONS

- All motion components check `useReducedMotion()` and render static fallbacks.
- ParallaxLayer uses spring physics for smooth cursor tracking.
- GlowOrb uses radial gradients + blur for atmospheric glow effects.
- Easing constants in `src/lib/motion.ts` match the design doctrine curves.
