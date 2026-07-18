---
name: BuildingTech animated house
description: SVG house illustration approach and known SVG pitfalls for the Smart Home section.
---

# Animated House SVG

The BuildingTech section uses an inline SVG house illustration with Framer Motion animations.

## Key elements
- House front view: roof polygon, wall rect, windows, door, solar panels, chimney
- Jalousie: `motion.g` with `animate={{ y: jalousieOpen ? -92 : 0 }}` moves blind strips up/off-screen
- Light window: `motion.rect animate={{ fill: lightOn ? "#FEF9C3" : "#374151" }}`
- Smoke detector: ping animation via `motion.circle`
- Smart meter: animated text with changing kW value via `setInterval`
- Arc pulse: `motion.circle animate opacity` on dots traveling lines
- Solar panels: `motion.rect animate opacity [0.3, 0.8, 0.3]` shimmer

## SVG Pitfalls
- **`rx` attribute does NOT support shorthand** like CSS `border-radius: 4px 4px 0 0`. Only accepts a single value.
- For asymmetric rounded corners on SVG rects (e.g., door with rounded top only), use a `<path>` with explicit `Q` quadratic bezier curves instead.
- Framer Motion `motion.g`, `motion.rect`, `motion.circle`, `motion.text` all work in SVG context.
- `clipPath` + `motion.g` inside works for jalousie — animate the group's `y` to slide slats out of clip region.

**Why:** User wanted "an animated building" not separate widget cards for the Smart Home section. SVG illustration with Framer Motion achieves this cleanly without a canvas.
