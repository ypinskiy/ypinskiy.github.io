---
version: alpha
name: Amber Relay
description: "The used future — advanced technology as scuffed, functional equipment worn down by shift work. Heavy, mechanical, human-operated, glowing amber in the dark, with every function given a switch you can throw."
colors:
  primary: "#FFB000"
  primary-hover: "#FFC63D"
  on-primary: "#1A1206"
  secondary: "#8A7B5C"
  link: "#FFB000"
  ink: "#F5E9D0"
  surface: "#16130E"
  surface-glass: "rgba(26, 22, 15, 0.92)"
  surface-solid: "#1E1A12"
  neon:
    green: "#33FF66"
    amber: "#FFB000"
    white: "#E8F4E8"
    hazard: "#F2C700"
    alarm: "#D7261E"
typography:
  display-xl:
    fontFamily: Share Tech Mono
    fontSize: 64px
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: 0.02em
  display-lg:
    fontFamily: Share Tech Mono
    fontSize: 44px
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: 0.02em
  headline-md:
    fontFamily: Share Tech Mono
    fontSize: 32px
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: 0.02em
  headline-sm:
    fontFamily: Share Tech Mono
    fontSize: 24px
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: 0.02em
  body-lg:
    fontFamily: Share Tech Mono
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.7
  body-md:
    fontFamily: Share Tech Mono
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.7
  body-sm:
    fontFamily: Share Tech Mono
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.6
  label-caps:
    fontFamily: Share Tech Mono
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1
    letterSpacing: 0.16em
rounded:
  sm: 2px
  md: 2px
  lg: 0px
  xl: 0px
  full: 2px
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
    duration: 80ms
    delay: 0ms
    timingFunction: steps(2, end)
  surface-enter:
    duration: 160ms
    delay: 0ms
    timingFunction: steps(4, end)
  surface-exit:
    duration: 120ms
    delay: 0ms
    timingFunction: steps(3, end)
  cursor-blink:
    duration: 1000ms
    delay: 0ms
    timingFunction: steps(1, end)
    iterationCount: infinite
  switch-throw:
    duration: 100ms
    delay: 0ms
    timingFunction: steps(2, end)
components:
  button-primary:
    backgroundColor: "{colors.surface-solid}"
    textColor: "{colors.primary}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.sm}"
    height: 48px
    padding: 0 28px
    border: "1px solid #4A4232, inset bevel"
  button-primary-hover:
    textColor: "{colors.primary-hover}"
    boxShadow: "0 0 12px rgba(255, 176, 0, 0.35)"
  button-accent:
    backgroundColor: "{colors.surface-solid}"
    textColor: "{colors.neon.green}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.sm}"
    height: 48px
    padding: 0 28px
  button-recessed:
    backgroundColor: "#12100B"
    textColor: "{colors.secondary}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.sm}"
    height: 48px
    padding: 0 28px
    border: "inset 0 2px 6px rgba(0,0,0,0.6)"
  card-bezel:
    backgroundColor: "{colors.surface-glass}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "{spacing.card-padding}"
    border: "1px solid #3A3324, deep recessed bezel"
  panel-console:
    backgroundColor: "{colors.surface-solid}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "{spacing.card-padding}"
    border: "bolted seams, ventilation slots"
  hero-panel:
    backgroundColor: "{colors.surface-glass}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "{spacing.xl}"
    border: "CRT bezel with screw heads"
  input-field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
    height: 48px
    padding: 0 16px
    caret: "block cursor, {colors.primary}"
  chip:
    backgroundColor: "transparent"
    textColor: "{colors.secondary}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.sm}"
    padding: 8px 16px
    border: "1px solid #4A4232, engraved label plate"
  chip-active:
    textColor: "{colors.primary}"
    border: "1px solid {colors.primary}"
  link-inline:
    textColor: "{colors.link}"
    decoration: "underline"
  badge-new:
    backgroundColor: "transparent"
    textColor: "{colors.neon.green}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.sm}"
    padding: 4px 12px
    border: "1px solid {colors.neon.green}, indicator lamp"
  badge-archived:
    backgroundColor: "transparent"
    textColor: "{colors.secondary}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.sm}"
    padding: 4px 12px
    border: "1px solid #4A4232, lamp dark"
  nav-bar:
    backgroundColor: "{colors.surface-glass}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    height: 64px
    padding: 0 24px
    border: "status rail with toggle-switch labels"
---

## Overview

**The used future.** Cassette futurism is advanced technology rendered as scuffed, functional equipment worn down by shift work. Operators communicate with computers through clicking relays, blinking block cursors, and physical tape reels. The name honors the compact cassette — then a cutting-edge portable format — as emblematic of the era's relationship with technology: small, physical, mechanical, and handled with human hands.

The mood is dark, dense, and quietly luminous. Everything is built from two layers that stay strictly separate: **luminous screens** and **muted hardware**. Nothing floats or glows diffusely; mass is real, geometry is angular, and light exists only where a phosphor screen would emit it.

- **Heavy:** chamfered, angular geometry over organic curves. Deep recessed bezels, ventilation slots, and bolted seams give everything mass.
- **Mechanical:** toggle switches, deep-travel keys, stepped rotary dials, latching cassette decks. Every function has a control you can throw.
- **Human-operated:** exposed screws, molded grip ribs, recessed buttons designed to be operated by touch. Interfaces are instruments, not decorations.

## Colors

The palette is a strict two-layer system. Screens are the only bright thing in the composition; hardware stays muted and matte.

- **Canvas / bezel (#16130E):** warm near-black CRT glass. The darkest and most common value; everything sits in or on it.
- **Phosphor amber (#FFB000):** the primary glow — active prompts, links, primary readouts. Hover brightens to #FFC63D; glow is `text-shadow`-like emission, never a filled bright area.
- **Phosphor green (#33FF66):** P1 green for secondary screens and status lamps. Use for one screen-class per view, not as decoration.
- **Phosphor white (#E8F4E8):** P4 white for dense data readouts; the quietest of the three phosphors.
- **Ink (#F5E9D0):** warm off-white for body copy on screens — phosphor-tinted paper white, never pure #FFF.
- **Dim phosphor / hardware text (#8A7B5C):** dim amber-grey for background grids, engraved labels, and secondary metadata. Hierarchy is built from **brightness steps**: full glow for active prompts, dim phosphor for background chrome.
- **Hardware neutrals:** putty and sand-beige plastics for desktop gear (#C9BC9C–#8A7B5C range), flat gunmetal gray and charcoal steel for consoles and machinery (#4A4232–#2A2620 range). Matte, never glossy.
- **Hazard yellow (#F2C700):** signage and warning markings only — stenciled labels, edge striping. Never interactive.
- **Alarm red (#D7261E):** reserved strictly for genuine alarm states — critical errors, destructive-action confirmations. Its rarity is the point.

Screen glow treatment: soft character bloom (`text-shadow: 0 0 8px` at ~30% phosphor opacity) and faint horizontal scanlines on screen surfaces, treated as **display physics** rather than heavy filters. Never apply bloom to hardware neutrals.

## Typography

One typeface carries everything: a **monospaced bitmap face locked to rigid character grids** (Share Tech Mono or similar). Every corner of the screen is an active readout for a skilled operator.

- **Grid lock:** type sizes and line heights step on a consistent grid (16/18/32/44/64px); line-height multiples keep baselines on the character grid so dense displays align into columns.
- **Display:** uppercase, wide tracking (+0.02–0.16em), full phosphor glow. Status headers read like equipment faceplates.
- **Body:** monospace at 16–18px with 1.7 line height — legible, but unapologetically terminal. Body copy may use ink (P4-style off-white) while prompts and commands use active phosphor.
- **Labels:** uppercase label-caps with heavy tracking for engraved-plate styling; color is dim phosphor unless the label belongs to a live control.
- **Prompt treatment:** command lines and interactive prompts end in a **blinking block cursor** (`steps(1)`, 1s) — the single signature motion. The site title may receive it.
- **Ruled dividers:** box-drawing rules and `+----+` corner joins for data tables and section separators. Ruled boxes are structure, not ornament.

## Layout & Spacing

A centered **Fixed-Max-Width Grid** (1120px) on an 8px base rhythm, but dense within panels. Whitespace is panel bezel, not airy canvas — the layout should read like a control console: grouped instrument clusters, header strips, and readout columns.

- Cards and panels carry 24px padding inside a visible bezel edge; internal data displays run tighter (8–16px).
- Sections separate at 64px+ with a full-width ruled divider or ventilation-slot band between them.
- The canvas is a fixed, near-black field with the faintest vignette; screen panels glow against it, hardware panels sit darkly on it.

## Elevation & Depth

Depth comes from **mass and recess**, not light. Panels are machined slabs seated into the chassis.

- **Level 0 (Canvas):** warm near-black with subtle vignette, fixed behind everything.
- **Level 1 (Hardware panels):** matte putty/gunmetal slabs, 1px darker seam border (#3A3324), inset top shadow for a chamfered edge, zero blur shadow.
- **Level 2 (Screen bezels):** a recessed well — outer border dark, inner bevel catching a 1px top highlight, screen surface inside darker still. The screen is set *into* the panel, never floating above it.
- **Light emission:** phosphor text-shadow bloom only on screen content. Buttons "press" with a 1–2px translate and inset shadow — mechanical throw, not glow-up.

## Shapes

The shape language is **thick, chamfered, angular**. Curves are for tape heads and knobs only.

- Panels and cards: 0px radius with chamfered (cut) corners where emphasis is needed; seams and bolt heads mark the edges.
- Buttons, inputs, chips: 2px maximum — keycap geometry with a visible top face and a deep-travel press.
- Toggles are rectangular throws; dials are stepped, not continuous.
- Iconography: 1–2px hard strokes, square caps, schematic style. No rounded-cap softness.

## Motion & Micro-interaction

Motion is **mechanical and stepped**. State changes snap (`steps()` timing, 80–160ms) like a relay throwing; nothing eases softly into place.

- The signature motion is the **blinking block cursor** — infinite, `steps(1)`, 1s period.
- Buttons and toggles translate 1–2px on press with an inset shadow shift — the throw of a heavy key.
- Screen content may "refresh" with a single hard repaint (no fades): old state clears, new state appears.
- Honor `prefers-reduced-motion`: freeze the cursor to solid, keep all state changes instant. No scanline drift or flicker under any circumstance.

## Components

### Navigation & Panels

The nav is a **status rail**: a bolted strip of toggle-switch labels in uppercase, each section lit dim phosphor at rest and full amber when active. Content sections sit in bezel panels with faceplate-style header strips (screw heads at corners, engraved title, status lamps at right).

### Buttons

Three tiers, all keycaps — matte plastic tops, deep-travel press:

- **Primary:** gunmetal keycap with amber phosphor label; hover brightens the label and adds a faint emission. Press throws 1–2px down.
- **Accent (green screen):** same keycap with P1 green label — used for the single affirmative action per view.
- **Recessed:** dark well-set buttons with dim labels for secondary actions — designed to be found by touch.

### Cards, Chips & Inputs

Cards are bezel panels: recessed well, seam border, faceplate header. Chips are **engraved label plates** — dim phosphor text on a thin outline; the active chip's plate outline and text ignite to full amber. Inputs are terminal fields: near-black well, phosphor caret rendered as a **block cursor**, uppercase optional. Inline links are amber and underlined — links are commands. Badges are **indicator lamps**: outlined pills with a green lamp for live/new states and a dark lamp for archived; alarm red appears only on genuine failure states.

## Do's and Don'ts

- Do keep the two layers separate: phosphor glow only on screens; hardware stays matte and muted.
- Do build hierarchy from brightness steps — full glow for active, dim phosphor for background chrome.
- Do treat scanlines and bloom as display physics: faint, consistent, applied to screen surfaces only.
- Do use monospace grid alignment for anything tabular; ruled box dividers are free, structure.
- Do reserve hazard yellow for signage and alarm red for genuine alarm states.
- Don't introduce curves, glass blur, glossy gradients, or soft drop shadows — they break the machined-mass illusion.
- Don't use pure black (#000) or pure white (#FFF); the palette is warm near-black and phosphor-tinted off-white.
- Don't smooth mechanical motion with easing curves; steps and snaps only.
- Don't animate scanlines, flicker, or bloom continuously — and never under `prefers-reduced-motion`.