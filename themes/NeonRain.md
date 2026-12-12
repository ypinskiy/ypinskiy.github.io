---
version: alpha
name: Neon Rain
description: "Cyberpunk — high tech, low life. Dazzling innovation stacked on urban decay: electric blue, magenta, and neon green over rain-slicked black, chrome next to grime, and the glowing interface as a presence in the physical world."
colors:
  primary: "#00C8FF"
  primary-hover: "#4FDCFF"
  on-primary: "#02070C"
  secondary: "#8A97A6"
  link: "#00C8FF"
  ink: "#E4ECF2"
  surface: "#07090E"
  surface-glass: "rgba(11, 16, 24, 0.82)"
  surface-solid: "#10151F"
  neon:
    blue: "#00C8FF"
    magenta: "#FF2A92"
    green: "#3DFF78"
  hardware:
    chrome: "#232D3B"
    grime: "#3A3733"
    rust: "#7A4630"
typography:
  display-xl:
    fontFamily: Orbitron
    fontSize: 60px
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: 0.02em
  display-lg:
    fontFamily: Orbitron
    fontSize: 42px
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: 0.02em
  headline-md:
    fontFamily: Orbitron
    fontSize: 30px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: 0.02em
  headline-sm:
    fontFamily: Orbitron
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: 0.02em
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
    fontFamily: IBM Plex Mono
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1
    letterSpacing: 0.14em
rounded:
  sm: 2px
  md: 6px
  lg: 10px
  xl: 14px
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
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0.9, 0.3, 1)
  neon-ignite:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0.9, 0.3, 1)
  rain-fall:
    duration: 1400ms
    delay: 0ms
    timingFunction: linear
    iterationCount: infinite
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.sm}"
    height: 48px
    padding: 0 28px
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    boxShadow: "neon ignition — 0 0 24px rgba(0, 200, 255, 0.5)"
  button-accent:
    backgroundColor: "{colors.neon.magenta}"
    textColor: "#FFFFFF"
    typography: "{typography.label-caps}"
    rounded: "{rounded.sm}"
    height: 48px
    padding: 0 28px
  button-glass:
    backgroundColor: "{colors.surface-glass}"
    textColor: "{colors.ink}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.sm}"
    height: 48px
    padding: 0 28px
    border: "1px solid rgba(0, 200, 255, 0.4), chrome rim"
  card-terminal:
    backgroundColor: "{colors.surface-glass}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "{spacing.card-padding}"
    border: "1px solid rgba(0, 200, 255, 0.22), chrome top edge, faint scanlines"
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
    rounded: "{rounded.sm}"
    padding: 8px 16px
    border: "1px solid rgba(138, 151, 166, 0.45)"
  chip-active:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
  link-inline:
    textColor: "{colors.link}"
    glow: "faint blue emission, brighter on hover"
  badge-new:
    backgroundColor: "{colors.neon.green}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.sm}"
    padding: 4px 12px
  badge-archived:
    backgroundColor: "{colors.hardware.grime}"
    textColor: "{colors.secondary}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.sm}"
    padding: 4px 12px
  nav-bar:
    backgroundColor: "{colors.surface-glass}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    height: 64px
    padding: 0 24px
---

## Overview

**High tech, low life.** Cyberpunk is the future that arrived and didn't work — technological achievement stacked on social collapse, corporate domination, and urban decay. Dazzling innovation runs on top of ruin; the technology is extraordinary and the people running it are not.

The defining image is **wet asphalt reflecting neon**: perpetual night and rain in the vertical megacity, where class is rendered as altitude — arcologies above, choked streets below. Dense signage, chrome next to grime, cyberware and data jacks, and screen culture: the glowing interface as a physical presence in the world.

- **Perpetual night and rain:** the signature shot — neon smeared down wet black.
- **Chrome next to grime:** polished metal and glass against rust and decay; surfaces are machined, not grown.
- **Screen culture:** CRT scanlines, data streams, monolithic displays — interfaces embedded in the street.
- **Signage density:** overlapping neon, katakana flicker, corporate logos at inhuman scale — light as advertisement.

## Colors

The genre's defining scheme, and the inverse of cassette futurism's amber-on-black:

- **Canvas (#07090E):** rain-slicked near-black — asphalt at street level under permanent night.
- **Electric blue (#00C8FF):** the primary signal — neon signage, links, primary actions. Hover brightens and ignites.
- **Magenta (#FF2A92):** the emphatic accent — the one loud light per view, the ad-board burning behind the panel.
- **Neon green (#3DFF78):** terminal and "live" states — CRT phosphor, data that still runs. Used sparingly.
- **Ink (#E4ECF2):** cool off-white for body copy — screen-light on a face in the dark.
- **Secondary (#8A97A6):** rain grey for metadata and resting chrome.
- **Hardware:** chrome slate (#232D3B) for rims and panel edges, grime (#3A3733) and rust (#7A4630) as decay tints in shadows and recesses — never as clean color blocks.

Light is **electric and directional**: hard neon rims and glow blooms against the dark, never soft ambient emission. Glows tint the surface they fall on.

## Typography

Two typefaces: **Orbitron** for display and headings (machined, geometric, corporate-futurist) and **IBM Plex Sans** for body copy, with **IBM Plex Mono** for labels — terminal printouts and street signage.

- **Display:** Orbitron Semi/Bold — signage-grade geometry. Display type carries a faint blue emission (`text-shadow: 0 0 14px rgba(0,200,255,0.35)`); one glowing moment per screen.
- **Labels:** IBM Plex Mono, uppercase, +0.14em tracking — terminal output, stencil on steel.
- **Body:** IBM Plex Sans Regular at 16–18px, cool off-white; never a glow on body copy.
- **Links:** electric blue with a faint emission that brightens on hover — live signal in the dark.

## Layout & Spacing

A centered **Fixed-Max-Width Grid** (1120px) on an 8px base rhythm, but the surfaces are **terminals and signboards, not membranes**: dark glass panels with chrome rims and faint scanlines, mounted over the rain.

- Cards carry 24px padding inside a chrome rim with a barely-there scanline texture; sections separate at 64px+.
- The canvas is a fixed field of rain: fine diagonal streaks over black, with magenta and blue neon pooling near the street line (page bottom) and a heavy vignette — the megacity seen from one wet corner.
- Nearly square corners: radii 2–14px, chamfered hardware edges. The city has no pills.

## Elevation & Depth

Depth is **machined and electric**. Nothing breathes; everything is mounted, lit, and wet.

- **Level 0 (Canvas):** rain-slicked black with diagonal streaks, neon pools low, vignette heavy.
- **Level 1 (Panels):** `backdrop-filter: blur(10px)`, `background: rgba(11,16,24,0.82)`, 1px neon-blue rim (`rgba(0,200,255,0.22)`), chrome top edge (1px light line along the upper border), faint scanlines.
- **Level 2 (Wet reflection):** a subtle vertical gradient on panels — the streetlight above, its reflection falling down the face of the glass.
- **Level 3 (Neon ignition):** interactive states *strike an arc* — glows snap on fast (`box-shadow: 0 0 24px rgba(0,200,255,0.5)`-style) rather than swelling. Shadow tints stay blue- or grime-cast; decay never gets a neutral gray.

## Shapes

The shape language is **hardware**: shallow chamfers, flat faces, right angles.

- Buttons, chips: `sm` (2px) — milled plates and keycaps.
- Cards: 10px; hero panel: 14px; inputs: 6px. No pills anywhere.
- Iconography: square-cap strokes where the base allows; motifs are signage brackets, data streams, and chamfered corners.
- Rounded corners belong only to the human world — portrait frames may carry a slightly softer edge.

## Motion & Micro-interaction

Motion is **electric and fast** — signage strikes, signals switch. Transitions run ~150ms on a sharp curve; states snap on like a neon tube finding its arc.

- The signature effect: the **rain** — a slow diagonal fall over the hero, constant and ambient, the city's weather in one layer.
- Hovers ignite: glows snap to full rather than swell; borders strike brighter.
- Honor `prefers-reduced-motion`: freeze the rain to static streaks; ignition becomes a plain color change.
- Animate only `transform`, `opacity`, `background-position`, and `box-shadow`.

## Components

### Navigation & Panels

The nav is a dark terminal slab — chrome-rimmed, blue-lit, with rain-grey labels that ignite to electric blue on hover. Content sections are terminal cards over the rain; the hero panel sits under the falling rain, its title carrying the signature emission, scanlines so faint you feel them before you see them.

### Buttons

Three tiers, all milled plates:

- **Primary:** electric blue fill with black text — lit signage; hover brightens and ignites the halo.
- **Accent (magenta):** the loud ad-board light with white text — one per view.
- **Glass:** dark glass with a blue chrome rim and off-white label; hover strikes the rim brighter.

### Cards, Chips & Inputs

Cards are terminals: dark glass, chrome rims, faint scanlines, hover ignition in blue with a magenta edge bleed. Card titles are neon signage — electric blue with a struck emission — brightening to full voltage on card hover. Chips are small steel plates in rain grey; the active chip is flooded electric blue with black text. Inline links glow faintly and brighten on hover. Badges are status lamps — neon green for "New" (CRT phosphor), grime grey for "Archived" (unpowered hardware). Inputs are dark wells with a blue caret; focus ignites the rim.

## Do's and Don'ts

- Do keep the night wet — every glow should feel reflected off rain-slicked black.
- Do use the three neons with discipline: blue (signal), magenta (loud), green (live/terminal).
- Do let chrome sit next to grime: hard rims, decay-tinted shadows, no soft ambience.
- Do hold WCAG AA — blue and green on near-black pass easily; keep white off magenta small text.
- Don't use pills, organic curves, or breathing glows — the city is machined, not grown (that's biopunk next door).
- Don't warm the palette — amber and sepia belong to cassette futurism, the genre's inverse.
- Don't glow body copy; emission belongs to links, controls, and display type.
- Don't strobe: the rain falls and signs burn steady — ignition is a snap, never a flicker loop.