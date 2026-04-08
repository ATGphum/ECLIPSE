# Domain: focus-chamber

## DOMAIN PURPOSE

Immersive focus session space — timer, intention input, ambient transformation during session, completion moment, after-session reflection, session history.

## COMPONENTS

- `src/app/universe/focus/page.tsx` — Focus Chamber route
- `src/components/focus/FocusChamber.tsx` — Main focus chamber orchestrator
- `src/components/focus/SessionSetup.tsx` — Duration selection + intention input
- `src/components/focus/ActiveSession.tsx` — Timer display + ambient state during session
- `src/components/focus/SessionComplete.tsx` — Completion moment + reflection card
- `src/components/focus/SessionHistory.tsx` — Recent session list
- `src/lib/use-timer.ts` — Timer hook (countdown logic)

## CROSS-DOMAIN DEPENDENCIES

- Reads/writes: `eclipse:sessions` (foundation-data-layer)

## CONTEXT & DECISIONS

- Timer logic extracted as pure functions for testability (13 tests). React hook wraps in useState/setInterval.
- SVG circle ring for progress visualization — strokeDashoffset for animated fill.
- Session state machine: setup → active → complete. Sessions persisted to localStorage on start, updated on complete/abandon.
- Completion moment uses scale + boxShadow animation for a radiant pulse effect.
