---
version: alpha
name: Concrete Void
description: "Sci-fi brutalism — the future poured in concrete. Monolithic, repeatable, austere: institutions, alien intelligences, and the void feel too large for the people standing inside them."
colors:
  primary: "#17181A"
  primary-hover: "#000000"
  on-primary: "#F2F2EF"
  secondary: "#55575A"
  link: "#17181A"
  ink: "#17181A"
  surface: "#C9CAC7"
  surface-glass: "rgba(214, 215, 212, 0.92)"
  surface-solid: "#D6D7D4"
  concrete:
    light: "#D9DAD7"
    mid: "#B4B5B2"
    dark: "#8B8D8A"
    seam: "#9FA09D"
  accent:
    hazard: "#E8590C"
typography:
  display-xl:
    fontFamily: Archivo
    fontSize: 64px
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: -0.01em
  display-lg:
    fontFamily: Archivo
    fontSize: 44px
    fontWeight: 800
    lineHeight: 1.08
    letterSpacing: 0em
  headline-md:
    fontFamily: Archivo
    fontSize: 32px
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: 0em
  headline-sm:
    fontFamily: Archivo
    fontSize: 24px
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: 0.01em
  body-lg:
    fontFamily: IBM Plex Sans
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.6
  body-md:
    fontFamily: IBM Plex Sans
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: IBM Plex Sans
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.55
  label-caps:
    fontFamily: Archivo
    fontSize: 12px
    fontWeight: 700
    lineHeight: 1
    letterSpacing: 0.18em
rounded:
  sm: 0px
  md: 0px
  lg: 0px
  xl: 0px
  full: 0px
spacing:
  base: 8px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  xxl: 64px
  gutter: 24px
  card-padding: 24px
  content-max-width: 1120px
motion:
  state-change:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0.8, 1)
  surface-enter:
    duration: 320ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0.8, 1)
  surface-exit:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.4, 0, 0.2, 1)
  slab-lift:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0.8, 1)
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.sm}"
    height: 48px
    padding: 0 28px
    shadow: "4px 4px 0 rgba(23, 24, 26, 0.35) — hard offset, no blur"
  button-primary-hover:
    transform: "translate(-2px, -2px), shadow grows to 6px 6px 0"
  button-accent:
    backgroundColor: "{colors.accent.hazard}"
    textColor: "{colors.ink}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.sm}"
    height: 48px
    padding: 0 28px
  button-glass:
    backgroundColor: "{colors.surface-solid}"
    textColor: "{colors.ink}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.sm}"
    height: 48px
    padding: 0 28px
    border: "1px solid {colors.concrete.seam}"
  card-slab:
    backgroundColor: "{colors.surface-solid}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "{spacing.card-padding}"
    border: "1px solid {colors.concrete.seam}, poured-joint seams"
  hero-panel:
    backgroundColor: "{colors.surface-solid}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "{spacing.xl}"
    border: "8px solid {colors.primary} top slab edge, hard offset shadow"
  input-field:
    backgroundColor: "{colors.surface-solid}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
    height: 48px
    padding: 0 16px
    border: "1px solid {colors.concrete.seam}"
  chip:
    backgroundColor: "transparent"
    textColor: "{colors.secondary}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.sm}"
    padding: 8px 16px
    border: "1px solid {colors.concrete.dark}"
  chip-active:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
  link-inline:
    textColor: "{colors.link}"
    decoration: "underline, 2px thickness"
    hover: "invert — ink slab with off-white text"
  badge-new:
    backgroundColor: "{colors.accent.hazard}"
    textColor: "{colors.ink}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.sm}"
    padding: 4px 12px
  badge-archived:
    backgroundColor: "{colors.concrete.dark}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.sm}"
    padding: 4px 12px
  nav-bar:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.sm}"
    height: 64px
    padding: 0 24px
    shadow: "hard offset — monolithic black slab"
---

## Overview

**The future poured in concrete.** Sci-fi brutalism applies Brutalist architecture's principles — raw concrete, monolithic mass, institutional scale — to the settings of science fiction. Because brutalist buildings read as institutional, cold, and authoritarian, the genre adopted them as the default visual language for powerful systems: space agencies, corporate arcologies, military outposts, alien intelligence. This is a future designed not to delight but to **impose — or to endure**.

The mood is austere and monumental. Surfaces are raw and matte, geometry is carved rather than assembled, and every element carries the weight of a poured mass. Technology is embedded, not displayed: the architecture is the machine.

- **Monolithic:** heavy slabs, cubes, and chamfered blocks; forms that read as carved from single masses.
- **Raw:** unpainted concrete, regolith-toned composites, dark stone — surfaces that show pouring seams and modular joints.
- **Modular:** repetition to vanishing point — bays, colonnades, and hatch patterns on a strict modulus.
- **Monumental:** the interface is larger than the reader; individual elements stay small against the structure.

## Colors

The palette is restrained and cold. Light arrives as clinical, shadowless white or as a single pool in a grey gloom — never as warm task-lighting.

- **Canvas (#C9CAC7):** unpainted concrete grey, laid out on a visible pouring-joint modulus with the faintest overhead light.
- **Slabs (#D6D7D4 / #D9DAD7):** lighter cast-concrete panels for content; their seams are 1px darker (#9FA09D), never softer.
- **Ink / Primary (#17181A):** near-black — the color of the structure itself. Headlines, nav, primary buttons, and body text share it; there is no separate "brand color."
- **Secondary (#55575A):** formwork grey for metadata and labels.
- **Hazard orange (#E8590C):** the single permitted accent — "New" badges and the one emphatic action. Its rarity is structural, not decorative.
- **Concrete scale:** light (#D9DAD7), mid (#B4B5B2), dark (#8B8D8A) steps stand in for shadows and elevation.

No warm tones anywhere. If a surface looks beige, it is wrong.

## Typography

Two institutional typefaces: **Archivo** for display and labels (grotesque, signage-grade, unbothered by charm) and **IBM Plex Sans** for body copy (technical, engineered, IBM's own institutional voice).

- **Display:** Archivo Extra-Bold, uppercase where short, tight leading — carved into the slab, not printed on it.
- **Labels:** Archivo Bold, uppercase, heavy tracking (+0.18em) — wayfinding stenciled on a bulkhead.
- **Body:** IBM Plex Sans Regular at 16–18px; ink on concrete. No color, no weight games.
- **Links:** heavy 2px underlines — signage, not decoration. Hover inverts the link into a black slab with off-white text.

## Layout & Spacing

A centered **Fixed-Max-Width Grid** (1120px) on an 8px base rhythm, expressed as **modular repetition**: the same bay, the same seam, repeated without variation. The canvas carries a visible pouring-joint grid (2px lines on a ~96px modulus) so the layout reads as poured, not styled.

- Cards are identical slabs: same seam, same padding, repeated down the page like corridor bays.
- Sections separate on the modulus, never with ornament — the joint line is the divider.
- Mass over air: generous structural borders and slab edges instead of whitespace softness.

## Elevation & Depth

Depth is **mass and hard shadow**. Nothing floats, nothing blurs, nothing frosts.

- **Level 0 (Canvas):** concrete grey with pouring-joint grid; a single diffuse pool of light behind the hero, vignetting toward the edges.
- **Level 1 (Slabs):** solid cast panels, 1px seam borders, no backdrop blur — matte, always.
- **Level 2 (Structure):** near-black slabs (nav, primary buttons) cast a **hard offset shadow** (`4px 4px 0`, zero blur) — the shadow of a monolith under a single light.
- **Level 3 (Press):** interacting means pressing *into* the concrete: controls translate 2px and their hard shadow collapses.

## Shapes

The shape language is **zero curvature**. Every radius is 0; corners are joints, not fillets.

- Everything is a rectangle or a square; chamfers only where a slab edge catches light (heavy top borders stand in for them).
- Buttons, chips, badges, and nav: square slabs. No pills, no exceptions.
- Iconography: 2px hard strokes, square caps and joins.

## Motion & Micro-interaction

Motion is **restrained and heavy**. State changes complete in ~160ms on a near-linear curve — the mass moves, it does not bounce.

- The signature interaction: the **slab lift** — hover translates a control 2px up-left while its hard shadow grows; press collapses both.
- No fades, no scale springs, no glow. Color may invert (link hover) but never shimmers.
- Honor `prefers-reduced-motion`: replace slab lifts with plain color inversion.
- Animate only `transform` and `box-shadow`.

## Components

### Navigation & Panels

The nav is a **monolithic black slab** — square-ended, hard-shadowed, with off-white stencil labels that invert to hazard orange on hover. Content sections are cast-concrete slabs separated by the joint modulus; the hero panel carries a heavy black top edge like a lintel, with the portrait set into a square recessed frame.

### Buttons

Three tiers, all square slabs with hard offset shadows:

- **Primary:** near-black slab, off-white stencil label; hover lifts it 2px and grows the shadow; press drives it into the surface.
- **Accent:** hazard orange with ink text — the single emphatic action per view, like a hatch release painted for visibility.
- **Concrete:** mid-grey slab with a seam border for secondary actions; hover darkens the surface a step.

### Cards, Chips & Inputs

Cards are identical concrete slabs — same seam, same padding, repeated like bays down a corridor. Chips are stenciled plates: thin dark outlines, formwork-grey text; the active chip inverts to a black slab. Inline links are heavy-underlined ink; hover inverts them. Badges are flat status plates — hazard orange for "New", concrete dark for "Archived". Inputs are recessed concrete wells with seam borders that thicken to ink on focus.

## Do's and Don'ts

- Do keep every corner at zero — the joint is the geometry.
- Do let mass speak: hard offset shadows, heavy slab edges, visible seams.
- Do use hazard orange sparingly — one accent per viewport, or it becomes decoration.
- Do repeat: identical cards, identical seams, modular spacing to the edge.
- Do keep light clinical or single-pooled — never warm, never diffuse-and-cheerful.
- Don't introduce curves, blur, glass, gradients-as-decoration, or glow — the structure is the machine.
- Don't warm the palette: beige, cream, or amber break the concrete.
- Don't bounce or spring motion; mass moves decisively or not at all.
- Don't vary card treatments — variation is ornament, and there is no ornament.