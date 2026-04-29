# intervieHire Design System

## Overview

**intervieHire** is an Interview-as-a-Service platform for modern hiring teams. It replaces the broken, expensive, inconsistent hiring process with a 3-layer system: AI screening, expert human interviews, and confident hiring decisions — all in one place.

**Target audience:** HR leads, startup founders, and talent acquisition teams.

**Sources provided:**
- `uploads/Logo.png` — primary brand logo (420×416px PNG)
- Brand brief and site spec (provided via prompt)

---

## CONTENT FUNDAMENTALS

### Tone & Voice
- **Confident and declarative.** No hedging. Short, punchy sentences.
- **Category creator energy** — writes as if the category already exists and intervieHire already won it.
- **Direct second person.** "Your hiring process." "Your team." Never "our users."
- **No emoji.** Clean, professional, minimal.
- **Casing:** Sentence case for body copy; ALL CAPS for section labels/eyebrows (e.g. "THE PROBLEM", "THE SOLUTION").
- **Numbers:** Always spelled with % and + symbols — "50%+", "24/7", "$100B".

### Copy Examples
- "Hiring is broken. We fixed it."
- "Autonomous Interviews. Human Results."
- "We didn't build another tool. We built the hiring layer your team never had."
- "Hire decisively from a shortlist of top-fit talent."
- "Every interviewer has a different standard. Bias creeps in."

### Writing Rules
- Lead with the problem, then the solution
- Stats are weapons — use them precisely
- No marketing fluff words ("innovative", "seamless", "cutting-edge")
- Italic used sparingly for manifesto/quote moments
- Oxford comma always

---

## VISUAL FOUNDATIONS

### Color Palette
| Token | Hex | Usage |
|---|---|---|
| `--bg` | `#0A0A0A` | Page background |
| `--surface` | `#111111` | Cards, elevated surfaces |
| `--gold-primary` | `#C9A84C` | Primary accent, borders, labels |
| `--gold-light` | `#E8C97A` | Gold highlights, hover states |
| `--orange` | `#FF6B35` | CTA buttons, arrow mark, gradient start |
| `--pink` | `#E91E8C` | Gradient end, accent |
| `--text-primary` | `#F5F0E8` | All body and headline text |
| `--text-muted` | `#888880` | Secondary/caption text |
| `--card-glass` | `rgba(255,255,255,0.03)` | Glassmorphism card fill |
| `--card-border` | `rgba(201,168,76,0.15)` | Card border, gold glow |

**Gradient:** `linear-gradient(90deg, #FF6B35, #E91E8C)` — used in logo "Hire", CTAs, key accents.

### Typography
| Role | Family | Weight | Notes |
|---|---|---|---|
| Display / Headlines | Syne | 800 (ExtraBold) | Large, impactful |
| Subheads | Syne | 700 (Bold) | Section titles |
| Body | DM Sans | 400/500 | All paragraph text |
| Labels / Eyebrows | DM Sans | 500 | Letter-spaced, uppercase |

**Never use:** Inter, Roboto, system fonts.

### Spacing & Layout
- Max content width: 1280px, centered
- Section padding: 120px vertical (desktop), 64px (mobile)
- Grid: 12-column, 24px gutter
- Mobile: single column stack, all layouts vertical

### Backgrounds & Texture
- Pure near-black (#0A0A0A) as default
- Dark gold tint (#0F0D07) for impact/metrics sections
- **Signature motif:** Flowing golden wave mesh — animated SVG stroke paths with `stroke-dashoffset` animation, placed decoratively on right side of hero and footer
- No photography; SVG-only illustrations

### Animation
- **Library:** Framer Motion exclusively
- Scroll-driven with `useScroll` + `useTransform`
- Section reveals: `y: 60→0, opacity: 0→1` on `whileInView`
- Staggered children via `variants` with `staggerChildren: 0.08`
- Hero words: staggered word-by-word entry, 60ms delay per word
- Easing: `[0.16, 1, 0.3, 1]` (spring-like ease out) for reveals
- Reduced motion: all animations respect `prefers-reduced-motion`
- No bounce, no overshoot for UI elements (only subtle spring feel)

### Cards
- Background: `rgba(255,255,255,0.03)` (dark glass)
- Border: `1px solid rgba(201,168,76,0.15)` with subtle gold glow on hover
- Corner radius: `12px` (cards), `8px` (buttons), `4px` (tags/labels)
- No drop shadows — rely on border glow for depth
- Glassmorphism: `backdrop-filter: blur(12px)`

### Buttons
- **Primary:** Gold filled (`#C9A84C` bg, `#0A0A0A` text), `8px` radius
- **Ghost/CTA:** Transparent fill, gold border (`1px solid #C9A84C`), gold text, gold glow on hover (`box-shadow: 0 0 20px rgba(201,168,76,0.3)`)
- **Gradient:** Orange→Pink gradient fill for hero primary CTA

### Hover States
- Buttons: glow effect via box-shadow, slight brightness increase
- Cards: border opacity increases to 0.4, subtle translate-y: -2px
- Links: opacity 0.7 → 1 transition

### Iconography
- SVG-only, no icon fonts
- Stroke-based, minimal, geometric
- Gold (#C9A84C) or white (#F5F0E8) stroke color
- Stroke weight: 1.5–2px
- The brand arrow mark: upward-right angled bracket, orange (#FF6B35)

### Scrollbar
- Track: `#111111` (dark)
- Thumb: `#C9A84C` (gold)

### Borders & Radius
- Cards: `border-radius: 12px`
- Buttons: `border-radius: 8px`
- Labels/tags: `border-radius: 4px`
- Full-pill: `border-radius: 9999px` (waitlist input)

---

## ICONOGRAPHY

- **Approach:** Pure SVG, stroke-based, geometric and minimal
- **No external icon library** — icons are drawn inline as SVG
- **Color:** Gold (`#C9A84C`) or white, never filled shapes
- **Stroke weight:** 1.5px–2px
- **Key icons used:** Brain/circuit (AI), people/handshake (Expert interviews), checkmark/flag (Hire), arrow-up-right (logo mark)
- **Logo mark:** Small upward-right angled arrow in orange (#FF6B35), rendered inline with the wordmark

---

## FILE INDEX

```
README.md                    ← This file
SKILL.md                     ← Agent skill definition
colors_and_type.css          ← CSS custom properties: colors + typography
assets/
  Logo.png                   ← Primary logo (white+gradient on black)
preview/
  colors-brand.html          ← Brand color swatches
  colors-semantic.html       ← Semantic/gradient colors
  type-display.html          ← Display/headline type specimens
  type-body.html             ← Body/label type specimens
  components-buttons.html    ← Button states
  components-cards.html      ← Card styles
  components-logo.html       ← Logo lockups
  brand-wave.html            ← Gold wave SVG motif
ui_kits/
  website/
    README.md                ← Website UI kit notes
    index.html               ← Full marketing website prototype
```
