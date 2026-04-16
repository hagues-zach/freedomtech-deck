# FreedomTech Brand System

**The visual and typographic foundation for every FreedomTech-branded deck, doc, and surface.**

This document is the human-readable companion to `src/brand/tokens.js`. The token file is the source of truth for values; this doc explains the *intent* behind them so the system stays coherent as it grows.

---

## 1. Brand character

FreedomTech sits at the intersection of **fintech modernity** and **credit union trust**. The visual system has to feel:

- **Trustworthy**, because we're advising regulated financial institutions
- **Confident but not corporate**, because we're disrupting a sleepy incumbent market
- **Data-forward**, because our product is intelligence

The navy-and-red palette anchors the trustworthy/confident feel. The typography keeps it modern. Generous spacing and restrained use of accent color keep slides feeling premium rather than busy.

---

## 2. Color

### Primary palette

Anchored to the exact hex values extracted from the FreedomTech logo.

| Token | Hex | Role |
|---|---|---|
| `navy.600` | `#001E5C` | **Primary brand color.** Headlines, hero backgrounds, logo, primary buttons. |
| `red.600` | `#B40028` | **Brand accent.** Use sparingly — for emphasis, key metrics, call-to-action elements, and the wing mark in the logo. |

Each primary has a full 50–900 shade ramp in `tokens.js` for when you need hover states, tints, or layered backgrounds.

### Neutrals

Cool-tinted gray ramp (slight blue undertone) so neutrals harmonize with navy instead of fighting it. `neutral.900` is the default body-text color. `neutral.50` is the default "subtle" slide background for breaking up a deck without going full navy.

### Approved color combinations

The token file exposes four approved slide surfaces under `role.surface`:

| Surface | Background | Heading | Body | Accent | Use when |
|---|---|---|---|---|---|
| `light` | White | Navy 600 | Neutral 900 | Red 600 | Default slide — most content |
| `subtle` | Neutral 50 | Navy 600 | Neutral 900 | Red 600 | Breaking rhythm between light slides |
| `navy` | Navy 600 | White | White | White / Red 600 | Section dividers, statement slides |
| `dark` | Neutral 900 | White | White | Red 500 | High-impact moments only (1–2 per deck) — "the problem," "what's at stake" |

> **Why no full-red surface?** At slide scale, brand red reads as alarm or tension — the opposite of the trustworthy-advisor tone we want. For dramatic peak moments, the `dark` surface (near-black `neutral.900`) delivers editorial gravity without the anxiety, and the red accent bar still carries the brand signature.

### Combinations to avoid

> **Red on navy fails WCAG contrast** (2.22 ratio). Never place brand red text on a brand navy background, or vice versa. If you need both colors on a slide, keep them on separate neutral surfaces.

> **Brand red 600 on near-black** is only 2.69:1 — insufficient for text. On the `dark` surface, the accent shifts to **red 500** (`#D1243F`, 3.65:1) for the decorative accent bar. This is a deliberate "light/dark theme" brand shift: same hue, one shade brighter, so the mark still reads as FreedomTech red against a darker ground.

### Accessibility

Every approved text-on-surface pairing meets **WCAG AAA** for normal text:

| Pairing | Contrast ratio | Grade |
|---|---|---|
| White on brand red | 7.07 | AAA |
| White on brand navy | 15.67 | AAA |
| White on neutral 900 (dark surface) | 18.8 | AAA |
| Brand navy on white | 15.67 | AAA |
| Brand red on white | 7.07 | AAA |
| Neutral 900 (body) on white | 19.0+ | AAA |
| Neutral 500 (muted) on white | 5.85 | AA normal / AAA large |
| Red 500 accent bar on neutral 900 | 3.65 | AA large / decorative only |

---

## 3. Typography

### Font pairing

| Role | Family | Why |
|---|---|---|
| **Display** (titles, stats, eyebrows) | **Sora** | Geometric sans with quiet personality. Its confident, slightly rounded letterforms echo the eagle mark. Free on Google Fonts. |
| **Body** (paragraphs, captions, UI) | **Inter** | The most readable neutral sans ever designed. Versatile across every size and weight. Free on Google Fonts. |
| **Mono** (data, code, tabular figures) | **JetBrains Mono** | For when we show NCUA data, API output, or code samples. |

Both display + body fonts are free and web-safe. Load them once in `index.html` via Google Fonts `<link>`, or install via `@fontsource/sora` + `@fontsource/inter` for offline reliability.

### Type scale (slide canvas)

Values in pixels, calibrated for a 1920×1080 slide canvas. All defined in `tokens.font.size`.

| Token | Size (px) | Use |
|---|---|---|
| `hero` | 120 | Cover slide title |
| `h1` | 96 | Section header |
| `h2` | 72 | Slide title |
| `h3` | 56 | Subsection heading |
| `metric` | 144 | Giant stat callout (e.g., "$17.5B") |
| `bodyLg` | 28 | Primary body copy on slides |
| `body` | 24 | Secondary body, lists |
| `caption` | 18 | Footnotes, source attribution |

### Weights

Use **Regular (400)** for body, **Medium (500)** for emphasis within body, **Semibold (600)** for most headings, **Bold (700)** only for the hero slide and occasional data callouts.

### Eyebrow labels

Small uppercase labels sitting above a heading (e.g., "PRODUCT PILLAR · KNOWLEDGE ACADEMY"). Use Inter Medium, 18px, `letterSpacing.eyebrow` (0.12em), color `navy.600` or `red.600`.

---

## 4. Spacing

A strict 4px base scale with slide-scale values at the high end. Defined in `tokens.space`:

| Token | Pixels | Use |
|---|---|---|
| `space.1–3` | 4–12 | Tight component spacing (icon gap, inline) |
| `space.4–5` | 16–24 | Within a component, between list items |
| `space.6–7` | 32–48 | Between component blocks |
| `space.8–9` | 64–80 | Between major slide sections |
| `space.10–12` | 96–160 | Slide margins, hero padding |

**Never use arbitrary pixel values in slide components.** If you need a spacing that doesn't exist, we add it to the token file first.

---

## 5. Radius, shadow, motion

| Category | Summary |
|---|---|
| **Radius** | `sm` (4) for inputs, `md` (8) for cards, `lg` (12) for featured cards, `xl` (20) for hero panels. |
| **Shadow** | Navy-tinted shadows (not pure black). Four elevation levels: `sm`, `md`, `lg`, `xl`. Use `md` for data cards, `lg` for featured callouts. |
| **Motion** | Slide transitions at 600ms with `easing.standard`. Micro-interactions at 150–250ms. Keep it subtle — this is a business deck, not a marketing site. |

---

## 6. Slide canvas

Every slide renders inside a `1920×1080` canvas (16:9) that scales to the viewport. Defined in `tokens.slide`:

- **Safe margin**: 120px horizontal, 96px vertical. Keep all meaningful content inside this frame.
- **Grid**: 12 columns with 32px gutters for consistent two-, three-, and four-column layouts.
- **Bleed elements** (full-width photos, section headers): allowed to extend to canvas edge, but text never touches the edge.

---

## 7. Logo usage

| Rule | Notes |
|---|---|
| **Minimum clear space** | Equal to the height of the "F" in "FreedomTech" on all sides |
| **Minimum size** | 160px wide on screen; don't shrink below this |
| **Approved backgrounds** | White, `neutral.50`, `neutral.900`. Do **not** place the full-color logo on navy or red — use the monochrome white version instead |
| **Do not** | Recolor, rotate, stretch, add effects to, or place over busy imagery |

---

## 8. How this system gets used

The deck architecture has three layers that consume these tokens:

1. **Brand layer** (`src/brand/`) — this file and the tokens module. No other file should define colors, fonts, or spacing.
2. **Layout layer** (`src/layouts/`) — reusable slide components (`TitleSlide`, `SectionHeader`, `ContentSlide`, `TwoColumn`, `MetricsSlide`). They pull from `tokens` and accept content as props.
3. **Content layer** (`src/slides/` + `src/prospects/`) — the actual pitch content and the per-CU prospect data. These never reference color or font values directly.

When a brand decision changes (color shade, font swap, spacing scale), we edit `tokens.js` once and everything propagates.

---

## 9. Confirmed brand decisions

These are locked in as of the initial brand system setup. Future changes require deliberate revision of this document and the tokens file.

- **Typography**: **Sora (display) + Inter (body)**. Free via Google Fonts. Path to upgrade to a premium pairing (Söhne, Graphik, etc.) is open if we later want a more distinctive look; swap happens in one place in `tokens.js`.
- **Section dividers**: Default to **navy** (`role.surface.navy`). A **dark** variant (`role.surface.dark`, near-black `neutral.900`) is reserved for the 1–2 highest-impact moments per deck — overuse dilutes their punch. A full-red surface was considered and rejected: at slide scale it reads as alarm, not authority.
- **Prospect co-branding**: Prospect logos appear **next to the FreedomTech logo on the title slide and closing slide**. Interior slides remain FreedomTech-branded to keep the visual rhythm consistent and avoid "logo salad." The `TitleSlide` and `ClosingSlide` layout components both accept a `prospect` prop and render the co-branded lockup when provided.

---

*Source of truth: `src/brand/tokens.js`. Contrast pairings verified programmatically against WCAG 2.1 guidelines.*
