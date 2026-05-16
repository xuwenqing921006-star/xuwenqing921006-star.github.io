---
name: Ink & Graphite
colors:
  surface: '#fef9f0'
  surface-dim: '#ded9d1'
  surface-bright: '#fef9f0'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f8f3eb'
  surface-container: '#f2ede5'
  surface-container-high: '#ede7df'
  surface-container-highest: '#e7e2da'
  on-surface: '#1d1c17'
  on-surface-variant: '#444748'
  inverse-surface: '#32302b'
  inverse-on-surface: '#f5f0e8'
  outline: '#747878'
  outline-variant: '#c4c7c7'
  surface-tint: '#5f5e5e'
  primary: '#181919'
  on-primary: '#ffffff'
  primary-container: '#2d2d2d'
  on-primary-container: '#959494'
  inverse-primary: '#c8c6c6'
  secondary: '#b71422'
  on-secondary: '#ffffff'
  secondary-container: '#db3237'
  on-secondary-container: '#fffbff'
  tertiary: '#001837'
  on-tertiary: '#ffffff'
  tertiary-container: '#002c5d'
  on-tertiary-container: '#6995dd'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e4e2e1'
  primary-fixed-dim: '#c8c6c6'
  on-primary-fixed: '#1b1c1c'
  on-primary-fixed-variant: '#474747'
  secondary-fixed: '#ffdad7'
  secondary-fixed-dim: '#ffb3ae'
  on-secondary-fixed: '#410004'
  on-secondary-fixed-variant: '#930014'
  tertiary-fixed: '#d6e3ff'
  tertiary-fixed-dim: '#a9c7ff'
  on-tertiary-fixed: '#001b3d'
  on-tertiary-fixed-variant: '#0a4689'
  background: '#fef9f0'
  on-background: '#1d1c17'
  surface-variant: '#e7e2da'
typography:
  headline-lg:
    fontFamily: bricolageGrotesque
    fontSize: 48px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-md:
    fontFamily: bricolageGrotesque
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-sm:
    fontFamily: bricolageGrotesque
    fontSize: 24px
    fontWeight: '700'
    lineHeight: '1.2'
  body-lg:
    fontFamily: karla
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: karla
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-md:
    fontFamily: karla
    fontSize: 14px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-lg-mobile:
    fontFamily: bricolageGrotesque
    fontSize: 32px
    fontWeight: '800'
    lineHeight: '1.1'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 40px
  stack-overlap: -4px
---

## Brand & Style

The design system is built on the philosophy of "Authentic Imperfection." It rejects the sterile precision of modern digital interfaces in favor of a tactile, human-centric aesthetic that mimics a designer’s personal sketchbook. The goal is to evoke a sense of creative immediacy—as if the interface was brainstormed on a napkin or sketched in a notebook just moments ago.

The visual style leans heavily into **Brutalism** and **Tactile** movements but executes them through a hand-drawn lens. It utilizes wobbly linework, hard-edged shadows, and a warm, textured background to create a low-fidelity, high-energy environment. This approach fosters a safe space for ideation and play, making the product feel approachable, raw, and deeply personal.

## Colors

The palette is derived from physical stationery. The primary foundation is "Ink," a deep charcoal used for all structural linework and text. The background, "Paper," is a warm off-white that should ideally be paired with a subtle 24px dot-grid overlay to reinforce the sketchbook theme.

Accents are used sparingly to mimic highlighting:
- **Marker Red (Secondary):** Used for primary actions, critical alerts, and "circled" emphasis.
- **Ballpoint Blue (Tertiary):** Used for links, secondary call-outs, and technical annotations.
- **Muted Pencil (Neutral):** Used for secondary borders, disabled states, and background containers that need to recede.
- **Post-it Yellow:** Specifically reserved for card backgrounds and high-priority notes.

## Typography

To maintain the hand-drawn feel without sacrificing legibility, this design system uses high-character grotesque fonts. 

**Bricolage Grotesque** is the primary choice for headings. Its quirky, slightly irregular terminals and expressive alternates capture the "imperfect" energy of the brand. Headings should always be bold and tightly leaded.

**Karla** is used for body copy and labels. It provides a necessary grounding to the system—its slightly eccentric spacing and proportions feel human and "draft-like" while remaining highly readable for long-form content.

For an extra layer of "sketchbook" authenticity, use a slight rotation (-0.5 to +0.5 degrees) on large display headings to break the horizontal grid.

## Layout & Spacing

The layout philosophy is **Organic & Layered**. While a 12-column grid is used for general alignment, elements should intentionally "break" the grid to appear hand-placed. 

Spacing follows a strict 8px rhythm, but visual interest is created through "Stack Overlap." Elements like decorative arrows or tape strips should overlap container boundaries by the `stack-overlap` value to create depth.

**Breakpoints:**
- **Mobile (<768px):** Single column, 16px margins. Cards lose their rotation to maximize horizontal space.
- **Tablet (768px - 1024px):** 6-column grid, 24px gutters.
- **Desktop (>1024px):** 12-column fixed grid (max-width: 1200px) centered on the "Paper" background. 

Dividers should never be solid lines; use `2px` dashed strokes with `4px` gaps to simulate a quick pen stroke.

## Elevation & Depth

This design system avoids blurs and gradients entirely. Depth is communicated through **Hard Offset Shadows** and physical metaphors.

1.  **Hard Shadows:** All elevated elements (buttons, cards, inputs) use a 4px horizontal and vertical offset shadow in `#2d2d2d`. This creates a "cut-out" or "sticker" effect.
2.  **Rotation:** To simulate items dropped onto a desk, containers (cards, images) should have a random rotation between `-2deg` and `+2deg`.
3.  **Physical Adhesives:** High-z-index elements like modals or "pinned" notes should be visually anchored with "tape strips" (semi-transparent rectangles with jagged edges) or "thumbtack" icons at the corners.
4.  **Tonal Stacking:** Use the `Post-it Yellow` to bring specific content "closer" to the user, effectively acting as a Level 2 elevation.

## Shapes

The "Wobbly Border" is the signature shape of the design system. Avoid perfect geometric radius values. Instead, use complex `border-radius` values to create slightly squashed or irregular rectangles.

- **Primary Containers:** 3px thick Ink border with the defined `border_wobble`.
- **Accents:** Circular elements (like radio buttons or checkboxes) should look like hand-drawn "O"s and "X"s rather than perfect vectors.
- **Secondary Shapes:** Use "scribble" containers (SVGs of rough loops) for highlighting text or surrounding icons.

## Components

### Buttons
- **Default:** Wobbly Ink border (3px), hard 4px shadow, transparent background. Text in `Label-MD`.
- **Hover:** Background fills with Marker Red, text turns white. Shadow size decreases to 2px to simulate being "pressed" into the paper.

### Cards
- **Base:** Background in white or Post-it Yellow. 3px Ink border with rotation. 
- **Header:** Separated by a 2px dashed divider.
- **Interaction:** On hover, the rotation resets to 0deg to signal focus.

### Input Fields
- **Style:** 2px Ink border, bottom-edge only for a "fill-in-the-blank" look, or full wobbly border for search bars. 
- **Focus:** Border weight increases to 4px; background turns slightly into the Neutral Pencil color.

### Selection Controls
- **Checkboxes:** Hand-drawn square with a "v" or "x" mark.
- **Radio Buttons:** A rough circle with a filled-in "ink blob" for the selected state.

### Decorations
- **Tape:** Semi-opaque `#e5e0d8` rectangles placed at 45-degree angles on card corners.
- **Scribbles:** Use SVG paths for underlined text and arrows to point users toward primary CTAs.