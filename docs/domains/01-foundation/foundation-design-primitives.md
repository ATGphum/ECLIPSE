# Domain: foundation-design-primitives

## DOMAIN PURPOSE

Shared UI atoms that implement the design doctrine: GlassPanel, GlowButton, IconButton, SkeletonGlow. These are the building blocks every world uses.

## COMPONENTS

- `src/components/ui/GlassPanel.tsx` — Frosted glass card surface with doctrine-compliant styling
- `src/components/ui/GlowButton.tsx` — Primary/secondary/ghost button with glow hover and press effects
- `src/components/ui/SkeletonGlow.tsx` — Pulsing glow skeleton for loading states
- `src/components/ui/TextInput.tsx` — Styled text input following doctrine

## CONTEXT & DECISIONS

- GlowButton uses explicit prop interface instead of extending ButtonHTMLAttributes to avoid Framer Motion type conflicts.
- GlassPanel supports hover mode with glow effect and keyboard activation for accessibility.
