import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onNavigateAuth: (mode: 'login' | 'register') => void;
  onScrollToSection: (sectionId: string) => void;
  onGoHome: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onNavigateAuth,
  onScrollToSection,
  onGoHome,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSectionClick = (id: string) => {
    setMobileMenuOpen(false);
    onScrollToSection(id);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-[#050507]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-14 md:h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={onGoHome}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded-md py-1"
        >
          <span
            className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 to-blue-600 shadow-[0_0_16px_rgba(124,58,237,0.5)]"
            aria-hidden="true"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 text-white" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
              <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
            </svg>
          </span>
          <span className="font-display text-base sm:text-lg font-bold tracking-tight text-white">
            TREAS AUTO LINKS
          </span>
        </button>

        {/* Zone 2: 4 single-line text links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-400" aria-label="Primary Navigation">
          <button
            type="button"
            onClick={() => handleSectionClick('features')}
            className="hover:text-white transition-colors whitespace-nowrap shrink-0 py-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded"
          >
            Features
          </button>
          <button
            type="button"
            onClick={() => handleSectionClick('platforms')}
            className="hover:text-white transition-colors whitespace-nowrap shrink-0 py-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded"
          >
            Platforms
          </button>
          <button
            type="button"
            onClick={() => handleSectionClick('how-it-works')}
            className="hover:text-white transition-colors whitespace-nowrap shrink-0 py-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded"
          >
            How It Works
          </button>
          <button
            type="button"
            onClick={() => onNavigateAuth('login')}
            className="hover:text-white transition-colors whitespace-nowrap shrink-0 py-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded"
          >
            Login
          </button>
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onNavigateAuth('register')}
            className="hidden sm:inline-flex items-center justify-center rounded-lg glow-btn px-4 py-2 min-h-[40px] text-sm font-semibold text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
          >
            Get Started Free
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex md:hidden items-center justify-center min-h-[44px] min-w-[44px] rounded-lg border border-white/10 bg-white/[0.04] text-zinc-200 hover:bg-white/[0.08] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/[0.08] bg-[#08080c] px-4 py-4 space-y-2">
          <button
            type="button"
            onClick={() => handleSectionClick('features')}
            className="flex w-full items-center min-h-[44px] px-3 rounded-lg text-sm font-medium text-zinc-200 hover:bg-white/[0.06]"
          >
            Features
          </button>
          <button
            type="button"
            onClick={() => handleSectionClick('platforms')}
            className="flex w-full items-center min-h-[44px] px-3 rounded-lg text-sm font-medium text-zinc-200 hover:bg-white/[0.06]"
          >
            Platforms
          </button>
          <button
            type="button"
            onClick={() => handleSectionClick('how-it-works')}
            className="flex w-full items-center min-h-[44px] px-3 rounded-lg text-sm font-medium text-zinc-200 hover:bg-white/[0.06]"
          >
            How It Works
          </button>
          <div className="pt-2 border-t border-white/[0.08] grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigateAuth('login');
              }}
              className="flex items-center justify-center min-h-[44px] rounded-lg border border-white/15 bg-white/[0.04] text-sm font-semibold text-white"
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigateAuth('register');
              }}
              className="flex items-center justify-center min-h-[44px] rounded-lg glow-btn text-sm font-semibold text-white"
            >
              Get Started Free
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
