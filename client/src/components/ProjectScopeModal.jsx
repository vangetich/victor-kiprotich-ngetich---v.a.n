import { useEffect, useRef } from 'react';

export const PROJECT_SCOPES = [
  {
    id: 'UI/UX Design',
    numeral: '01',
    tagline: 'Interface architecture, visual clarity & human trust',
    summary:
      'A UI/UX designer shapes how a digital product feels, reads, and guides people from first impression to completed task. By uniting visual restraint, clear information hierarchy, and interaction discipline, I turn complex requirements into calm interfaces that feel inevitable rather than overly styled.',
    pillarsTitle: 'How the Practice Works Together',
    pillars: [
      {
        name: 'Information Architecture',
        layer: 'Structure',
        detail: 'Organizes navigation, user flows, and content hierarchy so every screen answers one clear question.',
      },
      {
        name: 'Visual Systems & Typography',
        layer: 'Craft',
        detail: 'Pairs optical type scales, 1px grid discipline, and WCAG AA contrast tokens into a calm, enduring identity.',
      },
      {
        name: 'Interaction & Motion Restraint',
        layer: 'Behavior',
        detail: 'Designs purposeful micro-interactions, responsive states, and clear feedback that respect user focus.',
      },
      {
        name: 'Prototyping & Handoff',
        layer: 'Validation',
        detail: 'Builds interactive flows and token specs engineers can implement cleanly across mobile to ultrawide screens.',
      },
    ],
    deliverablesTitle: 'What I Typically Deliver',
    deliverables: [
      {
        name: 'User Flows & Wireframes',
        detail: 'Mapping key journeys, edge states, and screen hierarchy before visual styling begins.',
      },
      {
        name: 'High-Fidelity Responsive UI',
        detail: 'Desktop, tablet, and mobile compositions built on consistent spacing and baseline grids.',
      },
      {
        name: 'Reusable Design Systems',
        detail: 'Color tokens, typography scales, buttons, forms, and component states ready for Tailwind CSS or React.',
      },
      {
        name: 'Accessible Interaction Specs',
        detail: 'Keyboard focus rings, reduced-motion defaults, and AA contrast parity verified across states.',
      },
    ],
    tableTitle: 'UI/UX Role Summary',
    tableColumns: ['Stage', 'Focus', 'Primary Purpose'],
    tableRows: [
      ['01', 'Discovery & Flows', 'Clarify goals, user paths, and core tasks'],
      ['02', 'Grid & Hierarchy', 'Establish layout rhythm and focal clarity'],
      ['03', 'Design System', 'Standardize tokens, type, and components'],
      ['04', 'Prototype & QA', 'Validate usability and responsive polish'],
    ],
  },
  {
    id: 'MERN Web App',
    numeral: '02',
    tagline: 'End-to-end JavaScript engineering across UI, API & database',
    summary:
      'A MERN developer is a full-stack web developer who builds end-to-end web applications using four core JavaScript-based technologies: MongoDB, Express.js, React, and Node.js. Because every layer of the stack uses JavaScript and JSON, a single developer can handle the user interface, server logic, and database without switching programming languages.',
    pillarsTitle: 'How the Four Technologies Work Together',
    pillars: [
      {
        name: 'React',
        layer: 'Front-End',
        detail: 'A JavaScript library used to build interactive, component-based user interfaces in the browser.',
      },
      {
        name: 'Express.js',
        layer: 'Back-End Framework',
        detail: 'A lightweight web framework that handles HTTP requests, routing, and API creation.',
      },
      {
        name: 'Node.js',
        layer: 'Runtime Environment',
        detail: 'A server-side JavaScript environment that runs the Express server and processes application logic.',
      },
      {
        name: 'MongoDB',
        layer: 'Database',
        detail: 'A flexible NoSQL database that stores application data in JSON-like documents.',
      },
    ],
    deliverablesTitle: 'What a MERN Developer Typically Builds',
    deliverables: [
      {
        name: 'User Interfaces & State Management',
        detail: 'Designing responsive pages, forms, client-side routing, and state flows in React.',
      },
      {
        name: 'REST or GraphQL APIs',
        detail: 'Writing server endpoints, middleware, validation, and authentication (such as JWTs or sessions) in Node and Express.',
      },
      {
        name: 'Database Models & Queries',
        detail: 'Structuring schemas (often with Mongoose), creating indexes, and optimizing data queries in MongoDB.',
      },
      {
        name: 'Deployment & Real-Time Features',
        detail: 'Connecting WebSockets for live updates and deploying full-stack apps to cloud platforms.',
      },
    ],
    tableTitle: 'MERN Stack Summary',
    tableColumns: ['Letter / Tech', 'Layer', 'Primary Role'],
    tableRows: [
      ['M — MongoDB', 'Database', 'Stores flexible, JSON-like documents'],
      ['E — Express.js', 'Back-End', 'Manages API routes, middleware, and HTTP requests'],
      ['R — React', 'Front-End', 'Renders dynamic user interfaces and components'],
      ['N — Node.js', 'Server Runtime', 'Executes JavaScript code on the server'],
    ],
  },
  {
    id: 'Design Audit',
    numeral: '03',
    tagline: 'Diagnostic clarity, usability review & actionable engineering roadmap',
    summary:
      'A design audit steps back to examine an existing product objectively—spotting visual noise, navigation friction, accessibility gaps, and structural debt before more features pile on. I translate findings into a prioritized blueprint that teams can execute calmly and measurably.',
    pillarsTitle: 'Four Core Audit Lenses',
    pillars: [
      {
        name: 'Visual & Hierarchy Audit',
        layer: 'Clarity',
        detail: 'Identifies competing focal points, inconsistent spacing, redundant badges, and typographic friction.',
      },
      {
        name: 'UX & Flow Friction',
        layer: 'Usability',
        detail: 'Traces real user journeys end-to-end to pinpoint dead ends, extra clicks, and unclear form feedback.',
      },
      {
        name: 'Accessibility & Contrast',
        layer: 'Inclusivity',
        detail: 'Checks WCAG AA color contrast, keyboard navigation, focus indicators, and semantic markup.',
      },
      {
        name: 'System & Code Alignment',
        layer: 'Durability',
        detail: 'Reviews component reuse, responsive breakpoints, domain/API structure, and front-end performance.',
      },
    ],
    deliverablesTitle: 'What You Receive',
    deliverables: [
      {
        name: 'Annotated Findings Report',
        detail: 'Screen-by-screen observations pairing exact friction points with calm, practical recommendations.',
      },
      {
        name: 'Prioritized Action Matrix',
        detail: 'Clear separation between quick high-impact fixes and longer-term architectural improvements.',
      },
      {
        name: 'Token & Layout Corrections',
        detail: 'Concrete spacing, typography, contrast, and responsive grid adjustments ready for implementation.',
      },
      {
        name: 'Stakeholder Walkthrough',
        detail: 'A focused review session aligning designers, engineers, and product owners on next steps.',
      },
    ],
    tableTitle: 'Design Audit Summary',
    tableColumns: ['Area', 'Lens', 'Primary Outcome'],
    tableRows: [
      ['01 — UI Polish', 'Visual Craft', 'Removes clutter and sharpens focal hierarchy'],
      ['02 — Journeys', 'Usability', 'Reduces steps and lowers user friction'],
      ['03 — WCAG AA', 'Accessibility', 'Improves readability and keyboard access'],
      ['04 — Roadmap', 'Strategy', 'Delivers sequenced fixes teams can ship'],
    ],
  },
  {
    id: 'Consultation',
    numeral: '04',
    tagline: 'Multidisciplinary direction bridging design, product & AI workflows',
    summary:
      'Consultation brings calm, experienced second-opinion guidance before you commit heavy design or engineering resources. Drawing across art, advertising, product design, full-stack architecture, and modern AI workflows, I help clarify direction, scope realistically, and choose durable paths.',
    pillarsTitle: 'How Advisory Sessions Add Value',
    pillars: [
      {
        name: 'Product Direction & Scope',
        layer: 'Positioning',
        detail: 'Sharpens core value, cuts unnecessary complexity, and defines a focused MVP worth building.',
      },
      {
        name: 'Architecture & Stack Guidance',
        layer: 'Engineering',
        detail: 'Recommends pragmatic tools, data models, deployment flows, and security fundamentals.',
      },
      {
        name: 'Creative & AI-Assisted Workflows',
        layer: 'Process',
        detail: 'Shows how to integrate modern AI tools as creative instruments without losing taste or reliability.',
      },
      {
        name: 'Design & Code Critique',
        layer: 'Mentorship',
        detail: 'Provides candid, constructive reviews to elevate craft quality and team confidence.',
      },
    ],
    deliverablesTitle: 'Typical Consultation Formats',
    deliverables: [
      {
        name: 'Architecture Sounding Board',
        detail: 'Evaluating trade-offs across React, MERN, hosting (Render/Vercel), auth, and MongoDB schemas.',
      },
      {
        name: 'Concept & Narrative Review',
        detail: 'Aligning messaging, visual tone, and user expectations before launch or redesign.',
      },
      {
        name: 'AI Workflow Integration',
        detail: 'Structuring repeatable prompting, prototyping, and quality checks tailored to your team.',
      },
      {
        name: 'Written Session Summary',
        detail: 'A concise follow-up brief capturing key decisions, risks avoided, and immediate next actions.',
      },
    ],
    tableTitle: 'Consultation Summary',
    tableColumns: ['Track', 'Focus', 'Primary Role'],
    tableRows: [
      ['01 — Framing', 'Strategy', 'Turn ambiguous ideas into crisp product scope'],
      ['02 — Stack', 'Architecture', 'Select maintainable, fit-for-purpose tooling'],
      ['03 — Craft', 'Critique', 'Protect visual restraint and UX coherence'],
      ['04 — AI Era', 'Workflows', 'Use AI intentionally without generic defaults'],
    ],
  },
];

export default function ProjectScopeModal({ activeScopeId, onSelectScope, onClose, onUseForInquiry }) {
  const closeRef = useRef(null);
  const scope = PROJECT_SCOPES.find((s) => s.id === activeScopeId) || PROJECT_SCOPES[0];

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 20);

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="scope-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10"
    >
      {/* Calm backdrop matching ApertureStage modal */}
      <button
        type="button"
        aria-label="Close project scope summary"
        onClick={onClose}
        className="fixed inset-0 bg-ink/55 backdrop-blur-[2px] transition-opacity duration-300 opacity-100 starting:opacity-0 cursor-pointer"
      />

      {/* Gallery-white architectural modal — crisp 1px border, zero heavy shadows */}
      <div className="relative z-10 flex max-h-[90svh] w-full max-w-5xl flex-col overflow-hidden border border-hairline bg-gallery transition-[opacity,transform] duration-300 ease-editorial opacity-100 translate-y-0 starting:opacity-0 starting:translate-y-4">
        {/* Modal Header */}
        <div className="flex shrink-0 items-center justify-between gap-4 border-b border-hairline px-6 py-4 sm:px-8">
          <div className="flex items-center gap-3 text-xs text-ink-muted">
            <span className="font-serif text-base text-ink tabular-nums">{scope.numeral}</span>
            <span aria-hidden="true">/</span>
            <span className="uppercase tracking-[0.08em]">Project Scope</span>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <span className="hidden sm:inline text-ink">{scope.id}</span>
          </div>

          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="inline-flex h-9 items-center border border-hairline bg-alabaster px-4 text-[0.72rem] font-medium uppercase tracking-[0.08em] text-ink transition-colors hover:bg-ink hover:text-alabaster cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ochre"
          >
            Close [Esc]
          </button>
        </div>

        {/* Role Switcher Strip */}
        <div
          role="tablist"
          aria-label="Project scope roles"
          className="flex shrink-0 flex-wrap items-center gap-2 border-b border-hairline bg-alabaster px-6 py-3 sm:px-8"
        >
          {PROJECT_SCOPES.map((item) => {
            const isSelected = item.id === scope.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onSelectScope(item.id)}
                className={`inline-flex h-8 items-center gap-1.5 rounded-full border px-3.5 text-xs transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ochre ${
                  isSelected
                    ? 'border-ochre bg-ochre text-ink font-semibold'
                    : 'border-hairline bg-gallery text-ink-muted hover:border-ink/40 hover:text-ink'
                }`}
              >
                <span className="tabular-nums text-[0.65rem] opacity-75">{item.numeral}</span>
                <span>{item.id}</span>
              </button>
            );
          })}
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto scrollbar-editorial p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Concise Role Overview + CTA */}
            <div className="space-y-6 lg:col-span-5">
              <div>
                <p className="text-[0.68rem] font-medium uppercase tracking-[0.14em] text-ink-muted">
                  Role {scope.numeral} · Core Purpose
                </p>
                <h2
                  id="scope-modal-title"
                  className="mt-1.5 font-serif text-3xl font-normal leading-tight text-ink sm:text-4xl"
                >
                  {scope.id}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-ink-muted">{scope.tagline}</p>
              </div>

              <p className="text-sm leading-7 text-ink">{scope.summary}</p>

              <div className="border-t border-hairline pt-5">
                <h3 className="mb-3 text-[0.68rem] font-medium uppercase tracking-[0.08em] text-ink">
                  {scope.deliverablesTitle}
                </h3>
                <ul className="space-y-3 text-xs leading-relaxed text-ink-muted">
                  {scope.deliverables.map((item) => (
                    <li key={item.name} className="flex gap-2.5">
                      <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ochre" />
                      <span>
                        <strong className="font-medium text-ink">{item.name}.</strong>{' '}
                        {item.detail}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onUseForInquiry(scope.id)}
                  className="inline-flex h-10 items-center gap-2 rounded-full bg-ochre px-5 text-xs font-semibold text-ink transition-colors hover:bg-[#D5AD66] cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ochre"
                >
                  <span>Select {scope.id} for Inquiry</span>
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>

            {/* Right: Pillars + Hairline Summary Table */}
            <div className="space-y-7 lg:col-span-7">
              <div className="border border-hairline bg-alabaster/60 p-5 sm:p-6">
                <h3 className="mb-4 text-[0.68rem] font-medium uppercase tracking-[0.1em] text-ink-muted">
                  {scope.pillarsTitle}
                </h3>
                <div className="divide-y divide-hairline">
                  {scope.pillars.map((pillar) => (
                    <div key={pillar.name} className="py-3.5 first:pt-0 last:pb-0">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="font-serif text-lg leading-snug text-ink">{pillar.name}</p>
                        <span className="text-[0.65rem] uppercase tracking-[0.08em] text-ochre font-medium">
                          {pillar.layer}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-ink-muted">{pillar.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="mb-3 text-[0.68rem] font-medium uppercase tracking-[0.1em] text-ink-muted">
                  {scope.tableTitle}
                </h3>
                <div className="overflow-x-auto border border-hairline bg-gallery">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead className="border-b border-hairline bg-alabaster text-[0.65rem] uppercase tracking-[0.08em] text-ink-muted">
                      <tr>
                        {scope.tableColumns.map((col) => (
                          <th key={col} scope="col" className="px-4 py-2.5 font-medium">
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-hairline">
                      {scope.tableRows.map(([col1, col2, col3]) => (
                        <tr key={col1} className="transition-colors hover:bg-alabaster/60">
                          <td className="whitespace-nowrap px-4 py-3 font-medium text-ink tabular-nums">
                            {col1}
                          </td>
                          <td className="whitespace-nowrap px-4 py-3 text-ink-muted">{col2}</td>
                          <td className="px-4 py-3 text-ink-muted">{col3}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
