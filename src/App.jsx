/**
 * App — preview harness
 * -------------------------------------------------------------
 * Development-time harness that lets you cycle through every
 * layout in the system with demo content. Replaces the old
 * Babel-standalone `preview.html` and imports layouts directly
 * so there is only one copy of each component.
 *
 * To build an actual deck, this file is not what you ship —
 * instead, create a deck file (e.g. `src/decks/overview.jsx`)
 * that imports the layouts and renders them in order with real
 * content. This harness stays as a design-time playground.
 */

import { useState, useLayoutEffect, useRef } from 'react';

import { tokens } from './brand/tokens.js';

import TitleSlide     from './layouts/TitleSlide.jsx';
import SectionHeader  from './layouts/SectionHeader.jsx';
import ContentSlide, { BulletList } from './layouts/ContentSlide.jsx';
import TwoColumn      from './layouts/TwoColumn.jsx';
import MetricsSlide, { Stat }       from './layouts/MetricsSlide.jsx';
import PillarsSlide   from './layouts/PillarsSlide.jsx';
import VisualSlide    from './layouts/VisualSlide.jsx';
import TimelineSlide  from './layouts/TimelineSlide.jsx';
import ClosingSlide   from './layouts/ClosingSlide.jsx';

import macu from './prospects/macu.js';

const { color, role, font, space, slide } = tokens;

// ── Responsive slide frame ───────────────────────────────────
// Renders the 1920×1080 canvas and scales it to whatever width
// the container gives it. Preserves aspect ratio so slide math
// stays predictable (all layout calculations assume full size).
function SlideFrame({ children }) {
  const frameRef = useRef(null);
  const [scaleValue, setScaleValue] = useState(1);

  useLayoutEffect(() => {
    const fit = () => {
      if (!frameRef.current) return;
      const w = frameRef.current.offsetWidth;
      setScaleValue(w / slide.width);
    };
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);

  return (
    <div ref={frameRef} className="slide-frame">
      <div className="slide-scaler" style={{ transform: `scale(${scaleValue})` }}>
        {children}
      </div>
    </div>
  );
}

export default function App() {
  // One layout picker + per-layout mode toggles.
  const [layout,          setLayout]          = useState('title');
  const [titleMode,       setTitleMode]       = useState('prospect');
  const [sectionVariant,  setSectionVariant]  = useState('navy');
  const [contentSurface,  setContentSurface]  = useState('light');
  const [twoMode,         setTwoMode]         = useState('compare');
  const [metricsMode,     setMetricsMode]     = useState('threeup');
  const [pillarsMode,     setPillarsMode]     = useState('full');
  const [visualMode,      setVisualMode]      = useState('diagram');
  const [timelineSurface, setTimelineSurface] = useState('light');
  const [closingMode,     setClosingMode]     = useState('full');

  // ── Demo content ─────────────────────────────────────────
  const titleProps = {
    title: 'Proprietary-quality intelligence, built for every credit union.',
    subtitle: 'An AI-native platform unifying strategic knowledge, fintech access, and open-source tooling — at a price any CU can afford.',
    eyebrow: 'FreedomTech Overview · 2026',
    date: 'April 15, 2026',
    presenter: 'Zach Hagues, Co-founder',
  };

  const sectionProps = {
    title: 'The three product pillars that reshape how CUs access intelligence.',
    eyebrow: 'Part II',
    subtitle: 'Knowledge Academy, Fintech Marketplace, and the Freedom Stack — each designed to stand alone and multiply together.',
    sectionIndex: 2,
    sectionTotal: 10,
  };

  const contentProps = {
    title: 'The intelligence layer credit unions have been missing.',
    eyebrow: 'Product Pillar · Knowledge Academy',
    subtitle: 'Curated, role-specific insight drawn from 8 content source types — delivered in minutes, not hours.',
    pageLabel: '03 / 42',
  };

  const academyItems = [
    { title: 'AI-curated course library',         body: 'Every lesson reflects the latest NCUA, CFPB, and peer-CU movements. No more stale 2022 training decks.' },
    { title: 'Filter by role, topic, depth',      body: 'CEOs get strategy-level insight in 15 minutes. Frontline staff get 3-minute practice drills on the same topic.' },
    { title: 'Transcript-to-course pipeline',     body: 'Conference talks, earnings calls, and podcasts become structured learning the same week they happen.' },
    { title: 'Built-in progress + team rollups',  body: 'Learning leaders see where their team stands without asking — no separate LMS required.' },
  ];

  const compareLeftItems = [
    'Disconnected vendor tools per pillar',
    'Stale training decks from 2022',
    'Fintech evaluation takes months',
    'Priced for top-50 CUs only',
  ];
  const compareRightItems = [
    'One platform, three unified pillars',
    'AI-curated intelligence, refreshed weekly',
    'Matchmaking in days with readiness scoring',
    '$500/seat — accessible to any CU',
  ];

  const pricingFeature = [
    'Individual tier at $500/seat includes full platform access — all three pillars, no tiering games.',
    'Team tier drops to $400/seat for 4–15 users. Enterprise pricing is flat by CU asset size, not per-seat.',
    'This lands 7–10× below Callahan or Cornerstone while delivering more breadth.',
  ];

  const pillarsFull = [
    {
      name: 'Knowledge Academy',
      promise: 'AI-curated, role-specific intelligence — refreshed weekly from 8 content source types.',
      bullets: [
        'Every lesson reflects latest NCUA, CFPB, peer-CU movements',
        'Filter by role, topic, depth',
        'Conference talks become structured learning the same week',
      ],
    },
    {
      name: 'Fintech Marketplace',
      promise: 'Vendor discovery, readiness scoring, and matchmaking — weeks, not months.',
      bullets: [
        '400+ vetted fintechs mapped to CU use cases',
        'Readiness score surfaces fit and risk up front',
        'Direct intros replace cold outreach',
      ],
    },
    {
      name: 'Freedom Stack',
      promise: 'Open-source tooling that gives any CU the leverage of a top-10 institution.',
      bullets: [
        'Prebuilt NCUA-compliant pipelines',
        'Deploy on your own cloud, keep your data',
        'Community-maintained, Anthropic-grade quality',
      ],
    },
  ];
  const pillarsConcise = pillarsFull.map(({ name, promise }) => ({ name, promise }));

  const roadmapMilestones = [
    { date: 'Q1 2026', label: 'Founding + close',    status: 'done',     description: 'Seed raised, founding team assembled, first two CU partners signed as design partners.' },
    { date: 'Q2 2026', label: 'Academy pilot',       status: 'current',  description: 'Knowledge Academy live with 10 seats at two design-partner CUs. Weekly briefing cadence.' },
    { date: 'Q3 2026', label: 'Marketplace GA',      status: 'upcoming', description: 'Fintech Marketplace opens with 100+ vetted vendors and readiness scoring for all CU tiers.' },
    { date: 'Q4 2026', label: 'Freedom Stack v1',    status: 'upcoming', description: 'Open-source pipelines, SSO/SCIM, and self-serve deploy. Unified login across all three pillars.' },
  ];

  const closingNextSteps = [
    { label: 'Follow-up call',       detail: 'Apr 22 · 30 min · scope the pilot' },
    { label: 'Pilot scope document', detail: 'Apr 29 · signed and returned' },
    { label: 'Go-live for 10 seats', detail: 'May 15 · first cohort onboarded' },
  ];
  const closingContact = {
    name:  'Zach Hagues',
    role:  'Co-founder, FreedomTech',
    email: 'zach@freedomtech.cu',
    phone: '(555) 123-4567',
  };

  // VisualSlide — inline SVG architecture diagram demo
  const visualDiagram = (
    <svg
      viewBox="0 0 1400 640"
      style={{ width: '100%', height: '100%', maxWidth: 1400, maxHeight: 640 }}
      role="img"
      aria-label="FreedomTech three-pillar architecture"
    >
      <g>
        <rect x="500" y="40" width="400" height="96" rx="8" fill={color.navy[600]} />
        <text x="700" y="82" textAnchor="middle"
          fontFamily='"Sora", sans-serif' fontSize="24"
          fontWeight="600" fill="#FFFFFF" letterSpacing="0.04em">
          FREEDOMTECH PLATFORM
        </text>
        <text x="700" y="114" textAnchor="middle"
          fontFamily='"Inter", sans-serif' fontSize="16"
          fill="rgba(255,255,255,0.78)">
          One login · Unified data · Shared billing
        </text>
      </g>

      <g stroke={color.navy[600]} strokeWidth="2" fill="none" opacity="0.35">
        <path d="M 700 136 L 700 180 L 240 180 L 240 220" />
        <path d="M 700 136 L 700 220" />
        <path d="M 700 136 L 700 180 L 1160 180 L 1160 220" />
      </g>

      {[
        { x: 80,   label: '01', name: 'Knowledge Academy',   sub: 'AI-curated insight, refreshed weekly' },
        { x: 540,  label: '02', name: 'Fintech Marketplace', sub: 'Readiness-scored vendor matchmaking' },
        { x: 1000, label: '03', name: 'Freedom Stack',        sub: 'Open-source CU-grade tooling' },
      ].map((p, i) => (
        <g key={i}>
          <rect x={p.x} y="220" width="320" height="200" rx="8"
            fill="#FFFFFF"
            stroke={color.navy[600]} strokeWidth="1.5" />
          <text x={p.x + 24} y="256"
            fontFamily='"JetBrains Mono", monospace' fontSize="16"
            fontWeight="500" fill={color.red[600]} letterSpacing="0.04em">{p.label}</text>
          <text x={p.x + 24} y="312"
            fontFamily='"Sora", sans-serif' fontSize="26"
            fontWeight="600" fill={color.navy[600]}>{p.name}</text>
          <text x={p.x + 24} y="356"
            fontFamily='"Inter", sans-serif' fontSize="18"
            fill={color.neutral[600]}>{p.sub}</text>
          <rect x={p.x + 24} y="388" width="56" height="3" rx="1.5" fill={color.red[600]} />
        </g>
      ))}

      <g stroke={color.navy[600]} strokeWidth="2" strokeDasharray="4 6" fill="none" opacity="0.4">
        <path d="M 240 420 L 240 460" />
        <path d="M 700 420 L 700 460" />
        <path d="M 1160 420 L 1160 460" />
      </g>
      <rect x="80" y="460" width="1240" height="96" rx="8" fill={color.neutral[100]} />
      <text x="700" y="500" textAnchor="middle"
        fontFamily='"Inter", sans-serif' fontSize="14"
        fontWeight="500" fill={color.neutral[600]}
        letterSpacing="0.12em">SHARED FOUNDATION</text>
      <text x="700" y="532" textAnchor="middle"
        fontFamily='"Inter", sans-serif' fontSize="20"
        fontWeight="500" fill={color.neutral[700]}>
        NCUA-compliant data pipelines  ·  SSO / SCIM  ·  Audit log  ·  Cloud-agnostic deploy
      </text>
    </svg>
  );

  // VisualSlide — simulated product screenshot (browser chrome + fake UI)
  const visualScreenshot = (
    <div style={{
      height: '100%', aspectRatio: '16 / 9', maxWidth: '100%',
      background: '#FFFFFF', display: 'flex', flexDirection: 'column',
      overflow: 'hidden', borderRadius: 12,
    }}>
      <div style={{
        height: 44, background: color.neutral[100],
        borderBottom: `1px solid ${role.border.subtle}`,
        display: 'flex', alignItems: 'center', gap: 16, padding: '0 20px',
      }}>
        <div style={{ display: 'flex', gap: 8 }}>
          <span style={{ width: 12, height: 12, borderRadius: 999, background: '#FF5F57' }} />
          <span style={{ width: 12, height: 12, borderRadius: 999, background: '#FEBC2E' }} />
          <span style={{ width: 12, height: 12, borderRadius: 999, background: '#28C840' }} />
        </div>
        <div style={{
          flex: 1, maxWidth: 540, height: 28, background: '#FFFFFF',
          borderRadius: 14, padding: '0 14px',
          display: 'flex', alignItems: 'center',
          fontFamily: font.family.mono, fontSize: 14, color: color.neutral[500],
        }}>
          app.freedomtech.cu / academy / board-briefings
        </div>
      </div>

      <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '220px 1fr' }}>
        <div style={{
          background: color.neutral[50], padding: 24,
          borderRight: `1px solid ${role.border.subtle}`,
          display: 'flex', flexDirection: 'column', gap: 20,
        }}>
          <div style={{
            fontFamily: font.family.display, fontSize: 18,
            fontWeight: 600, color: color.navy[600], letterSpacing: '0.04em',
          }}>FreedomTech</div>
          {['Dashboard', 'Academy', 'Marketplace', 'Freedom Stack', 'Team'].map((item, i) => (
            <div key={item} style={{
              fontFamily: font.family.body, fontSize: 15,
              fontWeight: i === 1 ? 600 : 400,
              color: i === 1 ? color.red[600] : color.neutral[600],
              paddingLeft: i === 1 ? 12 : 0,
              borderLeft: i === 1 ? `3px solid ${color.red[600]}` : 'none',
            }}>{item}</div>
          ))}
        </div>

        <div style={{ padding: 32, display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{
            fontFamily: font.family.body, fontSize: 12,
            textTransform: 'uppercase', letterSpacing: '0.12em',
            color: color.red[600], fontWeight: 500,
          }}>Board briefing · CEO</div>
          <div style={{
            fontFamily: font.family.display, fontSize: 32,
            fontWeight: 600, color: color.navy[600], lineHeight: 1.2,
          }}>
            Q1 NCUA guidance changes — what your board needs to know in 15 minutes
          </div>
          <div style={{
            display: 'flex', gap: 16, fontFamily: font.family.body,
            fontSize: 13, color: color.neutral[500],
          }}>
            <span>Updated 2 days ago</span><span>·</span>
            <span>15 min read</span><span>·</span>
            <span>Board-ready</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 8 }}>
            {[100, 96, 92, 88, 94, 82].map((w, i) => (
              <div key={i} style={{
                height: 10, width: `${w}%`, borderRadius: 4,
                background: color.neutral[100],
              }} />
            ))}
          </div>
          <div style={{
            marginTop: 12, padding: 18,
            background: color.neutral[50],
            borderLeft: `3px solid ${color.red[600]}`,
            borderRadius: 6, display: 'flex', flexDirection: 'column', gap: 8,
          }}>
            <div style={{
              fontFamily: font.family.body, fontSize: 11,
              textTransform: 'uppercase', letterSpacing: '0.12em',
              fontWeight: 500, color: color.red[600],
            }}>Key takeaway</div>
            <div style={{
              fontFamily: font.family.body, fontSize: 16,
              color: color.neutral[700], lineHeight: 1.4,
            }}>
              Three rule changes take effect April 30. Only one requires board-level sign-off.
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="preview-shell">
      {/* Top-level layout picker */}
      <div className="controls" role="group" aria-label="Layout">
        <span className="caption">Layout</span>
        <button aria-pressed={layout === 'title'}    onClick={() => setLayout('title')}>TitleSlide</button>
        <button aria-pressed={layout === 'section'}  onClick={() => setLayout('section')}>SectionHeader</button>
        <button aria-pressed={layout === 'content'}  onClick={() => setLayout('content')}>ContentSlide</button>
        <button aria-pressed={layout === 'twocolumn'} onClick={() => setLayout('twocolumn')}>TwoColumn</button>
        <button aria-pressed={layout === 'metrics'}  onClick={() => setLayout('metrics')}>MetricsSlide</button>
        <button aria-pressed={layout === 'pillars'}  onClick={() => setLayout('pillars')}>PillarsSlide</button>
        <button aria-pressed={layout === 'visual'}   onClick={() => setLayout('visual')}>VisualSlide</button>
        <button aria-pressed={layout === 'timeline'} onClick={() => setLayout('timeline')}>TimelineSlide</button>
        <button aria-pressed={layout === 'closing'}  onClick={() => setLayout('closing')}>ClosingSlide</button>
      </div>

      {/* Per-layout mode pickers */}
      {layout === 'title' && (
        <div className="controls" role="group" aria-label="TitleSlide mode">
          <span className="caption">Mode</span>
          <button aria-pressed={titleMode === 'prospect'} onClick={() => setTitleMode('prospect')}>Co-branded (MACU)</button>
          <button aria-pressed={titleMode === 'generic'}  onClick={() => setTitleMode('generic')}>Generic (no prospect)</button>
        </div>
      )}
      {layout === 'section' && (
        <div className="controls" role="group" aria-label="SectionHeader variant">
          <span className="caption">Variant</span>
          <button aria-pressed={sectionVariant === 'navy'} onClick={() => setSectionVariant('navy')}>Navy (default)</button>
          <button aria-pressed={sectionVariant === 'dark'} onClick={() => setSectionVariant('dark')}>Dark (1–2 per deck max)</button>
        </div>
      )}
      {layout === 'content' && (
        <div className="controls" role="group" aria-label="ContentSlide surface">
          <span className="caption">Surface</span>
          <button aria-pressed={contentSurface === 'light'}  onClick={() => setContentSurface('light')}>Light (default)</button>
          <button aria-pressed={contentSurface === 'subtle'} onClick={() => setContentSurface('subtle')}>Subtle (neutral-50)</button>
        </div>
      )}
      {layout === 'twocolumn' && (
        <div className="controls" role="group" aria-label="TwoColumn demo">
          <span className="caption">Demo</span>
          <button aria-pressed={twoMode === 'compare'} onClick={() => setTwoMode('compare')}>Compare / contrast</button>
          <button aria-pressed={twoMode === 'feature'} onClick={() => setTwoMode('feature')}>Feature + stat</button>
        </div>
      )}
      {layout === 'metrics' && (
        <div className="controls" role="group" aria-label="MetricsSlide demo">
          <span className="caption">Demo</span>
          <button aria-pressed={metricsMode === 'hero'}        onClick={() => setMetricsMode('hero')}>Hero (prospect-driven)</button>
          <button aria-pressed={metricsMode === 'threeup'}     onClick={() => setMetricsMode('threeup')}>Three-up (TAM)</button>
          <button aria-pressed={metricsMode === 'fourup-navy'} onClick={() => setMetricsMode('fourup-navy')}>Four-up on navy</button>
        </div>
      )}
      {layout === 'pillars' && (
        <div className="controls" role="group" aria-label="PillarsSlide mode">
          <span className="caption">Mode</span>
          <button aria-pressed={pillarsMode === 'full'}    onClick={() => setPillarsMode('full')}>Full (with bullets)</button>
          <button aria-pressed={pillarsMode === 'concise'} onClick={() => setPillarsMode('concise')}>Concise</button>
        </div>
      )}
      {layout === 'visual' && (
        <div className="controls" role="group" aria-label="VisualSlide mode">
          <span className="caption">Mode</span>
          <button aria-pressed={visualMode === 'diagram'}    onClick={() => setVisualMode('diagram')}>Diagram (SVG)</button>
          <button aria-pressed={visualMode === 'screenshot'} onClick={() => setVisualMode('screenshot')}>Screenshot (shadow)</button>
        </div>
      )}
      {layout === 'timeline' && (
        <div className="controls" role="group" aria-label="TimelineSlide surface">
          <span className="caption">Surface</span>
          <button aria-pressed={timelineSurface === 'light'} onClick={() => setTimelineSurface('light')}>Light (default)</button>
          <button aria-pressed={timelineSurface === 'navy'}  onClick={() => setTimelineSurface('navy')}>Navy (roadmap hero)</button>
        </div>
      )}
      {layout === 'closing' && (
        <div className="controls" role="group" aria-label="ClosingSlide mode">
          <span className="caption">Mode</span>
          <button aria-pressed={closingMode === 'full'}    onClick={() => setClosingMode('full')}>Full (next steps + contact)</button>
          <button aria-pressed={closingMode === 'minimal'} onClick={() => setClosingMode('minimal')}>Minimal (headline only)</button>
        </div>
      )}

      <SlideFrame>
        {layout === 'title' && (
          <TitleSlide {...titleProps} prospect={titleMode === 'prospect' ? macu : undefined} />
        )}
        {layout === 'section' && (
          <SectionHeader {...sectionProps} variant={sectionVariant} />
        )}
        {layout === 'content' && (
          <ContentSlide {...contentProps} surface={contentSurface}>
            <BulletList items={academyItems} accent="red" />
          </ContentSlide>
        )}
        {layout === 'twocolumn' && twoMode === 'compare' && (
          <TwoColumn
            eyebrow="The opportunity"
            title="The current vendor landscape leaves most CUs stuck between stale and unaffordable."
            pageLabel="08 / 42"
            split="50/50"
            divider
            leftLabel="Today's reality"
            rightLabel="FreedomTech"
            left={<BulletList items={compareLeftItems}  accent="navy" dense />}
            right={<BulletList items={compareRightItems} accent="red"  dense />}
          />
        )}
        {layout === 'twocolumn' && twoMode === 'feature' && (
          <TwoColumn
            eyebrow="Pricing strategy"
            title="The $500 sweet spot."
            subtitle="A price that any CU can approve without a procurement review — and that our unit economics can sustain."
            pageLabel="22 / 42"
            split="60/40"
            align="center"
            left={<BulletList items={pricingFeature} accent="red" />}
            right={<Stat value="$500" label="Per seat / month" sublabel="Individual tier, full platform" />}
          />
        )}
        {layout === 'metrics' && metricsMode === 'hero' && (
          <MetricsSlide
            eyebrow={`Prepared for ${macu.name}`}
            title="Built for institutions at your scale."
            subtitle="At $17.5B in assets and 1.2M members, MACU operates at a scale where proprietary intelligence stops being a luxury and starts being a cost center management problem."
            pageLabel="02 / 42"
            stats={[
              { value: '$17.5B', label: 'Mountain America Credit Union AUM', sublabel: 'Top-10 US credit union by assets' },
            ]}
          />
        )}
        {layout === 'metrics' && metricsMode === 'threeup' && (
          <MetricsSlide
            eyebrow="Market opportunity"
            title="A $2.2T industry that's been underserved by modern tooling."
            subtitle="Credit unions represent one of the largest, most data-rich, most under-digitized verticals in US financial services."
            pageLabel="11 / 42"
            stats={[
              { value: '4,287', label: 'US Credit Unions',  sublabel: 'Federally insured, NCUA-reported' },
              { value: '$2.2T', label: 'Industry Assets',   sublabel: 'Under CU management' },
              { value: '140M',  label: 'Members Served',    sublabel: 'Nearly half of US adults' },
            ]}
          />
        )}
        {layout === 'metrics' && metricsMode === 'fourup-navy' && (
          <MetricsSlide
            eyebrow="Pricing tiers"
            title="Priced so any CU can say yes — without procurement review."
            subtitle="All three product pillars, all three tiers. No feature gating."
            pageLabel="23 / 42"
            surface="navy"
            stats={[
              { value: '$500',   label: 'Individual', sublabel: '1–3 seats' },
              { value: '$400',   label: 'Team',       sublabel: '4–15 seats' },
              { value: 'Custom', label: 'Enterprise', sublabel: '16+ seats, flat by assets' },
              { value: '10%',    label: 'Annual',     sublabel: 'Discount on any tier' },
            ]}
          />
        )}
        {layout === 'pillars' && (
          <PillarsSlide
            eyebrow="The product"
            title="Three pillars that reshape how credit unions access intelligence."
            subtitle="Each pillar stands alone. Together they multiply — one platform, one login, one price."
            pageLabel="04 / 42"
            pillars={pillarsMode === 'full' ? pillarsFull : pillarsConcise}
          />
        )}
        {layout === 'visual' && visualMode === 'diagram' && (
          <VisualSlide
            eyebrow="How it fits together"
            title="One platform, three pillars, shared foundation."
            pageLabel="05 / 42"
            background="subtle"
            frame="none"
            caption="FreedomTech architecture — pillars share identity, data, and billing, so adding one never means replatforming."
            footer="Architecture overview"
          >
            {visualDiagram}
          </VisualSlide>
        )}
        {layout === 'visual' && visualMode === 'screenshot' && (
          <VisualSlide
            eyebrow="Knowledge Academy"
            title="Briefings every board member actually reads."
            pageLabel="09 / 42"
            frame="shadow"
            caption="Role-filtered board briefings surface regulatory changes in 15-minute reads, generated weekly."
            footer="Product preview"
          >
            {visualScreenshot}
          </VisualSlide>
        )}
        {layout === 'timeline' && (
          <TimelineSlide
            eyebrow="2026 roadmap"
            title="From founding to full platform in four quarters."
            subtitle="Each pillar ships as its own standalone product, with a unified login by Q4. No big-bang release — credit unions onboard quarterly."
            pageLabel="36 / 42"
            surface={timelineSurface}
            milestones={roadmapMilestones}
            footer="Product roadmap · internal & partner preview"
          />
        )}
        {layout === 'closing' && closingMode === 'full' && (
          <ClosingSlide
            eyebrow="Next steps"
            headline="Let's put proprietary-quality intelligence inside Mountain America."
            subtitle="Two weeks of scoping, then a 10-seat pilot in the CEO and strategy office. If we don't move a needle by day 60, you walk."
            nextSteps={closingNextSteps}
            contact={closingContact}
            prospect={macu}
            date="April 15, 2026"
            presenter="Zach Hagues, Co-founder"
          />
        )}
        {layout === 'closing' && closingMode === 'minimal' && (
          <ClosingSlide
            eyebrow="Thank you"
            headline="The intelligence layer every credit union has been missing — now ready for yours."
            subtitle="We'll follow up this week with a tailored pilot proposal."
            prospect={macu}
            date="April 15, 2026"
            presenter="Zach Hagues, Co-founder"
          />
        )}
      </SlideFrame>

      <div className="caption">
        {layout === 'title'     ? 'TitleSlide'
         : layout === 'section'   ? 'SectionHeader'
         : layout === 'content'   ? 'ContentSlide'
         : layout === 'twocolumn' ? 'TwoColumn'
         : layout === 'metrics'   ? 'MetricsSlide'
         : layout === 'pillars'   ? 'PillarsSlide'
         : layout === 'visual'    ? 'VisualSlide'
         : layout === 'timeline'  ? 'TimelineSlide'
         : 'ClosingSlide'} · 1920×1080 canvas · scaled to viewport
      </div>
    </div>
  );
}
