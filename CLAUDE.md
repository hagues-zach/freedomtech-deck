# FreedomTech Deck System — Claude Instructions

## Project overview

This is a programmable slide deck system for **FreedomTech CU Advisors**, built in React + Vite. Decks are authored with brand-locked layouts targeting a 1920x1080 canvas and can be re-targeted to specific credit union prospects by swapping a data file.

## Architecture (three strict layers)

1. **Brand tokens** (`src/brand/tokens.js`) — single source of truth for all colors, fonts, spacing, radius, shadow, and motion values. Never hardcode visual values anywhere else.
2. **Layouts** (`src/layouts/`) — reusable slide components that accept content via props. They consume tokens only.
3. **Content + prospects** (`content/`, `src/prospects/`) — narrative and per-CU data. These never reference visual values directly.

## Brand rules (non-negotiable)

- Primary navy: `#001E5C` / Primary red (accent): `#B40028` — extracted from the logo, never shift these.
- Typography: **Sora** (display), **Inter** (body), **JetBrains Mono** (data). All free via Google Fonts.
- **Red on navy fails WCAG contrast** (2.22:1). Never place red text on navy backgrounds or vice versa.
- No full-red slide backgrounds — red reads as alarm at scale. Use the `dark` surface (`neutral.900`) for dramatic moments instead.
- Red accent on the `dark` surface shifts to `red.500` (`#D1243F`) for sufficient contrast.
- Prospect logos only appear co-branded on title and closing slides. Interior slides stay FreedomTech-only.
- All approved text/surface pairings meet WCAG AAA. See `BRAND_SYSTEM.md` for the full contrast table.

## Four approved slide surfaces

| Surface | Background | Heading | Body | Accent |
|---------|-----------|---------|------|--------|
| `light` | White | Navy 600 | Neutral 900 | Red 600 |
| `subtle` | Neutral 50 | Navy 600 | Neutral 900 | Red 600 |
| `navy` | Navy 600 | White | White | White |
| `dark` | Neutral 900 | White | White | Red 500 |

## When working on this project

### Design skills to use

When reviewing or creating visual work for this project, use these skills as appropriate:

- **design:design-critique** — for reviewing slide designs, mockups, or screenshots of deck output
- **design:accessibility-review** — for auditing color contrast, readability, and WCAG compliance (especially important given the brand's strict contrast rules)
- **design:design-system** — for auditing or extending the token system, checking naming consistency, or documenting new components
- **design:design-handoff** — when preparing specs for new layout components
- **design:ux-copy** — for reviewing or writing slide copy, CTAs, eyebrow labels, and microcopy

### Presentation skills

- **pptx** — if exporting to PowerPoint format is needed

### Code conventions

- Import tokens: `import { tokens } from '@/brand/tokens'` or destructure what you need (`import { color, role, font, space } from '@/brand/tokens'`)
- New spacing values must be added to `tokens.js` first — never use arbitrary pixel values
- New layouts go in `src/layouts/`, follow the existing pattern, respect the 1920x1080 canvas with 120x96 safe margins
- New prospects go in `src/prospects/`, copied from `_template.js`

### Key files

- `BRAND_SYSTEM.md` — full visual system documentation and rationale
- `src/brand/tokens.js` — programmatic source of truth for all design tokens
- `src/brand/FreedomTechLogo.jsx` — logo component
- `src/layouts/` — all slide layout components
- `src/prospects/_template.js` — template for new prospect data files
