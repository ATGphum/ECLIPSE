> LIVING DOCUMENT: This doctrine was generated from the initial product prompt. It provides
> strong defaults for visual consistency. When implementation reveals that a rule produces a
> worse user experience, deviate and update this file. Document what changed and why.

# DESIGN DOCTRINE — ECLIPSE

---

## 1. BRAND AESTHETIC

ECLIPSE inhabits the intersection of celestial minimalism and couture futurism. The visual identity draws from luxury fashion campaign microsites, experimental sci-fi interfaces, and interactive museum installations. Every surface should feel physically present — as if made of light, smoked glass, and magnetic force. The aesthetic is dark, immersive, sculptural, and expensive. It prioritizes awe over efficiency, depth over density, and restraint over spectacle. The app should look like it was art-directed by a luxury brand's creative team collaborating with a motion design studio — not like a developer's side project with a nice color scheme.

---

## 2. COLOR PALETTE

The palette is built on deep darkness with luminous accents. Color should feel cinematic and intentional — never loud or rainbow.

| Name | Hex | Tailwind Alias | Usage |
|---|---|---|---|
| Void | `#0A0A0F` | `void` | Primary background, deepest layer |
| Obsidian | `#12121A` | `obsidian` | Card backgrounds, elevated surfaces |
| Midnight | `#1A1A2E` | `midnight` | Secondary surfaces, subtle elevation |
| Silver Mist | `#E8E8ED` | `silver-mist` | Primary text, high-contrast elements |
| Champagne | `#C9B99A` | `champagne` | Secondary text, labels, muted accents |
| Aurora | `#7DD3C0` | `aurora` | Interactive accent, focus states, CTAs |
| Ultraviolet | `#8B5CF6` | `ultraviolet` | Secondary accent, highlights, active states |
| Plasma Coral | `#E8735A` | `plasma-coral` | Rare accent, warnings, completion celebrations |

**Usage rules:**
- Backgrounds are always `void` or `obsidian`. Never use light backgrounds.
- `silver-mist` is for primary readable text. Never use pure white (#FFFFFF).
- `champagne` is for secondary/muted text and decorative labels.
- `aurora` is the primary interactive color — buttons, links, focus rings, active states.
- `ultraviolet` is for secondary interactive elements, tags, and highlights.
- `plasma-coral` is used sparingly — completion moments, rare emphasis. Never for primary UI.
- Gradients are permitted only as atmospheric effects (background hazes, glows). Never on buttons or cards.

---

## 3. TYPOGRAPHY

Typography carries enormous emotional weight. The system uses three tiers:

| Role | Font | Weight | Usage |
|---|---|---|---|
| Display | **Syne** | 700, 800 | Large headings, world titles, entry screen, editorial moments |
| Body | **Inter** | 300, 400, 500 | UI text, descriptions, body copy, controls |
| Data / Mono | **JetBrains Mono** | 300, 400 | Timestamps, durations, counters, technical labels |

**Typography rules:**
- Display headings use Syne at large sizes (32px–80px+) with generous letter-spacing (`-0.02em` to `-0.04em`).
- Body text uses Inter at 14px–16px with `1.6` line-height.
- Monospace is reserved for timers, dates, and data labels — never for body text.
- Ultra-light weights (300) are used for large decorative numerals and ambient labels.
- Text animations: fade with blur, stagger subtly, glide into position. Never bounce. Never feel juvenile.
- All text must meet WCAG AA contrast against its background.

**Google Fonts import:**
```
Syne:wght@700;800
Inter:wght@300;400;500
JetBrains+Mono:wght@300;400
```

---

## 4. SPACING & LAYOUT

**Density philosophy:** The interface breathes. Negative space is a first-class design element. Cramped layouts are a failure state.

**Spacing scale (rem):**
- `xs`: 0.25rem (4px)
- `sm`: 0.5rem (8px)
- `md`: 1rem (16px)
- `lg`: 1.5rem (24px)
- `xl`: 2rem (32px)
- `2xl`: 3rem (48px)
- `3xl`: 4rem (64px)
- `4xl`: 6rem (96px)

**Layout rules:**
- Desktop: max-width container at 1440px, centered. Full-bleed for immersive screens (entry, focus chamber).
- Page padding: minimum `2xl` (48px) on desktop, `lg` (24px) on tablet, `md` (16px) on mobile.
- Card internal padding: `lg` to `xl`.
- Between major sections: `3xl` to `4xl` vertical spacing.
- Grid: CSS Grid preferred. 12-column on desktop, 6 on tablet, stack on mobile.
- Never crowd elements to the edge. Generous margins always.

---

## 5. COMPONENT CONVENTIONS

**Border radius:**
- Cards and panels: `16px` (`rounded-2xl`)
- Buttons: `12px` (`rounded-xl`)
- Inputs: `12px` (`rounded-xl`)
- Pills/tags: `9999px` (`rounded-full`)
- No sharp corners anywhere in the UI

**Shadows:**
- No traditional box-shadows. Elevation is communicated through background color steps (`void` → `obsidian` → `midnight`) and subtle glow effects.
- Glow effects use `box-shadow` with accent colors at low opacity: `0 0 40px rgba(125, 211, 192, 0.08)`

**Buttons:**
- Primary: `aurora` background, `void` text, `rounded-xl`, subtle glow on hover
- Secondary: transparent with `aurora` border, `aurora` text
- Ghost: no border, `champagne` text, subtle background on hover
- All buttons have a slight scale-down on press (`scale(0.98)`) and glow expansion on hover
- No gradients on buttons. No heavy shadows.

**Inputs:**
- Background: `obsidian` with `midnight` border (1px)
- Focus: `aurora` border with faint glow
- Text: `silver-mist`
- Placeholder: `champagne` at 50% opacity
- Padding: `sm` vertical, `md` horizontal

**Cards:**
- Background: `obsidian` or `midnight`
- Border: 1px `midnight` or transparent
- Should feel sculpted — not default rounded rectangles
- Hover state: faint glow, slight lift (translateY -2px), border brightens

---

## 6. INTERACTION & MOTION

**Animation durations:**
- Micro-interactions (hover, press): `150ms–200ms`
- Panel open/close: `300ms–400ms`
- Page transitions: `500ms–800ms`
- Ambient loops: `8s–20s` (continuous, slow)
- Entry sequence: `2s–3s`

**Easing curves:**
- Default: `cubic-bezier(0.25, 0.1, 0.25, 1)` — smooth, slightly decelerated
- Dramatic entrances: `cubic-bezier(0.16, 1, 0.3, 1)` — fast start, gentle settle
- Spring-like: `cubic-bezier(0.34, 1.56, 0.64, 1)` — elastic but refined, used sparingly
- Exit: `cubic-bezier(0.55, 0, 1, 0.45)` — accelerate out

**Hover states:** Magnetic feel — elements respond before full hover (scale, glow). Luminous border brightening. Subtle parallax shift.

**Focus states:** `aurora` ring (2px) with outer glow (`0 0 12px rgba(125, 211, 192, 0.25)`). Must be visible but beautiful.

**Loading states:** Pulsing glow animation on placeholder shapes. Never use spinners. Skeleton shapes should feel like crystalline forms materializing.

**Page transitions:** Crossfade with blur. Current view blurs and fades while new view resolves from blur. Elements stagger in with slight Y-offset. The world repositions, not swaps.

---

## 7. ACCESSIBILITY BASELINE

- All interactive elements must have visible focus indicators (aurora ring + glow)
- Minimum contrast ratio: 4.5:1 for body text, 3:1 for large text (WCAG AA)
- `prefers-reduced-motion`: disable all ambient animation, particle effects, parallax. Keep functional transitions but reduce to simple fades at 200ms.
- Keyboard navigation: Tab through all interactive elements in logical order. Enter/Space to activate. Escape to close panels/modals.
- No critical information conveyed only through color or motion — always provide text alternatives.
- Drag interactions (Dream Atlas, ritual reorder) must have keyboard alternatives.
- Focus trap in modal/overlay contexts.

---

## 8. NON-NEGOTIABLE BANS

- **No light mode / white backgrounds.** The app is dark. Period. Theme Lab adjusts within the dark paradigm.
- **No traditional box-shadows.** Use glow effects and color-step elevation only.
- **No spinner loading indicators.** Use pulsing glow skeletons.
- **No bounce animations.** All motion is smooth, choreographed, cinematic.
- **No confetti or gamification effects.** Completion celebrations are refined — a radiant pulse, not a party.
- **No stock icons from icon libraries.** If icons are needed, use minimal custom SVG or text-based symbols.
- **No gradients on interactive elements** (buttons, inputs, cards). Gradients are for atmospheric backgrounds only.
- **No tooltip-heavy UI.** The interface should be self-evident. If it needs a tooltip, it needs redesign.
- **No modal dialogs for confirmations.** Use inline state changes or elegant panel transitions.
- **No default browser scrollbars** on styled containers. Use custom thin scrollbars or hide them.
- **No lorem ipsum or placeholder text.** All content must be curated and poetic.

---

## 9. TAILWIND CONFIGURATION

```ts
// tailwind.config.ts extensions
{
  theme: {
    extend: {
      colors: {
        void: '#0A0A0F',
        obsidian: '#12121A',
        midnight: '#1A1A2E',
        'silver-mist': '#E8E8ED',
        champagne: '#C9B99A',
        aurora: '#7DD3C0',
        ultraviolet: '#8B5CF6',
        'plasma-coral': '#E8735A',
      },
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        'card': '16px',
        'button': '12px',
        'input': '12px',
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.25, 0.1, 0.25, 1)',
        'dramatic': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        'exit': 'cubic-bezier(0.55, 0, 1, 0.45)',
      },
      animation: {
        'glow-pulse': 'glow-pulse 3s ease-in-out infinite',
        'float': 'float 8s ease-in-out infinite',
        'drift': 'drift 20s linear infinite',
      },
      keyframes: {
        'glow-pulse': {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'drift': {
          '0%': { transform: 'translateX(0) translateY(0)' },
          '25%': { transform: 'translateX(10px) translateY(-5px)' },
          '50%': { transform: 'translateX(-5px) translateY(5px)' },
          '75%': { transform: 'translateX(-10px) translateY(-3px)' },
          '100%': { transform: 'translateX(0) translateY(0)' },
        },
      },
    },
  },
}
```
