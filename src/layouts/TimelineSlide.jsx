/**
 * TimelineSlide
 * -------------------------------------------------------------
 * Horizontal milestone timeline for roadmaps, rollout plans, and
 * phased commitments. Designed for 3–5 milestones at 1920×1080 —
 * past that, readability collapses and the slide should be split.
 *
 * Status variants on each marker:
 *   done      — filled red disc; the work is behind us
 *   current   — red ring around a white disc; "you are here"
 *   upcoming  — white disc with neutral ring; not started
 *
 * The connector line is a single neutral stroke across all markers
 * so nothing visually outruns the copy. Status is communicated by
 * marker fill alone, which keeps the chrome quiet and the content
 * (dates + labels + descriptions) doing the talking.
 *
 * Visual structure (1920×1080):
 *
 *   Eyebrow                                               pageLabel
 *   Title (h2)
 *   ▌ (red accent bar, 96×4)
 *   Subtitle (h5, secondary)
 *
 *   Q2 2026        Q3 2026        Q4 2026        Q1 2027   ← mono dates
 *   ●──────────────◉──────────────○──────────────○          ← connector + markers
 *   Phase label    Phase label    Phase label    Phase label  ← h4
 *   one-line       one-line       one-line       one-line     ← body
 *   description    description    description    description
 *
 *   footer (small caps, muted)
 *
 * Props:
 *   title        — required, h2
 *   eyebrow      — optional eyebrow line (small caps red)
 *   subtitle     — optional lede under title
 *   pageLabel    — optional "04 / 42" strip, aligned right
 *   footer       — optional footer line (small caps muted)
 *   surface      — 'light' | 'subtle' | 'navy' (default 'light')
 *   milestones   — array of { date, label, description?, status? }
 *                  status: 'done' | 'current' | 'upcoming' (default 'upcoming')
 *
 * The surface='navy' variant inverts marker backgrounds so the
 * outlined "upcoming" and "current" states stay legible on the
 * dark bg — done stays red, current becomes a red ring around navy.
 */

import React from 'react';
import { tokens } from '../brand/tokens.js';

const { role, color, font, space, slide } = tokens;

function Marker({ status, onNavy }) {
  // Marker size: 20px outer, 8px inner dot where relevant.
  const size = 20;
  const base = {
    width: size, height: size, borderRadius: 999, boxSizing: 'border-box',
    flexShrink: 0,
  };

  if (status === 'done') {
    return <span aria-hidden style={{ ...base, background: role.brandAccent }} />;
  }
  if (status === 'current') {
    // Red ring + white/navy inner — "you are here"
    return (
      <span aria-hidden style={{
        ...base,
        border: `4px solid ${role.brandAccent}`,
        background: onNavy ? color.navy[600] : color.neutral[0],
      }} />
    );
  }
  // upcoming (default)
  return (
    <span aria-hidden style={{
      ...base,
      border: `2px solid ${onNavy ? 'rgba(255,255,255,0.4)' : role.border.subtle}`,
      background: onNavy ? color.navy[600] : color.neutral[0],
    }} />
  );
}

function MilestoneCard({ milestone, onNavy, isFirst, isLast }) {
  const { date, label, description, status = 'upcoming' } = milestone;

  // Header/body color choices flip on navy surface so hierarchy holds.
  const dateColor  = onNavy ? 'rgba(255,255,255,0.78)' : role.text.muted;
  const labelColor = onNavy ? color.neutral[0]        : role.text.brand;
  const bodyColor  = onNavy ? 'rgba(255,255,255,0.82)' : role.text.secondary;

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'flex-start',
      // Tight left/right padding prevents long descriptions from
      // colliding with neighboring columns.
      paddingLeft:  isFirst ? 0 : space[4],
      paddingRight: isLast  ? 0 : space[4],
    }}>
      {/* Date — mono, tabular */}
      <div style={{
        fontFamily: font.family.mono, fontSize: font.size.small,
        fontWeight: font.weight.medium, color: dateColor,
        letterSpacing: font.letterSpacing.wide,
        fontVariantNumeric: 'tabular-nums',
        marginBottom: space[4],
      }}>
        {date}
      </div>

      {/* Marker row — marker sits on the connector, copy sits below */}
      <div style={{ height: 20, display: 'flex', alignItems: 'center' }}>
        <Marker status={status} onNavy={onNavy} />
      </div>

      {/* Label */}
      <h3 style={{
        margin: `${space[5]}px 0 0 0`,
        fontFamily: font.family.display, fontSize: font.size.h4,
        fontWeight: font.weight.semibold, lineHeight: font.lineHeight.snug,
        color: labelColor,
      }}>
        {label}
      </h3>

      {/* Description */}
      {description && (
        <p style={{
          margin: `${space[3]}px 0 0 0`,
          fontFamily: font.family.body, fontSize: font.size.body,
          fontWeight: font.weight.regular, lineHeight: font.lineHeight.snug,
          color: bodyColor,
        }}>
          {description}
        </p>
      )}
    </div>
  );
}

export function TimelineSlide({
  title,
  eyebrow,
  subtitle,
  pageLabel,
  footer,
  surface = 'light',
  milestones = [],
}) {
  const surf = role.surface[surface] ?? role.surface.light;
  const onNavy = surface === 'navy' || surface === 'dark';

  return (
    <div style={{
      width: slide.width, height: slide.height, position: 'relative',
      background: surf.bg, color: surf.body, fontFamily: font.family.body,
      display: 'flex', flexDirection: 'column',
      padding: `${slide.margin.y}px ${slide.margin.x}px`,
      boxSizing: 'border-box', overflow: 'hidden',
    }}>
      {/* ── Header ────────────────────────────────────────── */}
      <header>
        <div style={{
          display: 'flex', alignItems: 'baseline',
          justifyContent: 'space-between', gap: space[6],
        }}>
          <div style={{ flex: 1, maxWidth: 1500 }}>
            {eyebrow && (
              <div style={{
                fontFamily: font.family.body, fontSize: font.size.small,
                fontWeight: font.weight.medium,
                color: onNavy ? color.neutral[0] : role.text.accent,
                textTransform: 'uppercase',
                letterSpacing: font.letterSpacing.eyebrow,
                marginBottom: space[4],
                opacity: onNavy ? 0.9 : 1,
              }}>
                {eyebrow}
              </div>
            )}
            <h1 style={{
              margin: 0, fontFamily: font.family.display,
              fontSize: font.size.h2, fontWeight: font.weight.semibold,
              lineHeight: font.lineHeight.tight,
              letterSpacing: font.letterSpacing.tight,
              color: surf.heading,
            }}>
              {title}
            </h1>
          </div>
          {pageLabel && (
            <div style={{
              fontFamily: font.family.body, fontSize: font.size.caption,
              fontWeight: font.weight.medium,
              color: onNavy ? 'rgba(255,255,255,0.7)' : role.text.muted,
              letterSpacing: font.letterSpacing.wide,
              fontVariantNumeric: 'tabular-nums',
              whiteSpace: 'nowrap',
            }}>
              {pageLabel}
            </div>
          )}
        </div>

        <div aria-hidden style={{
          width: 96, height: 4,
          background: onNavy ? color.red[500] : role.brandAccent,
          marginTop: space[5], borderRadius: 2,
        }} />

        {subtitle && (
          <p style={{
            margin: `${space[5]}px 0 0 0`, fontFamily: font.family.body,
            fontSize: font.size.bodyLg, fontWeight: font.weight.regular,
            lineHeight: font.lineHeight.snug,
            color: onNavy ? 'rgba(255,255,255,0.82)' : role.text.secondary,
            maxWidth: 1400,
          }}>
            {subtitle}
          </p>
        )}
      </header>

      {/* ── Timeline body ─────────────────────────────────── */}
      <main style={{
        flex: 1, minHeight: 0, marginTop: space[8],
        position: 'relative',
        display: 'grid',
        gridTemplateColumns: `repeat(${milestones.length}, 1fr)`,
        alignItems: 'start',
      }}>
        {/* Connector line — drawn behind markers. Runs from the
            center of the first column to the center of the last,
            so it never extends past the end markers. */}
        <div aria-hidden style={{
          position: 'absolute',
          // Marker sits 10px (half of 20) from column center after
          // date block. Compute top as date block height + marker midline.
          // Date: 20*1.0 line + marginBottom 16 = ~36px; marker midline + 10
          top: 46,
          left:  `calc((100% / ${milestones.length}) / 2)`,
          right: `calc((100% / ${milestones.length}) / 2)`,
          height: 2,
          background: onNavy ? 'rgba(255,255,255,0.2)' : role.border.subtle,
          zIndex: 0,
        }} />

        {milestones.map((m, i) => (
          <div key={i} style={{ position: 'relative', zIndex: 1 }}>
            <MilestoneCard
              milestone={m}
              onNavy={onNavy}
              isFirst={i === 0}
              isLast={i === milestones.length - 1}
            />
          </div>
        ))}
      </main>

      {/* ── Footer ────────────────────────────────────────── */}
      {footer && (
        <footer style={{
          marginTop: space[6], fontFamily: font.family.body,
          fontSize: font.size.caption,
          color: onNavy ? 'rgba(255,255,255,0.6)' : role.text.muted,
          letterSpacing: font.letterSpacing.wide, textTransform: 'uppercase',
        }}>
          {footer}
        </footer>
      )}
    </div>
  );
}

export default TimelineSlide;
