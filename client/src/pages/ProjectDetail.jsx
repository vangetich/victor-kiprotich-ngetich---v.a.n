import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../services/api';
import StaggeredGallery from '../components/StaggeredGallery';

export default function ProjectDetail() {
  const { slug } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setLoading(true);
    setError('');
    api
      .getProjectBySlug(slug)
      .then(setData)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="mx-auto max-w-6xl px-6 py-24 sm:px-10">
        <div className="h-10 w-56 animate-pulse bg-mineral" />
        <div className="mt-8 h-96 w-full animate-pulse rounded-xl bg-mineral" />
      </div>
    );
  }

  if (error || !data?.project) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-32 text-center">
        <p className="font-serif text-3xl text-ink">Project not found.</p>
        <Link to="/" className="mt-6 inline-block border border-ink px-5 py-2.5 text-xs">
          Return Home
        </Link>
      </div>
    );
  }

  const { project, adjacent } = data;

  return (
    <article className="relative z-20 bg-gallery">
      <header className="border-b border-hairline bg-alabaster pt-14 pb-12">
        <div className="mx-auto max-w-6xl px-6 sm:px-10">
          <Link
            to="/#work"
            className="text-xs tracking-wide text-ink-muted transition-colors hover:text-ink"
          >
            ← Back to Aperture Stage
          </Link>

          <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="inline-block border border-hairline bg-gallery px-3 py-1 text-[11px] tracking-[0.18em] uppercase text-plum">
                {project.category} · {project.year}
              </span>
              <h1 className="mt-4 font-serif text-4xl font-normal text-ink sm:text-5xl">
                {project.title}
              </h1>
            </div>

            <div className="flex flex-wrap gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="border border-ink bg-ink px-5 py-2.5 text-xs text-gallery hover:bg-transparent hover:text-ink"
                >
                  Live Site ↗
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="border border-hairline bg-gallery px-5 py-2.5 text-xs text-ink hover:border-ink"
                >
                  Source Code ↗
                </a>
              )}
            </div>
          </div>

          <p className="mt-6 max-w-3xl text-base leading-relaxed text-ink-muted">
            {project.summary}
          </p>
        </div>
      </header>

      <section className="border-b border-hairline bg-gallery">
        <div className="mx-auto grid max-w-6xl grid-cols-1 divide-y divide-hairline px-6 sm:grid-cols-2 sm:px-10 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
          {[
            { label: 'Role', value: project.role },
            { label: 'Timeline', value: project.timeline },
            { label: 'Stack', value: project.techStack.join(' · ') },
            { label: 'Core Outcome', value: project.coreOutcome },
          ].map((spec) => (
            <div key={spec.label} className="py-6 lg:px-6 lg:first:pl-0 lg:last:pr-0">
              <p className="text-[10px] font-medium tracking-[0.2em] uppercase text-ink-muted">
                {spec.label}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-ink">{spec.value}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pt-14 sm:px-10">
        <div className="overflow-hidden rounded-xl border border-hairline">
          <img
            src={project.heroImage}
            alt={project.title}
            className="max-h-[540px] w-full object-cover"
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 sm:px-10">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-6">
            {[
              { num: '01', heading: 'The Challenge', body: project.challenge },
              { num: '02', heading: 'Design & UX Approach', body: project.uxApproach },
              { num: '03', heading: 'Technical Architecture', body: project.architecture },
              { num: '04', heading: 'Measurable Impact', body: project.impact },
            ].map((block) => (
              <div key={block.num} className="border-t border-hairline pt-6">
                <span className="font-mono text-[11px] text-ochre-dark">{block.num}</span>
                <h2 className="mt-1 font-serif text-2xl text-ink">{block.heading}</h2>
                <p className="mt-3 text-sm leading-7 text-ink-muted">{block.body}</p>
              </div>
            ))}
          </div>

          <div className="space-y-10 lg:col-span-6">
            <StaggeredGallery images={project.galleryImages} title={project.title} />

            {project.metrics?.length > 0 && (
              <div className="grid grid-cols-3 divide-x divide-hairline border border-hairline bg-alabaster">
                {project.metrics.map((m) => (
                  <div key={m.label} className="p-4 text-center">
                    <p className="font-serif text-xl text-ink">{m.value}</p>
                    <p className="mt-1 text-[10px] tracking-widest uppercase text-ink-muted">
                      {m.label}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {adjacent && (
        <nav className="border-t border-hairline bg-alabaster">
          <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-hairline px-6 sm:px-10">
            <Link to={`/projects/${adjacent.prev.slug}`} className="group py-10 pr-6">
              <span className="text-[11px] tracking-widest uppercase text-ink-muted">
                ← Previous
              </span>
              <p className="mt-2 font-serif text-xl text-ink transition-colors group-hover:text-ochre-dark sm:text-2xl">
                {adjacent.prev.title}
              </p>
            </Link>
            <Link to={`/projects/${adjacent.next.slug}`} className="group py-10 pl-6 text-right">
              <span className="text-[11px] tracking-widest uppercase text-ink-muted">Next →</span>
              <p className="mt-2 font-serif text-xl text-ink transition-colors group-hover:text-ochre-dark sm:text-2xl">
                {adjacent.next.title}
              </p>
            </Link>
          </div>
        </nav>
      )}
    </article>
  );
}
