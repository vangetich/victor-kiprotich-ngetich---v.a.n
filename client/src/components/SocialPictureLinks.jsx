import linkedinImg from '../assets/social-linkedin.jpg';
import instagramImg from '../assets/social-instagram.jpg';
import xImg from '../assets/social-x.jpg';

function LinkedInIcon({ className = 'h-3.5 w-3.5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function InstagramIcon({ className = 'h-3.5 w-3.5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function XIcon({ className = 'h-3.5 w-3.5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export const SOCIAL_LINKS = [
  {
    id: 'linkedin',
    index: '01',
    platform: 'LinkedIn',
    handle: 'victor-ngetich',
    descriptor: 'Practice, architecture & career notes',
    href: 'https://www.linkedin.com/in/victor-ngetich-98986a3a3?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    image: linkedinImg,
    alt: 'Minimalist studio desk with gridded sketchbook and muted brass drafting pen in warm sunlight — link to Victor Ngetich on LinkedIn',
    Icon: LinkedInIcon,
  },
  {
    id: 'instagram',
    index: '02',
    platform: 'Instagram',
    handle: '@v_a_ngetich',
    descriptor: 'Visual craft, light studies & art direction',
    href: 'https://www.instagram.com/v_a_ngetich?cnvx=N3F4bmx1MXphc3Z1',
    image: instagramImg,
    alt: 'Matte-black camera lens beside a raw ceramic vessel and dried botanical stem in dappled light — link to Victor Ngetich on Instagram',
    Icon: InstagramIcon,
  },
  {
    id: 'x',
    index: '03',
    platform: 'X',
    handle: '@vangetich',
    descriptor: 'Short reflections, systems & AI experiments',
    href: 'https://x.com/vangetich',
    image: xImg,
    alt: 'Heavy cotton blank index cards, matte-black fountain pen, and ochre-edged bookmark in daylight — link to Victor Ngetich on X',
    Icon: XIcon,
  },
];

export default function SocialPictureLinks() {
  return (
    <div className="mt-10 border-t border-hairline pt-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <span className="shrink-0 text-[0.68rem] font-medium uppercase tracking-[0.12em] text-ink-muted">
          Connect Elsewhere
        </span>

        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          {SOCIAL_LINKS.map(({ id, platform, handle, href, image, alt }) => (
            <a
              key={id}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open Victor Kiprotich Ngetich on ${platform} (${handle}) in a new tab`}
              className="group inline-flex items-center gap-3 border border-hairline bg-gallery p-1 pr-3 transition-colors duration-250 ease-editorial hover:border-ink focus-visible:ring-1 focus-visible:ring-ochre focus-visible:outline-none"
            >
              <span className="h-9 w-9 shrink-0 overflow-hidden border border-hairline bg-mineral">
                <img
                  src={image}
                  alt={alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 ease-editorial group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="text-xs font-medium text-ink">{platform}</span>
                <span className="text-[0.68rem] text-ink-muted">{handle}</span>
              </span>
              <span
                aria-hidden="true"
                className="ml-1 text-[0.72rem] text-ochre transition-transform duration-250 ease-editorial group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
              >
                ↗
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

export function SocialIconLinks() {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
      {SOCIAL_LINKS.map(({ id, platform, href, Icon }) => (
        <a
          key={id}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Victor Kiprotich Ngetich on ${platform}`}
          className="inline-flex items-center gap-1.5 text-xs text-alabaster/75 transition-colors hover:text-ochre focus-visible:ring-1 focus-visible:ring-ochre focus-visible:outline-none"
        >
          <Icon className="h-3.5 w-3.5" />
          <span>{platform}</span>
        </a>
      ))}
    </div>
  );
}
