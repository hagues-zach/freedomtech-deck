/**
 * VisualSlide
 * -------------------------------------------------------------
 * Hero layout for a single visual — product screenshot, system
 * diagram, chart, or any React node that does the work on its
 * own. Supporting text above is deliberately minimal.
 *
 * Two common use cases drive the prop design:
 *
 *   1. Inline diagrams / SVG / Recharts → pass as `children`.
 *      Use `background="subtle"` so SVG linework reads clearly
 *      on a non-pure-white ground. Usually `frame="none"`.
 *
 *   2. Product screenshots (PNG/JPG) → pass `src` (+ `alt`).
 *      Use `frame="bordered"` or `"shadow"` so the screenshot
 *      feels intentionally framed, not pasted.
 *
 * Visual structure (1920×1080):
 *
 *   Eyebrow
 *   Title (h3)                                      pageLabel   ← compact header
 *   ▌ accent
 *
 *   ┌─────────────────────────────────────────────────────────┐
 *   │                                                         │
 *   │                     [ visual ]                          │  ← flex fills
 *   │                                                         │
 *   └─────────────────────────────────────────────────────────┘
 *
 *   Figure caption · source attribution              footer     ← bottom strip
 *
 * Design notes:
 *   • Header is intentionally smaller than ContentSlide (h3 vs h2).
 *     The visual should be the point of the slide; the title is a
 *     label, not a headline.
 *   • Visual area uses object-fit: contain for images, so any
 *     aspect ratio centers gracefully.
 *   • Caption sits immediately below the visual in muted italic —
 *     the universal convention for figure captions.
 *   • Only one of `children` or `src` is honored. If both are
 *     provided, `children` wins (more expressive surface).
 *
 * Props:
 *   title       string       REQUIRED. Short slide label (e.g., 'Knowledge Academy').
 *   eyebrow     string       Optional uppercase label above title.
 *   pageLabel   string       Optional page indicator.
 *   footer      string       Optional left-aligned footer text.
 *   caption     string       Optional figure caption / source attribution.
 *   surface     string       'light' (default) | 'subtle'.
 *   background  string       'none' (default) | 'subtle' — backdrop behind the visual.
 *                            Use 'subtle' for SVG/diagrams that have transparent areas.
 *   frame       string       'none' (default) | 'bordered' | 'shadow'.
 *                            'bordered' = 1px subtle border (screenshots on white).
 *                            'shadow'   = soft shadow + rounded corners (floating screenshot).
 *   src         string       Image path. Ignored if `children` provided.
 *   alt         string       Image alt text. Required if using `src`.
 *   children    ReactNode    Inline visual (SVG, Recharts, anything). Overrides `src`.
 */

import { tokens } from '../brand/tokens.js';

const { role, color, font, space, slide, radius, shadow } = tokens;

export default function VisualSlide({
  title,
  eyebrow,
  pageLabel,
  footer,
  caption,
  surface = 'light',
  background = 'none',
  frame = 'none',
  src,
  alt,
  children,
}) {
  const surf = role.surface[surface] ?? role.surface.light;

  // Backdrop behind the visual. Subtle neutral ground helps SVG
  // diagrams with transparent regions read cleanly.
  const backdrop =
    background === 'subtle' ? color.neutral[50] : 'transparent';

  // Visual chrome. Applied to the wrapping figure, not the image,
  // so inline SVG children get the same treatment for free.
  const frameStyle =
    frame === 'bordered'
      ? { border: `1px solid ${role.border.subtle}`, borderRadius: radius.lg }
      : frame === 'shadow'
      ? { boxShadow: shadow.lg, borderRadius: radius.lg }
      : { borderRadius: radius.md };

  const hasVisual = children || src;

  return (
    <div
      style={{
        width: slide.width,
        height: slide.height,
        position: 'relative',
        background: surf.bg,
        color: surf.body,
        fontFamily: font.family.body,
        display: 'flex',
        flexDirection: 'column',
        padding: `${slide.margin.y}px ${slide.margin.x}px`,
        boxSizing: 'border-box',
        overflow: 'hidden',
      }}
    >
      {/* ── Compact header ── */}
      <header>
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            justifyContent: 'space-between',
            gap: space[6],
          }}
        >
          <div style={{ flex: 1, maxWidth: 1500 }}>
            {eyebrow ? (
              <div
                style={{
                  fontFamily: font.family.body,
                  fontSize: font.size.small,
                  fontWeight: font.weight.medium,
                  color: role.text.accent,
                  textTransform: 'uppercase',
                  letterSpacing: font.letterSpacing.eyebrow,
                  marginBottom: space[3],
                }}
              >
                {eyebrow}
              </div>
            ) : null}

            <h1
              style={{
                margin: 0,
                fontFamily: font.family.display,
                fontSize: font.size.h3,
                fontWeight: font.weight.semibold,
                lineHeight: font.lineHeight.tight,
                letterSpacing: font.letterSpacing.tight,
                color: surf.heading,
              }}
            >
              {title}
            </h1>
          </div>

          {pageLabel ? (
            <div
              style={{
                fontFamily: font.family.body,
                fontSize: font.size.caption,
                fontWeight: font.weight.medium,
                color: role.text.muted,
                letterSpacing: font.letterSpacing.wide,
                fontVariantNumeric: 'tabular-nums',
                whiteSpace: 'nowrap',
              }}
            >
              {pageLabel}
            </div>
          ) : null}
        </div>

        {/* Slim accent bar — even slimmer than PillarsSlide since
            the header should whisper and the visual should speak. */}
        <div
          aria-hidden
          style={{
            width: 72,
            height: 3,
            background: role.brandAccent,
            marginTop: space[4],
            borderRadius: 2,
          }}
        />
      </header>

      {/* ── Main: the visual ── */}
      <main
        style={{
          flex: 1,
          minHeight: 0,
          marginTop: space[7],
          display: 'flex',
          alignItems: 'stretch',
          justifyContent: 'center',
        }}
      >
        {hasVisual ? (
          <figure
            style={{
              margin: 0,
              flex: 1,
              minHeight: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: backdrop,
              overflow: 'hidden',
              ...frameStyle,
            }}
          >
            {children ? (
              children
            ) : (
              <img
                src={src}
                alt={alt ?? ''}
                style={{
                  display: 'block',
                  maxWidth: '100%',
                  maxHeight: '100%',
                  objectFit: 'contain',
                }}
              />
            )}
          </figure>
        ) : (
          <EmptyVisualPlaceholder />
        )}
      </main>

      {/* ── Bottom strip: caption + footer ── */}
      {(caption || footer) ? (
        <div
          style={{
            marginTop: space[4],
            display: 'flex',
            alignItems: 'baseline',
            justifyContent: 'space-between',
            gap: space[6],
            fontFamily: font.family.body,
            fontSize: font.size.caption,
            color: role.text.muted,
          }}
        >
          <span
            style={{
              fontStyle: caption ? 'italic' : 'normal',
              maxWidth: 1400,
            }}
          >
            {caption}
          </span>
          {footer ? (
            <span
              style={{
                letterSpacing: font.letterSpacing.wide,
                textTransform: 'uppercase',
                whiteSpace: 'nowrap',
              }}
            >
              {footer}
            </span>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

/**
 * EmptyVisualPlaceholder
 * Renders a centered hint when VisualSlide is used with no
 * `children` or `src`. Never shows up in real decks — it only
 * exists so the layout doesn't collapse during authoring.
 */
function EmptyVisualPlaceholder() {
  return (
    <div
      role="presentation"
      style={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        border: `2px dashed ${role.border.subtle}`,
        borderRadius: radius.lg,
        color: role.text.muted,
        fontFamily: font.family.body,
        fontSize: font.size.body,
        letterSpacing: font.letterSpacing.wide,
        textTransform: 'uppercase',
      }}
    >
      Pass children or src to render a visual
    </div>
  );
}
