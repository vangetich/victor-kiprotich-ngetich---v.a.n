import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import Header, { VanMonogram } from './components/Header';
import { LivingSpineOverlay } from './components/LivingSpine';
import { SocialIconLinks } from './components/SocialPictureLinks';
import HomePage from './pages/HomePage';
import ProjectDetail from './pages/ProjectDetail';
import AdminDashboard from './pages/AdminDashboard';

export default function App() {
  return (
    <BrowserRouter>
      <div className="relative min-h-screen bg-alabaster text-ink">
        <LivingSpineOverlay />
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects/:slug" element={<ProjectDetail />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
        <footer className="relative z-[31] border-t border-hairline-inverse bg-ink py-8 text-alabaster">
          <div className="mx-auto flex max-w-[1280px] flex-col gap-5 pl-9 pr-5 md:px-10 lg:px-12">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <VanMonogram tone="light" />
                <span className="text-xs text-alabaster/70">
                  © {new Date().getFullYear()} Victor Kiprotich Ngetich
                </span>
              </div>

              <nav
                aria-label="Footer navigation"
                className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-alabaster/75"
              >
                <a
                  href="/#bio"
                  className="hover:text-alabaster transition-colors focus-visible:ring-1 focus-visible:ring-ochre focus-visible:outline-none"
                >
                  Philosophy
                </a>
                <a
                  href="/#work"
                  className="hover:text-alabaster transition-colors focus-visible:ring-1 focus-visible:ring-ochre focus-visible:outline-none"
                >
                  Work
                </a>
                <a
                  href="/#craft"
                  className="hover:text-alabaster transition-colors focus-visible:ring-1 focus-visible:ring-ochre focus-visible:outline-none"
                >
                  Practice
                </a>
                <Link
                  to="/admin"
                  className="hover:text-alabaster transition-colors focus-visible:ring-1 focus-visible:ring-ochre focus-visible:outline-none"
                >
                  Owner CMS
                </Link>
                <button
                  type="button"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="text-alabaster hover:text-ochre transition-colors cursor-pointer focus-visible:ring-1 focus-visible:ring-ochre focus-visible:outline-none"
                >
                  Top ↑
                </button>
              </nav>
            </div>

            <div className="flex flex-col gap-3 border-t border-hairline-inverse pt-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-[72ch] text-xs leading-relaxed text-alabaster/60">
                Victor Kiprotich Ngetich (V.A.N) — Multidisciplinary designer and full-stack developer bridging art, advertising, product design, and AI tools to build calm, durable digital products.
              </p>
              <SocialIconLinks />
            </div>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}
