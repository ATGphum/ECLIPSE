# CONSTITUTION — CORE BUSINESS MODEL

> This file is generated during `/market-test` Phase 0. It is the single source of truth for business rules, user roles, and product logic. Updated only during `/seal`.

---

## 1. CORE VALUE PROPOSITION

ECLIPSE solves the problem of digital environments feeling utilitarian and soul-deadening. Every productivity tool, journal, and personal organizer looks like a spreadsheet wearing a skin. ECLIPSE is a **personal atmospheric operating system** — a cinematic, browser-based universe where focus sessions, rituals, creative fragments, and self-reflection exist inside a living, breathing digital world.

The unique angle: **the interface IS the product.** The visual experience — celestial minimalism, couture futurism, liquid transitions, kinetic typography — is not a wrapper around functionality. It is the reason someone opens the app. Utility is embedded inside art.

No one pays for this in the MVP. The market test validates whether people are emotionally compelled enough to return daily to a personal digital environment that treats their inner life as worthy of world-class design.

## 2. TARGET USER

**Primary user:** A design-sensitive individual who craves beauty in their digital tools. They are likely a creative professional, designer, developer, writer, or aesthete — someone who notices when software feels cheap and is delighted when it feels authored.

**Context:** They already use productivity tools but find them emotionally flat. They want a personal space that feels like entering a world, not opening a spreadsheet.

**Pain point:** No personal tool matches the visual quality of the films, music, and art they consume. Their inner life deserves better than Notion in dark mode.

**Desired outcome:** Opening ECLIPSE feels like a ritual in itself — calming, centering, and visually extraordinary. They return because the experience is irreplaceable, not because of feature lock-in.

## 3. UNIT ECONOMICS

**MVP pricing:** Free. No monetization. This is a market test to validate emotional engagement and retention.

**Cost drivers:** Zero — no backend, no auth, no external services. Static hosting only. Browser storage (localStorage / IndexedDB) handles all persistence.

**Future monetization (out of scope):** Premium themes, cloud sync, mobile app, or subscription for advanced features. Not relevant to this build.

## 4. USER ROLES & PERMISSIONS

**Single role: User.** There is no multi-user system, no authentication, and no admin panel. One person uses the app locally. All data lives in their browser.

The user can:
- Navigate all worlds (Universe Home, Focus Chamber, Rituals, Dream Atlas, Archive, Chronicle, Theme Lab)
- Create, edit, delete, and archive rituals
- Start, pause, resume, and complete focus sessions
- Create, position, edit, and archive dream entries
- Log mood/state entries with reflections
- Browse and inspect archived items
- Customize the visual atmosphere (theme, motion, particles, blur, contrast, typography)
- Complete the onboarding flow (archetype selection, orbit selection, universe naming)
- All data persists locally via browser storage

## 5. CORE WORKFLOWS

### Workflow 1: First-Time Entry & Onboarding
1. User lands on full-screen cinematic entry screen with eclipse object
2. User clicks "Enter" CTA
3. User selects an identity archetype (Stillness, Fire, Drift, Clarity, Velvet Night) — this sets initial palette and atmosphere
4. User chooses an orbit emphasis (Focus, Reflection, Creation, Calm, Momentum) — this affects seeded content priority
5. User optionally names their universe
6. Dramatic arrival transition plays — world forms around them
7. User arrives at Universe Home with pre-seeded content active
8. **End state:** User preferences saved to local storage, universe initialized

### Workflow 2: Focus Session
1. User navigates to Focus Chamber from Universe Home
2. User selects session duration (preset or custom)
3. User writes an intention for the session
4. User starts session — environment contracts into calm, peripheral elements recede
5. Timer runs — user can pause/resume
6. Session completes — elegant completion moment plays
7. After-session reflection card appears — user can add notes
8. Session is logged to local storage and appears in Archive and Chronicle
9. **End state:** FocusSession record saved, visible in history

### Workflow 3: Ritual Management
1. User navigates to Rituals world
2. User creates a ritual (title, description, category, time-of-day, energy type)
3. Rituals display grouped by time-of-day (morning / day / evening / anytime)
4. User can reorder rituals via drag (magnetic, inertial feel)
5. User marks ritual complete — satisfying micro-celebration animation
6. Completed rituals move to archive and appear in Chronicle
7. User can filter by type, mood, or time-of-day
8. **End state:** Ritual records managed in local storage

### Workflow 4: Dream Atlas Composition
1. User navigates to Dream Atlas
2. User creates a new dream entry (title, body, color tag)
3. Entry appears as a floating card in the atlas canvas
4. User can reposition cards by dragging (inertial, premium feel)
5. User can expand cards to edit details
6. User can archive entries
7. **End state:** DreamEntry records with spatial positions saved locally

### Workflow 5: Chronicle Review
1. User navigates to Chronicle
2. Timeline displays aggregated history: sessions, completed rituals, mood entries
3. User can hover/interact with historical moments for detail
4. Visualization is elegant and artistic — not analytical charts
5. **End state:** Read-only review of accumulated activity

## 6. DATA MODEL SKETCH

- A **User** has one **UserPreferences** record (archetype, orbit, theme settings, universe name)
- A **User** has many **Rituals**. A Ritual has a title, description, category, time-of-day, energy type, status, sort order, and can be archived or completed.
- A **User** has many **FocusSessions**. A FocusSession has an intention, planned duration, actual duration, status, timestamps, and optional notes.
- A **User** has many **DreamEntries**. A DreamEntry has a title, body, color tag, x/y position, z-index, and can be archived.
- A **User** has many **MoodEntries**. A MoodEntry has a symbolic label, intensity level, optional reflection text, and timestamp.
- A **User** has many **ArchiveItems**. An ArchiveItem references a source type (ritual, session, dream, mood) and source ID, with a title and preview text.

All entities are stored locally (localStorage or IndexedDB). There is no relational database. IDs are client-generated UUIDs.

## 7. NON-FUNCTIONAL REQUIREMENTS

- **Performance:** 60fps animations on modern desktop browsers. Graceful degradation on weaker devices. Reduced motion option must disable all non-essential animation.
- **Accessibility:** WCAG 2.1 AA contrast in all readable text. Keyboard navigation for all core actions. Visible focus indicators (elegant, not default outlines). No critical information conveyed only through motion.
- **SEO:** Not applicable — this is a local-only app, not a content site.
- **Mobile/Desktop priority:** Desktop-first. Desktop gets full cinematic treatment. Tablet preserves beauty with simplified depth. Mobile gets stacked layouts with lighter particles — still premium, never broken.
- **Browser support:** Modern evergreen browsers (Chrome, Firefox, Safari, Edge). No IE11.
- **Persistence:** localStorage or IndexedDB. No server. No sync. Data lives in the browser.

## 8. MVP SCOPE BOUNDARY

### IN SCOPE

1. **Cinematic entry screen** — full-screen eclipse object, reactive light halo, "Enter" CTA, premium intro motion
2. **Onboarding flow** — archetype selection (5 options), orbit selection (5 options), optional universe naming, dramatic arrival transition
3. **Universe Home** — orbit/node-based navigation hub, celestial core object, orbiting world nodes, date/time display, ambient atmosphere, hover reactions, state summary
4. **Focus Chamber** — session duration selection, intention input, start/pause/resume/end controls, ambient environment transformation during session, timer display, completion moment, after-session reflection card, session history
5. **Rituals system** — create/edit/delete rituals, category assignment, time-of-day grouping (morning/day/evening/anytime), energy type, mark complete with micro-celebration, reorder via drag, filter by type/mood, archive rituals
6. **Dream Atlas** — create/edit/archive note fragments, floating card canvas, drag to reposition (inertial), color tagging, expand for detail, layered composition
7. **Archive** — gallery/catalog layout, browse by type, filter by date, detail overlays, completion history view
8. **Chronicle** — timeline visualization of sessions/rituals/moods, hoverable history moments, elegant non-chart representation
9. **Theme Lab** — palette switching, motion intensity control, blur intensity, particle density, contrast mode, typography tone, live preview of changes
10. **Seed content** — curated example rituals, dream fragments, past focus sessions, mood entries, pre-configured theme
11. **Local persistence** — all data stored in browser (localStorage/IndexedDB), no server required
12. **Premium transitions** — liquid page transitions between all worlds, world-transition continuity, cursor-reactive parallax, ambient background motion
13. **Responsive layout** — desktop-first with tablet and mobile adaptations
14. **Reduced motion support** — respects prefers-reduced-motion, provides manual toggle
15. **Keyboard navigation** — all core actions accessible via keyboard

### OUT OF SCOPE (deferred)

- Authentication / user accounts
- Backend / API / database server
- Cloud sync across devices
- Payment processing / monetization
- Push notifications
- Audio / sound design
- Social features / sharing
- Real image uploads (image placeholders only in Dream Atlas)
- Native mobile app
- Dark/light mode toggle (the app IS dark by default — Theme Lab controls palette within the dark paradigm)
- Offline service worker / PWA
- Analytics / telemetry
- i18n / localization
- AI-powered features

---

### INTERNAL CONSISTENCY AUDIT

| Workflow / Data Model Entity | MVP Scope Item |
|---|---|
| Entry screen + onboarding | #1 Cinematic entry, #2 Onboarding flow |
| Universe Home navigation | #3 Universe Home |
| Focus sessions (create, run, complete, reflect) | #4 Focus Chamber |
| Ritual CRUD + grouping + completion | #5 Rituals system |
| Dream entry CRUD + canvas positioning | #6 Dream Atlas |
| Archive browsing + detail views | #7 Archive |
| Chronicle timeline + history | #8 Chronicle |
| Theme customization + live preview | #9 Theme Lab |
| UserPreferences (archetype, orbit, theme) | #2 Onboarding, #9 Theme Lab |
| FocusSession entity | #4 Focus Chamber |
| Ritual entity | #5 Rituals |
| DreamEntry entity | #6 Dream Atlas |
| MoodEntry entity | #8 Chronicle (input), #7 Archive |
| ArchiveItem entity | #7 Archive |
| Seeded content | #10 Seed content |
| localStorage/IndexedDB | #11 Local persistence |
| Page transitions + ambient motion | #12 Premium transitions |
| Responsive design | #13 Responsive layout |
| Accessibility | #14 Reduced motion, #15 Keyboard nav |

**Result:** All 6 data entities, all 5 workflows, and all functional areas map to explicit IN SCOPE items. No gaps detected.
