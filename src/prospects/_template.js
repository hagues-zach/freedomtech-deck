/**
 * Prospect Profile Template
 * -------------------------------------------------------------
 * Copy this file to create a new prospect profile:
 *   cp _template.js mountain-america.js
 *
 * The deck engine reads whichever prospect file is selected and
 * propagates this data to every slide that accepts a `prospect` prop.
 *
 * Fields marked REQUIRED must be filled in for the deck to render
 * correctly. Optional fields gracefully degrade when missing.
 */

export default {
  // ── Identity (REQUIRED) ────────────────────────────────────
  slug:         'prospect-slug',          // URL-friendly id
  name:         'Full Credit Union Name', // Used on title slide + "prepared for" meta
  shortName:    'ShortName',              // Used in tight layouts, inline references

  // ── Branding ───────────────────────────────────────────────
  // If logoPath is null/missing, the title slide renders a text
  // lockup using shortName instead of an image.
  logoPath:     null,                     // e.g. '/prospects/macu/logo.png'
  primaryColor: null,                     // e.g. '#00355F' — optional accent

  // ── Financial / regulatory profile ─────────────────────────
  // Pulled from NCUA 5300 call report data when possible.
  assetSize:    null,                     // e.g. '$17.5B'
  memberCount:  null,                     // e.g. '1.2M'
  peerGroup:    null,                     // e.g. 'Large CUs ($10B+)'
  headquarters: null,                     // e.g. 'Sandy, Utah'
  charterType:  null,                     // 'federal' | 'state'
  fieldOfMembership: null,                // e.g. 'Multi-state community charter'

  // ── Strategic angles ───────────────────────────────────────
  // Free-form context that slides can pull in to show we've done
  // our homework. Use 2-5 bullets; keep each one concrete.
  uniqueAngles: [
    // 'Rapid digital transformation push in 2024-2025',
    // 'Multi-state footprint across 7 western states',
    // 'Recent fintech partnership with X',
  ],

  // Opportunities we're pitching into — informs which product
  // pillars we emphasize in the deck.
  openingAngles: {
    knowledgeAcademy: null,  // e.g. 'Training 400+ frontline staff on compliance updates'
    fintechMarketplace: null, // e.g. 'Actively evaluating core banking replacements'
    freedomStack: null,      // e.g. 'Lean engineering team — toolbox alignment opportunity'
  },

  // ── Relationship / logistics ───────────────────────────────
  primaryContact:   null,                  // e.g. 'Jane Doe, Chief Strategy Officer'
  meetingDate:      null,                  // ISO 8601 string
  pitchChannel:     'direct',              // 'direct' | 'partner' | 'league'

  // ── Notes ──────────────────────────────────────────────────
  // Internal-only context that never renders in the deck but
  // informs how FreedomTech preps.
  internalNotes: '',
};
