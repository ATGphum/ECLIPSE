# Domain: chronicle-timeline

## DOMAIN PURPOSE

Timeline visualization of activity history — sessions, completed rituals, mood entries. Mood logging UI. Elegant, non-chart representation.

## COMPONENTS

- `src/app/universe/chronicle/page.tsx` — Chronicle route
- `src/components/chronicle/ChronicleTimeline.tsx` — Timeline orchestrator
- `src/components/chronicle/TimelineEntry.tsx` — Individual timeline entry
- `src/components/chronicle/MoodLogger.tsx` — Mood entry creation UI

## CONTEXT & DECISIONS

- Timeline entries grouped by date, sorted newest first.
- MoodLogger expands inline from a button — no modal.
- TimelineEntry uses a vertical line + dot visual pattern.
