# Decks

Each deck is a JSX manifest that imports content (from `content/`) and maps it to layout components. This keeps narrative separated from visuals.

## Creating a new deck

1. Create a folder under `content/<deck-name>/` with numbered markdown files.
2. Create `src/decks/<deck-name>.jsx` that imports the content and renders layouts in order.
3. To preview, import the deck in `App.jsx` or create a dedicated route.

## Example structure

```
src/decks/overview.jsx      ← deck manifest (imports + layout mapping)
content/overview/
  01-title.md
  02-section-problem.md
  03-pillars.md
  04-academy-detail.md
  ...
```

## Prospect targeting

Pass a prospect file to any deck to re-target it:

```jsx
import prospect from '../prospects/macu.js';
// Then pass `prospect` to TitleSlide, ClosingSlide, MetricsSlide, etc.
```
