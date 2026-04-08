# Domain: seed-content

## DOMAIN PURPOSE

Curated seed data loaded on first launch. Already implemented in `src/lib/seed-data.ts` during foundation-data-layer.

## COMPONENTS

- `src/lib/seed-data.ts` — Seed data with curated rituals, dreams, sessions, moods

## CONTEXT & DECISIONS

- Seed data is loaded during onboarding completion via `loadSeedData()`.
- Content is curated and poetic per the brief: "Morning Alignment", "Deep Work Descent", "A room made of reflected rain", etc.
- loadSeedData checks `isOnboarded()` to prevent double-seeding.
