# Domain: rituals-world

## DOMAIN PURPOSE

Ritual management — create/edit/delete rituals, group by time-of-day, drag-to-reorder, mark complete with micro-celebration, filter controls, archive.

## COMPONENTS

- `src/app/universe/rituals/page.tsx` — Rituals route
- `src/components/rituals/RitualsWorld.tsx` — Main rituals orchestrator
- `src/components/rituals/RitualCard.tsx` — Individual ritual display with complete/edit actions
- `src/components/rituals/RitualForm.tsx` — Create/edit ritual form
- `src/components/rituals/RitualGroup.tsx` — Time-of-day group container

## CROSS-DOMAIN DEPENDENCIES

- Reads/writes: `eclipse:rituals` (foundation-data-layer)

## CONTEXT & DECISIONS

- Rituals grouped by time-of-day (morning/day/evening/anytime) with staggered animations.
- Completion triggers a radial glow celebration pulse, then updates status.
- Energy type filter bar across all groups. Actions (edit/archive/delete) revealed on group hover.
