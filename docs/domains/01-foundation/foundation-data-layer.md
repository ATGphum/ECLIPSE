# Domain: foundation-data-layer

## DOMAIN PURPOSE

TypeScript type definitions for all 6 entities, a localStorage persistence service with CRUD operations, UUID generation, and the seed data structure. This is the data backbone — every other domain depends on it.

## DATABASE SCHEMA

No database. All entities stored in localStorage as JSON. Keys:
- `eclipse:preferences` → UserPreferences
- `eclipse:rituals` → Ritual[]
- `eclipse:sessions` → FocusSession[]
- `eclipse:dreams` → DreamEntry[]
- `eclipse:moods` → MoodEntry[]
- `eclipse:archive` → ArchiveItem[]
- `eclipse:onboarded` → boolean

## COMPONENTS

- `src/lib/types.ts` — All entity type definitions
- `src/lib/storage.ts` — localStorage CRUD service (get, set, getAll, create, update, delete per entity)
- `src/lib/seed-data.ts` — Seed data structure and initial values (content populated later in Epic 5)

## CONTEXT & DECISIONS

- All IDs are client-generated UUIDs via the `uuid` package.
- Storage service uses generic typed CRUD functions with localStorage JSON serialization.
- `getItem` returns `null` when running server-side (`typeof window === 'undefined'`).
- Seed data is loaded via `loadSeedData()` which only runs when `isOnboarded()` is false.
