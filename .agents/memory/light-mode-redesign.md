---
name: Light mode redesign
description: Color variable values and adaptation notes for the light mode switch on elektro-rueschenbaum.
---

# Light Mode CSS Variables

```css
--background: 210 20% 97%;    /* #F4F7FA near-white blue-gray */
--foreground: 215 30% 14%;    /* dark blue-gray */
--border: 214 18% 88%;
--card: 0 0% 100%;            /* pure white */
--card-foreground: 215 30% 14%;
--muted: 210 15% 93%;
--muted-foreground: 215 15% 48%;
--primary: 198 100% 44%;      /* brand blue unchanged */
```

**Why:** User asked for "heller freundlicher" multiple times; full light mode was the right call for a local B2C electrician.

**How to apply:**
- Navbar: `bg-white/95 shadow-sm` when scrolled (not bg-background which was dark)
- Footer: keep `bg-slate-900` dark as visual contrast anchor at bottom
- BuildingTech section: keep `bg-slate-900` dark — works as contrast break
- Hero: gradient `from-background via-background/90 to-background/20` (white→transparent left→right)
- Dark sections (PV, security) keep their image overlays but gradient now starts from near-white
- StatCounter component uses `isInView` with margin -10% — does NOT trigger at page top; use static text in hero instead
