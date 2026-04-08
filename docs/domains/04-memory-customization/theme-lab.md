# Domain: theme-lab

## DOMAIN PURPOSE

Visual customization surface — palette presets (archetype-based), motion/blur/particle intensity sliders, contrast mode, typography tone. Live preview of all changes.

## COMPONENTS

- `src/app/universe/themes/page.tsx` — Theme Lab route
- `src/components/themes/ThemeLab.tsx` — Theme Lab orchestrator
- `src/components/themes/ThemeSlider.tsx` — Styled range slider
- `src/components/themes/PaletteSelector.tsx` — Archetype palette presets

## CONTEXT & DECISIONS

- Palette presets are archetype-based — selecting a palette changes the `theme` preference.
- Custom slider thumb uses webkit pseudo-element styling with aurora glow.
- Changes are saved to localStorage via updatePreferences on "Apply changes".
