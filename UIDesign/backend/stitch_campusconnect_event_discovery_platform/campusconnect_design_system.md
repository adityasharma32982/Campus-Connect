---
name: "CampusConnect"
description: "A clean, modern campus event discovery and registration design system built on an 8px grid, crisp Slate surfaces, and Violet brand accents."
---

## Overview

CampusConnect is a modern, clean web platform for university students to discover campus events, inspect session details, and manage their registrations with confidence. The visual language balances approachable warmth with structured clarity—combining crisp light-slate surfaces, high-contrast dark navy typography, and energetic violet accents.

- **Audience:** University students, club organizers, and campus attendees browsing on laptop and mobile devices.
- **Design Style:** Modern, functional minimalism with subtle surface elevation, clear typographic hierarchy, and purposeful semantic color coding for capacity and registration status.

## Colors

The palette pairs **Violet** (`#6D5EF8`) as the primary brand color with a **Light Slate/White** (`#F8FAFC`) canvas, **Dark Navy** (`#111827`) primary text, and **Slate** (`#475569`) secondary text. Semantic status is communicated through **Emerald Green** (`#10B981`) for confirmed registrations and **Coral** (`#F97360`) for full-capacity warnings.

- **Brand & Surface Tokens:** User-specified brand and neutral hexes are preserved verbatim (`violet`, `emerald`, `coral`, `navy`, `slate`, `canvas`).
- **Accessible Interactive Roles:** Light-mode semantic roles (`primary`, `on-primary`, `surface`, `on-surface`) ensure WCAG AA contrast across buttons, badges, and text.

```yaml
colors:
  violet: "#6D5EF8"
  violet-soft: "#EEF2FF"
  violet-deep: "#5442DE"
  canvas: "#F8FAFC"
  navy: "#111827"
  slate: "#475569"
  emerald: "#10B981"
  emerald-soft: "#ECFDF5"
  emerald-deep: "#047857"
  coral: "#F97360"
  coral-soft: "#FFF1F0"
  coral-deep: "#C2410C"
  light:
    primary: "#5442DE"
    on-primary: "#FFFFFF"
    primary-container: "#EEF2FF"
    on-primary-container: "#3C22C7"
    secondary: "#475569"
    on-secondary: "#FFFFFF"
    secondary-container: "#F1F5F9"
    on-secondary-container: "#111827"
    success: "#047857"
    on-success: "#FFFFFF"
    success-container: "#ECFDF5"
    on-success-container: "#065F46"
    error: "#C2410C"
    on-error: "#FFFFFF"
    error-container: "#FFF1F0"
    on-error-container: "#9A3412"
    background: "#F8FAFC"
    on-background: "#111827"
    surface: "#F8FAFC"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F1F5F9"
    surface-container: "#E2E8F0"
    surface-container-high: "#CBD5E1"
    on-surface: "#111827"
    on-surface-variant: "#475569"
    outline: "#64748B"
    outline-variant: "#E2E8F0"
```

## Typography

CampusConnect uses **Red Hat Text** for headlines and display titles, **Instrument Sans** for body copy, navigation, and UI controls, and **Red Hat Mono** for dates, seat counts, and email pills. Every heading level above `32px` defines a `-mobile` counterpart.

```yaml
typography:
  display-lg:
    fontFamily: "Red Hat Text"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 48px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Red Hat Text"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Red Hat Text"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.3px
  headline-md:
    fontFamily: "Red Hat Text"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.2px
  title-lg:
    fontFamily: "Red Hat Text"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  mono-sm:
    fontFamily: "Red Hat Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

The layout follows a **12-column responsive container** (`max-w-7xl` / `1280px` desktop) anchored on a strict **8px spacing grid** (`8px`, `16px`, `24px`, `32px`). Desktop event catalogs render in a 3-column grid (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3`) with `24px` gutters and `24px`–`32px` page margins.

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
```

## Elevation & Depth

Hierarchy relies on clean tonal separation between the `#F8FAFC` canvas and crisp `#FFFFFF` elevated cards, paired with subtle `1px` `outline-variant` (`#E2E8F0`) borders and soft ambient shadows (`shadow-sm` at rest, `shadow-md` on card hover). Avoid heavy drop shadows or glassmorphism blurs on cards.

## Shapes

Corner radii follow a two-tier system: **12px (`rounded-md`)** for cards, containers, and banner frames, and **8px (`rounded`)** for buttons, inputs, and interactive controls. Status pills and filter chips use `rounded-full`.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  full: 9999px
```

## Motion & Micro-interaction

Interactions are crisp and immediate. Button hovers, filter chip toggles, and card focus states transition color and transform in `150ms` (`ease-out`), while page-level confirmation cards enter smoothly over `250ms`.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone:** Friendly, clear, and campus-focused—informative without fluff.
- **Capitalisation:** Sentence case for descriptions and helper text; title case for event names and primary navigation links.
- **Labels:** Action-oriented verbs on buttons (`View Details →`, `Register Now`, `Go to My Registrations`).
- **Dates & Counts:** Consistent short month format (`Apr 12, 2025` / `12 Nov`) and explicit seat availability (`8 seats left`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Searchbar** → `@components/searchbar.html` — `searchbar-standard`, `searchbar-with-suggestions`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
