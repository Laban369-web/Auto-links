import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, BarChart3, Link2, ShieldCheck, Share2, Sparkles } from 'lucide-react';
import { Navbar } from './Navbar';
import { HeroVisual } from './HeroVisual';
import { PlatformIcon, SOCIAL_PLATFORMS } from '../data/platforms';
import { InfoModalType } from '../types/links';

interface LandingPageProps {
  onNavigateAuth: (mode: 'login' | 'register') => void;
  onOpenInfoModal: (modal: InfoModalType) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onNavigateAuth,
  onOpenInfoModal,
}) => {
  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#050507] text-[#F4F4F8] flex flex-col">
      <Navbar
        onNavigateAuth={onNavigateAuth}
        onScrollToSection={scrollToSection}
        onGoHome={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden border-b border-white/[0.06]">
          {/* Subtle top background gradient mesh */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_75%_55%_at_50%_-10%,rgba(124,58,237,0.22),rgba(37,99,235,0.12)_48%,transparent_80%)]"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-6 space-y-6"
              >
                <p className="text-sm font-medium text-violet-300">
                  Real audience routing across 11 social networks
                </p>

                <h1
                  className="font-display font-extrabold tracking-tight text-white leading-[1.08]"
                  style={{ fontSize: 'clamp(2.25rem, 4.5vw, 3.75rem)', textWrap: 'balance' }}
                >
                  Grow Your Social{' '}
                  <span className="brand-gradient-text">Presence.</span>
                </h1>

                <p className="text-base sm:text-lg text-zinc-400 leading-relaxed max-w-xl">
                  Create, manage and track all your social media links in one place.
                  Direct real visitors straight to your channels with clean analytics
                  and zero artificial engagement.
                </p>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                  <button
                    type="button"
                    onClick={() => onNavigateAuth('register')}
                    className="inline-flex items-center justify-center gap-2 glow-btn rounded-xl px-6 py-3.5 min-h-[48px] text-sm sm:text-base font-semibold text-white whitespace-nowrap"
                  >
                    <span>Get Started Free</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigateAuth('login')}
                    className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/[0.03] hover:bg-white/[0.08] px-6 py-3.5 min-h-[48px] text-sm sm:text-base font-semibold text-white transition-colors whitespace-nowrap"
                  >
                    Login
                  </button>
                </div>

                <div className="pt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-zinc-400">
                  <span>Free forever starter account</span>
                  <span aria-hidden="true">·</span>
                  <span>11 social platforms supported</span>
                  <span aria-hidden="true">·</span>
                  <span>Authentic visitor click tracking</span>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-6"
              >
                <HeroVisual />
              </motion.div>
            </div>
          </div>
        </section>

        {/* SUPPORTED PLATFORMS SECTION */}
        <section id="platforms" className="py-16 sm:py-20 border-b border-white/[0.06]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div className="max-w-2xl">
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  Built for Every Major Social Platform
                </h2>
                <p className="mt-2.5 text-sm sm:text-base text-zinc-400">
                  Route visitors seamlessly to your official profiles, videos, communities,
                  and posts across 11 supported networks.
                </p>
              </div>
              <p className="text-xs text-zinc-500">
                Direct external redirects · Zero fake views or bots
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {SOCIAL_PLATFORMS.map((platform) => (
                <div
                  key={platform.id}
                  className="group flex items-center gap-3 rounded-xl surface-card px-4 py-3.5 transition-colors hover:border-violet-500/40 hover:bg-[#101018]"
                >
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/[0.04] border border-white/[0.07] transition-transform duration-200 group-hover:scale-105"
                    style={{ color: platform.accentColor }}
                  >
                    <PlatformIcon platform={platform.id} className="w-4 h-4" />
                  </span>
                  <span className="text-sm font-medium text-zinc-200 truncate">
                    {platform.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FEATURES SECTION (Asymmetric Bento Grid) */}
        <section id="features" className="py-16 sm:py-24 border-b border-white/[0.06]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Everything Needed to Manage Real Social Traffic
              </h2>
              <p className="mt-3 text-sm sm:text-base text-zinc-400">
                Built for creators, brands, and teams who want organized links and clear,
                honest analytics.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {/* Feature 01 - Wide */}
              <div className="lg:col-span-7 rounded-2xl surface-card p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-violet-400">01</span>
                    <Link2 className="w-5 h-5 text-blue-400" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-white">
                    Smart Link Generator & Auto-Detection
                  </h3>
                  <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                    Paste any social URL and TREAS AUTO LINKS automatically identifies the
                    platform, lets you assign a custom link name and clean slug, and generates
                    a ready-to-share link in seconds.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-400 pt-4 border-t border-white/[0.07]">
                  <span>Auto URL validation</span>
                  <span aria-hidden="true">·</span>
                  <span>Custom link names</span>
                  <span aria-hidden="true">·</span>
                  <span>One-tap Android mobile share</span>
                </div>
              </div>

              {/* Feature 02 - Narrow */}
              <div className="lg:col-span-5 rounded-2xl surface-card p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-violet-400">02</span>
                    <BarChart3 className="w-5 h-5 text-violet-400" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-white">
                    Real Click & Impression Analytics
                  </h3>
                  <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                    Monitor total clicks, impressions, click-through rates, and top-performing
                    platforms from one clean dashboard with real-time updates whenever a visitor
                    opens your link.
                  </p>
                </div>
                <div className="text-xs text-zinc-400 pt-4 border-t border-white/[0.07]">
                  Tabular metrics · 7-day & 14-day trend views
                </div>
              </div>

              {/* Feature 03 - Narrow */}
              <div className="lg:col-span-5 rounded-2xl surface-card p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-blue-400">03</span>
                    <Share2 className="w-5 h-5 text-blue-400" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-white">
                    Built for Mobile & Thumb Ergonomics
                  </h3>
                  <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                    Designed from the ground up for Android phones and desktop browsers alike—with
                    native share sheets, one-tap copy controls, and fast-loading layouts.
                  </p>
                </div>
                <div className="text-xs text-zinc-400 pt-4 border-t border-white/[0.07]">
                  Web Share API · Responsive 360px to 1440px
                </div>
              </div>

              {/* Feature 04 - Wide */}
              <div className="lg:col-span-7 rounded-2xl surface-card p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-blue-400">04</span>
                    <ShieldCheck className="w-5 h-5 text-violet-400" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-white">
                    100% Authentic Redirects — Zero Artificial Engagement
                  </h3>
                  <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                    Every generated link takes real people directly to your genuine YouTube,
                    TikTok, Instagram, X, or LinkedIn destination. We never fabricate followers,
                    automated likes, or synthetic views.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-400 pt-4 border-t border-white/[0.07]">
                  <span>Platform-compliant routing</span>
                  <span aria-hidden="true">·</span>
                  <span>Firebase Auth & Firestore ready</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS SECTION */}
        <section id="how-it-works" className="py-16 sm:py-24 border-b border-white/[0.06]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                How It Works
              </h2>
              <p className="mt-3 text-sm sm:text-base text-zinc-400">
                Go from raw social URLs to organized, trackable links in three clear steps.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="rounded-2xl surface-card p-6 sm:p-7 space-y-3">
                <p className="font-mono text-sm font-semibold text-violet-400">01. Paste & Select</p>
                <h3 className="font-display text-lg font-bold text-white">
                  Add Your Social Media URL
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  Drop in any link from YouTube, TikTok, Instagram, Facebook, X, Threads,
                  Bluesky, Discord, Quora, Pinterest, or LinkedIn.
                </p>
              </div>

              <div className="rounded-2xl surface-card p-6 sm:p-7 space-y-3">
                <p className="font-mono text-sm font-semibold text-indigo-400">02. Customize</p>
                <h3 className="font-display text-lg font-bold text-white">
                  Name & Generate Your Link
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  Give your link a memorable campaign name and custom slug, then generate and
                  save it straight to your personal dashboard.
                </p>
              </div>

              <div className="rounded-2xl surface-card p-6 sm:p-7 space-y-3">
                <p className="font-mono text-sm font-semibold text-blue-400">03. Share & Track</p>
                <h3 className="font-display text-lg font-bold text-white">
                  Track Real Visitor Clicks
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  Copy or share your link across bios, newsletters, and QR placements while
                  measuring authentic clicks and impressions over time.
                </p>
              </div>
            </div>

            {/* Bottom CTA Banner */}
            <div className="mt-14 rounded-2xl surface-elevated p-7 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-xl">
                <div className="inline-flex items-center gap-2 text-xs font-medium text-violet-300">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Free registration for everyone</span>
                </div>
                <h3 className="font-display text-2xl font-bold text-white">
                  Ready to organize your social links?
                </h3>
                <p className="text-sm text-zinc-400">
                  Create your free TREAS AUTO LINKS account in under 30 seconds and launch your
                  first trackable link today.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => onNavigateAuth('register')}
                  className="inline-flex items-center justify-center gap-2 glow-btn rounded-xl px-6 py-3.5 min-h-[48px] text-sm font-semibold text-white whitespace-nowrap"
                >
                  <span>Get Started Free</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-[#040406] py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <p className="font-display text-sm font-bold tracking-tight text-white">
              TREAS AUTO LINKS
            </p>
            <p className="text-xs text-zinc-500">
              © {new Date().getFullYear()} TREAS AUTO LINKS. Authentic social link management.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-zinc-400">
            <button
              type="button"
              onClick={() => onOpenInfoModal('about')}
              className="hover:text-white transition-colors min-h-[40px] px-1"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => onOpenInfoModal('contact')}
              className="hover:text-white transition-colors min-h-[40px] px-1"
            >
              Contact
            </button>
            <button
              type="button"
              onClick={() => onOpenInfoModal('privacy')}
              className="hover:text-white transition-colors min-h-[40px] px-1"
            >
              Privacy Policy
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};
