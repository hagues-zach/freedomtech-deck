/**
 * TwoColumn
 * -------------------------------------------------------------
 * Split-layout slide for compare/contrast, text+visual, or
 * feature+detail compositions. Mirrors ContentSlide's header
 * and footer treatment for rhythmic consistency; the body
 * region splits into two flexible columns.
 *
 * Visual structure (1920×1080):
 *
 *   EYEBROW                                          03 / 42   ← top strip
 *   Slide title
 *   ▌
 *   Optional subtitle
 *
 *   LEFT LABEL                   │   RIGHT LABEL                ← column labels
 *   [ left children ]            │   [ right children ]
 *                                │
 *                                │   (optional vertical divider)
 *
 *   FreedomTech CU Advisors
 *
 * Props:
 *   title         string    REQUIRED.
 *   eyebrow       string    Optional uppercase label above title.
 *   subtitle      string    Optional one-line supporting text.
 *   pageLabel     string    Optional top-right page/section label.
 *   footer        string    Optional bottom-left line. Defaults to brand cue.
 *   surface       string    'light' (default) | 'subtle'.
 *
 *   left          React     REQUIRED. Left column content.
 *   right         React     REQUIRED. Right column content.
 *   leftLabel     string    Optional small uppercase label above left column.
 *   rightLabel    string    Optional small uppercase label above right column.
 *
 *   split         string    '50/50' (default) | '60/40' | '40/60'.
 *   divider       boolean   If true, draws a subtle vertical line between columns.
 *   align         string    'top' (default) | 'center' — vertical column alignment.
 */

import { tokens } from '../brand/tokens.js';

const { role, font, space, slide } = tokens;

const SPLIT_RATIOS = {
  '50/50': [1, 1],
  '60/40': [3, 2],
  '40/60': [2, 3],
};

export default function TwoColumn({
  title,
  eyebrow,
  subtitle,
  pageLabel,
  footer = 'FreedomTech CU Advisors',
  surface = 'light',
  left,
  right,
  leftLabel,
  rightLabel,
  split = '50/50',
  divider = false,
  align = 'top',
}) {
  const bg = surface === 'subtle' ? role.bg.subtle : role.bg.canvas;
  const [leftFlex, rightFlex] = SPLIT_RATIOS[split] || SPLIT_RATIOS['50/50'];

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

      {/* ── Body: two columns ── */}
      <main
        style={{
          flex: 1,
          minHeight: 0,
          display: 'flex',
          flexDirection: 'row',
          alignItems: align === 'center' ? 'center' : 'stretch',
          gap: space[8], // 64px gutter between columns
          fontFamily: font.family.body,
          fontSize: font.size.bodyLg,
          color: role.text.primary,
        }}
      >
        <Column flex={leftFlex} label={leftLabel}>
          {left}
        </Column>

        {divider ? (
          <div
            aria-hidden
            style={{
              width: 1,
              alignSelf: 'stretch',
              background: role.border.subtle,
            }}
          />
        ) : null}

        <Column flex={rightFlex} label={rightLabel}>
          {right}
        </Column>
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
 * Internal column wrapper — handles optional label + content.
 */
function Column({ flex, label, children }) {
  return (
    <div
      style={{
        flex,
        minWidth: 0,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {label ? (
        <div
          style={{
            fontFamily: font.family.body,
            fontSize: font.size.caption,
            fontWeight: font.weight.semibold,
            color: role.text.brand,
            textTransform: 'uppercase',
            letterSpacing: font.letterSpacing.eyebrow,
            marginBottom: space[5],
            paddingBottom: space[3],
            borderBottom: `2px solid ${role.border.subtle}`,
          }}
        >
          {label}
        </div>
      ) : null}

      <div style={{ flex: 1, minHeight: 0 }}>{children}</div>
    </div>
  );
}
