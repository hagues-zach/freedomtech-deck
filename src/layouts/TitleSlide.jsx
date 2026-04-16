/**
 * TitleSlide
 * -------------------------------------------------------------
 * Cover slide for every FreedomTech deck. Supports optional
 * prospect co-branding — when a `prospect` prop is provided,
 * the top lockup renders "FreedomTech | {Prospect}" side by side.
 *
 * Visual structure (1920×1080 canvas):
 *
 *   [ FT logo ]           |           [ Prospect logo ]     ← top lockup
 *
 *   Eyebrow (optional)
 *   H E R O   T I T L E
 *   Subtitle
 *                                             ▌  ← red accent
 *
 *   Prepared for {Prospect} · {date}      {presenter} ← footer meta
 *
 * Props:
 *   title       string    REQUIRED. Main headline.
 *   subtitle    string    Optional supporting line.
 *   eyebrow     string    Optional small uppercase label above title.
 *   date        string    Display date (e.g., 'April 2026').
 *   presenter   string    Presenter name/role (e.g., 'Zach Hagues, Co-founder').
 *   prospect    object    Optional prospect profile (see /prospects/_template.js).
 *                         When provided, renders co-branded lockup.
 */

import FreedomTechLogo from '../brand/FreedomTechLogo.jsx';
import { tokens } from '../brand/tokens.js';

const { role, font, space, slide } = tokens;

export default function TitleSlide({
  title,
  subtitle,
  eyebrow,
  date,
  presenter,
  prospect,
}) {
  return (
    <div
      style={{
        width: slide.width,
        height: slide.height,
        position: 'relative',
        background: role.surface.light.bg,
        color: role.surface.light.body,
        fontFamily: font.family.body,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: `${slide.margin.y}px ${slide.margin.x}px`,
        boxSizing: 'border-box',
        overflow: 'hidden',
      }}
    >
      {/* ── Top lockup: FreedomTech + optional prospect ── */}
      <header
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: prospect ? 'space-between' : 'flex-start',
          width: '100%',
        }}
      >
        <FreedomTechLogo height={96} />

        {prospect ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: space[6] }}>
            <span
              aria-hidden
              style={{
                display: 'block',
                width: 2,
                height: 72,
                background: role.border.subtle,
              }}
            />
            <ProspectLockup prospect={prospect} />
          </div>
        ) : null}
      </header>

      {/* ── Center: title block ── */}
      <main style={{ maxWidth: 1400 }}>
        {eyebrow ? (
          <div
            style={{
              fontFamily: font.family.body,
              fontSize: font.size.small,
              fontWeight: font.weight.medium,
              color: role.text.accent,
              textTransform: 'uppercase',
              letterSpacing: font.letterSpacing.eyebrow,
              marginBottom: space[5],
            }}
          >
            {eyebrow}
          </div>
        ) : null}

        <h1
          style={{
            margin: 0,
            fontFamily: font.family.display,
            fontSize: font.size.hero,
            fontWeight: font.weight.semibold,
            lineHeight: font.lineHeight.tight,
            letterSpacing: font.letterSpacing.tight,
            color: role.text.brand,
          }}
        >
          {title}
        </h1>

        {/* Red accent bar under the title */}
        <div
          aria-hidden
          style={{
            width: 128,
            height: 6,
            background: role.brandAccent,
            marginTop: space[6],
            borderRadius: 2,
          }}
        />

        {subtitle ? (
          <p
            style={{
              margin: `${space[6]}px 0 0 0`,
              fontFamily: font.family.body,
              fontSize: font.size.h5,
              fontWeight: font.weight.regular,
              lineHeight: font.lineHeight.snug,
              color: role.text.secondary,
              maxWidth: 1200,
            }}
          >
            {subtitle}
          </p>
        ) : null}
      </main>

      {/* ── Footer meta ── */}
      <footer
        style={{
          display: 'flex',
          alignItems: 'baseline',
          justifyContent: 'space-between',
          fontFamily: font.family.body,
          fontSize: font.size.small,
          color: role.text.muted,
          letterSpacing: font.letterSpacing.wide,
        }}
      >
        <span>
          {prospect ? `Prepared for ${prospect.name}` : null}
          {prospect && date ? '  ·  ' : null}
          {date}
        </span>
        {presenter ? <span>{presenter}</span> : null}
      </footer>
    </div>
  );
}

/**
 * ProspectLockup
 * Renders either the prospect's logo image or a styled text
 * wordmark using their shortName when no logo path is provided.
 */
function ProspectLockup({ prospect }) {
  const { logoPath, shortName, name } = prospect;

  if (logoPath) {
    return (
      <img
        src={logoPath}
        alt={name}
        style={{ height: 96, width: 'auto', display: 'block' }}
      />
    );
  }

  // Text fallback — still feels intentional, not like a missing asset
  return (
    <div
      aria-label={name}
      style={{
        fontFamily: font.family.display,
        fontSize: font.size.h4,
        fontWeight: font.weight.semibold,
        color: role.text.brand,
        letterSpacing: font.letterSpacing.wide,
      }}
    >
      {shortName || name}
    </div>
  );
}
