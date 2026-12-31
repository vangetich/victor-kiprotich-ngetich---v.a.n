import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import StaggeredGallery from './StaggeredGallery';

const LANE_DEFS = [
  { numeral: '01', label: 'Design Systems', matches: ['Design Systems'] },
  { numeral: '02', label: 'Product UI / UX', matches: ['Product UI/UX', 'Product UI / UX'] },
  { numeral: '03', label: 'Bespoke Web', matches: ['Bespoke Web', 'Full-Stack'] },
];

function ArchitecturalDetailModal({ project, onClose, isLiveApi }) {
  const closeRef = useRef(null);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 60);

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

  const gallery =
    project.galleryImages?.length === 3
      ? project.galleryImages
      : [project.heroImage, project.heroImage, project.heroImage];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10"
    >
      {/* Calm backdrop */}
      <button
        type="button"
        aria-label="Close case study detail"
        onClick={onClose}
        className="fixed inset-0 bg-ink/45 backdrop-blur-[2px] transition-opacity duration-300 opacity-100 starting:opacity-0 cursor-pointer"
      />

      {/* Gallery-white architectural modal — crisp 1px border, zero heavy drop shadows */}
      <div className="relative z-10 flex max-h-[90svh] w-full max-w-6xl flex-col overflow-hidden border border-hairline bg-gallery transition-[opacity,transform] duration-300 ease-editorial opacity-100 translate-y-0 starting:opacity-0 starting:translate-y-4">
        {/* Modal Header */}
        <div className="flex shrink-0 items-center justify-between gap-4 border-b border-hairline px-6 py-4 sm:px-8">
          <div className="flex items-center gap-3 text-xs text-ink-muted">
            <span className="font-serif text-base text-ink tabular-nums">
              {String(project.order || 1).padStart(2, '0')}
            </span>
            <span aria-hidden="true">/</span>
            <span className="uppercase tracking-[0.08em]">{project.category}</span>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <span className="hidden sm:inline tabular-nums">{project.year}</span>
          </div>

          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="inline-flex h-9 items-center border border-hairline bg-alabaster px-4 text-[0.72rem] font-medium uppercase tracking-[0.08em] text-ink transition-colors hover:bg-ink hover:text-alabaster cursor-pointer"
          >
            Close [Esc]
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto scrollbar-editorial p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Crisp Project Brief + Outcome Metrics */}
            <div className="space-y-6 lg:col-span-5">
              <div>
                <h2
                  id="case-study-modal-title"
                  className="font-serif text-3xl font-normal leading-tight text-ink sm:text-4xl"
                >
                  {project.title}
                </h2>
                <p className="mt-2 text-xs text-ink-muted">
                  {project.role} · {project.timeline}
                </p>
              </div>

              <p className="text-sm leading-7 text-ink">{project.summary}</p>

              <div className="space-y-4 border-t border-hairline pt-5 text-sm leading-relaxed text-ink-muted">
                <div>
                  <h3 className="text-[0.68rem] font-medium uppercase tracking-[0.08em] text-ink mb-1">
                    Challenge
                  </h3>
                  <p>{project.challenge}</p>
                </div>
                <div>
                  <h3 className="text-[0.68rem] font-medium uppercase tracking-[0.08em] text-ink mb-1">
                    Approach
                  </h3>
                  <p>{project.uxApproach}</p>
                </div>
                <div>
                  <h3 className="text-[0.68rem] font-medium uppercase tracking-[0.08em] text-ink mb-1">
                    Impact
                  </h3>
                  <p>{project.impact}</p>
                </div>
              </div>

              {project.metrics?.length > 0 && (
                <div className="grid grid-cols-3 divide-x divide-hairline border border-hairline bg-alabaster">
                  {project.metrics.slice(0, 3).map((m) => (
                    <div key={m.label} className="p-3.5 text-center">
                      <p className="font-serif text-lg leading-tight text-ink tabular-nums">
                        {m.value}
                      </p>
                      <p className="mt-1 text-[0.65rem] uppercase tracking-[0.06em] text-ink-muted">
                        {m.label}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {project.techStack?.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-hairline bg-alabaster px-2.5 py-1 text-[0.68rem] text-ink-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}

              {isLiveApi && (
                <div className="pt-2">
                  <Link
                    to={`/projects/${project.slug}`}
                    onClick={onClose}
                    className="inline-flex h-10 items-center gap-2 rounded-full bg-ochre px-5 text-xs font-semibold text-ink transition-colors hover:bg-[#D5AD66]"
                  >
                    <span>Open Full Monograph</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              )}
            </div>

            {/* Right: Staggered 3-Image Overlapping Architectural Composition (pure CSS Grid) */}
            <div className="lg:col-span-7">
              <StaggeredGallery images={gallery} title={project.title} />
              <p className="mt-4 border-t border-hairline pt-3 text-[0.72rem] text-ink-muted">
                Architectural Study — {project.coreOutcome}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ApertureStage({ projects = [], loading = false, isLiveApi = false }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [pageOffset, setPageOffset] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);

  const { columns, peekProject } = useMemo(() => {
    if (!projects.length) return { columns: [], peekProject: null };

    const rotated =
      projects.length > 3
        ? [...projects.slice(pageOffset % projects.length), ...projects.slice(0, pageOffset % projects.length)]
        : projects;

    const used = new Set();
    const mapped = LANE_DEFS.map((lane) => {
      const exact = rotated.find((p) => {
        const key = p._id || p.slug;
        return !used.has(key) && lane.matches.includes(p.category);
      });
      const fallback = rotated.find((p) => !used.has(p._id || p.slug));
      const project = exact || fallback || rotated[0];
      used.add(project._id || project.slug);
      return { ...lane, project };
    });

    const peek = rotated.find((p) => !used.has(p._id || p.slug)) || null;
    return { columns: mapped, peekProject: peek };
  }, [projects, pageOffset]);

  const cycleNext = () => {
    if (projects.length <= 3) return;
    setPageOffset((prev) => (prev + 1) % projects.length);
    setActiveIdx(0);
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="grid h-[480px] grid-cols-1 overflow-hidden rounded-2xl border border-hairline bg-mineral/60 md:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="animate-pulse border-b border-gallery/60 p-8 md:border-r md:border-b-0" />
          ))}
        </div>
      </div>
    );
  }

  if (!columns.length) {
    return null;
  }

  return (
    <div className="relative overflow-x-clip">
      <div className="mx-auto max-w-6xl pl-9 pr-5 md:px-10">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-hairline pb-6">
          <div className="flex items-baseline gap-4">
            <span className="font-serif text-[2.25rem] md:text-[2.75rem] leading-none text-ink-muted tabular-nums">
              II
            </span>
            <div>
              <p className="text-[0.68rem] font-medium tracking-[0.2em] uppercase text-ink-muted">
                The Aperture Stage
              </p>
              <h2 className="mt-1 font-serif text-display font-normal leading-[1.05] text-ink">
                Selected Work
              </h2>
            </div>
          </div>

          {projects.length > 3 && (
            <button
              type="button"
              onClick={cycleNext}
              className="inline-flex items-center gap-2 rounded-full border border-hairline bg-gallery px-4 py-2 text-xs font-medium text-ink transition-colors hover:border-ochre cursor-pointer"
            >
              <span>Next Triad</span>
              <span aria-hidden="true" className="text-ochre">→</span>
            </button>
          )}
        </div>

        {/* Centered rounded-2xl panoramic 3-column showcase with 1px translucent white hairlines */}
        <div className="flex flex-col overflow-hidden rounded-2xl border border-hairline bg-ink md:h-[520px] md:flex-row">
          {columns.map(({ numeral, label, project }, idx) => {
            const isActive = activeIdx === idx;
            return (
              <article
                key={`${numeral}-${project.slug}`}
                onMouseEnter={() => setActiveIdx(idx)}
                onFocus={() => setActiveIdx(idx)}
                onClick={() => {
                  if (isActive) {
                    setSelectedProject(project);
                  } else {
                    setActiveIdx(idx);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-expanded={isActive}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedProject(project);
                  }
                }}
                className={`@container group relative flex flex-col justify-between overflow-hidden border-b border-gallery/25 p-6 sm:p-7 transition-[flex-grow,min-height] duration-500 ease-out last:border-b-0 md:min-h-0 md:border-r md:border-b-0 md:last:border-r-0 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ochre ${
                  isActive
                    ? 'min-h-[340px] md:flex-[1.6]'
                    : 'min-h-[120px] md:flex-[0.85]'
                }`}
              >
                <img
                  src={project.heroImage}
                  alt={project.title}
                  loading="lazy"
                  className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out ${
                    isActive ? 'scale-[1.03]' : 'scale-100 grayscale-[20%]'
                  }`}
                />
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    isActive
                      ? 'bg-gradient-to-b from-ink/55 via-ink/25 to-ink/85'
                      : 'bg-gradient-to-b from-ink/65 via-ink/45 to-ink/85'
                  }`}
                />

                {/* Top-left minimal sans-serif label + numeral */}
                <div className="relative z-10 flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <span className="block text-[0.72rem] font-medium tracking-[0.14em] uppercase text-gallery/90">
                      {label}
                    </span>
                    <span className="mt-0.5 block text-[0.65rem] tracking-[0.08em] text-gallery/60 tabular-nums">
                      Column {numeral}
                    </span>
                  </div>
                  <span className="text-xs text-gallery/70 tabular-nums shrink-0">
                    {project.year}
                  </span>
                </div>

                {/* Bottom-left title, revealed metrics & muted ochre pill CTA */}
                <div className="relative z-10 mt-auto space-y-4">
                  <div>
                    <h3 className="font-serif text-2xl leading-tight font-normal text-gallery @md:text-3xl">
                      {project.title}
                    </h3>

                    {/* Compact quantitative highlight visible on collapsed panes */}
                    {!isActive && project.metrics?.[0] && (
                      <div className="mt-2.5 flex items-baseline gap-2 border-t border-gallery/20 pt-2">
                        <span className="font-serif text-base leading-none text-ochre tabular-nums">
                          {project.metrics[0].value}
                        </span>
                        <span className="truncate text-[0.65rem] uppercase tracking-[0.08em] text-gallery/70">
                          {project.metrics[0].label}
                        </span>
                      </div>
                    )}

                    <div
                      className={`overflow-hidden transition-all duration-500 ease-out ${
                        isActive
                          ? 'mt-2.5 max-h-56 opacity-100'
                          : 'mt-0 max-h-0 opacity-0'
                      }`}
                    >
                      <p className="max-w-md text-xs leading-relaxed text-gallery/85 @sm:text-sm">
                        {project.summary}
                      </p>

                      {project.metrics?.length > 0 && (
                        <div className="mt-3.5 grid grid-cols-3 divide-x divide-gallery/20 border border-gallery/25 bg-ink/55 backdrop-blur-[2px]">
                          {project.metrics.slice(0, 3).map((m) => (
                            <div key={m.label} className="px-2.5 py-2 @sm:px-3 @sm:py-2.5">
                              <span className="block font-serif text-sm @sm:text-base leading-tight text-gallery tabular-nums">
                                {m.value}
                              </span>
                              <span className="mt-0.5 block truncate text-[0.6rem] uppercase tracking-[0.07em] text-gallery/65">
                                {m.label}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Bottom-left muted ochre (#C89D54) pill button */}
                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedProject(project);
                      }}
                      className="inline-flex items-center gap-2 rounded-full bg-ochre px-4 py-2 text-xs font-semibold tracking-[0.015em] text-ink transition-colors duration-200 hover:bg-[#D5AD66] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gallery cursor-pointer whitespace-nowrap"
                    >
                      <span>View Case Study</span>
                      <span aria-hidden="true">→</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Hairline 3-column Quantitative Impact Grid below the panoramic stage */}
        <div
          aria-label="Case study impact metrics"
          className="mt-6 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-hairline border border-hairline bg-gallery"
        >
          {columns.map(({ numeral, label, project }, idx) => {
            const isActive = activeIdx === idx;
            return (
              <button
                key={`metrics-${numeral}-${project.slug}`}
                type="button"
                onMouseEnter={() => setActiveIdx(idx)}
                onFocus={() => setActiveIdx(idx)}
                onClick={() => setSelectedProject(project)}
                className={`group flex flex-col justify-between p-6 text-left transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ochre ${
                  isActive ? 'bg-alabaster' : 'bg-gallery hover:bg-alabaster/70'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[0.68rem] uppercase tracking-[0.08em] text-ink-muted">
                    <span>
                      <span className={`mr-1.5 tabular-nums ${isActive ? 'text-ochre font-semibold' : ''}`}>
                        {numeral}
                      </span>
                      {label}
                    </span>
                    <span className="tabular-nums">{project.year}</span>
                  </div>

                  <h3 className="mt-2 font-serif text-xl leading-snug font-normal text-ink">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                    {project.coreOutcome}
                  </p>
                </div>

                {project.metrics?.length > 0 && (
                  <dl className="mt-5 grid grid-cols-1 gap-3 border-t border-hairline pt-4 sm:grid-cols-3">
                    {project.metrics.slice(0, 3).map((m) => (
                      <div key={m.label} className="min-w-0">
                        <dd className="font-serif text-[length:var(--text-metric)] leading-snug text-ink tabular-nums">
                          {m.value}
                        </dd>
                        <dt className="mt-0.5 text-[0.62rem] uppercase tracking-[0.06em] text-ink-muted">
                          {m.label}
                        </dt>
                      </div>
                    ))}
                  </dl>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Subtle faded edge-preview card peeking 40px from right viewport boundary on wide screens */}
      {peekProject && (
        <button
          type="button"
          onClick={cycleNext}
          aria-label={`Reveal next project: ${peekProject.title}`}
          title={`Next: ${peekProject.title}`}
          className="pointer-events-auto absolute top-[128px] right-0 hidden h-[480px] w-10 overflow-hidden rounded-l-xl border-y border-l border-hairline bg-ink opacity-35 transition-opacity duration-300 hover:opacity-75 xl:block cursor-pointer"
        >
          <img
            src={peekProject.heroImage}
            alt=""
            className="h-full w-full object-cover grayscale"
          />
          <div className="absolute inset-0 bg-ink/30" />
        </button>
      )}

      {/* Staggered Architectural Detail Modal */}
      {selectedProject && (
        <ArchitecturalDetailModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          isLiveApi={isLiveApi}
        />
      )}
    </div>
  );
}
