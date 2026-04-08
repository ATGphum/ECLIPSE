# Domain: onboarding-flow

## DOMAIN PURPOSE

Multi-step onboarding: archetype selection, orbit selection, optional universe naming, dramatic arrival transition. Sets UserPreferences and marks user as onboarded.

## COMPONENTS

- `src/app/onboarding/page.tsx` — Onboarding route
- `src/components/onboarding/OnboardingFlow.tsx` — Step orchestrator
- `src/components/onboarding/ArchetypeStep.tsx` — 5-option archetype selector
- `src/components/onboarding/OrbitStep.tsx` — 5-option orbit selector
- `src/components/onboarding/NameStep.tsx` — Optional universe naming
- `src/components/onboarding/ArrivalStep.tsx` — Dramatic arrival transition

## CROSS-DOMAIN DEPENDENCIES

- Reads/writes: `eclipse:preferences` (foundation-data-layer)
- Writes: `eclipse:onboarded` (foundation-data-layer)

## CONTEXT & DECISIONS

- 4-step flow: archetype → orbit → name → arrival. Steps transition with blur crossfade.
- Seed data is loaded before preferences are saved (loadSeedData checks isOnboarded).
- Arrival step auto-navigates to /universe after 3s.
- Name step is optional — empty string is valid.
