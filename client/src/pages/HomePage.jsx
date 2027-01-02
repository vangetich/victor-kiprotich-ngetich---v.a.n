import { useEffect, useRef, useState } from 'react';
import { api } from '../services/api';
import ApertureStage from '../components/ApertureStage';
import CraftLedger from '../components/CraftLedger';
import SocialPictureLinks from '../components/SocialPictureLinks';
import ProjectScopeModal from '../components/ProjectScopeModal';
import { HumanThreadMark } from '../components/LivingSpine';
import { FALLBACK_PROJECTS } from '../data/fallbackProjects';
import portraitImg from '../assets/van-portrait.jpg';

const SCOPES = ['UI/UX Design', 'MERN Web App', 'Design Audit', 'Consultation'];

const GUIDING_PRINCIPLES = [
  {
    id: 'restraint',
    numeral: '01',
    title: 'Restraint as Signal',
    summary:
      'When every element shouts for attention, nothing earns trust. Removing visual noise lets the client’s substance hold the room.',
    practiceNote:
      'Every project begins with a subtraction audit: eliminating redundant badges, ornamental shadows, and competing calls to action until a single focal point anchors each screen.',
    artifact: 'Subtraction & hierarchy audit',
  },
  {
    id: 'grids',
    numeral: '02',
    title: 'Structural Grids Before Ornament',
    summary:
      'Enduring web interfaces behave like quiet architecture. Proportional spines, consistent gutters, and 1px hairlines age far better than decorative effects.',
    practiceNote:
      'Layouts are drafted on explicit mathematical baselines before surface styling begins, guaranteeing clean alignment across widescreen desktops, tablets, and narrow mobile viewports.',
    artifact: 'Baseline grid & spine ratio',
  },
  {
    id: 'typography',
    numeral: '03',
    title: 'Typography Carries the Architecture',
    summary:
      'Most perceived interface quality comes down to proportion, line measure, optical spacing, and the quiet tension between serif and sans.',
    practiceNote:
      'Classical editorial serifs anchor identity and chapter numerals while clean geometric sans-serifs govern dense controls, body prose, and tabular figures.',
    artifact: 'Paired optical scale & measure',
  },
  {
    id: 'longevity',
    numeral: '04',
    title: 'Longevity Over Trend',
    summary:
      'Several years on the web teaches what lasts. Accessible contrast, crisp semantic code, and honest utility outlive every passing visual fad.',
    practiceNote:
      'Every design token maps cleanly to native CSS variables and WCAG AA contrast pairs, ensuring engineering teams can maintain the system confidently for years.',
    artifact: 'Semantic token & AA parity',
  },
];

const FALLBACK_BIO = [
  'Victor Kiprotich Ngetich (V.A.N) unites art, advertising, product design, and full-stack web development within an AI-assisted design practice. Treating modern AI tools as creative instruments rather than shortcuts, he shapes original ideas into digital products built on calm clarity, durable structure, and human trust.',
  'That creative range rests on steady technical footing. Grounded in a BSc in Information Technology (double major in Network Administration, and Design), he continually hones his craft to produce well-thought-out systems—treating every layout as both refined composition and dependable engineering.',
  'Today, his craft sits at the intersection of restrained UI/UX design, responsive Tailwind CSS systems, full-stack MERN applications, and thoughtful AI-assisted web workflows.',
];

export default function HomePage() {
  const [profile, setProfile] = useState(null);
  const [projects, setProjects] = useState(FALLBACK_PROJECTS);
  const [isLiveApi, setIsLiveApi] = useState(false);
  const [loading, setLoading] = useState(true);
  const [activePrincipleId, setActivePrincipleId] = useState(null);
  const [inspectScopeId, setInspectScopeId] = useState(null);
  const messageRef = useRef(null);
  const [philosophyRevealed, setPhilosophyRevealed] = useState(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  });
  const philosophyRef = useRef(null);

  useEffect(() => {
    if (philosophyRevealed) return undefined;
    const node = philosophyRef.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setPhilosophyRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.14 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [philosophyRevealed]);

  const [copied, setCopied] = useState(false);
  const [copyToastVisible, setCopyToastVisible] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    scope: 'MERN Web App',
    budgetRange: '',
    message: '',
  });
  const [submitState, setSubmitState] = useState({ status: 'idle', text: '' });
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    let active = true;
    Promise.all([api.getProfile(), api.getProjects()])
      .then(([prof, projs]) => {
        if (!active) return;
        setProfile(prof);
        if (Array.isArray(projs) && projs.length > 0) {
          setProjects(projs);
          setIsLiveApi(true);
        }
      })
      .catch(() => {
        // Backend offline — curated fallback case studies & bio remain rendered
      })
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, []);

  const handleCopyEmail = async () => {
    const email = profile?.email || 'vangetich@gmail.com';
    let didCopy = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
        didCopy = true;
      }
    } catch {
      didCopy = false;
    }
    setCopied(didCopy);
    setCopyToastVisible(true);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopied(false);
      setCopyToastVisible(false);
    }, 3600);
  };

  const handleInquiry = async (e) => {
    e.preventDefault();
    setSubmitState({ status: 'sending', text: '' });
    try {
      const res = await api.sendInquiry(form);
      setSubmitState({ status: 'sent', text: res.message });
      setForm({ name: '', email: '', scope: 'MERN Web App', budgetRange: '', message: '' });
    } catch (err) {
      setSubmitState({ status: 'error', text: err.message });
    }
  };

  const bioParagraphs = profile?.bioParagraphs?.length ? profile.bioParagraphs : FALLBACK_BIO;
  const contactEmail = profile?.email || 'vangetich@gmail.com';

  return (
    <main className="relative">
      {/* 1. HERO — Full-viewport (min-h-[90svh]) 4-Quadrant Editorial Canvas */}
      <section
        id="top"
        aria-label="Introduction"
        className="mineral-plaster relative z-20 flex min-h-[90svh] flex-col border-b border-hairline overflow-hidden"
      >
        {/* Horizontal 1px crosshair bisecting the 4 quadrants (shifted slightly up on mobile to clear H1) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[36%] md:top-1/2 -translate-y-1/2 h-px bg-hairline"
        />
        {/* Delicate ochre crosshair registration mark at center intersection */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-5 md:left-1/2 top-[36%] md:top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
        >
          <span className="block w-4 h-px bg-ochre" />
          <span className="block absolute h-4 w-px bg-ochre" />
        </div>

        <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-1 flex-col pl-10 pr-6 md:px-10 lg:px-12">
          {/* Upper Half: Top-Left Pill Metadata Chips | Top-Right Coordinates */}
          <div className="grid flex-1 grid-cols-1 md:grid-cols-2 min-h-[38svh]">
            <div className="flex flex-col justify-start pt-10 sm:pt-12 md:pt-14 pb-8 md:pr-10 lg:pr-16">
              <div className="flex flex-wrap items-center gap-2.5 max-w-[460px]">
                {[
                  'Practice & Experience',
                  'UI / UX & Web Architecture',
                  profile?.availabilityStatus || 'Available for Select Projects',
                ].map((chip, idx) => (
                  <span
                    key={chip}
                    className="inline-flex items-center rounded-full border border-hairline bg-gallery px-3.5 py-1.5 text-[0.75rem] font-medium tracking-[0.01em] text-ink whitespace-nowrap"
                  >
                    {idx === 2 && (
                      <span
                        aria-hidden="true"
                        className="mr-1.5 h-1.5 w-1.5 rounded-full bg-ochre"
                      />
                    )}
                    {chip}
                  </span>
                ))}
              </div>
            </div>

            <div
              aria-hidden="true"
              className="hidden md:flex items-start justify-end pt-14 pl-10 lg:pl-16"
            >
              <span className="text-[0.75rem] tracking-[0.04em] text-ink-muted tabular-nums">
                01° 17′ S · 36° 49′ E · EAT
              </span>
            </div>
          </div>

          {/* Lower Half: Bottom-Left Statement + CTAs | Bottom-Right Editorial Serif Signature */}
          <div className="grid flex-1 grid-cols-1 md:grid-cols-2 min-h-[42svh] gap-12 md:gap-0">
            <div className="flex flex-col justify-end pt-8 pb-10 sm:pb-12 md:pb-16 md:pr-10 lg:pr-16">
              <h1 className="font-sans font-medium tracking-[-0.03em] text-ink text-hero-statement leading-[1.06]">
                <span className="block">Quiet craft.</span>
                <span className="block">Efficient systems.</span>
                <span className="block text-ink-muted">Smooth interfaces.</span>
              </h1>

              <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-6">
                <a
                  href="#work"
                  className="inline-flex h-12 items-center gap-2.5 bg-ink px-7 text-[0.875rem] font-medium tracking-[0.015em] text-alabaster transition-colors duration-200 hover:bg-[#2B2B29] whitespace-nowrap focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ochre"
                >
                  <span>Explore Work</span>
                  <span aria-hidden="true" className="text-ochre">↘</span>
                </a>
                <a
                  href="#craft"
                  className="inline-flex h-12 items-center text-[0.875rem] font-medium text-ink underline decoration-hairline-strong underline-offset-[6px] transition-colors duration-200 hover:decoration-ochre whitespace-nowrap focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ochre"
                >
                  Creative Methodology
                </a>
              </div>
            </div>

            <div className="flex flex-col justify-end md:items-end md:text-right pb-12 sm:pb-14 md:pb-16 md:pl-10 lg:pl-16">
              <p className="font-serif font-normal text-ink text-signature leading-[1.04] tracking-[-0.015em]">
                Victor Kiprotich
                <br className="hidden sm:inline" />{' '}
                Ngetich
              </p>
              <p className="mt-3 font-serif italic text-[1.125rem] sm:text-[1.25rem] text-ink-muted">
                V.A.N — Web Application Designer
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PHILOSOPHY & BIO — Continuous Vertical Spine + Supportive Hands SVG + Editorial Thesis & Portrait */}
      <section
        ref={philosophyRef}
        id="bio"
        data-revealed={philosophyRevealed ? 'true' : 'false'}
        className="relative z-20 scroll-mt-[72px] border-b border-hairline bg-alabaster"
      >
        <div className="mx-auto max-w-[1280px] pl-9 pr-5 md:px-10 lg:px-12 pb-20 md:pb-28">
          <div className="flex flex-col items-center pt-0 pb-10 md:pb-14">
            <div className="relative z-30 flex w-full justify-center bg-alabaster">
              <HumanThreadMark />
            </div>
            <p className="van-fade-reveal mt-1 text-[0.75rem] tracking-[0.04em] text-ink-muted text-center">
              Figure 01 — Balance, Clarity &amp; Human Trust
            </p>
          </div>

          <blockquote
            className="van-fade-reveal mx-auto mb-14 md:mb-16 max-w-[32ch] text-center font-serif italic text-quote leading-[1.28] text-ink"
            style={{ textWrap: 'balance' }}
          >
            “{profile?.philosophyHeading || 'Designing interfaces that feel inevitable rather than overly stylish.'}”
          </blockquote>

          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="van-fade-reveal space-y-6 lg:col-span-6 lg:pr-12">
              <div className="flex items-baseline gap-4">
                <span className="font-serif text-[2.25rem] md:text-[2.75rem] leading-none text-ink-muted tabular-nums">
                  I
                </span>
                <h2 className="font-serif text-display font-normal leading-[1.05] text-ink">
                  Philosophy
                </h2>
              </div>

              <div className="space-y-4 max-w-[50ch] text-[0.9375rem] leading-[1.74] text-ink-muted">
                {bioParagraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              <div className="mt-8 grid grid-cols-3 gap-5 border-t border-hairline pt-6 max-w-[50ch]">
                <div>
                  <p className="font-serif text-xl text-ink">Clarity</p>
                  <p className="mt-1 text-xs text-ink-muted">Legible order</p>
                </div>
                <div>
                  <p className="font-serif text-xl text-ink">Speed</p>
                  <p className="mt-1 text-xs text-ink-muted">Lean craft</p>
                </div>
                <div>
                  <p className="font-serif text-xl text-ink">Trust</p>
                  <p className="mt-1 text-xs text-ink-muted">Human calm</p>
                </div>
              </div>
            </div>

            <div className="van-fade-reveal lg:col-span-6 lg:pl-12">
              <figure className="mx-auto max-w-[380px] lg:mx-0">
                <div className="overflow-hidden border border-hairline bg-mineral">
                  <img
                    src={portraitImg}
                    alt="Victor Kiprotich Ngetich (V.A.N)"
                    className="aspect-[4/5] w-full object-cover object-top"
                  />
                </div>
                <figcaption className="mt-4 grid grid-cols-2 gap-4 border-t border-hairline pt-4 text-xs">
                  <div>
                    <span className="block text-[0.68rem] tracking-[0.08em] uppercase text-ink-muted">
                      Base
                    </span>
                    <span className="mt-0.5 block text-ink">
                      {profile?.location || 'Nairobi, Kenya (EAT)'}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[0.68rem] tracking-[0.08em] uppercase text-ink-muted">
                      Foundation
                    </span>
                    <span className="mt-0.5 block text-ink">
                      {profile?.education || 'BSc IT, Edith Cowan University'}
                    </span>
                  </div>
                </figcaption>
              </figure>
            </div>
          </div>

          {/* Four Guiding Principles — hover / focus / tap to expand as needed */}
          <div
            className="van-fade-reveal mt-16 md:mt-20 border-t border-hairline pt-10"
            onMouseLeave={() => setActivePrincipleId(null)}
          >
            <p className="mb-6 text-xs font-medium tracking-[0.04em] text-ink-muted">
              Four Guiding Principles — select to inspect practice notes
            </p>

            <div className="border border-hairline bg-gallery divide-y divide-hairline">
              {GUIDING_PRINCIPLES.map((principle) => {
                const isExpanded = activePrincipleId === principle.id;
                return (
                  <div
                    key={principle.id}
                    onMouseEnter={() => setActivePrincipleId(principle.id)}
                    className={`transition-colors duration-250 ease-editorial ${
                      isExpanded ? 'bg-alabaster' : 'bg-gallery hover:bg-alabaster/70'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setActivePrincipleId((prev) =>
                          prev === principle.id ? null : principle.id
                        )
                      }
                      onFocus={() => setActivePrincipleId(principle.id)}
                      aria-expanded={isExpanded}
                      className="group flex w-full items-start justify-between gap-5 px-5 sm:px-7 py-5 md:py-6 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ochre"
                    >
                      <div className="flex items-baseline gap-4 min-w-0">
                        <span
                          className={`font-serif text-lg tabular-nums shrink-0 transition-colors duration-200 ${
                            isExpanded ? 'text-ochre' : 'text-ink-muted'
                          }`}
                        >
                          {principle.numeral}
                        </span>
                        <h3
                          className={`font-serif text-[1.45rem] md:text-[1.65rem] font-normal leading-tight transition-colors duration-200 ${
                            isExpanded
                              ? 'text-ink'
                              : 'text-ink-muted group-hover:text-ink'
                          }`}
                        >
                          {principle.title}
                        </h3>
                      </div>

                      <span
                        aria-hidden="true"
                        className={`mt-1.5 font-sans text-lg leading-none shrink-0 transition-colors duration-200 ${
                          isExpanded ? 'text-ochre' : 'text-ink-muted'
                        }`}
                      >
                        {isExpanded ? '−' : '+'}
                      </span>
                    </button>

                    {isExpanded && (
                      <div className="px-5 sm:px-7 pb-7 pt-1 pl-12 sm:pl-16 space-y-3 border-t border-hairline/70 transition-[opacity,transform] duration-250 ease-editorial opacity-100 translate-y-0 starting:opacity-0 starting:translate-y-1">
                        <p className="max-w-[68ch] text-[0.9375rem] leading-[1.7] text-ink">
                          {principle.summary}
                        </p>
                        <p className="max-w-[68ch] text-sm leading-[1.7] text-ink-muted">
                          {principle.practiceNote}
                        </p>
                        <div className="pt-2 flex items-center gap-3 text-xs text-ink-muted">
                          <span aria-hidden="true" className="inline-block h-px w-6 bg-ochre" />
                          <span>In practice · {principle.artifact}</span>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. APERTURE STAGE — Interactive Project Showcase */}
      <section
        id="work"
        className="relative z-20 scroll-mt-[72px] bg-alabaster py-20 md:py-28 border-b border-hairline"
      >
        <ApertureStage projects={projects} loading={loading} isLiveApi={isLiveApi} />
      </section>

      {/* 4. 17-YEAR CRAFT LEDGER */}
      <CraftLedger eras={profile?.craftEras || []} />

      {/* 5. CONTACT ANCHOR — Living Spine terminates at crosshair intersection above heading */}
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="relative z-[31] scroll-mt-[72px] border-t border-hairline bg-alabaster pb-6"
      >
        {/* Spine continuation terminating cleanly at crosshair */}
        <div aria-hidden="true" className="pointer-events-none relative h-[68px] w-full">
          <div className="absolute left-5 md:left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-ink/[0.08]" />
          <div className="absolute left-5 md:left-1/2 bottom-0 -translate-x-1/2 translate-y-1/2 flex items-center justify-center">
            <span className="block h-px w-8 bg-hairline-strong" />
            <span className="block absolute h-8 w-px bg-hairline-strong" />
            <span className="block absolute h-2 w-2 rounded-full border border-ochre bg-alabaster" />
          </div>
        </div>

        <div className="mx-auto max-w-[1280px] pl-9 pr-5 md:px-10 lg:px-12 pt-10 md:pt-12">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 items-start">
            <div className="space-y-6 lg:col-span-5 lg:pr-8">
              <div className="flex items-baseline gap-4">
                <span className="font-serif text-[2.15rem] md:text-[2.65rem] leading-none text-ink-muted tabular-nums">
                  IV
                </span>
                <h2
                  id="contact-heading"
                  className="font-serif font-normal text-display leading-[1.04] text-ink"
                >
                  Start a Conversation
                </h2>
              </div>

              <p className="text-[0.9375rem] leading-[1.72] text-ink-muted max-w-[44ch]">
                Whether you need a complete MERN web application, a Tailwind CSS v4.3 design system,
                or a calm, grounded UX direction, share a brief note below.
              </p>

              <div className="border-t border-hairline pt-7 space-y-6">
                <div>
                  <p className="text-[0.7rem] font-medium uppercase tracking-[0.08em] text-ink-muted mb-2.5">
                    Direct Email
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:${contactEmail}`}
                      className="font-serif text-[clamp(1.4rem,2.1vw,1.85rem)] leading-tight text-ink underline decoration-ochre underline-offset-[6px] transition-opacity hover:opacity-75 focus-visible:ring-1 focus-visible:ring-ochre focus-visible:outline-none"
                    >
                      {contactEmail}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy direct email address"
                      className="inline-flex h-9 items-center border border-hairline bg-gallery px-3.5 text-xs font-medium text-ink transition-colors hover:bg-ink hover:text-alabaster cursor-pointer focus-visible:ring-1 focus-visible:ring-ochre focus-visible:outline-none"
                    >
                      {copied ? 'Copied' : 'Copy'}
                    </button>
                  </div>

                  <div role="status" aria-live="polite" className="mt-3 min-h-[26px]">
                    {copyToastVisible && (
                      <span
                        data-testid="copy-email-toast"
                        className="inline-flex items-center gap-2 border border-hairline bg-gallery px-3 py-1 text-xs font-medium text-ink transition-[opacity,transform] duration-250 ease-editorial opacity-100 translate-y-0 starting:opacity-0 starting:translate-y-1"
                      >
                        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-ochre" />
                        <span>
                          {copied
                            ? 'Email copied to clipboard'
                            : `Email ready: ${contactEmail}`}
                        </span>
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-hairline pt-6 text-xs">
                  <div>
                    <p className="text-[0.68rem] uppercase tracking-[0.08em] text-ink-muted mb-1">
                      Location &amp; Timezone
                    </p>
                    <p className="text-sm font-medium text-ink">
                      {profile?.location || 'Nairobi, Kenya · EAT (UTC+3)'}
                    </p>
                  </div>
                  <div>
                    <p className="text-[0.68rem] uppercase tracking-[0.08em] text-ink-muted mb-1">
                      Availability
                    </p>
                    <p className="inline-flex items-center gap-2 text-sm font-medium text-ink">
                      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-ochre shrink-0" />
                      <span>{profile?.availabilityStatus || 'Available for Select Projects'}</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <form
              onSubmit={handleInquiry}
              className="space-y-6 border border-hairline bg-gallery p-7 sm:p-10 lg:col-span-7"
            >
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="block text-[0.7rem] tracking-[0.08em] uppercase text-ink-muted">
                    Name *
                  </label>
                  <input
                    id="name"
                    required
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="mt-2 w-full border-b border-hairline-strong bg-transparent py-2 text-sm text-ink placeholder:text-ink-muted/60 focus:border-ochre focus-visible:ring-1 focus-visible:ring-ochre focus-visible:outline-none"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-[0.7rem] tracking-[0.08em] uppercase text-ink-muted">
                    Email *
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="mt-2 w-full border-b border-hairline-strong bg-transparent py-2 text-sm text-ink placeholder:text-ink-muted/60 focus:border-ochre focus-visible:ring-1 focus-visible:ring-ochre focus-visible:outline-none"
                    placeholder="you@domain.com"
                  />
                </div>
              </div>

              <fieldset>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <legend className="text-[0.7rem] tracking-[0.08em] uppercase text-ink-muted">
                    Project Scope
                  </legend>
                  <button
                    type="button"
                    onClick={() => setInspectScopeId(form.scope)}
                    className="inline-flex items-center gap-1 text-[0.7rem] text-ink-muted underline decoration-hairline-strong underline-offset-4 transition-colors hover:text-ink hover:decoration-ochre cursor-pointer focus-visible:ring-1 focus-visible:ring-ochre focus-visible:outline-none"
                  >
                    <span>Role summary: {form.scope}</span>
                    <span aria-hidden="true" className="text-ochre">↗</span>
                  </button>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {SCOPES.map((scope) => {
                    const isSelected = form.scope === scope;
                    return (
                      <button
                        key={scope}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setForm({ ...form, scope })}
                        className={`rounded-full border px-4 py-1.5 text-xs transition-colors cursor-pointer focus-visible:ring-1 focus-visible:ring-ochre focus-visible:outline-none ${
                          isSelected
                            ? 'border-ochre bg-ochre text-ink font-medium'
                            : 'border-hairline bg-alabaster text-ink-muted hover:border-ink hover:text-ink'
                        }`}
                      >
                        {scope}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <div>
                <label htmlFor="message" className="block text-[0.7rem] tracking-[0.08em] uppercase text-ink-muted">
                  Brief Message *
                </label>
                <textarea
                  ref={messageRef}
                  id="message"
                  rows={4}
                  required
                  minLength={10}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="mt-2 w-full resize-none border-b border-hairline-strong bg-transparent py-2 text-sm leading-relaxed text-ink placeholder:text-ink-muted/60 focus:border-ochre focus-visible:ring-1 focus-visible:ring-ochre focus-visible:outline-none"
                  placeholder="Goals, timeline, and what matters most for the product..."
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  disabled={submitState.status === 'sending'}
                  className="inline-flex h-12 items-center gap-2.5 bg-ink px-7 text-xs font-medium tracking-[0.03em] text-alabaster transition-colors hover:bg-[#2B2B29] disabled:opacity-50 cursor-pointer focus-visible:ring-1 focus-visible:ring-ochre focus-visible:outline-none"
                >
                  <span>{submitState.status === 'sending' ? 'Sending...' : 'Send Inquiry'}</span>
                  <span aria-hidden="true" className="text-ochre">↗</span>
                </button>

                {submitState.text && (
                  <p
                    role={submitState.status === 'error' ? 'alert' : 'status'}
                    className={`text-xs ${
                      submitState.status === 'error' ? 'text-[#8A3B12]' : 'text-ink'
                    }`}
                  >
                    {submitState.text}
                  </p>
                )}
              </div>
            </form>
          </div>

          <SocialPictureLinks />
        </div>
      </section>

      {inspectScopeId && (
        <ProjectScopeModal
          activeScopeId={inspectScopeId}
          onSelectScope={setInspectScopeId}
          onClose={() => setInspectScopeId(null)}
          onUseForInquiry={(id) => {
            setForm((prev) => ({ ...prev, scope: id }));
            setInspectScopeId(null);
            window.setTimeout(() => messageRef.current?.focus(), 40);
          }}
        />
      )}
    </main>
  );
}
