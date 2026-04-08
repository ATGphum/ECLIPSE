# SYSTEM LEDGER

## STATUS LEGEND

- ⚪ **UNBUILT:** Awaiting initial architecture.
- 🟡 **MUTATION IN PROGRESS:** `/architect` has unsealed the domain. Tracks are active.
- 🟢 **SEALED:** `/seal` has verified code, synced docs, and secured the perimeter.
- 🔴 **HALTED:** Blocked by test failures or human intervention.

## APPROVED TECH STACK MATRIX

| Package | Version | Purpose |
|---|---|---|
| next | 16.2.2 | App framework (App Router) |
| react | 19.2.4 | UI library |
| react-dom | 19.2.4 | React DOM renderer |
| typescript | ^5 | Type system |
| tailwindcss | ^4 | Utility-first CSS |
| framer-motion | ^12.38.0 | Animation library |
| uuid | ^13.0.0 | Client-side ID generation |
| vitest | ^4.1.3 | Unit testing |

## ACTIVE DIRECTIVES

- Local persistence only (localStorage/IndexedDB) — no backend
- Desktop-first, responsive down to mobile
- Design doctrine: `docs/design-doctrine.md`
- No auth, no payments, no external services

## System Domains Health

### Epic 1: Foundation & Atmosphere
| Domain | Status |
|---|---|
| foundation-data-layer | ⚪ UNBUILT |
| foundation-motion-system | ⚪ UNBUILT |
| foundation-design-primitives | ⚪ UNBUILT |

### Epic 2: Entry & Navigation
| Domain | Status |
|---|---|
| entry-screen | ⚪ UNBUILT |
| onboarding-flow | ⚪ UNBUILT |
| universe-home | ⚪ UNBUILT |

### Epic 3: Core Worlds
| Domain | Status |
|---|---|
| focus-chamber | ⚪ UNBUILT |
| rituals-world | ⚪ UNBUILT |
| dream-atlas | ⚪ UNBUILT |

### Epic 4: Memory & Customization
| Domain | Status |
|---|---|
| archive-gallery | ⚪ UNBUILT |
| chronicle-timeline | ⚪ UNBUILT |
| theme-lab | ⚪ UNBUILT |

### Epic 5: Seed Content & Polish
| Domain | Status |
|---|---|
| seed-content | ⚪ UNBUILT |
| integration-polish | ⚪ UNBUILT |
