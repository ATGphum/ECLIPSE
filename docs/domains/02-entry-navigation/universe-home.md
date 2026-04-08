# Domain: universe-home

## DOMAIN PURPOSE

The main navigation hub — orbital layout with central celestial core, 6 orbiting world nodes, date/time, state summary, ambient atmosphere. Routes to all major worlds.

## COMPONENTS

- `src/app/universe/page.tsx` — Universe Home route
- `src/app/universe/layout.tsx` — Shared universe layout (wraps all world routes)
- `src/components/universe/UniverseHome.tsx` — Main hub scene
- `src/components/universe/WorldNode.tsx` — Individual orbiting world node
- `src/components/universe/CelestialCore.tsx` — Central eclipse/core object
- `src/components/universe/DateDisplay.tsx` — Editorial date/time display
- `src/components/universe/NavigationBar.tsx` — Minimal nav bar for world routes

## CROSS-DOMAIN DEPENDENCIES

- Reads: `eclipse:preferences` (foundation-data-layer)
- Reads: `eclipse:sessions`, `eclipse:rituals` for state summary

## CONTEXT & DECISIONS

- NavigationBar uses layoutId for animated indicator pill between nav items.
- Universe layout wraps all /universe/* routes with shared nav.
- WorldNode uses radial gradient glow matching each world's accent color.
- State summary reads session/ritual counts from localStorage on mount.
