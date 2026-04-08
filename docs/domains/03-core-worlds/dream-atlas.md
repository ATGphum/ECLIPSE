# Domain: dream-atlas

## DOMAIN PURPOSE

Freeform visual canvas of floating dream entries — draggable cards with color tags, expand-for-detail, create/edit/archive.

## COMPONENTS

- `src/app/universe/dreams/page.tsx` — Dream Atlas route
- `src/components/dreams/DreamAtlas.tsx` — Canvas orchestrator
- `src/components/dreams/DreamCard.tsx` — Draggable floating card
- `src/components/dreams/DreamDetail.tsx` — Expanded detail overlay
- `src/components/dreams/DreamCreateForm.tsx` — Create new dream entry

## CONTEXT & DECISIONS

- DreamCard uses Framer Motion `drag` with momentum and elastic constraints.
- Drag end persists new x/y position to localStorage.
- Detail overlay uses backdrop blur + scale animation.
- Canvas uses absolute positioning for freeform card layout.
