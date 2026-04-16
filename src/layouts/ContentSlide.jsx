/**
 * ContentSlide
 * -------------------------------------------------------------
 * The default workhorse layout. Used for most interior slides.
 * Provides the frame (eyebrow, title, accent, content region,
 * footer) and accepts free-form `children` for the body so each
 * slide can compose its own content pattern.
 *
 * Visual structure (1920×1080):
 *
 *   EYEBROW LABEL                               Page 3 / 42     ← top strip
 *   Slide title lands here
 *   ▌                                                           ← accent
 *
 *   [ children — body content ]
 *
 *   FreedomTech CU Advisors · Section 02                         ← footer
 *
 * Props:
 *   title      string    REQUIRED.
 *   eyebrow    string    Optional uppercase label above title.
 *   subtitle   string    Optional one-line supporting text below title.
 *   pageLabel  string    Optional top-right label (e.g., '03 / 42', 'Part II · Knowledge Academy').
 *   footer     string    Optional bottom-left line. Defaults to a subtle brand cue.
 *   surface    string    'light' (default) | 'subtle' — subtle uses neutral-50 bg.
 *   children   React     Body content. Inherits tokens for font/color.
 *
 * Sub-components exported:
 *   <BulletList items={[...]} accent="red" | "navy" />
 */

import { tokens } from '../brand/tokens.js';

const { role, font, space, slide, color } = tokens;

export default function ContentSlide({
  title,
  eyebrow,
  subtitle,
  pageLabel,
  footer = 'FreedomTech CU Advisors',
  surface = 'light',
  children,
}) {
  const bg = surface === 'subtle' ? role.bg.subtle : role.bg.canvas;

  return (
    <div
      style={{
        width: slide.width,
        height: slide.height,
        position: 'relative',
        background: bg,
        color: role.text.primary,
        fontFamily: font.family.body,
        display: 'flex',
        flexDirection: 'column',
        padding: `${slide.margin.y}px ${slide.margin.x}px`,
        boxSizing: 'border-box',
        overflow: 'hidden',
      }}
    >
      {/* ── Top strip: eyebrow + optional page label ── */}
      <header
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          minHeight: 32,
          marginBottom: space[5],
        }}
      >
        {eyebrow ? (
          <div
            style={{
              fontFamily: font.family.body,
              fontSize: font.size.small,
              fontWeight: font.weight.medium,
              color: role.text.accent,
              textTransform: 'uppercase',
              letterSpacing: font.letterSpacing.eyebrow,
            }}
          >
            {eyebrow}
          </div>
        ) : (
          <span aria-hidden />
        )}

        {pageLabel ? (
          <div
            style={{
              fontFamily: font.family.body,
              fontSize: font.size.caption,
              fontWeight: font.weight.medium,
              color: role.text.muted,
              letterSpacing: font.letterSpacing.wide,
              textTransform: 'uppercase',
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            {pageLabel}
          </div>
        ) : null}
      </header>

      {/* ── Title block ── */}
      <div style={{ marginBottom: space[7] }}>
        <h1
          style={{
            margin: 0,
            fontFamily: font.family.display,
            fontSize: font.size.h2,
            fontWeight: font.weight.semibold,
            lineHeight: font.lineHeight.tight,
            letterSpacing: font.letterSpacing.tight,
            color: role.text.brand,
            maxWidth: 1500,
          }}
        >
          {title}
        </h1>

        <div
          aria-hidden
          style={{
            width: 96,
            height: 5,
            background: role.brandAccent,
            marginTop: space[5],
            borderRadius: 2,
          }}
        />

        {subtitle ? (
          <p
            style={{
              margin: `${space[5]}px 0 0 0`,
              fontFamily: font.family.body,
              fontSize: font.size.h5,
              fontWeight: font.weight.regular,
              lineHeight: font.lineHeight.snug,
              color: role.text.secondary,
              maxWidth: 1400,
            }}
          >
            {subtitle}
          </p>
        ) : null}
      </div>

      {/* ── Body: flexible children region ── */}
      <main
        style={{
          flex: 1,
          minHeight: 0,
          fontFamily: font.family.body,
          fontSize: font.size.bodyLg,
          fontWeight: font.weight.regular,
          lineHeight: font.lineHeight.normal,
          color: role.text.primary,
          maxWidth: 1500,
        }}
      >
        {children}
      </main>

      {/* ── Footer ── */}
      <footer
        style={{
          display: 'flex',
          alignItems: 'baseline',
          justifyContent: 'space-between',
          fontFamily: font.family.body,
          fontSize: font.size.caption,
          color: role.text.muted,
          letterSpacing: font.letterSpacing.wide,
          textTransform: 'uppercase',
          marginTop: space[6],
        }}
      >
        <span>{footer}</span>
      </footer>
    </div>
  );
}

/**
 * BulletList — branded bulleted list helper.
 * Use inside ContentSlide (or anywhere) when you want styled
 * list items with FreedomTech-colored bullets.
 *
 * Props:
 *   items    array     Array of strings OR array of { title, body } objects.
 *   accent   string    'red' (default) | 'navy' — bullet color.
 *   dense    boolean   If true, tightens spacing between items.
 */
export function BulletList({ items = [], accent = 'red', dense = false }) {
  const dotColor = accent === 'navy' ? role.brandPrimary : role.brandAccent;
  const rowGap = dense ? space[4] : space[6];

  return (
    <ul style={{ padding: 0, margin: 0, listStyle: 'none' }}>
      {items.map((item, i) => {
        const isStructured = item && typeof item === 'object' && 'title' in item;
        const titleText = isStructured ? item.title : item;
        const bodyText = isStructured ? item.body : null;

        return (
          <li
            key={i}
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: space[5],
              marginBottom: i === items.length - 1 ? 0 : rowGap,
            }}
          >
            <span
              aria-hidden
              style={{
                display: 'inline-block',
                width: 12,
                height: 12,
                borderRadius: 9999,
                background: dotColor,
                marginTop: 16,
                flexShrink: 0,
              }}
            />
            <div style={{ minWidth: 0 }}>
              <div
                style={{
                  fontFamily: font.family.body,
                  fontSize: font.size.bodyLg,
                  fontWeight: isStructured ? font.weight.semibold : font.weight.regular,
                  lineHeight: font.lineHeight.snug,
                  color: role.text.primary,
                }}
              >
                {titleText}
              </div>
              {bodyText ? (
                <div
                  style={{
                    marginTop: space[2],
                    fontFamily: font.family.body,
                    fontSize: font.size.body,
                    fontWeight: font.weight.regular,
                    lineHeight: font.lineHeight.normal,
                    color: role.text.secondary,
                  }}
                >
                  {bodyText}
                </div>
              ) : null}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
