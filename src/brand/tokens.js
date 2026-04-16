/**
 * FreedomTech Brand Tokens
 * -------------------------------------------------------------
 * Single source of truth for the FreedomTech visual system.
 * Import from here everywhere. Never hardcode hex values, font
 * names, or spacing values in layout or slide components.
 *
 * Usage:
 *   import { tokens } from '@/brand/tokens';
 *   style={{ color: tokens.color.navy[600] }}
 */

// ─────────────────────────────────────────────────────────────
// COLOR
// ─────────────────────────────────────────────────────────────
// Brand reds and navies are anchored to the exact hex values
// extracted from the FreedomTech logo. Shades are generated to
// maintain consistent lightness steps usable across UI needs.

export const color = {
  // Brand primaries (pulled from logo)
  red: {
    50:  '#FEF2F4',
    100: '#FDE6EA',
    200: '#F9C4CC',
    300: '#F39EAC',
    400: '#E65A72',
    500: '#D1243F',
    600: '#B40028', // BRAND — primary red
    700: '#95001F',
    800: '#7A001A',
    900: '#580013',
  },

  navy: {
    50:  '#EEF0F8',
    100: '#D5DAEC',
    200: '#AAB4D9',
    300: '#7786C0',
    400: '#4458A3',
    500: '#1E337E',
    600: '#001E5C', // BRAND — primary navy
    700: '#001648',
    800: '#000F34',
    900: '#00081F',
  },

  // Cool-tinted neutrals that harmonize with navy
  neutral: {
    0:   '#FFFFFF',
    50:  '#F7F8FA',
    100: '#EEF0F3',
    200: '#DCE0E7',
    300: '#B4BBC7',
    400: '#8890A1',
    500: '#5C6578',
    600: '#3F4758',
    700: '#2B3142',
    800: '#1A1E2A',
    900: '#0D1019',
    1000: '#000000',
  },

  // Semantic colors — used sparingly; brand palette leads
  semantic: {
    success: '#0F8A5F',
    warning: '#D97706',
    info:    '#1E337E', // = navy.500
    error:   '#B40028', // = red.600 (brand red doubles as error)
  },
};

// ─────────────────────────────────────────────────────────────
// ROLE-BASED ALIASES
// ─────────────────────────────────────────────────────────────
// Reference these in components instead of raw palette values.
// If we ever rebrand, these aliases update and nothing else
// needs to change.

export const role = {
  brandPrimary:     color.navy[600],
  brandAccent:      color.red[600],

  bg: {
    canvas:         color.neutral[0],
    subtle:         color.neutral[50],
    muted:          color.neutral[100],
    inverse:        color.navy[900],
    sectionDark:    color.navy[600],
    sectionAccent:  color.red[600],
  },

  text: {
    primary:        color.neutral[900],   // body text on light
    secondary:      color.neutral[600],   // supporting text
    muted:          color.neutral[500],   // captions, labels
    onDark:         color.neutral[0],     // text on navy/red bg
    brand:          color.navy[600],      // brand-colored text
    accent:         color.red[600],       // accent-colored text
    link:           color.navy[600],
  },

  border: {
    subtle:         color.neutral[200],
    default:        color.neutral[300],
    strong:         color.neutral[500],
    brand:          color.navy[600],
  },

  // Approved color combinations for slide backgrounds.
  // AVOID: red on navy (2.22 contrast, fails WCAG).
  // NOTE: full-red backgrounds are intentionally not offered — red
  // reads as alarm/tension at scale. Use the `dark` surface when
  // you need a dramatic peak moment.
  surface: {
    light: {
      bg: color.neutral[0],
      heading: color.navy[600],
      body: color.neutral[900],
      accent: color.red[600],
    },
    subtle: {
      bg: color.neutral[50],
      heading: color.navy[600],
      body: color.neutral[900],
      accent: color.red[600],
    },
    navy: {
      bg: color.navy[600],
      heading: color.neutral[0],
      body: color.neutral[0],
      accent: color.neutral[0], // use white or neutral accents on navy
    },
    dark: {
      bg: color.neutral[900],      // near-black, cool-tinted
      heading: color.neutral[0],
      body: color.neutral[0],
      // Red accent on near-black shifts one shade brighter (red.500)
      // so the brand signature reads clearly on the darker surface.
      accent: color.red[500],
    },
  },
};

// ─────────────────────────────────────────────────────────────
// TYPOGRAPHY
// ─────────────────────────────────────────────────────────────
// Display (Sora) — geometric, confident, pairs well with the
// eagle mark. Used for slide titles and large stats.
// Body (Inter) — neutral, highly readable, works at every size.
// Mono (JetBrains Mono) — for data, code, tabular figures.
//
// All three are free via Google Fonts:
//   Sora:         https://fonts.google.com/specimen/Sora
//   Inter:        https://fonts.google.com/specimen/Inter
//   JetBrains:    https://fonts.google.com/specimen/JetBrains+Mono

export const font = {
  family: {
    display: `"Sora", system-ui, -apple-system, Segoe UI, sans-serif`,
    body:    `"Inter", system-ui, -apple-system, Segoe UI, sans-serif`,
    mono:    `"JetBrains Mono", ui-monospace, Menlo, monospace`,
  },

  weight: {
    regular:  400,
    medium:   500,
    semibold: 600,
    bold:     700,
  },

  // Type scale — optimized for 1920×1080 slide canvas.
  // Values are in px for deterministic slide rendering.
  // (Use these inside the <SlideCanvas>; web UI uses rem if reused.)
  size: {
    // Body scale
    caption:  18,
    small:    20,
    body:     24,
    bodyLg:   28,

    // Display scale
    h5:       32,
    h4:       40,
    h3:       56,
    h2:       72,
    h1:       96,
    hero:    120,

    // Data / metric callouts
    metric:  144,
  },

  lineHeight: {
    tight:    1.1,
    snug:     1.25,
    normal:   1.45,
    relaxed:  1.6,
  },

  letterSpacing: {
    tight:    '-0.02em',
    normal:   '0em',
    wide:     '0.04em',
    eyebrow:  '0.12em', // for uppercase eyebrow labels
  },
};

// ─────────────────────────────────────────────────────────────
// SPACING
// ─────────────────────────────────────────────────────────────
// 4px base scale. Slide-scale values at the high end.

export const space = {
  0:   0,
  1:   4,
  2:   8,
  3:   12,
  4:   16,
  5:   24,
  6:   32,
  7:   48,
  8:   64,
  9:   80,
  10:  96,
  11:  128,
  12:  160,
};

// ─────────────────────────────────────────────────────────────
// RADIUS, SHADOW, MOTION
// ─────────────────────────────────────────────────────────────

export const radius = {
  none:  0,
  sm:    4,
  md:    8,
  lg:    12,
  xl:    20,
  pill:  9999,
};

export const shadow = {
  none: 'none',
  sm:   '0 1px 2px rgba(0, 30, 92, 0.06), 0 1px 3px rgba(0, 30, 92, 0.10)',
  md:   '0 4px 8px rgba(0, 30, 92, 0.08), 0 2px 4px rgba(0, 30, 92, 0.06)',
  lg:   '0 12px 24px rgba(0, 30, 92, 0.12), 0 4px 8px rgba(0, 30, 92, 0.06)',
  xl:   '0 24px 48px rgba(0, 30, 92, 0.16), 0 8px 16px rgba(0, 30, 92, 0.08)',
};

export const motion = {
  duration: {
    fast:    150,
    normal:  250,
    slow:    400,
    slide:   600,
  },
  easing: {
    standard: 'cubic-bezier(0.2, 0.0, 0.0, 1.0)',
    enter:    'cubic-bezier(0.0, 0.0, 0.2, 1.0)',
    exit:     'cubic-bezier(0.4, 0.0, 1.0, 1.0)',
  },
};

// ─────────────────────────────────────────────────────────────
// SLIDE / LAYOUT
// ─────────────────────────────────────────────────────────────
// The deck is authored at 1920×1080 and scales to the viewport.

export const slide = {
  width:   1920,
  height:  1080,
  ratio:   '16 / 9',

  // Safe content margins (keep meaningful content inside these)
  margin: {
    x: 120, // left/right gutter
    y: 96,  // top/bottom gutter
  },

  // Grid for two-column, three-column layouts
  grid: {
    columns: 12,
    gutter:  32,
  },
};

// ─────────────────────────────────────────────────────────────
// ROOT EXPORT
// ─────────────────────────────────────────────────────────────

export const tokens = {
  color,
  role,
  font,
  space,
  radius,
  shadow,
  motion,
  slide,
};

export default tokens;
