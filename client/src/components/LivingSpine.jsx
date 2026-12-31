import humanTrustHandsImg from '../assets/human-trust-hands.jpg';

/**
 * Full-viewport structural crosshair / grid overlay (pointer-events-none).
 * 1px vertical center spine on desktop, offset to left margin on mobile.
 */
export function LivingSpineOverlay() {
  return (
    <div
      aria-hidden="true"
      data-testid="grid-overlay"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      {/* Primary vertical spine: offset left margin on mobile, exact center on desktop */}
      <div className="absolute inset-y-0 left-5 md:left-1/2 md:-translate-x-1/2 w-px bg-ink/[0.08]" />

      {/* Quiet outer structural margin guides on wide desktop viewports */}
      <div className="hidden xl:block absolute inset-y-0 left-[max(2rem,calc(50%-640px))] w-px bg-ink/[0.06]" />
      <div className="hidden xl:block absolute inset-y-0 right-[max(2rem,calc(50%-640px))] w-px bg-ink/[0.06]" />

      {/* Subtle crosshair registration ticks directly along the 72px header hairline */}
      <div className="absolute top-[72px] left-5 md:left-1/2 md:-translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
        <span className="block w-3.5 h-px bg-ochre" />
      </div>
      <div className="hidden xl:block absolute top-[72px] left-[max(2rem,calc(50%-640px))] -translate-x-1/2 -translate-y-1/2">
        <span className="block w-2.5 h-px bg-ink/25" />
      </div>
      <div className="hidden xl:block absolute top-[72px] right-[max(2rem,calc(50%-640px))] translate-x-1/2 -translate-y-1/2">
        <span className="block w-2.5 h-px bg-ink/25" />
      </div>
    </div>
  );
}

/* Continuous vertical 1px spine meeting the uploaded continuous-line hands illustration */
export function HumanThreadMark({ className = '' }) {
  return (
    <div className={`relative flex flex-col items-center w-full max-w-[520px] ${className}`}>
      {/* Subtle 1px vertical spine lead-in (desktop only — aligns to centered axis) */}
      <span aria-hidden="true" className="hidden md:block h-10 w-px bg-ink/15" />

      {/* Uploaded continuous-line hands — mix-blend-multiply dissolves white background into alabaster */}
      <div className="relative w-full py-2">
        <img
          src={humanTrustHandsImg}
          alt="Continuous single-line drawing of two supportive hands connected by a single thread"
          className="van-fade-reveal block w-full h-auto mix-blend-multiply select-none"
          draggable={false}
        />
        {/* Quiet ochre equilibrium dot hovering cleanly on the central connecting line */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-ochre bg-alabaster"
        />
      </div>

      {/* Subtle 1px vertical spine continuation (desktop only) */}
      <span aria-hidden="true" className="hidden md:block h-8 w-px bg-ink/15" />
    </div>
  );
}

export function DiagonalHatchMark({ className = '' }) {
  return (
    <svg
      width="56"
      height="28"
      viewBox="0 0 56 28"
      fill="none"
      aria-hidden="true"
      className={`h-7 w-14 shrink-0 ${className}`}
    >
      <line x1="4" y1="26" x2="18" y2="2" stroke="#161615" strokeWidth="1.25" strokeLinecap="round" />
      <line x1="14" y1="26" x2="28" y2="2" stroke="#161615" strokeWidth="1.25" strokeLinecap="round" />
      <line x1="24" y1="26" x2="38" y2="2" stroke="#161615" strokeWidth="1.25" strokeLinecap="round" />
      <line x1="34" y1="26" x2="48" y2="2" stroke="#161615" strokeWidth="1.25" strokeLinecap="round" />
      <line x1="44" y1="26" x2="54" y2="9" stroke="#161615" strokeWidth="1.25" strokeLinecap="round" />
    </svg>
  );
}
