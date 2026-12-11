---
version: alpha
name: Sage Signal
description: "Technology and zen in harmony — bright, clean, and calming. The future as a spa: white, matte silver, light blue, and light green with light wood and bamboo, black as a sparing accent."
colors:
  primary: "#4E9BB8"
  primary-hover: "#3D8AA8"
  on-primary: "#FFFFFF"
  secondary: "#6E7F88"
  link: "#3E8CA8"
  ink: "#1C1E20"
  surface: "#F7FAFA"
  surface-glass: "rgba(255, 255, 255, 0.72)"
  surface-solid: "#FFFFFF"
  accent:
    green: "#9CCFA8"
    wood: "#D9C4A8"
    bamboo: "#C8A97E"
    silver: "#C9D1D6"
    black: "#1C1E20"
typography:
  display-xl:
    fontFamily: Outfit
    fontSize: 64px
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: -0.02em
  display-lg:
    fontFamily: Outfit
    fontSize: 44px
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Outfit
    fontSize: 32px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Outfit
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: 0em
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.65
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.65
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.55
  label-caps:
    fontFamily: Outfit
    fontSize: 12px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: 0.14em
rounded:
  sm: 10px
  md: 14px
  lg: 22px
  xl: 32px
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
  card-padding: 28px
  content-max-width: 1120px
motion:
  state-change:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.25, 0.1, 0.25, 1)
  surface-enter:
    duration: 400ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0.6, 0.2, 1)
  surface-exit:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.4, 0, 0.6, 1)
  breath-halo:
    duration: 8000ms
    delay: 0ms
    timingFunction: ease-in-out
    iterationCount: infinite
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.full}"
    height: 48px
    padding: 0 28px
    sheen: "soft top highlight — device gloss, matte body"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  button-accent:
    backgroundColor: "{colors.accent.green}"
    textColor: "{colors.ink}"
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
    border: "1px solid {colors.accent.silver}"
  card-soft:
    backgroundColor: "{colors.surface-glass}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "{spacing.card-padding}"
    border: "1px solid rgba(255, 255, 255, 0.95), diffuse shadow"
  card-wood:
    backgroundColor: "{colors.surface-solid}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "{spacing.card-padding}"
    accent: "light wood or bamboo grain rail"
  hero-panel:
    backgroundColor: "{colors.surface-glass}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    padding: "{spacing.xl}"
  input-field:
    backgroundColor: "{colors.surface-solid}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    height: 48px
    padding: 0 16px
  chip:
    backgroundColor: "{colors.surface-solid}"
    textColor: "{colors.secondary}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.full}"
    padding: 8px 16px
  chip-active:
    backgroundColor: "{colors.accent.green}"
    textColor: "{colors.ink}"
  link-inline:
    textColor: "{colors.link}"
  badge-new:
    backgroundColor: "{colors.accent.green}"
    textColor: "{colors.ink}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.full}"
    padding: 4px 12px
  badge-archived:
    backgroundColor: "{colors.accent.silver}"
    textColor: "{colors.ink}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.full}"
    padding: 4px 12px
  nav-bar:
    backgroundColor: "{colors.surface-glass}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    height: 64px
    padding: 0 24px
---

## Overview

**The future as a spa.** Sage Signal — sage for the garden, signal for the machine — harmonizes technology, nature, and minimalism. Where most tech-flavored aesthetics are dark, neon, or chrome-maxed, Sage Signal is bright, clean, and calming: diffuse white light, soft materials, and technology treated as a calm, benign, almost organic presence in domestic life.

It is cataloged within the "Frutiger family" — a cousin of Frutiger Aero (glossy nature-meets-tech corporate design) — with Japandi and eco-beige as its civilian cousins. The shared DNA is Scandinavian/Japanese minimalism, but Sage Signal keeps the **tech explicit** rather than purely natural: visible devices as decorative elements, not things to hide.

- **Light and air:** bright, well-lit spaces with diffuse white light and few hard shadows.
- **Cool yet soft:** white, matte silver, light blue, light green — black only as a sparing accent.
- **Material pairing:** light wood and bamboo beside glossy and matte surfaces; device sheen next to natural grain.
- **Wellbeing:** the mood is health, calm, and harmony between nature and technology.

## Colors

The palette is high-key and cool-tempered. White space is the dominant material; color arrives only as soft tints.

- **Canvas (#F7FAFA):** bright white with a faint warm-to-cool diffusion — well-lit air, not a void.
- **Primary (#4E9BB8):** "Still Water" — a muted light blue for primary actions and links. Hover deepens gently to #3D8AA8; never a hard glow, only a soft diffuse shadow.
- **Leaf green (#9CCFA8):** the nature accent for affirmative states, active chips, and "New" badges. Always carries ink text.
- **Ink (#1C1E20):** near-black for headlines and body text — the sparing accent. Black appears as thin type and hairlines, never as large fills.
- **Secondary (#6E7F88):** matte silver-slate for metadata, captions, and engraved-feeling labels.
- **Materials:** light wood (#D9C4A8) and bamboo (#C8A97E) as narrow grain rails and dividers; matte silver (#C9D1D6) for borders and resting hardware.
- **Surfaces:** matte white panels with a translucent variant `rgba(255,255,255,0.72)` over the airy canvas; solid white where clarity matters.

Light treatment is **diffuse**: no neon, no glow emission. Elevation shadows are soft, large-radius, and barely tinted (`0 16px 40px rgba(78,155,184,0.10)`). Highlights mimic **device sheen** — a single soft specular band on glossy controls — set against matte bodies and natural grain.

## Typography

Two typefaces in a Scandinavian pairing: **Outfit** for display and labels (geometric, soft-shouldered, friendly) and **Inter** for body copy (neutral, legible, quiet).

- **Display:** Outfit Semi-Bold, generous sizes, slightly tight tracking — calm statements, never shouty. Black ink on white.
- **Labels:** Outfit Semi-Bold, uppercase, airy letter-spacing (+0.14em) — wayfinding signage in a gallery or spa.
- **Body:** Inter Regular at 16–18px with relaxed line height (1.65); always ink or silver-slate, never a saturated tint.
- **Restraint:** one accent moment per surface. Color in type is reserved for links (Still Water) and status; headlines stay black.

## Layout & Spacing

A centered **Fixed-Max-Width Grid** (1120px) on an 8px base rhythm, with **extra air**: card padding steps up to 28px, sections breathe at 64px+, and columns hold generous gutters. Empty space is a material — like a clean wall or an uncluttered counter.

- Cards and panels are softly rounded (22px) with 28px padding — gallery-plinth spacing.
- Ruled dividers give way to **material transitions**: thin wood or bamboo grain rails, or nothing at all.
- The canvas is a fixed, diffuse light field with the faintest cool bloom; panels sit on it like objects in a bright room.

## Elevation & Depth

Depth comes from **soft light and material**, never from darkness or hard edges.

- **Level 0 (Canvas):** bright diffuse white field, faint blue-green bloom, fixed behind everything.
- **Level 1 (Matte panels):** solid white, 1px near-white border, barely-there diffuse shadow.
- **Level 2 (Glass panels):** `backdrop-filter: blur(14px)`, `background: rgba(255,255,255,0.72)`, soft shadow — frosted, not neon-rimmed.
- **Level 3 (Objects):** controls and devices carry a **sheen**: one soft top-highlight band over a matte body, the gloss of an iMac-era device on a wooden desk.
- No hard shadows, no glow emission, no dark elevation. Shadow color stays tinted toward Still Water blue, at ~10% opacity.

## Shapes

The shape language is **soft and organic**: everything is gently rounded, nothing is sharp or chamfered.

- Buttons, chips, and nav: `full` (pill) — soft as river stones.
- Cards: 22px; hero panels: 32px; inputs: 14px.
- Black appears only as hairlines and thin rules, if at all.
- Iconography: 1.5–2px strokes with rounded caps and joins — the softest line weight in the family.

## Motion & Micro-interaction

Motion is **slow, gentle, and continuous** — breathing, not snapping. Easing is soft in and soft out; nothing steps or jolts.

- The one expressive effect: a **breathing halo** behind the hero — a large, soft light-blue bloom that slowly swells and fades (~8s cycle), the room's light breathing with you.
- Hover states warm and lift subtly (shadow deepens a hair); controls respond in ~240ms.
- Honor `prefers-reduced-motion`: freeze the halo at rest, keep state changes as simple color shifts.
- Animate only `transform`, `opacity`, `box-shadow`; never layout properties.

## Components

### Navigation & Panels

The nav is a frosted-white pill floating over the bright canvas — matte, quiet, with silver-slate labels that warm to Still Water blue on hover. Content sections sit on large softly-rounded panels; the hero panel may sit over the breathing halo, with a narrow bamboo rail anchoring it to the composition.

### Buttons

Three tiers, all pills:

- **Primary:** Still Water fill, white uppercase label, soft sheen band across the top third; hover deepens the blue and settles a diffuse shadow beneath.
- **Accent (leaf):** light green with ink text for the single affirming action per view — a plant on the desk.
- **Matte:** solid white with silver border and ink label for secondary actions; hover lifts to a brighter white.

### Cards, Chips & Inputs

Cards are matte white with 22px rounding and barely-there shadows; feature cards may carry a thin wood or bamboo grain rail along the top edge — the material pairing made literal. Chips are white plates with silver text; the active chip is flooded leaf green with ink text. Inline links are Still Water, underlined. Badges are soft pills — leaf green for "New", matte silver for "Archived" — always with ink text. Inputs are solid white with a 1px silver border that warms to Still Water on focus, with a soft blue focus halo.

## Do's and Don'ts

- Do keep the canvas bright and the light diffuse — shadows should feel like shade, not darkness.
- Do pair every material moment: one wood/bamboo element beside every glossy or matte one, in rhythm.
- Do treat visible technology as décor — clean device shapes, sheen highlights, quiet hardware.
- Do keep black sparing: hairlines and headlines only; leaf green only as the nature accent.
- Do hold WCAG AA on every pairing — silver-slate on white at 14px is the usual failure point.
- Don't introduce dark modes, neon, chrome, or hard shadows — they break the spa light.
- Don't use sharp corners or chamfers; softness is the whole geometry.
- Don't rush motion: nothing under ~200ms, nothing stepped or snappy.
- Don't stack more than one tinted moment (halo, sheen, or accent) within a single viewport.