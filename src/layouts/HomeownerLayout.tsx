import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingBag, ShieldCheck, ArrowRight, RotateCcw } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

interface HomeownerLayoutProps {
  children: React.ReactNode;
  transparentHeader?: boolean;
}

export function HomeownerLayout({ children, transparentHeader = false }: HomeownerLayoutProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const resetDemoData = useAppStore((s) => s.resetDemoData);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const isTransparent = transparentHeader && !scrolled;

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F6F2] text-[#282B29]">
      {/* Sticky Navigation */}
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          isTransparent
            ? 'bg-transparent text-[#F7F6F2]'
            : 'border-b border-[#E6E3DC] bg-[#F7F6F2]/95 text-[#282B29] backdrop-blur-sm'
        }`}
      >
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Left: Brand */}
          <Link to="/" className="flex items-center gap-2.5">
            <svg width="28" height="16" viewBox="0 0 28 16" fill="none" aria-hidden="true">
              <path
                d="M2 14L14 2L26 14"
                stroke={isTransparent ? '#A77C55' : '#26352F'}
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="font-heading text-lg font-bold tracking-[0.2em]">ROOFING</span>
            <span
              className={`hidden rounded border px-1.5 py-0.5 text-[10px] font-medium tracking-wider uppercase sm:inline-block ${
                isTransparent
                  ? 'border-[#F7F6F2]/25 text-[#F7F6F2]/80'
                  : 'border-[#E6E3DC] bg-[#F0EFE9] text-[#777A74]'
              }`}
            >
              Demo
            </span>
          </Link>

          {/* Center: Nav Links */}
          <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
            <a
              href="/#how-it-works"
              className="transition-colors hover:text-[#A77C55]"
            >
              How It Works
            </a>
            <Link to="/configure" className="transition-colors hover:text-[#A77C55]">
              Roofing Options
            </Link>
            <Link to="/visualizer" className="transition-colors hover:text-[#A77C55]">
              Technology
            </Link>
            <Link to="/financing" className="transition-colors hover:text-[#A77C55]">
              Financing
            </Link>
          </nav>

          {/* Right: Actions */}
          <div className="hidden items-center gap-4 md:flex">
            <Link
              to="/cart"
              className={`flex items-center gap-1.5 text-sm font-medium transition-colors hover:text-[#A77C55]`}
              aria-label="View Cart"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>Cart</span>
            </Link>
            <Link
              to="/admin"
              className="text-sm font-medium transition-colors hover:text-[#A77C55]"
            >
              Sign In
            </Link>
            <Link
              to="/start"
              className={`inline-flex items-center gap-1.5 rounded-md px-4 py-2 text-sm font-semibold transition-all ${
                isTransparent
                  ? 'bg-[#F7F6F2] text-[#26352F] hover:bg-[#EAE8E1]'
                  : 'bg-[#26352F] text-[#F7F6F2] hover:bg-[#1d2924]'
              }`}
            >
              Design Your Roof
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded-md p-2 md:hidden"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div
            className="fixed inset-0 bg-[#282B29]/40"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative ml-auto flex h-full w-72 flex-col bg-[#F7F6F2] p-6 text-[#282B29] shadow-xl">
            <div className="flex items-center justify-between border-b border-[#E6E3DC] pb-4">
              <span className="font-heading text-base font-bold tracking-[0.2em]">ROOFING</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close Menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="mt-6 flex flex-col gap-4 text-base font-medium">
              <a href="/#how-it-works" onClick={() => setMobileOpen(false)}>
                How It Works
              </a>
              <Link to="/configure">Roofing Options</Link>
              <Link to="/visualizer">Technology</Link>
              <Link to="/financing">Financing</Link>
              <Link to="/cart">Shopping Cart</Link>
              <Link to="/admin" className="text-[#718476]">
                Admin Portal
              </Link>
            </nav>
            <div className="mt-auto border-t border-[#E6E3DC] pt-4">
              <Link
                to="/start"
                className="flex w-full items-center justify-center gap-2 rounded-md bg-[#26352F] px-4 py-3 text-sm font-semibold text-[#F7F6F2]"
              >
                Design Your Roof
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className={`flex-1 ${transparentHeader ? '' : 'pt-18'}`}>{children}</main>

      {/* Comprehensive Footer */}
      <footer className="border-t border-[#E6E3DC] bg-[#26352F] text-[#F7F6F2]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          {/* Top CTA Banner */}
          <div className="mb-14 flex flex-col items-start justify-between gap-6 border-b border-[#F7F6F2]/15 pb-12 md:flex-row md:items-center">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-[#A77C55] uppercase">
                Start Online
              </p>
              <h3 className="mt-2 font-heading text-2xl font-bold sm:text-3xl">
                Ready to transform your roof?
              </h3>
            </div>
            <Link
              to="/start"
              className="inline-flex items-center gap-2 rounded-md bg-[#F7F6F2] px-6 py-3.5 text-sm font-semibold text-[#26352F] transition-colors hover:bg-[#EAE8E1]"
            >
              Start Your Project
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-10 md:grid-cols-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-heading text-lg font-bold tracking-[0.2em]">ROOFING</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#F7F6F2]/75">
                A better roof. A smarter way. Architectural-grade residential roof replacement
                designed, priced, and scheduled online.
              </p>
              <div className="mt-4 inline-flex items-center gap-1.5 rounded border border-[#F7F6F2]/20 px-2.5 py-1 text-xs text-[#F7F6F2]/80">
                <ShieldCheck className="h-3.5 w-3.5 text-[#A77C55]" />
                Demo Experience
              </div>
            </div>

            <div>
              <h4 className="font-heading text-xs font-semibold tracking-[0.14em] text-[#A77C55] uppercase">
                Explore
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-[#F7F6F2]/80">
                <li>
                  <Link to="/configure" className="hover:text-[#F7F6F2]">
                    Roofing Options
                  </Link>
                </li>
                <li>
                  <a href="/#how-it-works" className="hover:text-[#F7F6F2]">
                    How It Works
                  </a>
                </li>
                <li>
                  <Link to="/visualizer" className="hover:text-[#F7F6F2]">
                    Roof Visualizer
                  </Link>
                </li>
                <li>
                  <Link to="/financing" className="hover:text-[#F7F6F2]">
                    Financing
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-heading text-xs font-semibold tracking-[0.14em] text-[#A77C55] uppercase">
                Resources
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-[#F7F6F2]/80">
                <li>
                  <a href="/#faq" className="hover:text-[#F7F6F2]">
                    FAQs
                  </a>
                </li>
                <li>
                  <Link to="/configure" className="hover:text-[#F7F6F2]">
                    Warranty Information
                  </Link>
                </li>
                <li>
                  <Link to="/assessment" className="hover:text-[#F7F6F2]">
                    Installation Process
                  </Link>
                </li>
                <li>
                  <Link to="/admin" className="hover:text-[#F7F6F2]">
                    Admin Operations Portal
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-heading text-xs font-semibold tracking-[0.14em] text-[#A77C55] uppercase">
                Contact (Fictional Demo)
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-[#F7F6F2]/80">
                <li>(800) 555-0148</li>
                <li>hello@example-roofing.com</li>
                <li>Austin, Texas</li>
              </ul>
              <button
                type="button"
                onClick={() => {
                  resetDemoData();
                  window.location.href = '/';
                }}
                className="mt-5 inline-flex items-center gap-1.5 rounded border border-[#F7F6F2]/25 px-3 py-1.5 text-xs font-medium text-[#F7F6F2]/85 transition-colors hover:bg-[#F7F6F2]/10"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Demo Data
              </button>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#F7F6F2]/15 pt-8 text-xs text-[#F7F6F2]/60 sm:flex-row">
            <p>© 2026 ROOFING Platform Demonstration. All data & pricing are illustrative.</p>
            <div className="flex items-center gap-6">
              <span>Privacy Policy</span>
              <span>Terms of Service</span>
              <span>Accessibility</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
