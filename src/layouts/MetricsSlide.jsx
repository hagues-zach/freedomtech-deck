/**
 * MetricsSlide
 * -------------------------------------------------------------
 * Data-forward layout built for impact slides — TAM numbers,
 * pricing tiers, traction stats, prospect AUM/membership callouts.
 * Renders 1–4 stats arranged in a responsive row (or a single
 * hero stat when only one is supplied).
 *
 * Visual structure (1920×1080, 3-up example):
 *
 *   EYEBROW                                            12 / 42
 *   Slide title
 *   ▌
 *   Optional subtitle
 *
 *          4,287               $2.2T               140M
 *           ━━━                 ━━━                 ━━━
 *         US Credit           Industry            Members
 *          Unions               Assets             Served
 *
 *   FreedomTech CU Advisors
 *
 * Props:
 *   title       string    REQUIRED.
 *   eyebrow     string    Optional uppercase label above title.
 *   subtitle    string    Optional one-line supporting text.
 *   pageLabel   string    Optional top-right page label.
 *   footer      string    Optional bottom-left line.
 *   surface     string    'light' (default) | 'subtle' | 'navy' — dark navy for dramatic stat reveals.
 *
 *   stats       array     REQUIRED. Array of stat objects:
 *                           { value, label, sublabel?, accent?, size? }
 *                         Length 1 renders as hero; 2–4 as columns.
 *
 *   align       string    'center' (default) | 'left' — text alignment inside stat cells.
 *
 * Sub-components exported:
 *   <Stat value="$500" label="Per seat / month" />
 */

import { tokens } from '../brand/tokens.js';

const { role, font, space, slide, color } = tokens;

const HERO_SIZE   = font.size.metric;  // 144 — 1 stat
const LARGE_SIZE  = font.size.h1;      // 96  — 2-3 stats
const MEDIUM_SIZE = font.size.h2;      // 72  — 4 stats

function getValueSize(statCount, explicit) {
  if (explicit === 'hero')   return HERO_SIZE;
  if (explicit === 'large')  return LARGE_SIZE;
  if (explicit === 'medium') return MEDIUM_SIZE;
  if (statCount === 1) return HERO_SIZE;
  if (statCount <= 3)  return LARGE_SIZE;
  return MEDIUM_SIZE;
}

export default function MetricsSlide({
  title,
  eyebrow,
  subtitle,
  pageLabel,
  footer = 'FreedomTech CU Advisors',
  surface = 'light',
  stats = [],
  align = 'center',
}) {
  const isDark = surface === 'navy';
  const bg =
    surface === 'subtle' ? role.bg.subtle :
    isDark              ? color.navy[600] :
                          role.bg.canvas;

  const textPrimary    = isDark ? color.neutral[0] : role.text.primary;
  const textBrand      = isDark ? color.neutral[0] : role.text.brand;
  const textSecondary  = isDark ? color.neutral[0] : role.text.secondary;
  const textMuted      = isDark ? color.neutral[0] : role.text.muted;
  const secondaryAlpha = isDark ? 0.85 : 1;
  const mutedAlpha     = isDark ? 0.6  : 1;
  const accentColor    = isDark ? role.surface.navy.accent : role.brandAccent;

  return (
    <div
      style={{
        width: slide.width,
        height: slide.height,
        position: 'relative',
        background: bg,
        color: textPrimary,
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
              color: accentColor,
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
              color: textMuted,
              opacity: mutedAlpha,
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
      <div style={{ marginBottom: space[8] }}>
        <h1
          style={{
            margin: 0,
            fontFamily: font.family.display,
            fontSize: font.size.h2,
            fontWeight: font.weight.semibold,
            lineHeight: font.lineHeight.tight,
            letterSpacing: font.letterSpacing.tight,
            color: textBrand,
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
            background: accentColor,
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
              color: textSecondary,
              opacity: secondaryAlpha,
              maxWidth: 1400,
            }}
          >
            {subtitle}
          </p>
        ) : null}
      </div>

      {/* ── Stats row ── */}
      <main
        style={{
          flex: 1,
          minHeight: 0,
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-around',
          gap: space[7],
        }}
      >
        {stats.map((stat, i) => (
          <Stat
            key={i}
            {...stat}
            valueSize={getValueSize(stats.length, stat.size)}
            align={align}
            onDark={isDark}
          />
        ))}
      </main>

      {/* ── Footer ── */}
      <footer
        style={{
          display: 'flex',
          alignItems: 'baseline',
          justifyContent: 'space-between',
          fontFamily: font.family.body,
          fontSize: font.size.caption,
          color: textMuted,
          opacity: mutedAlpha,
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
 * Stat — reusable stat callout.
 * Can be used standalone inside TwoColumn or ContentSlide when
 * you want a single metric without MetricsSlide's full frame.
 *
 * Props:
 *   value      string    REQUIRED. The big number (include $/% as part of string).
 *   label      string    REQUIRED. What the number represents.
 *   sublabel   string    Optional smaller context below the label.
 *   valueSize  number    Pixel size for the value. Defaults to hero (144).
 *   accent     string    'red' (default) | 'navy' — underline color.
 *   align      string    'center' (default) | 'left'.
 *   onDark     boolean   True when rendering on a dark surface (adjusts label colors).
 */
export function Stat({
  value,
  label,
  sublabel,
  valueSize = HERO_SIZE,
  accent = 'red',
  align = 'center',
  onDark = false,
}) {
  const accentColor = accent === 'navy' ? role.brandPrimary : role.brandAccent;
  const textBrand   = onDark ? color.neutral[0] : role.text.brand;
  const textLabel   = onDark ? color.neutral[0] : role.text.primary;
  const textSub     = onDark ? color.neutral[0] : role.text.secondary;

  const isCenter = align === 'center';

  return (
    <div
      style={{
        textAlign: align,
        display: 'flex',
        flexDirection: 'column',
        alignItems: isCenter ? 'center' : 'flex-start',
        minWidth: 0,
      }}
    >
      <div
        style={{
          fontFamily: font.family.display,
          fontSize: valueSize,
          fontWeight: font.weight.bold,
          lineHeight: font.lineHeight.tight,
          letterSpacing: font.letterSpacing.tight,
          color: textBrand,
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        {value}
      </div>

      <div
        aria-hidden
        style={{
          width: 72,
          height: 4,
          background: accentColor,
          borderRadius: 2,
          marginTop: space[4],
          marginBottom: space[5],
        }}
      />

      <div
        style={{
          fontFamily: font.family.body,
          fontSize: font.size.h5,
          fontWeight: font.weight.semibold,
          lineHeight: font.lineHeight.snug,
          color: textLabel,
          maxWidth: 420,
        }}
      >
        {label}
      </div>

      {sublabel ? (
        <div
          style={{
            marginTop: space[3],
            fontFamily: font.family.body,
            fontSize: font.size.body,
            fontWeight: font.weight.regular,
            lineHeight: font.lineHeight.normal,
            color: textSub,
            opacity: onDark ? 0.75 : 1,
            maxWidth: 420,
          }}
        >
          {sublabel}
        </div>
      ) : null}
    </div>
  );
}
