/**
 * ClosingSlide
 * -------------------------------------------------------------
 * The final slide of every FreedomTech deck. Mirrors the
 * TitleSlide's co-branded lockup so the deck feels bookended —
 * prospects see their logo next to FreedomTech's on the first
 * and last slide they look at. Then uses the real estate to
 * drive action: a confident closing line, explicit next steps,
 * and a contact block for follow-up.
 *
 * Visual structure (1920×1080):
 *
 *   [ FT logo ]           |           [ Prospect logo ]      ← matching top lockup
 *
 *   NEXT STEPS
 *   The closing line that lands.
 *   ▌                                                        ← red accent
 *   Supporting line (what happens after today, optional).
 *
 *   ┌──────────── 60% ────────────┬────── 40% ──────┐
 *   │  01  Follow-up call         │  Zach Hagues    │
 *   │      Apr 22 · 30 min        │  Co-founder     │
 *   │                             │                 │
 *   │  02  Pilot scope            │  zach@…         │
 *   │      Apr 29                 │  (555) 123-4567 │
 *   │                             │                 │
 *   │  03  Go-live                │                 │
 *   │      May 15                 │                 │
 *   └─────────────────────────────┴─────────────────┘
 *
 *   Prepared for {Prospect} · {date}          {presenter}    ← mirrors TitleSlide footer
 *
 * Props:
 *   headline    string    REQUIRED. The closing line / call-to-action.
 *   eyebrow     string    Optional uppercase label above headline (default 'NEXT STEPS').
 *   subtitle    string    Optional supporting line under the accent bar.
 *   nextSteps   array     Optional list of { label, detail } items rendered as a numbered list.
 *                         Example: [{ label: 'Follow-up call', detail: 'Apr 22 · 30 min' }]
 *   contact     object    Optional { name, role, email, phone } for the follow-up block.
 *   prospect    object    Optional prospect profile (see /prospects/_template.js).
 *                         When provided, renders the co-branded lockup matching TitleSlide.
 *   date        string    Display date (e.g., 'April 2026').
 *   presenter   string    Presenter name/role — renders in the footer for symmetry with TitleSlide.
 */

import FreedomTechLogo from '../brand/FreedomTechLogo.jsx';
import { tokens } from '../brand/tokens.js';

const { role, font, space, slide } = tokens;

export default function ClosingSlide({
  headline,
  eyebrow = 'Next steps',
  subtitle,
  nextSteps,
  contact,
  prospect,
  date,
  presenter,
}) {
  const hasSteps = Array.isArray(nextSteps) && nextSteps.length > 0;
  const hasContact = contact && (contact.name || contact.email || contact.phone);
  const hasBody = hasSteps || hasContact;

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
      {/* ── Top lockup: FreedomTech + optional prospect (mirrors TitleSlide) ── */}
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

      {/* ── Middle: headline + accent + subtitle ── */}
      <main style={{ maxWidth: 1500 }}>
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

        {/* Sized down from h1 on purpose: the close has more body
            content than the title slide (steps + contact), so the
            headline settles into h2 to leave room for them. */}
        <h1
          style={{
            margin: 0,
            fontFamily: font.family.display,
            fontSize: font.size.h2,
            fontWeight: font.weight.semibold,
            lineHeight: font.lineHeight.tight,
            letterSpacing: font.letterSpacing.tight,
            color: role.text.brand,
            maxWidth: 1400,
          }}
        >
          {headline}
        </h1>

        {/* Red accent bar — matches TitleSlide for visual rhyme */}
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

        {/* ── Body: next steps + contact ── */}
        {hasBody ? (
          <div
            style={{
              marginTop: space[7],
              display: 'grid',
              gridTemplateColumns: hasSteps && hasContact ? '60fr 40fr' : '1fr',
              columnGap: space[9],
              alignItems: 'start',
            }}
          >
            {hasSteps ? <NextStepsList steps={nextSteps} /> : null}
            {hasContact ? <ContactBlock contact={contact} /> : null}
          </div>
        ) : null}
      </main>

      {/* ── Footer meta (mirrors TitleSlide) ── */}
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
 * NextStepsList
 * Numbered list of action items rendered with a tight
 * label-over-detail rhythm. Numbers use mono/tabular figures
 * for a subtle data-forward feel.
 */
function NextStepsList({ steps }) {
  return (
    <ol
      style={{
        listStyle: 'none',
        padding: 0,
        margin: 0,
        display: 'grid',
        gridAutoFlow: 'row',
        rowGap: space[5],
      }}
    >
      {steps.map((step, i) => {
        const label = typeof step === 'string' ? step : step.label;
        const detail = typeof step === 'object' ? step.detail : null;

        return (
          <li
            key={i}
            style={{
              display: 'grid',
              gridTemplateColumns: '64px 1fr',
              columnGap: space[5],
              alignItems: 'baseline',
            }}
          >
            <span
              aria-hidden
              style={{
                fontFamily: font.family.mono,
                fontSize: font.size.body,
                fontWeight: font.weight.medium,
                color: role.text.accent,
                fontVariantNumeric: 'tabular-nums',
                letterSpacing: font.letterSpacing.wide,
              }}
            >
              {String(i + 1).padStart(2, '0')}
            </span>

            <div>
              <div
                style={{
                  fontFamily: font.family.display,
                  fontSize: font.size.h5,
                  fontWeight: font.weight.semibold,
                  lineHeight: font.lineHeight.snug,
                  color: role.text.brand,
                }}
              >
                {label}
              </div>
              {detail ? (
                <div
                  style={{
                    marginTop: space[2],
                    fontFamily: font.family.body,
                    fontSize: font.size.body,
                    fontWeight: font.weight.regular,
                    color: role.text.secondary,
                  }}
                >
                  {detail}
                </div>
              ) : null}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/**
 * ContactBlock
 * Follow-up details for the presenter, rendered under a small
 * "CONTACT" label. Email is displayed as-is (plain text) — the
 * deck is a visual artifact, not a live page, so no hyperlink.
 */
function ContactBlock({ contact }) {
  const { name, role: contactRole, email, phone } = contact;

  return (
    <div
      style={{
        paddingLeft: space[7],
        borderLeft: `2px solid ${role.border.subtle}`,
      }}
    >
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
        Contact
      </div>

      {name ? (
        <div
          style={{
            fontFamily: font.family.display,
            fontSize: font.size.h5,
            fontWeight: font.weight.semibold,
            color: role.text.brand,
            lineHeight: font.lineHeight.snug,
          }}
        >
          {name}
        </div>
      ) : null}

      {contactRole ? (
        <div
          style={{
            marginTop: space[1],
            fontFamily: font.family.body,
            fontSize: font.size.body,
            color: role.text.secondary,
          }}
        >
          {contactRole}
        </div>
      ) : null}

      {email || phone ? (
        <div
          style={{
            marginTop: space[5],
            display: 'grid',
            rowGap: space[2],
            fontFamily: font.family.mono,
            fontSize: font.size.body,
            color: role.text.primary,
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {email ? <span>{email}</span> : null}
          {phone ? <span>{phone}</span> : null}
        </div>
      ) : null}
    </div>
  );
}

/**
 * ProspectLockup
 * Renders either the prospect's logo image or a styled text
 * wordmark using their shortName when no logo path is provided.
 * Matches the lockup used on TitleSlide for consistency.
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
