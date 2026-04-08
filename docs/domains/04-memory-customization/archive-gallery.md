# Domain: archive-gallery

## DOMAIN PURPOSE

Museum-like gallery for saved items — completed sessions, archived rituals, archived dreams, mood entries. Browse by type, filter by date, detail overlays.

## COMPONENTS

- `src/app/universe/archive/page.tsx` — Archive route
- `src/components/archive/ArchiveGallery.tsx` — Gallery orchestrator with filters
- `src/components/archive/ArchiveCard.tsx` — Individual archive item display

## CONTEXT & DECISIONS

- Archive aggregates from all 4 entity stores (sessions, rituals, dreams, moods) into a unified view.
- Type-based color coding: session=#7DD3C0, ritual=#C9B99A, dream=#8B5CF6, mood=#E8735A.
