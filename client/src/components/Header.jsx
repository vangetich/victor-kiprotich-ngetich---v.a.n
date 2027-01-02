import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const NAV_ITEMS = [
  { label: 'Philosophy', href: '/#bio', id: 'bio' },
  { label: 'Work', href: '/#work', id: 'work' },
  { label: 'Practice', href: '/#craft', id: 'craft' },
];

const DRAWER_LINKS = [
  { numeral: 'I', label: 'Philosophy & Bio', note: 'Thesis, portrait & foundation', href: '/#bio' },
  { numeral: 'II', label: 'Selected Work', note: 'Aperture Stage & case studies', href: '/#work' },
  { numeral: 'III', label: 'Practice & Capabilities', note: 'Art, advertising, product & AI workflows', href: '/#craft' },
  { numeral: 'IV', label: 'Contact', note: 'Commissions & advisory', href: '/#contact' },
];

export function VanMonogram({ tone = 'dark' }) {
  const strokeColor = tone === 'dark' ? '#161615' : '#F8F7F4';
  const textColor = tone === 'dark' ? 'text-ink' : 'text-alabaster';

  return (
    <span className="inline-flex items-center gap-3.5 whitespace-nowrap shrink-0">
      <svg
        width="36"
        height="29"
        viewBox="0 0 30 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 -translate-y-[1.5px]"
      >
        {/* Minimalist diagonal structural V / A / N vector motif */}
        <line x1="2" y1="3" x2="10.5" y2="21" stroke={strokeColor} strokeWidth="1.4" strokeLinecap="square" />
        <line x1="10.5" y1="21" x2="19" y2="3" stroke={strokeColor} strokeWidth="1.4" strokeLinecap="square" />
        <line x1="19" y1="3" x2="27.5" y2="21" stroke={strokeColor} strokeWidth="1.4" strokeLinecap="square" />
        {/* Single diagonal ochre datum stroke echoing the architectural spine */}
        <line x1="6" y1="19" x2="24" y2="5" stroke="#C89D54" strokeWidth="1.1" strokeLinecap="square" />
      </svg>
      <span className={`font-serif text-[1.375rem] font-medium tracking-[0.14em] leading-none ${textColor}`}>
        V.A.N
      </span>
    </span>
  );
}

function MatrixNineDotsIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="currentColor"
      aria-hidden="true"
      className="transition-transform duration-200 ease-editorial group-hover:scale-105"
    >
      <circle cx="3" cy="3" r="1.4" />
      <circle cx="9" cy="3" r="1.4" />
      <circle cx="15" cy="3" r="1.4" />
      <circle cx="3" cy="9" r="1.4" />
      <circle cx="9" cy="9" r="1.4" />
      <circle cx="15" cy="9" r="1.4" />
      <circle cx="3" cy="15" r="1.4" />
      <circle cx="9" cy="15" r="1.4" />
      <circle cx="15" cy="15" r="1.4" />
    </svg>
  );
}

export default function Header() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeHash, setActiveHash] = useState('');
  const closeButtonRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    setDrawerOpen(false);
    setActiveHash(location.hash.replace('#', ''));
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (location.pathname !== '/') return undefined;
    const ids = ['work', 'bio', 'craft', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 260) {
          setActiveHash('');
          return;
        }
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveHash(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.3, 0.6] }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [location.pathname]);

  useEffect(() => {
    if (!drawerOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 60);
    const onKey = (e) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [drawerOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 h-[72px] w-full border-b border-hairline bg-alabaster/95 backdrop-blur-sm">
        <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between gap-6 pl-9 pr-5 md:px-10 lg:px-12">
          {/* Zone 1: Minimalist geometric diagonal-line V.A.N monogram */}
          <Link
            to="/"
            aria-label="Victor Kiprotich Ngetich — V.A.N home"
            className="inline-flex items-center py-2 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ochre"
          >
            <VanMonogram tone="dark" />
          </Link>

          {/* Zone 2 & 3 grouped cleanly right for editorial balance across center spine */}
          <div className="flex items-center gap-6 lg:gap-10 shrink-0">
            <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7 lg:gap-9">
              {NAV_ITEMS.map((item) => {
                const isActive = location.pathname === '/' && activeHash === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    className={`relative py-2 text-[0.8125rem] font-medium tracking-[0.02em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
                      isActive ? 'text-ink' : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 bottom-0.5 h-px transition-all duration-200 ${
                        isActive ? 'bg-ochre opacity-100 scale-x-100' : 'bg-ink opacity-0 scale-x-0'
                      }`}
                    />
                  </a>
                );
              })}
            </nav>

            <div className="flex items-center gap-3 sm:gap-4 shrink-0">
              <a
                href="/#contact"
                className="inline-flex h-10 items-center justify-center bg-ink px-5 text-[0.8125rem] font-medium tracking-[0.02em] text-alabaster whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#2B2B29] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ochre"
              >
                Contact
              </a>

              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={drawerOpen}
                aria-controls="van-navigation-drawer"
                className="group inline-flex h-11 w-11 items-center justify-center border border-transparent text-ink transition-colors duration-200 hover:border-hairline hover:bg-gallery cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ochre"
              >
                <MatrixNineDotsIcon />
              </button>
            </div>
          </div>
        </div>
      </header>

      {drawerOpen && (
        <div
          id="van-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation drawer"
          className="fixed inset-0 z-50 flex justify-end"
        >
          {/* Backdrop using Tailwind v4 starting: transition utility */}
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 bg-ink/55 backdrop-blur-[2px] transition-opacity duration-300 ease-editorial opacity-100 starting:opacity-0 cursor-pointer"
          />

          {/* Full-height slide-over panel using Tailwind v4 starting: transition utilities */}
          <aside className="relative z-10 flex h-full w-full max-w-[460px] flex-col justify-between border-l border-hairline bg-alabaster overflow-y-auto scrollbar-editorial transition-[transform,opacity] duration-350 ease-editorial translate-x-0 opacity-100 starting:translate-x-full starting:opacity-0">
            <div>
              <div className="flex h-[72px] shrink-0 items-center justify-between border-b border-hairline px-7 sm:px-9">
                <VanMonogram tone="dark" />
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-10 items-center border border-hairline bg-gallery px-3.5 text-xs font-medium tracking-[0.06em] uppercase text-ink transition-colors hover:bg-ink hover:text-alabaster cursor-pointer"
                >
                  Close
                </button>
              </div>

              <nav aria-label="Full navigation" className="px-7 sm:px-9 py-6">
                <p className="text-[0.72rem] font-medium tracking-[0.06em] uppercase text-ink-muted mb-3">
                  Index
                </p>
                <ul className="divide-y divide-hairline">
                  {DRAWER_LINKS.map((link) => (
                    <li key={link.numeral}>
                      <a
                        href={link.href}
                        onClick={() => setDrawerOpen(false)}
                        className="group flex items-baseline justify-between gap-4 py-5"
                      >
                        <div className="flex items-baseline gap-4">
                          <span className="font-serif text-base text-ink-muted tabular-nums w-6 shrink-0">
                            {link.numeral}
                          </span>
                          <div>
                            <span className="block font-serif text-[1.75rem] leading-tight text-ink transition-colors group-hover:text-ochre-dark">
                              {link.label}
                            </span>
                            <span className="mt-1 block text-xs text-ink-muted">
                              {link.note}
                            </span>
                          </div>
                        </div>
                        <span
                          aria-hidden="true"
                          className="h-px w-4 bg-hairline-strong transition-all duration-200 group-hover:w-7 group-hover:bg-ochre"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            <div className="border-t border-hairline px-7 sm:px-9 py-6 space-y-4 text-xs text-ink-muted">
              <p className="leading-relaxed">
                Victor Kiprotich Ngetich (V.A.N) — Multidisciplinary designer and full-stack developer bridging art, advertising, product design, and AI tools to build calm, durable digital products.
              </p>
              <div className="flex items-center justify-between gap-4 border-t border-hairline/70 pt-4">
                <span>Nairobi, Kenya (EAT) · Est. 2009</span>
                <Link
                  to="/admin"
                  onClick={() => setDrawerOpen(false)}
                  className="border border-hairline bg-gallery px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-ochre shrink-0"
                >
                  Owner CMS
                </Link>
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
