---
name: MiKarrito
colors:
  primary: "#2e6a4f"
  primary-shade: "#265c44"
  primary-tint: "#3a7b5f"
  secondary: "#d9873f"
  secondary-shade: "#c87937"
  secondary-tint: "#e09452"
  success: "#2d8e41"
  warning: "#d4942b"
  danger: "#d94a3e"
  background: "#f9f6ef"
  surface: "#ffffff"
  surface-muted: "#f7f3ea"
  surface-alt: "#f9f6ef"
  border: "#e3dcd0"
  title: "#1a241d"
  subtitle: "#6b7a6e"
  icon-bg: "#ede8de"
typography:
  font-family: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif"
  h1:
    fontSize: 1.35rem
    fontWeight: 700
  h2:
    fontSize: 0.95rem
    fontWeight: 700
  h3:
    fontSize: 0.92rem
    fontWeight: 700
  body:
    fontSize: 0.88rem
    fontWeight: 500
  small:
    fontSize: 0.78rem
    fontWeight: 500
  label-caps:
    fontSize: 0.82rem
    fontWeight: 700
    textTransform: uppercase
    letterSpacing: "0.04em"
  ion-title:
    fontSize: 1.125rem
    fontWeight: 700
    letterSpacing: "-0.01em"
  ion-title-large:
    fontSize: 1.35rem
    fontWeight: 700
  badge:
    fontSize: 0.75rem
    fontWeight: 600
  tab-label:
    fontSize: 0.7rem
    fontWeight: 600
rounded:
  card-list: 12px
  button: 10px
  auth-card: 14px
  item: 10px
  tab-bar: 24px
  tab-button: 14px
  badge: 999px
  floating-home: 999px
  avatar: 999px
  input: 10px
  searchbar: 10px
  segment-button: 8px
shadow:
  card-list: "0 1px 3px rgba(0, 0, 0, 0.04), 0 1px 2px rgba(0, 0, 0, 0.03)"
  tab-bar: "0 2px 12px rgba(0, 0, 0, 0.06)"
  floating-home: "0 4px 12px rgba(46, 106, 79, 0.35)"
  button-solid: "0 1px 3px rgba(0, 0, 0, 0.08)"
  active-list-card: none
spacing:
  page-padding: 16px
  shell-padding: "12px 16px 24px"
  shell-gap: 16px
  item-padding-h: 16px
  item-padding-v: 12px
  section-gap: 20px
  section-header-margin: "20px 0 8px"
  button-min-height: 48px
  toolbar-min-height: 52px
  tab-bar-margin: "0 12px 12px"
  tab-bar-padding: "8px 6px"
  floating-home-size: 64px
  floating-home-bottom: "calc(18px + env(safe-area-inset-bottom))"
  item-min-height: 48px
  list-item-min-height: 68px
  row-min-height: 64px
animation:
  auth-fade-up:
    duration: 420ms
    easing: ease-out
    from:
      opacity: 0
      transform: "translateY(10px)"
    to:
      opacity: 1
      transform: "translateY(0)"
  tab-button:
    transition: "background 180ms ease, color 180ms ease"
  floating-home:
    transition: "transform 180ms ease, box-shadow 180ms ease"
    active-transform: "scale(0.94)"
  quick-btn:
    transition: "background 160ms ease, transform 160ms ease"
    active-transform: "scale(0.96)"
  active-list-card:
    active-transform: "scale(0.98)"
---

## Overview

MiKarrito is a mobile shopping management app with a clean, modern aesthetic. Forest green primary anchors the brand with warm cream backgrounds and amber accents. The design prioritizes clarity, consistency, and one-handed mobile use.

## Design Principles

- **Clean & consistent**: Unified spacing, same padding everywhere, same component patterns
- **Content-first**: Clear hierarchy, Plus Jakarta Sans typeface, generous whitespace
- **Mobile-optimized**: 48px touch targets, thumb-reachable actions, smooth transitions
- **Minimal & refined**: Subtle borders, light shadows, restrained use of color
- **Shopping-aware**: Clear status indicators, prominent totals, quick actions

## Typography Scale

| Level | Size | Weight | Usage |
|---|---|---|---|
| Large title | 1.35rem | 700 | Page headers (Lists, Productos, Historial, Home) |
| Title | 1.125rem | 700 | Detail pages, modals |
| Section header | 0.82rem | 700 caps | Group labels, form sections |
| Body | 0.88rem | 500 | Description text, metadata |
| Small | 0.78rem | 500 | Secondary info, timestamps |
| Badge | 0.75rem | 600 | Status badges, counts |

## Tab Bar

Floating pill-shaped tab bar (border-radius: 24px) at bottom with backdrop blur. Four tabs. Selected tab gets green tint background. Centered floating home button (64px circle) with green background and shadow.

## Touch Targets

- Buttons: min-height 48px, border-radius 10px
- Tab buttons: min-height 44px
- List items: min-height 48px (compact), 68px (with content)
- Floating home: 64px circle
- Badges: pill-shaped, min-height 24px

## Component Patterns

### Header
- Translucent toolbar, no border, min-height 52px
- Top padding: safe-area + 4px
- Title sizes: 1.35rem (page) / 1.125rem (detail)

### Cards & Lists
- White surface, 1px border (#e3dcd0), 12px radius
- Very light shadow
- Items: 48px min-height, 12px padding vertical, 16px horizontal

### Buttons
- 10px radius, 600 weight, 48px min-height, 0.9rem
- Solid: with subtle shadow
- Outline/Clear: no shadow

### Forms
- Stacked labels above inputs
- Items with muted background (#f7f3ea)
- 10px border radius
- Searchbar: 10px border radius, no box-shadow

### Status Colors (Shopping Items)
- **pending**: Default text
- **in_cart**: Amber badge
- **purchased**: Green badge (success)
- **not_available**: Grey badge (muted)
- **replaced**: Orange badge

### Empty State
- Centered layout with icon + message + optional action button
- Icon: 2.4rem, border color
- Padding: 40px 24px

### Feedback States
- Loading: centered muted text
- Error: red text
- Empty: icon + text + CTA button
- Success: green badges

## Spacing Scale

| Token | Value |
|---|---|
| Page padding | 16px |
| Shell padding | 12px top, 16px sides, 24px bottom |
| Section gap | 16px |
| Section header margin | 20px top, 8px bottom |
| Item padding (v/h) | 12px / 16px |
| Between sections | 20px |

## Best Practices

- Use `.shell` wrapper class for consistent page layout
- Use `.section-header` for section labels
- Use `.empty-state` for empty listings
- Use `.feedback` for loading/error states
- Use `.save-bar` for modal bottom actions
- Keep critical actions in thumb zone
- Show totals in primary-colored card
- Price display: always with $ prefix and 2 decimal places
