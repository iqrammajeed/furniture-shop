---
name: "LUNDE — Modern Minimalist Luxury"
description: "An architectural Scandinavian minimalist design system built on warm ivory, soft beige, charcoal, and accent olive with editorial serif headlines and crisp geometric sans-serif body typography."
---

## Overview

LUNDE embodies Scandinavian minimalism, contemporary luxury, and architectural calm. Designed for a premium furniture e-commerce experience, the interface steps back so tactile materials—bouclé, solid oak, travertine, and brushed brass—and sunlit interior photography take center stage. Generous whitespace, unhurried editorial pacing, and restrained typography communicate quiet confidence and craftsmanship.

## Colors

The palette is anchored in warm, natural tones that evoke sunlit architectural spaces. **Warm Ivory** (`#F8F7F3`) serves as the primary canvas, paired with **Soft Beige** (`#EAE5DC`) for subtle tonal layering and **Charcoal** (`#252525`) for primary typography and high-contrast actions. **Muted Taupe** (`#A69B8B`) and **Accent Olive** (`#727763`) provide earthy, understated accents.

- **Warm Ivory & Soft Beige:** Establish a calm, gallery-like foundation without harsh clinical whites.
- **Charcoal:** Anchors headings, primary buttons, and key navigation with crisp editorial contrast.
- **Accent Olive & Muted Taupe:** Used sparingly for active states, material badges, and subtle dividers.

```yaml
colors:
  warm-ivory: "#F8F7F3"
  soft-beige: "#EAE5DC"
  charcoal: "#252525"
  muted-taupe: "#A69B8B"
  white: "#FFFFFF"
  accent-olive: "#727763"
  olive-deep: "#5C614E"
  on-olive-deep: "#FFFFFF"
  primary: "#252525"
  on-primary: "#FFFFFF"
  secondary: "#727763"
  on-secondary: "#FFFFFF"
  surface: "#F8F7F3"
  surface-bright: "#FFFFFF"
  surface-container-low: "#F3F0EF"
  surface-container: "#EAE5DC"
  surface-container-high: "#E3E3D8"
  on-surface: "#252525"
  on-surface-variant: "#474746"
  outline: "#77786F"
  outline-variant: "#D1C5B4"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
  success: "#444937"
  on-success: "#FFFFFF"
```

## Typography

A dual-font editorial hierarchy pairs **Playfair** for expressive, architectural headlines with **Poppins** for clean, legible navigation, product metadata, and body copy. **Spline Sans Mono** is reserved for tabular SKU codes, dimensions, and numerical figures where precision matters.

```yaml
typography:
  display-lg:
    fontFamily: "Playfair"
    fontSize: 56px
    fontWeight: 500
    lineHeight: 64px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Playfair"
    fontSize: 32px
    fontWeight: 500
    lineHeight: 38px
    letterSpacing: -0.25px
  display-md:
    fontFamily: "Playfair"
    fontSize: 40px
    fontWeight: 500
    lineHeight: 48px
    letterSpacing: -0.25px
  display-md-mobile:
    fontFamily: "Playfair"
    fontSize: 28px
    fontWeight: 500
    lineHeight: 34px
    letterSpacing: -0.2px
  headline-lg:
    fontFamily: "Playfair"
    fontSize: 32px
    fontWeight: 500
    lineHeight: 40px
    letterSpacing: -0.15px
  headline-md:
    fontFamily: "Playfair"
    fontSize: 24px
    fontWeight: 500
    lineHeight: 32px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Poppins"
    fontSize: 18px
    fontWeight: 500
    lineHeight: 26px
    letterSpacing: 0px
  title-md:
    fontFamily: "Poppins"
    fontSize: 15px
    fontWeight: 500
    lineHeight: 22px
    letterSpacing: 0.1px
  body-lg:
    fontFamily: "Poppins"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-md:
    fontFamily: "Poppins"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Poppins"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0.5px
  label-sm:
    fontFamily: "Poppins"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.8px
  mono-sm:
    fontFamily: "Spline Sans Mono"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0.2px
```

## Layout & Spacing

The layout uses a generous **Fixed-Max-Width Grid** (`1440px` outer container with `64px`–`80px` desktop side margins, collapsing to `20px`–`24px` on `390px` mobile) and a strict `8px` spacing scale. Sections breathe with `80px` to `112px` vertical rhythm on desktop, allowing large lifestyle photographs and product grids to stand without visual crowding.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 48px
  section-lg: 80px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy is conveyed through **tonal layering** (`surface` → `surface-container` → `surface-bright`) and generous whitespace rather than drop shadows or heavy borders. Hairline `1px` borders in `outline-variant` (`#D1C5B4`) are used sparingly for form inputs, dividers, and subtle structural framing. Avoid heavy shadows, glassmorphism, or neon glows.

## Shapes

Architectural, crisp geometry defines the shape language. Containers, photography frames, and buttons use minimal or zero corner rounding (`0px` to `4px`) to preserve an editorial gallery aesthetic. Circular shapes (`9999px`) are reserved exclusively for color swatches and small icon-only action buttons. Avoid overly rounded cards.

```yaml
rounded:
  none: 0px
  sm: 2px
  DEFAULT: 4px
  md: 6px
  full: 9999px
```

## Motion & Micro-interaction

Motion is unhurried, tactile, and restrained. Hover states on product imagery use a subtle, slow scale (`transform`) paired with crisp opacity transitions on quick-add controls. State changes complete within `150ms`–`250ms` using natural deceleration curves.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  image-zoom:
    duration: 450ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-enter:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Quietly confident, warm, and tactile. Focus on craft, materials, and how a piece lives in a room—never hype or urgency ("Limited time!", "Best deal!").
- **Capitalisation:** Sentence case for editorial headlines and descriptions; uppercase with wide tracking (`label-sm`) for category eyebrows and announcement bar copy.
- **Currency & Numbers:** All prices formatted in Indian Rupees (`₹89,999`) with `tabular-nums` alignment.
- **Actions:** Clear, understated verb phrases (`Explore Collection`, `Add to Bag`, `Proceed to Checkout`, `Discover Our Story`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
