---
version: alpha
name: Aqua Glitch
description: "Bright half of Y2K — Frutiger Aero's glossy translucence crossed with Y2K's neon glitch. A future rendered in plastic, light and clean geometry."
colors:
  primary: "#005FCC"
  primary-hover: "#004A9E"
  on-primary: "#FFFFFF"
  secondary: "#44586C"
  link: "#0070A8"
  ink: "#0A1B2E"
  surface: "#F2F9FF"
  surface-glass: "rgba(255, 255, 255, 0.65)"
  surface-solid: "#FFFFFF"
  neon:
    cyan: "#00E5FF"
    magenta: "#FF3EC8"
    lime: "#B4FF2E"
    violet: "#5B3DF5"
typography:
  display-xl:
    fontFamily: Space Grotesk
    fontSize: 72px
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: -0.03em
  display-lg:
    fontFamily: Space Grotesk
    fontSize: 48px
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Space Grotesk
    fontSize: 32px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Space Grotesk
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.25
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.6
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  label-caps:
    fontFamily: Space Grotesk
    fontSize: 12px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: 0.12em
rounded:
  sm: 8px
  md: 12px
  lg: 20px
  xl: 28px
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
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 320ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
  glow-shift:
    duration: 240ms
    delay: 0ms
    timingFunction: ease-in-out
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.full}"
    height: 48px
    padding: 0 28px
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  button-neon:
    backgroundColor: "{colors.neon.violet}"
    textColor: "#FFFFFF"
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
  card-glass:
    backgroundColor: "{colors.surface-glass}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "{spacing.card-padding}"
  card-solid:
    backgroundColor: "{colors.surface-solid}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "{spacing.card-padding}"
  hero-panel:
    backgroundColor: "{colors.surface}"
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
    backgroundColor: "{colors.surface-glass}"
    textColor: "{colors.secondary}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.full}"
    padding: 8px 16px
  chip-active:
    backgroundColor: "{colors.neon.cyan}"
    textColor: "{colors.ink}"
  link-inline:
    textColor: "{colors.link}"
  badge-new:
    backgroundColor: "{colors.neon.lime}"
    textColor: "{colors.ink}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.full}"
    padding: 4px 12px
  badge-live:
    backgroundColor: "{colors.neon.magenta}"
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

**Bright half of Y2K.** This is Frutiger Aero's glossy translucence — the optimistic, aqua-blue, bubble-and-sky future of 2005 — crossed with Y2K's neon glitch: scanlines, chromatic flashes, electric cyan and magenta. The result is a future rendered in **plastic, light and clean geometry**.

The mood is bright, optimistic, and slightly electric. Everything feels molded from polished translucent plastic: rounded pill shapes, frosted-white glass panels floating over luminous gradients, specular highlights along top edges, and a controlled zing of neon used as punctuation, never as paint. Nothing is dark, moody, or matte.

- **Plastic:** glossy surfaces with a 1px light rim and a soft top highlight, as if light reflects off a polished shell.
- **Light:** bright icy-white canvas, sky-to-aqua gradient washes, glows instead of shadows.
- **Clean geometry:** strict grid, pill and squircle shapes, crisp 1px strokes — retro optimism with modern restraint.

## Colors

The palette is luminous and high-key. A deep azure blue anchors the interface for legibility and trust, while the neons are reserved for tiny, high-impact accents — a selected chip, an underline, a hover glow.

- **Primary (#005FCC):** "Signal Azure" — the deep Y2K blue for primary actions and brand anchors. Always paired with white text.
- **Secondary (#44586C):** cool slate for metadata, captions, and secondary labels.
- **Link (#0070A8):** deep cyan-blue for inline links; never use raw neon for text on light surfaces.
- **Ink (#0A1B2E):** near-black navy for headlines and body text — reads as black, but stays in the blue family.
- **Surfaces:** an icy-white canvas (#F2F9FF) over which everything floats. Cards and nav use translucent white glass `rgba(255,255,255,0.65)` with backdrop blur; solid white is reserved for inputs where focus clarity matters.
- **Neons (accents only):** Cyan (#00E5FF), Magenta (#FF3EC8), Lime (#B4FF2E), Violet (#5B3DF5). Use one neon per focal moment. Neon backgrounds always carry ink text except violet, which carries white.

The signature canvas is a soft gradient wash — pale sky (#EAF6FF) into white with a faint aqua bloom — evoking the glossy wallpaper of the era without becoming busy.

## Typography

Two typefaces carry the tension between the eras: **Space Grotesk** for display and labels (its technical, slightly retro-futurist geometry is the "Y2K" half) and **Inter** for body copy (the neutral, legible "modern" half that keeps everything clean).

- **Display:** Space Grotesk Bold at generous sizes, tight tracking. Display type may receive a subtle neon glow (`text-shadow: 0 0 24px rgba(0,229,255,0.35)`) — one glow per screen, never more.
- **Labels:** Space Grotesk Semi-Bold, uppercase, wide letter-spacing — evokes device UI and gadget badges.
- **Body:** Inter Regular at 16–18px with airy line height; body text is always ink or slate, never a neon.
- **Glitch treatment:** reserved for large display type only — a 1–2px chromatic offset (cyan/magenta) on hover or on the site title. It must stay subtle enough that the type remains fully readable at rest.

## Layout & Spacing

A calm, centered **Fixed-Max-Width Grid** (1120px) on an 8px base rhythm. Because the surfaces are translucent, generous margins are structural: they let the gradient canvas breathe through the layout and reinforce that panels float rather than sit.

- Cards and panels carry 24px internal padding — roomy, "display-case" spacing.
- Sections are separated by 64px+; related items group at 16–24px.
- A persistent gradient canvas (fixed background, subtle grain or dot-grid) sits behind all content.

## Elevation & Depth

Depth comes from **light and translucence**, not darkness. Shadows are tinted blue, never gray, and stay soft.

- **Level 0 (Canvas):** icy gradient wash, fixed behind everything.
- **Level 1 (Glass panels):** `backdrop-filter: blur(16px)`, `background: rgba(255,255,255,0.65)`, 1px border `rgba(255,255,255,0.9)`, plus an inner top highlight (`inset 0 1px 0 rgba(255,255,255,0.8)`) to simulate a specular rim on plastic.
- **Level 2 (Elevated cards / popovers):** blur 24px, opacity 0.8, tinted shadow `0 12px 32px rgba(0,95,204,0.12)`.
- **Neon accents emit light:** interactive glows are `box-shadow: 0 0 16px rgba(0,229,255,0.45)`-style emissions, not elevation shadows.
- **Surfaces wear neon rims:** nav, kickers, the hero panel, and cards carry cyan-rimmed borders (`rgba(0,229,255,~0.4)`) over a saturated sky wash with a cyan-to-magenta diagonal sheen; hovering cards, nav links, and link cards fires a chromatic split (cyan/magenta offsets); section titles carry the full hero-style glitch — cyan and magenta copies of the header split apart on hover via `data-text` pseudo-elements — so the glitch reads across every major heading, not just the hero title.

## Shapes

The shape language is **bubble geometry**: large, consistent radii that make everything feel injection-molded and soft-edged, held together by crisp 1px strokes.

- Buttons, chips, and nav: `full` (pill). No exceptions.
- Cards: 20px (squircle feel); hero panels: 28px.
- Inputs: 12px.
- Iconography: 2px rounded-cap strokes inside glossy rounded-square containers.

## Motion & Micro-interaction

Motion is **quick, springy, and luminous**. State changes land in ~120ms with a soft glow; panels entering the screen decelerate into place. Hover states brighten (glow up, highlight shifts) rather than darken.

- The one expressive effect: a brief chromatic glitch (cyan/magenta 1px split) on display type or icons on hover — under 240ms, never looping, never on body text.
- Honor `prefers-reduced-motion`: replace glitch and glow animations with simple opacity or color changes.
- Animate only `transform`, `opacity`, and `box-shadow`; never layout properties.

## Components

### Navigation & Panels

The nav bar is a floating pill of glass, always translucent over the gradient canvas. Hero content sits on a large rounded panel over the plain icy surface, with the site title allowed the signature chromatic treatment.

### Buttons

Three tiers, all pills:

- **Primary:** solid Signal Azure, white uppercase label, hover deepens to #004A9E with a faint azure glow.
- **Neon accent:** violet with white text, used for the single most emphatic action per view.
- **Glass:** translucent white with ink text for secondary actions; hover raises opacity to ~0.85 and brightens the rim.

### Cards, Chips & Inputs

Cards default to glass with a light rim; use solid white only when text sits over unpredictable gradient areas. Chips are uppercase micro-labels in glass; the active chip is flooded neon cyan with ink text. Inline links use Link (#0070A8), never raw neon. Tiny status badges carry the remaining neons — lime for "New", magenta for "Live" — always with ink text. Inputs are solid white with a 1px slate-blue border that ignites to primary blue on focus, with a soft azure focus ring.

## Do's and Don'ts

- Do keep the canvas bright — every surface should look like it's lit from above.
- Do use neons as punctuation: one per focal moment, never as large fills or text on light surfaces.
- Do pair every neon background with ink text (except violet, which takes white) to hold WCAG AA.
- Do keep corners pill or squircle; consistency of curvature is the whole aesthetic.
- Don't introduce dark modes, matte textures, or heavy gray shadows — they break the plastic-light illusion.
- Don't glitch body copy; the chromatic effect belongs to display type only.
- Don't stack more than two glows within one viewport.
- Don't use pure black (#000) — ink navy is the darkest value allowed.