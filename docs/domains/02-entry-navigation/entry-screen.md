# Domain: entry-screen

## DOMAIN PURPOSE

Full-screen cinematic entry screen — the user's first impression. Eclipse object with reactive light halo, "Enter" CTA, premium intro motion sequence.

## COMPONENTS

- `src/app/page.tsx` — Entry screen route (redirects to /universe if already onboarded)
- `src/components/entry/EclipseObject.tsx` — Central eclipse SVG/CSS object with reactive halo
- `src/components/entry/EntryScreen.tsx` — Full orchestrated entry scene

## CONTEXT & DECISIONS

- EclipseObject uses conic-gradient for the crescent highlight and cursor-reactive spring physics for halo movement.
- Entry sequence: darkness → eclipse fades in (1.5s) → title glides in → CTA appears → exit blurs out before routing.
- page.tsx checks `isOnboarded()` and redirects returning users to `/universe`.
