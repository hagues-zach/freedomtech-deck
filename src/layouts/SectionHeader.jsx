/**
 * SectionHeader
 * -------------------------------------------------------------
 * Full-bleed navy divider slide used to mark transitions between
 * major sections of a deck (e.g., moving from "Problem" into
 * "Product Pillars"). Calm and anchoring — lets the audience reset.
 *
 * Per brand system: section dividers default to navy. A dark
 * (near-black) variant exists for 1–2 high-impact moments per
 * deck only — use it for "the problem" or "what's at stake"
 * slides where you want an editorial, serious tone.
 *
 * Visual structure (1920×1080):
 *
 *   [ FT logo (mono-white) ]                         02 / 10   ← top strip
 *
 *                 PRODUCT PILLARS                              ← eyebrow
 *                 The three-part system                        ← title
 *                 that reshapes how CUs
 *                 access intelligence.
 *                 ▌                                            ← red accent
 *                 Brief supporting line (optional).            ← subtitle
 *
 * Props:
 *   title         string    REQUIRED. Main section heading.
 *   eyebrow       string    Optional uppercase label above title.
 *   subtitle      string    Optional one-line description.
 *   sectionIndex  number    Optional current section number (e.g., 2).
 *   sectionTotal  number    Optional total sections (e.g., 10). Rendered as "02 / 10".
 *   variant       string    'navy' (default) | 'dark' — only use 'dark' for 1-2 peak slides.
 */

import FreedomTechLogo from '../brand/FreedomTechLogo.jsx';
import { tokens } from '../brand/tokens.js';

const { role, color, font, space, slide } = tokens;

export default function SectionHeader({
  title,
  eyebrow,
  subtitle,
  sectionIndex,
  sectionTotal,
  variant = 'navy',
}) {
  const surface = variant === 'dark' ? role.surface.dark : role.surface.navy;
  const showCounter = Number.isFinite(sectionIndex) && Number.isFinite(sectionTotal);

  return (
    <div
      style={{
        width: slide.width,
        height: slide.height,
        position: 'relative',
        background: surface.bg,
        color: surface.body,
        fontFamily: font.family.body,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: `${slide.margin.y}px ${slide.margin.x}px`,
        boxSizing: 'border-box',
        overflow: 'hidden',
      }}
    >
      {/* ── Top strip: mono-white logo + optional section counter ── */}
      <header
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '100%',
        }}
      >
        <FreedomTechLogo height={64} variant="mono-white" />

        {showCounter ? (
          <div
            aria-label={`Section ${sectionIndex} of ${sectionTotal}`}
            style={{
              fontFamily: font.family.display,
              fontSize: font.size.h5,
              fontWeight: font.weight.medium,
              letterSpacing: font.letterSpacing.wide,
              color: color.neutral[0],
              opacity: 0.6,
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            {String(sectionIndex).padStart(2, '0')}
            <span style={{ margin: `0 ${space[2]}px`, opacity: 0.5 }}>/</span>
            {String(sectionTotal).padStart(2, '0')}
          </div>
        ) : null}
      </header>

      {/* ── Center: title block ── */}
      <main style={{ maxWidth: 1500 }}>
        {eyebrow ? (
          <div
            style={{
              fontFamily: font.family.body,
              fontSize: font.size.body,
              fontWeight: font.weight.medium,
              color: color.neutral[0],
              opacity: 0.75,
              textTransform: 'uppercase',
              letterSpacing: font.letterSpacing.eyebrow,
              marginBottom: space[6],
            }}
          >
            {eyebrow}
          </div>
        ) : null}

        <h1
          style={{
            margin: 0,
            fontFamily: font.family.display,
            fontSize: font.size.h1,
            fontWeight: font.weight.semibold,
            lineHeight: font.lineHeight.tight,
            letterSpacing: font.letterSpacing.tight,
            color: color.neutral[0],
          }}
        >
          {title}
        </h1>

        {/* Red accent bar — decorative only. Renders on both
            variants. Uses role.brandAccent (red.600) on navy;
            surface.accent (red.500, one shade brighter) on the
            near-black dark variant so the mark reads clearly. */}
        <div
          aria-hidden
          style={{
            width: 128,
            height: 6,
            background: variant === 'dark' ? surface.accent : role.brandAccent,
            marginTop: space[6],
            borderRadius: 2,
          }}
        />

        {subtitle ? (
          <p
            style={{
              margin: `${space[7]}px 0 0 0`,
              fontFamily: font.family.body,
              fontSize: font.size.h5,
              fontWeight: font.weight.regular,
              lineHeight: font.lineHeight.snug,
              color: color.neutral[0],
              opacity: 0.85,
              maxWidth: 1200,
            }}
          >
            {subtitle}
          </p>
        ) : null}
      </main>

      {/* ── Bottom strip: intentional whitespace + subtle brand cue ── */}
      <footer
        style={{
          display: 'flex',
          alignItems: 'baseline',
          justifyContent: 'flex-start',
          fontFamily: font.family.body,
          fontSize: font.size.caption,
          color: color.neutral[0],
          opacity: 0.5,
          letterSpacing: font.letterSpacing.wide,
          textTransform: 'uppercase',
        }}
      >
        <span>FreedomTech CU Advisors</span>
      </footer>
    </div>
  );
}
