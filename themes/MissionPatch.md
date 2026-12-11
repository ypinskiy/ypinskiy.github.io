---
version: alpha
name: Mission Patch
description: "NASA-punk — the space race as if it never ended. Titanium white and aerospace orange, mission-control instrumentation, honest bolted hardware, and exploration optimism rendered plausibly."
colors:
  primary: "#F97316"
  primary-hover: "#EA580C"
  on-primary: "#16181B"
  secondary: "#667079"
  link: "#0B3D91"
  ink: "#1B1F23"
  surface: "#E9EBEC"
  surface-glass: "rgba(245, 246, 246, 0.85)"
  surface-solid: "#F5F6F6"
  aerospace:
    white: "#F5F6F6"
    silver: "#C7CCD1"
    panel-gray: "#D9DCDE"
    space-black: "#14171A"
  accent:
    nasa-blue: "#0B3D91"
    warning-yellow: "#FFC800"
typography:
  display-xl:
    fontFamily: Libre Franklin
    fontSize: 64px
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: -0.01em
  display-lg:
    fontFamily: Libre Franklin
    fontSize: 44px
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: -0.005em
  headline-md:
    fontFamily: Libre Franklin
    fontSize: 32px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: 0em
  headline-sm:
    fontFamily: Libre Franklin
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: 0em
  body-lg:
    fontFamily: Libre Franklin
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.6
  body-md:
    fontFamily: Libre Franklin
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: Libre Franklin
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.55
  label-caps:
    fontFamily: IBM Plex Mono
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1
    letterSpacing: 0.14em
  readout:
    fontFamily: IBM Plex Mono
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0.08em
rounded:
  sm: 4px
  md: 8px
  lg: 12px
  xl: 16px
  full: 9999px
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
    timingFunction: cubic-bezier(0.2, 0, 0.2, 1)
  surface-enter:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0.2, 1)
  surface-exit:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.4, 0, 0.6, 1)
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.full}"
    height: 48px
    padding: 0 28px
    note: "aerospace orange with stencil-dark lettering"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  button-accent:
    backgroundColor: "{colors.accent.nasa-blue}"
    textColor: "#FFFFFF"
    typography: "{typography.label-caps}"
    rounded: "{rounded.full}"
    height: 48px
    padding: 0 28px
  button-glass:
    backgroundColor: "{colors.surface-solid}"
    textColor: "{colors.ink}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.full}"
    height: 48px
    padding: 0 28px
    border: "1px solid {colors.aerospace.silver}"
  card-module:
    backgroundColor: "{colors.surface-solid}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "{spacing.card-padding}"
    border: "1px solid {colors.aerospace.silver}, corner rivets"
  hero-panel:
    backgroundColor: "{colors.surface-glass}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    padding: "{spacing.xl}"
    accent: "warning-stripe band along the bottom edge"
  input-field:
    backgroundColor: "{colors.surface-solid}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    height: 48px
    padding: 0 16px
  chip:
    backgroundColor: "transparent"
    textColor: "{colors.secondary}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.full}"
    padding: 8px 16px
    border: "1px solid {colors.aerospace.silver}, laminated badge"
  chip-active:
    backgroundColor: "{colors.accent.nasa-blue}"
    textColor: "#FFFFFF"
  link-inline:
    textColor: "{colors.link}"
    note: "mission-patch blue; hover underlines"
  badge-new:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.full}"
    padding: 4px 12px
  badge-archived:
    backgroundColor: "{colors.aerospace.silver}"
    textColor: "{colors.ink}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.full}"
    padding: 4px 12px
  nav-bar:
    backgroundColor: "{colors.surface-glass}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    height: 64px
    padding: 0 24px
---

## Overview

**The space race as if it never ended.** NASA-punk is retrofuturism through the lens of the real, Apollo-era American space program — grounded, institutional, midcentury, optimistic. Its "punk" is plausibility: technology that could have existed, built from actual aerospace history rather than fantasy. The emotional register is institutional pride and exploration optimism, never dystopia.

The future is still capsules, mission-control banks, and bolted-together hardware — only further along. No holograms; the spectacle comes from the plausible continuation of real machines.

- **Honest construction:** exposed rivets and seams, thermal blanketing, Mylar foil, bolted modular assemblies — nothing hides how it's put together.
- **Used but maintained:** wear and repair patches with institutional care, not decay.
- **Mission-control language:** switch banks, CRT readouts, paper printouts, laminated badges, headsets.
- **Plural, deliberate:** white and gray module interiors, color-coded cabling, stenciled labels — every surface a panel, every panel a procedure.

## Colors

The signature pairing is **titanium white and aerospace orange**, with silver/gray structure, black space, and sparing flag accents.

- **Canvas (#E9EBEC):** titanium white-gray — module interior lighting, faint retro grain over everything.
- **Primary / Aerospace orange (#F97316):** the signature bright orange — tanks, warning hardware, the one loud color. Carries stencil-dark lettering (#16181B), never white.
- **Mission blue (#0B3D91):** the meatball's blue — links, active states, the single emphatic action. Flag accent #1, used sparingly.
- **Warning yellow (#FFC800):** the striped warning bands and hazard markings only.
- **Ink (#1B1F23):** graphite near-black for headlines and body — space-black warmth, not pure #000.
- **Structure:** silver (#C7CCD1) for borders and hardware, panel gray (#D9DCDE) for secondary surfaces, space black (#14171A) reserved for the deepest recesses.

No neons, no glows, no gradients-as-decoration. Color is signage and flag, never mood lighting.

## Typography

**Libre Franklin** carries the Helvetica-adjacent institutional voice of the era's printed documentation, with **IBM Plex Mono** for mission-control readouts.

- **Display:** Libre Franklin Bold — press-kit headlines, quiet confidence.
- **Labels:** IBM Plex Mono, uppercase, +0.14em tracking — stenciled hardware lettering and CRT readouts alike.
- **Body:** Libre Franklin Regular at 16–18px; graphite on white. Documentation, not prose poetry.
- **Links:** mission blue, underlined on hover — checklists and procedure references.

## Layout & Spacing

A centered **Fixed-Max-Width Grid** (1120px) on an 8px base rhythm, expressed as **modular bolted assemblies**: identical panels riveted in rows, seams between modules, nothing bespoke.

- Cards are module panels: white, silver-seamed, riveted at the corners, repeated without variation.
- The hero panel carries a warning-stripe band along its bottom edge — the one flourish, earned by procedure.
- A faint retro film grain covers the whole canvas — modern renditions of the genre always add it; here it's a whisper, not a filter.

## Elevation & Depth

Depth is **assembly and hardware**, not light. Panels are bolted to a backwall.

- **Level 0 (Canvas):** titanium white with grain, fixed behind everything.
- **Level 1 (Module panels):** solid white, 1px silver seam border, 4px corner rivets, minimal soft shadow.
- **Level 2 (Controls):** capsule buttons with a crisp edge and a firm press — 1px travel, no spring.
- **Level 3 (Recesses):** portrait frames and screenshots sit in silver-beveled wells.

No glass blur as identity, no glow. Shadows are small, tight, and neutral.

## Shapes

The shape language is **capsule and panel**: blunt rectangles with restrained rounding, and full capsules for anything a hand grips.

- Buttons, chips, nav badges: `full` (capsule) — the CSM silhouette in miniature.
- Cards: 12px module panels; hero: 16px.
- Rivets, seams, and stencil labels do the decorative work.
- Iconography: 2px strokes, square-ish joins; pictogram signage energy.

## Motion & Micro-interaction

Motion is **institutional and precise**. ~160ms, quick out, no bounce — a switch thrown by a trained hand.

- Buttons press 1px on `:active` and release; hovers firm up borders and text color.
- No pulses, no blooms, no shimmer. The one ambient texture is the static film grain.
- Honor `prefers-reduced-motion`: state changes become instant color shifts.
- Animate only `transform`, `border-color`, and `color`.

## Components

### Navigation & Panels

The nav is a white module panel — square-shouldered, silver-seamed, with mono stencil labels in silver-gray that snap to mission blue on hover. Sections are riveted white panels; the hero panel ends in a warning-stripe band, its portrait set into a beveled silver well.

### Buttons

Three tiers, all capsules:

- **Primary:** aerospace orange with stencil-dark lettering — the tank that gets photographed; hover deepens the orange.
- **Accent:** meatball blue with white lettering — the single emphatic action, flag-color used with intent.
- **Module:** white with a silver seam border for secondary actions; hover firms the seam to ink-gray.

### Cards, Chips & Inputs

Cards are identical riveted module panels — same seam, same rivets, repeated like a mission-control switch bank. Chips are laminated badges: mono caps on a thin silver outline; the active chip floods meatball blue with white text. Inline links are mission blue; hover underlines them like a procedure reference. Badges are mission patches — orange for "New", silver for "Archived". Inputs are white wells with silver seams that firm to blue on focus.

## Do's and Don'ts

- Do keep the palette honest: titanium white, silver, aerospace orange — blue and red only as flag accents.
- Do show construction: rivets, seams, and stencil labels are the decoration.
- Do repeat panels identically — modularity is the aesthetic.
- Do keep motion precise and small; trained hands don't bounce.
- Do hold AA contrast: stencil-dark on orange, white on meatball blue, never white on orange.
- Don't introduce neons, glows, dark mode, or holographic anything — plausibility is the whole point.
- Don't let the grain get loud; it's film memory, not a filter preset.
- Don't add ornament the hardware wouldn't have — every flourish must pass as procedure.