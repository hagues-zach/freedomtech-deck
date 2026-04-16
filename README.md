# FreedomTech Deck System

A programmable slide deck system for FreedomTech CU Advisors. Decks are authored in React with brand-locked layouts, and any deck can be re-rendered for a specific credit union prospect by swapping a prospect data file — no manual slide editing per audience.

## Quick start

```bash
npm install        # one-time
npm run dev        # start the local preview at http://localhost:5173
```

The dev server has hot reload — edit any layout or content file and the browser updates immediately.

```bash
npm run build      # produce a static site in dist/
npm run preview    # serve the built site locally to verify
```

## How it's organized

```
freedomtech-deck/
├── index.html            Vite entry point
├── public/
│   └── logo.png          served at /logo.png
├── src/
│   ├── main.jsx          React root
│   ├── App.jsx           preview harness (cycle through every layout)
│   ├── brand/
│   │   ├── tokens.js         colors, fonts, spacing, radius, shadow
│   │   └── FreedomTechLogo.jsx
│   ├── layouts/          reusable slide components (the "template")
│   │   ├── TitleSlide.jsx
│   │   ├── SectionHeader.jsx
│   │   ├── ContentSlide.jsx
│   │   ├── TwoColumn.jsx
│   │   ├── MetricsSlide.jsx
│   │   ├── PillarsSlide.jsx
│   │   ├── VisualSlide.jsx
│   │   ├── TimelineSlide.jsx
│   │   └── ClosingSlide.jsx
│   └── prospects/        credit-union data files (logo, AUM, angles)
│       ├── _template.js
│       └── macu.js
├── BRAND_SYSTEM.md       visual system guide and contrast rules
├── package.json
└── vite.config.js
```

Three layers, strictly separated:

1. **Brand tokens** — the single source of truth for every color, font size, and spacing value. Never hardcode visuals in layouts.
2. **Layouts** — reusable slide components. They accept props for content; they never contain prospect-specific text.
3. **Content and prospects** — what actually fills a deck. Swapping a prospect file re-targets the deck.

## Authoring a deck

*(This is the next step. Proposed pipeline — not yet wired.)*

Each deck will live in `src/decks/<deck-name>/` as a manifest that imports content from markdown files and maps each one to a layout. A deck file looks roughly like:

```js
// src/decks/overview.jsx
import title      from '../../content/overview/01-title.md';
import problem    from '../../content/overview/02-section-problem.md';
import pillars    from '../../content/overview/03-pillars.md';
// ...
export default { slides: [title, problem, pillars, /* ... */] };
```

Markdown files supply the narrative via YAML frontmatter (layout + props) and a short body. Complex slides with inline SVG or custom logic stay as `.jsx` files.

## Adding a new layout

1. Create `src/layouts/NewLayout.jsx` following the pattern of existing layouts — import `tokens`, spread surface colors, respect the 1920×1080 canvas with 120×96 margins.
2. Add a button + render case to `src/App.jsx` so the harness can preview it.
3. Verify vertical fit: usable content area is 888px tall (1080 − 192 margins).
4. Document the layout's purpose + props in a header JSDoc comment.

## Adding a new prospect

1. Copy `src/prospects/_template.js` to `src/prospects/<slug>.js`.
2. Fill in name, AUM, member count, unique angles, etc.
3. Import wherever the deck needs it. Prospect-aware slides (title, hero metrics, closing) accept a `prospect` prop that drives the co-branding and per-CU copy.

## Brand ground rules

See `BRAND_SYSTEM.md` for the full system. The non-negotiables:

- Navy `#001E5C` and red `#B40028` come straight from the logo and do not shift.
- Sora (display) + Inter (body) + JetBrains Mono (data). All free via Google Fonts, loaded in `index.html`.
- Red is reserved for the brand accent; never use full-red slide backgrounds. Use the `dark` surface variant of SectionHeader for dramatic peak moments instead.
- Prospect logos only appear co-branded with FreedomTech on the title and closing slides. Interior slides stay FreedomTech-only.

## Legacy

`preview-legacy.html.bak` is the original Babel-standalone prototype. Keep it until the Vite setup has been verified end-to-end, then delete.
