import { useState } from 'react';
import { DiagonalHatchMark } from './LivingSpine';

const PRACTICE_STAGES = [
  {
    id: 'art-visual-craft',
    numeral: '01',
    stageLabel: 'Stage One · Seeing & Proportion',
    title: 'Art & Visual Craft',
    summary:
      'Aesthetic judgment, composition, and visual taste that art-direct AI outputs with discernment rather than generic defaults.',
    development:
      'Every durable interface begins with a trained eye. Early studio practice in composition, negative space, light, and classical proportion established the visual standards that govern every layout decision today.',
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
    stageLabel: 'Stage Two · Intent & Persuasion',
    title: 'Advertising & Concept',
    summary:
      'Creative ideation, positioning, and persuasive storytelling that anchor AI exploration in clear human intent.',
    development:
      'Moving from pure form to communication sharpened how ideas persuade. Framing audience truth, clear positioning, and narrative tension transformed visual craft into purposeful messaging.',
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
    stageLabel: 'Stage Three · Structure & Scalability',
    title: 'Product Design & Systems',
    summary:
      'User-centered architecture, hierarchy, and cohesive design languages that make interfaces feel inevitable.',
    development:
      'Scaling ideas into multi-screen products demanded structural rigor. Information architecture, semantic tokens, and accessible component libraries brought calm repeatability to complex user workflows.',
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
    stageLabel: 'Stage Four · Engineering & Directed AI',
    title: 'Web Development & AI Workflows',
    summary:
      'Front-end engineering combined with generative AI tooling to rapidly prototype, refine, and ship bespoke web experiences.',
    development:
      'Full-stack engineering closes the loop between concept and live browser. Pairing semantic code, performance budgets, and AI-assisted workflows lets original ideas ship swiftly without sacrificing human craft.',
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
  const [activeId, setActiveId] = useState(PRACTICE_STAGES[0].id);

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
        {/* Roman Numeral Section Header */}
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
                Practice &amp; Experience
              </h2>
            </div>
          </div>

          <span className="inline-flex items-center rounded-full border border-hairline bg-gallery px-3.5 py-1.5 text-[0.72rem] font-medium tracking-[0.02em] text-ink">
            Knowledge stages
          </span>
        </div>

        {/* 1. Centered Statement Band */}
        <div className="relative mx-auto max-w-[980px] pt-2 pb-16 md:pb-20 text-center">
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

        {/* 2. Chronological Stage Timeline (01–04, no years — hairline & ochre connecting axis) */}
        <div
          className="relative"
          role="list"
          aria-label="Practice and experience stages"
        >
          {/* Central vertical hairline spine on desktop (mobile reuses global left-5 spine to avoid double rails) */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden md:block absolute top-0 bottom-0 left-1/2 w-px -translate-x-1/2 bg-hairline-strong"
          />

          {/* Subtle ochre vertical progress line leading through Stage 01–04 */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 -left-[16px] md:left-1/2 w-px md:-translate-x-1/2 bg-ochre transition-all duration-700 ease-editorial"
            style={{
              height: `${
                ((PRACTICE_STAGES.findIndex((s) => s.id === activeId) + 1) /
                  PRACTICE_STAGES.length) *
                100
              }%`,
            }}
          />

          <div className="space-y-10 md:space-y-14 py-2">
            {PRACTICE_STAGES.map((stage, index) => {
              const isActive = stage.id === activeId;
              const isRight = index % 2 === 1;

              return (
                <div
                  key={stage.id}
                  role="listitem"
                  className="relative grid grid-cols-1 md:grid-cols-2 items-start"
                >
                  {/* Milestone Node anchored directly on the vertical spine (global left-5 on mobile) */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-8 -left-[16px] md:left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex h-4 w-4 items-center justify-center rounded-full border transition-colors duration-300 ${
                      isActive
                        ? 'border-ochre bg-ochre/20'
                        : 'border-hairline-strong bg-gallery'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${
                        isActive ? 'bg-ochre' : 'bg-ink/35'
                      }`}
                    />
                  </div>

                  {/* Horizontal Hairline / Ochre Connector Arm bridging spine → card */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-8 h-px transition-colors duration-300 -left-[8px] w-7 md:w-10 lg:w-14 ${
                      isRight
                        ? 'md:left-1/2 md:right-auto'
                        : 'md:left-auto md:right-1/2'
                    } ${isActive ? 'bg-ochre' : 'bg-hairline-strong'}`}
                  />

                  {/* Stage Card alternating left / right on desktop */}
                  <article
                    onMouseEnter={() => setActiveId(stage.id)}
                    className={`pl-5 md:pl-0 ${
                      isRight
                        ? 'md:col-start-2 md:pl-10 lg:pl-14'
                        : 'md:col-start-1 md:pr-10 lg:pr-14'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveId(stage.id)}
                      onFocus={() => setActiveId(stage.id)}
                      aria-expanded={isActive}
                      className={`w-full border p-6 sm:p-7 text-left transition-colors duration-300 ease-editorial cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ochre ${
                        isActive
                          ? 'border-ochre/65 bg-alabaster'
                          : 'border-hairline bg-gallery hover:border-hairline-strong hover:bg-alabaster/60'
                      }`}
                    >
                      {/* Classical editorial serif milestone numeral (01–04) + stage label */}
                      <div className="flex items-start justify-between gap-4 border-b border-hairline pb-4">
                        <div className="flex items-baseline gap-4">
                          <span
                            className={`font-serif text-[2.35rem] sm:text-[2.75rem] leading-none font-normal tabular-nums transition-colors duration-300 ${
                              isActive ? 'text-ochre' : 'text-ink-muted'
                            }`}
                          >
                            {stage.numeral}
                          </span>
                          <div>
                            <p className="font-serif italic text-sm text-ink-muted">
                              {stage.stageLabel}
                            </p>
                            <h3 className="mt-0.5 font-serif text-[1.5rem] sm:text-[1.7rem] font-normal leading-tight text-ink">
                              {stage.title}
                            </h3>
                          </div>
                        </div>

                        <span
                          aria-hidden="true"
                          className={`mt-1 font-sans text-base leading-none shrink-0 transition-colors ${
                            isActive ? 'text-ochre' : 'text-ink-muted'
                          }`}
                        >
                          {isActive ? '−' : '+'}
                        </span>
                      </div>

                      <p className="mt-4 text-sm leading-[1.72] text-ink">
                        {stage.summary}
                      </p>

                      {isActive && (
                        <div className="mt-5 space-y-5 border-t border-hairline pt-5 transition-opacity duration-300 opacity-100 starting:opacity-0">
                          <p className="text-sm leading-[1.74] text-ink-muted">
                            {stage.development}
                          </p>

                          <div className="space-y-2">
                            <p className="text-[0.68rem] font-medium uppercase tracking-[0.08em] text-ink-muted">
                              Creative Lens
                            </p>
                            <p className="text-sm leading-[1.7] text-ink">
                              {stage.creativeLens}
                            </p>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 border-t border-hairline/70 pt-4">
                            <div className="space-y-2">
                              <p className="text-[0.68rem] font-medium uppercase tracking-[0.08em] text-ink-muted">
                                AI &amp; Craft Tooling
                              </p>
                              <ul className="space-y-1.5 text-xs leading-relaxed text-ink">
                                {stage.aiTooling.map((tool) => (
                                  <li key={tool} className="flex items-baseline gap-2">
                                    <span
                                      aria-hidden="true"
                                      className="inline-block h-px w-2.5 bg-ochre shrink-0 -translate-y-0.5"
                                    />
                                    <span>{tool}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="space-y-2">
                              <p className="text-[0.68rem] font-medium uppercase tracking-[0.08em] text-ink-muted">
                                Representative Outputs
                              </p>
                              <ul className="space-y-1.5 text-xs leading-relaxed text-ink-muted">
                                {stage.outputs.map((output) => (
                                  <li key={output}>{output}</li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>
                      )}
                    </button>
                  </article>
                </div>
              );
            })}
          </div>

          {/* Spine terminator dot anchored above Capabilities */}
          <div
            aria-hidden="true"
            className="pointer-events-none relative mt-8 flex justify-start md:justify-center -ml-[20.5px] md:ml-0"
          >
            <span className="h-2.5 w-2.5 rounded-full border border-ochre bg-gallery" />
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
                <span className="font-serif text-base font-normal text-ink-muted tabular-nums">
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
