/**
 * PillarsSlide
 * -------------------------------------------------------------
 * Three equal-weight cards that introduce a multi-part system —
 * primarily used for FreedomTech's three product pillars
 * (Knowledge Academy, Fintech Marketplace, Freedom Stack), but
 * reusable for any "N-part system" moment in a deck.
 *
 * Visual structure (1920×1080):
 *
 *   Eyebrow
 *   Title (h2)                                      pageLabel   ← top block
 *   Subtitle (h5)
 *   ▌                                                           ← red accent
 *
 *   ┌──────────── │ ──────────── │ ────────────┐
 *   │ 01          │ 02           │ 03          │
 *   │ [icon]      │ [icon]       │ [icon]      │
 *   │ Pillar name │ Pillar name  │ Pillar name │    ← cards
 *   │ Promise.    │ Promise.     │ Promise.    │
 *   │ • bullet    │ • bullet     │ • bullet    │
 *   │ • bullet    │ • bullet     │ • bullet    │
 *   └──────────── │ ──────────── │ ────────────┘
 *
 *   footer                                                      ← bottom
 *
 * Design notes:
 *   • Cards have no fill or border — only thin vertical rules
 *     between them. Keeps the slide editorial, not dashboard-y.
 *   • Numbered chips use mono + red + tabular figures for visual
 *     consistency with ClosingSlide's next-steps list.
 *   • Cards align to top (align-items: start) so pillars with
 *     different bullet counts don't push content around.
 *   • Default surface is 'light'; PillarsSlide is a content slide,
 *     not a statement. Use SectionHeader if you want a pillar to
 *     get its own hero introduction.
 *
 * Props:
 *   title      string   REQUIRED. Slide title (e.g., 'The three pillars that…').
 *   eyebrow    string   Optional uppercase label above title.
 *   subtitle   string   Optional supporting line below title.
 *   pageLabel  string   Optional page indicator (e.g., '04 / 42').
 *   footer     string   Optional left-aligned footer text.
 *   surface    string   'light' (default) | 'subtle'.
 *   pillars    array    REQUIRED. List of pillar objects:
 *                         { number?, icon?, name, promise, bullets? }
 *                       number: optional string override (default: auto "01", "02"…).
 *                       icon:   optional React node (SVG, emoji span, img).
 *                       name:   pillar name (string, REQUIRED per pillar).
 *                       promise: one-line descriptor (string).
 *                       bullets: optional array of short strings (keep ≤ 3).
 */

import { tokens } from '../brand/tokens.js';

const { role, color, font, space, slide } = tokens;

export default function PillarsSlide({
  title,
  eyebrow,
  subtitle,
  pageLabel,
  footer,
  surface = 'light',
  pillars = [],
}) {
  const surf = role.surface[surface] ?? role.surface.light;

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
      {/* ── Top block: eyebrow + title + subtitle + pageLabel ── */}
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
                  marginBottom: space[4],
                }}
              >
                {eyebrow}
              </div>
            ) : null}

            <h1
              style={{
                margin: 0,
                fontFamily: font.family.display,
                fontSize: font.size.h2,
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

        {/* Red accent bar under the title */}
        <div
          aria-hidden
          style={{
            width: 96,
            height: 4,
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
              fontSize: font.size.bodyLg,
              fontWeight: font.weight.regular,
              lineHeight: font.lineHeight.snug,
              color: role.text.secondary,
              maxWidth: 1400,
            }}
          >
            {subtitle}
          </p>
        ) : null}
      </header>

      {/* ── Main: pillar cards ── */}
      <main
        style={{
          flex: 1,
          minHeight: 0,
          marginTop: space[8],
          display: 'grid',
          gridTemplateColumns: `repeat(${pillars.length}, 1fr)`,
          alignItems: 'start',
        }}
      >
        {pillars.map((pillar, i) => (
          <PillarCard
            key={i}
            index={i}
            count={pillars.length}
            pillar={pillar}
          />
        ))}
      </main>

      {/* ── Footer ── */}
      {footer ? (
        <footer
          style={{
            marginTop: space[6],
            fontFamily: font.family.body,
            fontSize: font.size.caption,
            color: role.text.muted,
            letterSpacing: font.letterSpacing.wide,
            textTransform: 'uppercase',
          }}
        >
          {footer}
        </footer>
      ) : null}
    </div>
  );
}

/**
 * PillarCard
 * Single card within PillarsSlide. Renders:
 *   — Numbered chip (mono + red)
 *   — Optional icon slot
 *   — Pillar name (h4, navy)
 *   — Promise line (bodyLg, secondary)
 *   — Optional bullet list (body, with red dots)
 *
 * Not exported — only used by PillarsSlide. Vertical rule is
 * drawn on every card except the first via borderLeft.
 */
function PillarCard({ pillar, index, count }) {
  const { number, icon, name, promise, bullets } = pillar;
  const label = number ?? String(index + 1).padStart(2, '0');
  const isFirst = index === 0;

  return (
    <div
      style={{
        paddingLeft: isFirst ? 0 : space[7],
        paddingRight: index === count - 1 ? 0 : space[7],
        borderLeft: isFirst ? 'none' : `1px solid ${role.border.subtle}`,
        display: 'flex',
        flexDirection: 'column',
        // Pin card height to parent so rules span the full cell
        height: '100%',
      }}
    >
      {/* Numbered chip */}
      <div
        aria-hidden
        style={{
          fontFamily: font.family.mono,
          fontSize: font.size.small,
          fontWeight: font.weight.medium,
          color: role.text.accent,
          letterSpacing: font.letterSpacing.wide,
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        {label}
      </div>

      {/* Icon slot (optional) */}
      {icon ? (
        <div
          aria-hidden
          style={{
            marginTop: space[4],
            height: 56,
            display: 'flex',
            alignItems: 'center',
            color: role.text.brand,
          }}
        >
          {icon}
        </div>
      ) : null}

      {/* Pillar name */}
      <h2
        style={{
          margin: `${space[5]}px 0 0 0`,
          fontFamily: font.family.display,
          fontSize: font.size.h4,
          fontWeight: font.weight.semibold,
          lineHeight: font.lineHeight.snug,
          color: role.text.brand,
        }}
      >
        {name}
      </h2>

      {/* Promise line */}
      {promise ? (
        <p
          style={{
            margin: `${space[4]}px 0 0 0`,
            fontFamily: font.family.body,
            fontSize: font.size.bodyLg,
            fontWeight: font.weight.regular,
            lineHeight: font.lineHeight.snug,
            color: role.text.secondary,
          }}
        >
          {promise}
        </p>
      ) : null}

      {/* Bullets */}
      {Array.isArray(bullets) && bullets.length > 0 ? (
        <ul
          style={{
            margin: `${space[6]}px 0 0 0`,
            padding: 0,
            listStyle: 'none',
            display: 'grid',
            rowGap: space[3],
          }}
        >
          {bullets.map((b, j) => (
            <li
              key={j}
              style={{
                display: 'grid',
                gridTemplateColumns: '12px 1fr',
                columnGap: space[3],
                alignItems: 'baseline',
                fontFamily: font.family.body,
                fontSize: font.size.body,
                lineHeight: font.lineHeight.snug,
                color: role.text.primary,
              }}
            >
              <span
                aria-hidden
                style={{
                  display: 'inline-block',
                  width: 8,
                  height: 8,
                  borderRadius: 999,
                  background: role.brandAccent,
                  transform: 'translateY(-2px)',
                }}
              />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
