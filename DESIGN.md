# MIGI & JAMES — Digital Atelier Design System (`DESIGN.md`)

> **Architectural Standard for `migijames.com`**  
> Inspired by **Rolls-Royce Motor Cars** (`rolls-roycemotorcars.com`).  
> Monochromatic restraint, architectural precision, and unhurried editorial presence.

---

## 1. Brand Positioning & Strategic Identity

| Attribute | Specification |
| :--- | :--- |
| **Brand Name** | **MIGI & JAMES — Personal Energy Designers** |
| **Category** | Bespoke Personal Energy Design & Fine Jewelry Atelier (**NOT** superstitious / lucky-charm jewelry) |
| **Core Tagline** | *"Discover Your Energy. Unlock Your Potential. Live in Your Flow."* |
| **Philosophy** | *"Because true luxury is living in alignment with who you are."* |
| **Primary Target Audience** | Successful women and female executives seeking inner alignment and next-level flow. |
| **Aesthetic Direction** | **Digital Atelier** — gallery-grade darkness (`#000000`), whisper-thin hairlines, generous negative space, and zero visual noise. Product photography carries all natural color; UI chrome remains strictly monochromatic. |

### Voice & Editorial Guardrails
- **Tone:** Composed, sovereign, intelligent, and unhurried. Speak as a private bespoke atelier, never as an e-commerce storefront.
- **Bilingual Rhythm:** English display statements paired with refined Thai editorial copy (`IBM Plex Sans Thai`).
- **No Mass-Market Urgency:** Never use countdowns, flash-sale language, discount callouts, or pressure-based CTAs.

---

## 2. Strict Monochromatic Color System

**Rule:** Zero brand accent colors in UI chrome. No champagne, gold, rose, or status-color fills in buttons, badges, or cards. All UI surfaces, typography, borders, and controls are strictly achromatic.

| Token | CSS Variable | Hex / Value | Tailwind Role | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Canvas** | `--color-canvas` | `#000000` | `bg-canvas` (`#000000`) | Primary page background (`body`), full-bleed hero canvas |
| **Surface-1** | `--color-surface-1` | `#151515` | `bg-surface-1` (`#151515`) | Elevated architectural panels, cards, drawers, modal surfaces |
| **Ink** | `--color-ink` | `#ffffff` | `text-ink` (`#ffffff`) | Primary headings, body copy, active navigation, CTA borders & text |
| **Ink Muted** | `--color-ink-muted` | `#888888` | `text-ink-muted` (`#888888`) | Secondary copy, captions, metadata, inactive nav states |
| **Ink Subtle** | `--color-ink-subtle` | `#222222` | `text-ink-subtle` / `border-ink-subtle` | Subtle structural ink, low-emphasis dividers, skeleton/placeholder fills |
| **Hairline** | `--color-hairline` | `rgba(255, 255, 255, 0.2)` | `border-hairline` | `1px` architectural borders, section dividers, card frames, grid seams |

---

## 3. Typography System

### Font Families & CSS Variables

| Role | Font Family | CSS Variable | Weights | Transform & Tracking |
| :--- | :--- | :--- | :--- | :--- |
| **Display** | `'Cormorant Garamond'` | `--font-display` | `300` (Light default), `400`, `500` (normal & italic) | `uppercase`, `letter-spacing: 2.5px` |
| **UI / Nav / Buttons** | `'Josefin Sans'` + `'IBM Plex Sans Thai'` | `--font-ui` / `--font-thai` | `300`–`400` | `uppercase`, `letter-spacing: 2px` |
| **Editorial Body (EN/TH)** | `'Josefin Sans'`, `'IBM Plex Sans Thai'` | `--font-ui`, `--font-thai` | `300`–`400` | Sentence case, relaxed leading (`1.65`–`1.8`) |

> **Next.js Implementation Note:** Load `Cormorant_Garamond`, `Josefin_Sans`, and `IBM_Plex_Sans_Thai` via `next/font/google` in `src/app/layout.tsx` and expose `--font-display`, `--font-ui`, and `--font-thai` on `<html>`.

### Typography Scale

| Style Token | Element / Use | Font Family | Weight | Size | Line Height | Letter Spacing | Transform |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `display-xl` | Hero Headline | Cormorant Garamond | `300` | `clamp(2.5rem, 5.5vw, 4.75rem)` | `1.08` | `2.5px` | `uppercase` |
| `display-lg` | Page / Chapter Title | Cormorant Garamond | `300` | `clamp(2rem, 3.8vw, 3.25rem)` | `1.12` | `2.5px` | `uppercase` |
| `display-md` | Section Heading | Cormorant Garamond | `300` | `clamp(1.5rem, 2.6vw, 2.25rem)` | `1.18` | `2.5px` | `uppercase` |
| `display-sm` | Card / Feature Title | Cormorant Garamond | `300` | `clamp(1.25rem, 1.8vw, 1.625rem)` | `1.25` | `2.5px` | `uppercase` |
| `ui-nav` | Header / Footer Nav | Josefin Sans + IBM Plex Sans Thai | `300`–`400` | `0.75rem` (`12px`) | `1.2` | `2px` | `uppercase` |
| `ui-button` | Ghost Pill CTA | Josefin Sans + IBM Plex Sans Thai | `400` | `0.75rem` (`12px`) | `1` | `2px` | `uppercase` |
| `ui-eyebrow` | Section Label / Eyebrow | Josefin Sans + IBM Plex Sans Thai | `300` | `0.6875rem` (`11px`) | `1.4` | `2px` | `uppercase` |
| `body-lg` | Lead / Editorial Intro | Josefin Sans + IBM Plex Sans Thai | `300` | `1.0625rem` (`17px`) | `1.75` | `0.01em` | `none` |
| `body-md` | Standard Body Copy | Josefin Sans + IBM Plex Sans Thai | `300`–`400` | `0.9375rem` (`15px`) | `1.7` | `0.01em` | `none` |
| `caption` | Metadata / Index | Josefin Sans + IBM Plex Sans Thai | `300` | `0.75rem` (`12px`) | `1.5` | `0.04em` | `none` |

---

## 4. Shape, Elevation & Component Rules

### 4.1 0px Architectural Containers (Cards, Panels, Images)
Every structural container in the Digital Atelier is sharp-edged and flat:
- **Border Radius:** `0px` (`rounded-none`) **MUST** be enforced on all cards, panels, modals, inputs, badges, and image containers.
- **Elevation / Shadows:** `box-shadow: none` (`shadow-none`). Depth is communicated exclusively through `#000000` vs. `#151515` surface contrast and `1px` hairlines—never drop shadows.
- **Surface & Border:** `background: #151515` (or `#000000`) with `1px solid rgba(255, 255, 255, 0.2)`.
- **Hover State:** Subtle hairline brightening (e.g., `rgba(255, 255, 255, 0.2)` → `rgba(255, 255, 255, 0.5)`) or gentle image scale (`scale-[1.02]` inside `overflow-hidden rounded-none`). Never lift cards with `translateY` + shadow.

```css
/* Reference Architectural Card */
.atelier-card {
  background-color: #151515;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 0px;
  box-shadow: none;
}
```

### 4.2 Ghost Pill CTA Buttons (Exclusive Pill Shape)
**ONLY CTA buttons** may use pill border-radius. All other elements remain `0px`.
- **Shape:** `rounded-[30px]` or `rounded-[99px]` (`border-radius: 99px` / `30px`).
- **Fill:** `transparent` background (zero filled accent buttons).
- **Border:** `1px solid #ffffff`.
- **Typography:** `'Josefin Sans'`, `'IBM Plex Sans Thai'`, weight `300`–`400`, `uppercase`, `letter-spacing: 2px`, color `#ffffff`.
- **Hover / Focus:** High-contrast inversion (`background: #ffffff`, `color: #000000`) or subtle luminance shift (`background: rgba(255, 255, 255, 0.08)`), smooth `300ms ease` transition, crisp `focus-visible` outline (`1px solid #ffffff` with offset).
- **Approved CTA Copy Examples:** `EXPLORE THE ATELIER`, `DISCOVER YOUR ENERGY`, `BOOK A PRIVATE CONSULTATION`, `VIEW CREATION`.

```css
/* Reference Ghost Pill CTA */
.btn-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  padding: 0.875rem 2.25rem;
  border-radius: 99px;
  background-color: transparent;
  border: 1px solid #ffffff;
  color: #ffffff;
  font-family: var(--font-ui), var(--font-thai), sans-serif;
  font-weight: 400;
  font-size: 0.75rem;
  letter-spacing: 2px;
  text-transform: uppercase;
  transition: background-color 300ms ease, color 300ms ease;
}
```

### 4.3 Architectural Hairlines & Layout Rhythm
- **Hairline Dividers:** `1px solid rgba(255, 255, 255, 0.2)` (`border-hairline`) separate major editorial chapters, specification tables, and header/footer boundaries.
- **Subtle Dividers:** `#222222` for secondary internal rows where `rgba(255, 255, 255, 0.2)` would feel too prominent.
- **Whitespace:** Generous vertical breathing room (`py-20` to `py-32` between sections) so photography and display typography command the frame without crowding.

---

## 5. Strictly Forbidden Anti-Patterns

The following patterns are **strictly prohibited** across all pages, components, copy, and CMS content:

1. **No Crossed-Out Discount Prices** — Never render strikethrough pricing, `"Save ฿4,000"`, `"ลดราคา"`, percentage-off tags, or promotional price comparisons.
2. **No `"สอบถามแอดมิน"` Badges** — Never display mass-market chat badges, `"สอบถามแอดมิน"`, `"ทักแชทเลย"`, or floating promo stickers. Private inquiries use understated editorial links or Ghost Pill CTAs.
3. **No Emojis** — Zero emojis (`💎`, `✨`, `🔮`, `🌟`, `💬`, etc.) in headings, body copy, buttons, badges, or metadata.
4. **No Drop Shadows on Cards** — Zero `box-shadow` / `shadow-*` utilities on cards, panels, modals, or image frames.
5. **No Rounded Cards or Containers** — Never apply `rounded`, `rounded-md`, `rounded-lg`, `rounded-xl`, or `rounded-2xl` to cards, panels, or image containers (`0px` / `rounded-none` only).
6. **No Filled Accent Buttons** — Never use solid colored buttons (champagne, gold, gradient, etc.). Only Ghost Pill CTAs (`transparent` bg, `1px solid #ffffff` border) are permitted.
7. **No Superstitious / Lucky-Charm Positioning** — Never frame MIGI & JAMES as `"เครื่องราง"`, `"สายมู"`, `"เสริมดวงราคาถูก"`, or lucky-charm trinkets. Always position as **Personal Energy Designers** for inner alignment and flow.

---

## 6. Pre-Merge Engineering Checklist

Before any UI PR or component is merged, verify every item:

- [ ] **Palette:** Background is `#000000`, elevated surfaces are `#151515`, primary ink is `#ffffff`, muted ink is `#888888` / `#222222`, hairlines are `rgba(255, 255, 255, 0.2)`. Zero brand accent colors in UI chrome.
- [ ] **Typography:** Display headings use `Cormorant Garamond` (`300`, `uppercase`, `2.5px` tracking). UI/Nav/Buttons use `Josefin Sans` + `IBM Plex Sans Thai` (`300`–`400`, `uppercase`, `2px` tracking).
- [ ] **0px Geometry:** Every card, panel, input, and image container has `0px` border-radius (`rounded-none`) and zero `box-shadow`.
- [ ] **Ghost Pill CTAs:** Only CTA buttons use `rounded-[30px]` / `rounded-[99px]`, `transparent` background, and `1px solid #ffffff` border.
- [ ] **Forbidden Content Audit:** Confirmed zero crossed-out discounts, zero `"สอบถามแอดมิน"` badges, zero emojis (`💎`, `✨`, etc.), and zero superstitious/lucky-charm framing.
