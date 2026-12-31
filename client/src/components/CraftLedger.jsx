import { useState } from 'react';
import { DiagonalHatchMark } from './LivingSpine';

const PRACTICE_DISCIPLINES = [
  {
    id: 'art-visual-craft',
    numeral: '01',
    title: 'Art & Visual Craft',
    summary:
      'Aesthetic judgment, composition, and visual taste that art-direct AI outputs with discernment rather than generic defaults.',
    creativeLens:
      'Treating balance, light, negative space, and typographic proportion as editorial filters—curating what stays and stripping away visual noise.',
    aiTooling: [
      'Visual Direction & Mood Systems',
      'Generative Imagery Curation',
      'Color & Contrast Calibration',
      'Typographic Optical Pairing',
    ],
    outputs: [
      'Cohesive art-directed visual systems',
      'Original editorial compositions & plate studies',
      'Refined brand & monochrome design grammar',
    ],
  },
  {
    id: 'advertising-concept',
    numeral: '02',
    title: 'Advertising & Concept',
    summary:
      'Creative ideation, positioning, and persuasive storytelling that anchor AI exploration in clear human intent.',
    creativeLens:
      'Starting with the human truth behind the message—shaping sharp narrative tension before prompting or exploring visual variations.',
    aiTooling: [
      'AI-Assisted Concept Exploration',
      'Narrative & Copy Structuring',
      'Campaign Angle Prototyping',
      'Rapid Audience Messaging Tests',
    ],
    outputs: [
      'Launch concepts & positioning frameworks',
      'Editorial storytelling & landing narratives',
      'Persuasive product pitch & monograph copy',
    ],
  },
  {
    id: 'product-design-systems',
    numeral: '03',
    title: 'Product Design & Systems',
    summary:
      'User-centered architecture, hierarchy, and cohesive design languages that make interfaces feel inevitable.',
    creativeLens:
      'Designing durable structure before surface decoration—pairing semantic tokens, progressive disclosure, and calm interaction states.',
    aiTooling: [
      'Figma Variables & Design Tokens',
      'Component Spec Synthesis',
      'WCAG AA Accessibility Audits',
      'Information Architecture Mapping',
    ],
    outputs: [
      'Multi-brand design token architectures',
      'Accessible UI libraries & component specs',
      'Distraction-free product workflows & prototypes',
    ],
  },
  {
    id: 'web-development-ai-workflows',
    numeral: '04',
    title: 'Web Development & AI Workflows',
    summary:
      'Front-end engineering combined with generative AI tooling to rapidly prototype, refine, and ship bespoke web experiences.',
    creativeLens:
      'Closing the gap between concept and production code—iterating directly in the browser with semantic markup, speed budgets, and human review.',
    aiTooling: [
      'Tailwind CSS v4.3 (@theme & @container)',
      'React & Full-Stack MERN',
      'Agentic AI Prototyping & QA',
      'Automated Accessibility & E2E Checks',
    ],
    outputs: [
      'Production-ready bespoke web applications',
      'Container-query responsive UI systems',
      'End-to-end verified digital products',
    ],
  },
];

const CAPABILITIES_STRIP = [
  {
    numeral: '01',
    title: 'AI-Assisted Ideation & Direction',
    description:
      'Bridging art, advertising, and generative AI tools to develop original concepts anchored in clear human intent.',
    focus: 'Art Direction · Storytelling · AI Exploration',
  },
  {
    numeral: '02',
    title: 'Product UI / UX & Design Systems',
    description:
      'Structuring calm, inevitable interfaces with interaction and motion restraint, semantic hierarchy, and WCAG AA clarity.',
    focus: 'Tokens · Architecture · Motion Restraint',
  },
  {
    numeral: '03',
    title: 'Bespoke Web Engineering',
    description:
      'Shipping fast, responsive front-end architecture in Tailwind CSS v4.3 paired with resilient modern web stacks.',
    focus: 'Tailwind CSS v4.3 · React · Fluid Grids',
  },
];

export default function CraftLedger() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeDiscipline =
    PRACTICE_DISCIPLINES[activeIndex] ?? PRACTICE_DISCIPLINES[0];

  return (
    <section
      id="craft"
      aria-labelledby="practice-heading"
      className="relative z-20 scroll-mt-[72px] border-b border-hairline bg-gallery pb-20 md:pb-28"
    >
      {/* Continuous central 1px vertical hairline axis receiving from Work above */}
      <div aria-hidden="true" className="relative h-16 md:h-20 w-full">
        <div className="absolute left-5 md:left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-ink/[0.08]" />
      </div>

      <div className="mx-auto max-w-[1280px] pl-9 pr-5 md:px-10 lg:px-12">
        {/* Roman Numeral Section Header matching I Philosophy, II Selected Work, and IV Start a Conversation */}
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4 border-b border-hairline pb-6">
          <div className="flex items-baseline gap-4">
            <span className="font-serif text-[2.25rem] md:text-[2.75rem] leading-none text-ink-muted tabular-nums">
              III
            </span>
            <div>
              <p className="text-[0.68rem] font-medium tracking-[0.2em] uppercase text-ink-muted">
                Methodology
              </p>
              <h2
                id="practice-heading"
                className="mt-1 font-serif text-display font-normal leading-[1.05] text-ink"
              >
                Creative Direction
              </h2>
            </div>
          </div>

          <span className="inline-flex items-center rounded-full border border-hairline bg-gallery px-3.5 py-1.5 text-[0.72rem] font-medium tracking-[0.02em] text-ink">
            Practice &amp; Crossover
          </span>
        </div>

        {/* 1. Centered Statement Band */}
        <div className="relative mx-auto max-w-[980px] pt-2 pb-14 md:pb-16 text-center">
          <p className="font-sans font-normal text-ink text-statement leading-[1.24] tracking-[-0.02em]">
            <span className="md:whitespace-nowrap">
              Lived fluency across{' '}
              <span className="font-serif italic font-normal">
                art, advertising, product design, and code
              </span>
              ,
            </span>
            <br className="hidden md:inline" />{' '}
            <span className="md:whitespace-nowrap">
              directing modern AI tools toward{' '}
              <span className="font-serif italic font-normal">
                clarity, craft, and human trust.
              </span>
            </span>
          </p>

          <div className="mt-9 flex justify-end">
            <DiagonalHatchMark />
          </div>
        </div>

        {/* 2. Interactive Practice Ledger (01–04, no chronological years, charts, or progress bars) */}
        <div className="border border-hairline bg-gallery">
          <div className="hidden md:grid md:grid-cols-12 border-b border-hairline bg-alabaster/60 px-7 py-3.5 text-[0.7rem] font-medium uppercase tracking-[0.08em] text-ink-muted">
            <span className="col-span-1">Index</span>
            <span className="col-span-4">Discipline</span>
            <span className="col-span-6">AI-Assisted Crossover</span>
            <span className="col-span-1 text-right">View</span>
          </div>

          <div
            className="divide-y divide-hairline"
            role="list"
            aria-label="Practice and crossover disciplines"
          >
            {PRACTICE_DISCIPLINES.map((discipline, index) => {
              const isActive = index === activeIndex;
              return (
                <div
                  key={discipline.id}
                  role="listitem"
                  onMouseEnter={() => setActiveIndex(index)}
                  className={`transition-colors duration-250 ease-editorial ${
                    isActive
                      ? 'bg-alabaster'
                      : 'bg-gallery hover:bg-alabaster/70'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    onFocus={() => setActiveIndex(index)}
                    aria-expanded={isActive}
                    className="grid w-full grid-cols-1 md:grid-cols-12 items-baseline gap-2 md:gap-4 px-5 sm:px-7 py-5 md:py-6 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ochre"
                  >
                    <span
                      className={`md:col-span-1 font-sans text-xs font-medium tracking-[0.12em] tabular-nums transition-colors duration-200 ${
                        isActive ? 'text-ochre' : 'text-ink-muted'
                      }`}
                    >
                      {discipline.numeral}
                    </span>

                    <div className="md:col-span-4">
                      <h3 className="font-serif text-[1.45rem] md:text-[1.6rem] font-normal leading-tight text-ink">
                        {discipline.title}
                      </h3>
                    </div>

                    <div className="md:col-span-6">
                      <p className="text-sm leading-relaxed text-ink-muted">
                        {discipline.summary}
                      </p>
                    </div>

                    <div className="md:col-span-1 md:text-right flex items-center md:justify-end">
                      <span
                        aria-hidden="true"
                        className={`inline-block font-sans text-base leading-none transition-colors duration-200 ${
                          isActive ? 'text-ochre' : 'text-ink-muted'
                        }`}
                      >
                        {isActive ? '−' : '+'}
                      </span>
                    </div>
                  </button>

                  {isActive && (
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 border-t border-hairline/70 px-5 sm:px-7 pt-4 pb-7 transition-opacity duration-250 opacity-100 starting:opacity-0">
                      <div className="md:col-span-1 hidden md:block" aria-hidden="true" />

                      <div className="md:col-span-4 space-y-2">
                        <p className="text-[0.68rem] font-medium uppercase tracking-[0.08em] text-ink-muted">
                          Creative Lens
                        </p>
                        <p className="text-sm leading-[1.7] text-ink">
                          {discipline.creativeLens}
                        </p>
                      </div>

                      <div className="md:col-span-4 space-y-2.5">
                        <p className="text-[0.68rem] font-medium uppercase tracking-[0.08em] text-ink-muted">
                          AI &amp; Craft Tooling
                        </p>
                        <ul className="space-y-1.5 text-sm text-ink">
                          {discipline.aiTooling.map((tool) => (
                            <li key={tool} className="flex items-baseline gap-2.5">
                              <span
                                aria-hidden="true"
                                className="inline-block h-px w-2.5 bg-ochre shrink-0 -translate-y-1"
                              />
                              <span>{tool}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="md:col-span-3 space-y-2.5">
                        <p className="text-[0.68rem] font-medium uppercase tracking-[0.08em] text-ink-muted">
                          Representative Outputs
                        </p>
                        <ul className="space-y-1.5 text-sm text-ink-muted">
                          {discipline.outputs.map((output) => (
                            <li key={output}>{output}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline bg-alabaster/60 px-5 sm:px-7 py-3 text-xs text-ink-muted">
            <span>Hover, focus, or select any discipline to inspect crossover details.</span>
            <span className="tabular-nums font-medium text-ink">
              <span className="text-ochre mr-1.5">{activeDiscipline.numeral}</span>
              {activeDiscipline.title}
            </span>
          </div>
        </div>

        {/* 3. Capabilities Strip — 3 concise columns harmonized with Aperture Stage */}
        <div className="mt-16 md:mt-20">
          <p className="mb-5 text-[0.7rem] font-medium uppercase tracking-[0.08em] text-ink-muted">
            Capabilities
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 border-y border-hairline divide-y md:divide-y-0 md:divide-x divide-hairline">
            {CAPABILITIES_STRIP.map((cap, index) => (
              <div
                key={cap.numeral}
                className={`flex flex-col py-8 md:py-10 ${
                  index === 0
                    ? 'md:pr-8 lg:pr-10'
                    : index === 1
                      ? 'md:px-8 lg:px-10'
                      : 'md:pl-8 lg:pl-10'
                }`}
              >
                <span className="font-sans text-[0.7rem] font-medium tracking-[0.14em] text-ink-muted tabular-nums">
                  {cap.numeral}
                </span>
                <h3 className="mt-3 font-serif text-[1.45rem] lg:text-[1.6rem] font-normal leading-tight text-ink">
                  {cap.title}
                </h3>
                <p className="mt-3 mb-6 text-sm leading-[1.7] text-ink-muted">
                  {cap.description}
                </p>
                <p className="mt-auto border-t border-hairline/70 pt-3 text-xs text-ink">
                  {cap.focus}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
