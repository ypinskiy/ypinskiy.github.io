---
version: alpha
name: Bio Lume
description: "Biopunk — the body as the frontier. Flesh, genes, and living matter replace chips and circuitry: sickly bioluminescent greens, jaundiced ambers, arterial reds, and surfaces that glow, sweat, and breathe."
colors:
  primary: "#45E08A"
  primary-hover: "#6BEBa4"
  on-primary: "#071009"
  secondary: "#7E9678"
  link: "#45E08A"
  ink: "#DCE8D5"
  surface: "#0C1310"
  surface-glass: "rgba(20, 32, 24, 0.78)"
  surface-solid: "#16241C"
  biolum:
    green: "#45E08A"
    amber: "#D9B44A"
    red: "#D64545"
  tissue:
    membrane: "#22301F"
    clot: "#3A1D1D"
typography:
  display-xl:
    fontFamily: Chakra Petch
    fontSize: 64px
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: 0em
  display-lg:
    fontFamily: Chakra Petch
    fontSize: 44px
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: 0.01em
  headline-md:
    fontFamily: Chakra Petch
    fontSize: 32px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: 0.01em
  headline-sm:
    fontFamily: Chakra Petch
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: 0.01em
  body-lg:
    fontFamily: IBM Plex Sans
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.65
  body-md:
    fontFamily: IBM Plex Sans
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.65
  body-sm:
    fontFamily: IBM Plex Sans
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.55
  label-caps:
    fontFamily: Chakra Petch
    fontSize: 12px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: 0.16em
rounded:
  sm: 10px
  md: 14px
  lg: 22px
  xl: 30px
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
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0.7, 0.4, 1)
  surface-enter:
    duration: 360ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0.6, 0.2, 1)
  surface-exit:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.4, 0, 0.6, 1)
  pulse-breathe:
    duration: 6000ms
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
    sheen: "wet specular highlight across the top third"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    boxShadow: "bioluminescent emission — 0 0 24px rgba(69, 224, 138, 0.45)"
  button-accent:
    backgroundColor: "{colors.biolum.amber}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.full}"
    height: 48px
    padding: 0 28px
  button-glass:
    backgroundColor: "{colors.surface-glass}"
    textColor: "{colors.ink}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.full}"
    height: 48px
    padding: 0 28px
    border: "1px solid rgba(69, 224, 138, 0.35), membrane rim"
  card-membrane:
    backgroundColor: "{colors.surface-glass}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "{spacing.card-padding}"
    border: "1px solid rgba(69, 224, 138, 0.22), inner glow, wet sheen"
  hero-panel:
    backgroundColor: "{colors.surface-glass}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    padding: "{spacing.xl}"
  input-field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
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
    border: "1px solid rgba(126, 150, 120, 0.45)"
  chip-active:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
  link-inline:
    textColor: "{colors.link}"
    glow: "faint green emission, stronger on hover"
  badge-new:
    backgroundColor: "{colors.biolum.green}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.full}"
    padding: 4px 12px
  badge-archived:
    backgroundColor: "{colors.biolum.red}"
    textColor: "#FFFFFF"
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

**The body as the frontier.** Biopunk swaps cyberpunk's chips and circuitry for flesh, genes, and living matter. Where cyberpunk asks what technology does to society and the mind, biopunk asks what biotechnology does to the body, the species, and what counts as human. Horror is **grown rather than hacked**.

The mood is humid, overgrown, faintly sentient. Machines appear to grow rather than be built: chitinous surfaces, calcified scaffolds, rib-like structures. Environments are biomechanical hybrids — advanced and alive at once, wet and translucent, glowing from within the way cultured tanks and luminous molds glow.

- **Grown, not built:** rib-like arches, chitin plating, calcified scaffolds, organic sockets for cables.
- **Wet and translucent:** skin, membranes, slime — every surface glistens; light passes through more than it reflects.
- **Advanced and alive:** technology is cultivated. The interface breathes, sweats, and possibly notices you.
- **Survival utility:** straps and harnesses, visors and biohazard prints, sterile clinical whites stained and corrupted.

## Colors

The palette is dark and sickly — cyberpunk's electric blues and purples, rendered as biology.

- **Canvas (#0C1310):** humid, near-black with a green cast — the dark of an overgrown containment bay.
- **Bioluminescent green (#45E08A):** the primary glow — sickly, luminous, alive. Links, prompts, primary actions. Hover brightens and the emission swells.
- **Jaundiced amber (#D9B44A):** the accent of infection and warning signage — the single emphatic action per view, culture-tank lighting.
- **Arterial red (#D64545):** blood and biohazard — reserved for archived/terminal states and genuine alarms.
- **Ink (#DCE8D5):** pale, slightly chlorotic off-white for body copy — sterile clinical white, faintly corrupted.
- **Secondary (#7E9678):** mold grey-green for metadata and resting chrome.
- **Tissue:** membrane darks (#22301F) and clot (#3A1D1D) as recessed wells and shadow tints.

Light glows **from within**: no electric rim lights, no chrome reflections. Glows are soft, green-cast, and never fully saturated to white.

## Typography

Two typefaces: **Chakra Petch** for display and labels (angular, technical, faintly exoskeletal) and **IBM Plex Sans** for body copy (clinical, medical-documentation neutral).

- **Display:** Chakra Petch Semi/Bold — instrument-panel type. Display type carries a faint green emission (`text-shadow: 0 0 12px rgba(69,224,138,0.35)`); one glowing moment per screen.
- **Labels:** Chakra Petch, uppercase, +0.16em tracking — biohazard stencil on a culture plate.
- **Body:** IBM Plex Sans Regular at 16–18px, chlorotic off-white; never a saturated glow on body copy.
- **Links:** bioluminescent green with a faint emission that swells on hover — links read as live tissue.

## Layout & Spacing

A centered **Fixed-Max-Width Grid** (1120px) on an 8px base rhythm, but the surfaces are **membranes, not slabs**: translucent panels with inner glow float over the humid dark like tissue over machinery.

- Cards carry 24px padding inside a soft membrane rim; sections separate at 64px+.
- The canvas is a fixed field of faint organic blooms — mold green high, clot red low, amber mid — vignetted to black at the edges.
- Rounded everywhere, but *organic* rounding: large, uneven in feeling, never institutional.

## Elevation & Depth

Depth is **fluid and luminous**. Nothing is machined; everything is layered tissue.

- **Level 0 (Canvas):** humid near-black with faint internal blooms and a heavy vignette.
- **Level 1 (Membranes):** `backdrop-filter: blur(12px)`, `background: rgba(20,32,24,0.78)`, 1px green-tinted rim (`rgba(69,224,138,0.22)`), plus a soft inner glow (`inset 0 0 24px rgba(69,224,138,0.06)`).
- **Level 2 (Wet sheen):** a single specular band across the top of panels and controls — the glisten of a wet surface under culture light.
- **Level 3 (Emission):** interactive states emit bioluminescence (`box-shadow: 0 0 24px rgba(69,224,138,0.45)`-style), never dark shadows. Shadow tints stay green- or clot-cast, never neutral gray.

## Shapes

The shape language is **soft biology**: generous organic curves, no sharp corners, no right angles on living surfaces.

- Buttons, chips, nav: `full` (pill) — cells, capsules, spores.
- Cards: 22px; hero panel: 30px; inputs: 14px.
- Iconography: rounded-cap strokes; structural motifs may use rib-like arcs and vein curves.
- Hard angles belong only to hardware — harnesses, visors, and clamps — and are rare.

## Motion & Micro-interaction

Motion is **wet and slow** — viscous, organic, breathing. Transitions run ~200ms on a soft curve; nothing snaps.

- The signature effect: a **pulse** — the hero bloom slowly swells and dims on a ~6s cycle, the room breathing with the culture inside it.
- Hovers emit: glows swell rather than colors shifting flatly.
- Honor `prefers-reduced-motion`: freeze the pulse at rest; emissions become static color changes.
- Animate only `transform`, `opacity`, and `box-shadow`.

## Components

### Navigation & Panels

The nav is a floating membrane pill — translucent, green-rimmed, with mold-grey labels that ignite to bioluminescent green on hover. Content sections are membrane cards over the dark; the hero panel may sit over the breathing bloom, its title carrying the faintest emission.

### Buttons

Three tiers, all pills:

- **Primary:** bioluminescent green fill with near-black text and a wet specular sheen; hover brightens and emits.
- **Accent (amber):** jaundiced amber with dark text — the culture-tank light, one per view.
- **Membrane:** translucent dark glass with a green rim and off-white label; hover thickens the rim and glistens.

### Cards, Chips & Inputs

Cards are membranes: translucent, green-rimmed, softly glowing from within. Chips are capsule outlines in mold grey; the active chip is flooded bioluminescent green with dark text. Inline links glow faintly and swell on hover. Badges are status cultures — green for "New", arterial red for "Archived" — always with high-contrast text. Inputs are dark wells with a green caret; focus ignites the rim.

## Do's and Don'ts

- Do keep the dark humid — every glow should feel like it's coming from *inside* something.
- Do use the three biology lights with discipline: green (live), amber (warning/culture), red (blood/alarm).
- Do make surfaces wet: one specular sheen per surface, inner glow on every membrane.
- Do hold WCAG AA — green on humid black passes easily; watch the amber and mold greys.
- Don't introduce electric blues, purples, chrome, or scanlines — that's cyberpunk next door.
- Don't use neutral gray shadows; every shadow is green- or clot-tinted.
- Don't glow body copy; emission belongs to links, controls, and display type.
- Don't snap motion; biology is viscous, and nothing here jerks.