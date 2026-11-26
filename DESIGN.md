# VANGUARD SCRIMS — Design System

> Direction: **Arena Pit-Board & Matchday Gate**
> Concept-seed: `seed:24fac99db02324fb`
> Status: Production — Impeccable detector: `[]` (zero violations)

---

## 1. Brand Voice

Vanguard Scrims is a **skill-based competitive gaming platform** for Free Fire Max players.
The voice is **cold authority** — the confidence of a pit-board visible from 200 metres. No hype, no filler. Numbers dominate.

Hierarchy of content priority:
1. Entry fee + prize pool (always above the fold)
2. Available slots right now
3. How scoring works
4. How to register in under 60 seconds

---

## 2. Colour Palette

| Token | Hex | Usage |
|---|---|---|
| `--surface-steel` | `#15171A` | Primary page background (anodized metal) |
| `--surface-chalk` | `#F2F1EA` | Secondary surface (matchday ticket paper) |
| `--accent-vermilion` | `#B91C1C` | Primary CTA, danger, booked-out state |
| `--accent-amber` | `#F59E0B` | Live badge, secondary CTA, rank highlight |
| `--accent-lime` | `#84CC16` | Open-slot state, confirm state |
| `--text-primary` | `#E8E6E0` | Main text on steel surface |
| `--text-muted` | `#6B7280` | Secondary labels, metadata |
| `--text-inverse` | `#15171A` | Text on chalk surface |
| `--border-steel` | `rgba(255,255,255,.08)` | Subtle dividers on dark |
| `--border-chalk` | `rgba(0,0,0,.12)` | Dividers on chalk |

---

## 3. Typography

| Role | Family | Weight | Size |
|---|---|---|---|
| Pit-board display | `Barlow Condensed` | 900 | 72–96px (hero), 48px (section heads) |
| Data / numerics | `JetBrains Mono` | 500–700 | 24–36px (scores), 14px (table cells) |
| Body copy | `Public Sans` | 400–600 | 16px base, 14px small |
| CTA labels | `Barlow Condensed` | 700 | 18–20px uppercase tracked |

All fonts loaded from Google Fonts CDN. Fallbacks: `system-ui`, `monospace`, `sans-serif`.

---

## 4. Spacing & Layout

```
--space-1:  4px
--space-2:  8px
--space-3: 12px
--space-4: 16px
--space-5: 20px
--space-6: 24px
--space-8: 32px
--space-10: 40px
--space-12: 48px
--space-16: 64px
--space-20: 80px
--space-24: 96px
```

Grid: `max-width: 1200px` centered, `padding-inline: 20px` (mobile) → `32px` (≥768px) → `40px` (≥1200px).

Section vertical rhythm: `padding-block: 80px` default, `48px` on mobile.

---

## 5. Surface Components

### `surface-steel`
Dark panel: `background: var(--surface-steel)`. Used for the hero, schedule, scoring, standings, and footer sections.

### `surface-chalk`
Light panel: `background: var(--surface-chalk)`. Used for the protocol/rules section. Text colour inverted to `--text-inverse`.

### `pitboard-hero`
Full-bleed hero with radial gradient overlay (`#B91C1C 0%` → transparent) on a steel base. Dot-grid SVG background pattern (`opacity 0.03`). Contains:
- Status badge (animated pulse)
- Headline (pit-board type)
- Sub-headline
- Two CTAs (primary vermilion, secondary ghost)
- Matchday ticket card (chalk surface, corner cut via `clip-path`)

---

## 6. Interactive Components

### Tier Tabs
`<button class="tier-tab">` — pill shape, `background: var(--border-steel)` inactive, `var(--accent-amber)` active + `color: var(--surface-steel)`. Clicking any tab syncs tier selection across: hero book-button, schedule table, booking form, and payout display.

### Slot Matrix
Grid of `<div class="slot-cell">` with states:
- `.open` — lime left-border, lime text
- `.live` — amber left-border, pulsing amber dot
- `.full` — vermilion text, `opacity: 0.5`

### Score Calculator
Input fields for kills and matches. Output auto-computed on `input` event:
`score = (kills × 2) + (placement_pts × matches)`. Displayed in `JetBrains Mono` bold.

### Booking Form / Dispatch Card
On form completion: `.booking-form` fades out, `.dispatch-card` slides in (`transform: translateY(-10px)` → `0`, opacity `0` → `1`). Contains UPI copy button and WhatsApp-link CTA.

### Mobile Nav Drawer
Hamburger (`☰`) toggles `.nav-open` on `<body>`. Drawer slides in from left at 280px width with `backdrop-filter: blur(4px)` overlay.

---

## 7. Motion

Reduced-motion: all animations gate on `prefers-reduced-motion: no-preference`.

| Animation | Duration | Easing |
|---|---|---|
| Hero fade-in | 0.8s | `ease-out` |
| Status badge pulse | 2s | `ease-in-out` infinite |
| Slot-cell hover | 0.15s | `ease` |
| Booking → Dispatch | 0.4s | `ease` |
| Nav drawer | 0.3s | `ease` |
| Scroll-reveal (sections) | 0.6s | `ease-out` (IntersectionObserver) |

---

## 8. Accessibility

- WCAG AA contrast maintained on all primary text/surface pairings (verified by design)
- `prefers-reduced-motion` respected
- All interactive elements keyboard-reachable with `:focus-visible` ring (`2px solid var(--accent-amber)`)
- Semantic HTML: `<nav>`, `<section>`, `<header>`, `<footer>`, `<table>` with `<thead>`/`<tbody>`
- `aria-label` on icon-only buttons and copy actions

---

## 9. Config Layer (`site-config.js`)

All client-specific values live exclusively in `site-config.js`. No hardcoded brand, fees, or contacts in `index.html`, `style.css`, or `script.js`.

Editable fields: `brand.name`, `brand.tagline`, `upi.id`, `whatsapp.number`, `discord`, `instagram`, `youtube`, `supportEmail`, `tiers[]` (name, entry, weekly pot, windows, slots), `roster[]`, `standings{}`.

---

## 10. Build

No build step. No framework runtime. Pure HTML + CSS + JS.

Deployment: GitHub Pages, branch `main`, root `/`.
Live: `https://peeyushsinghrao.github.io/vanguard-scrims/`

---

*Signed off — Impeccable Arena Pit-Board direction, seed `24fac99db02324fb`*
