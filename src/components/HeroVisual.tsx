import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { PLATFORM_MAP, PlatformIcon } from '../data/platforms';
import { SocialPlatformId } from '../types/links';

const PREVIEW_LINKS: Array<{
  platform: SocialPlatformId;
  title: string;
  slug: string;
  destination: string;
  clicks: number;
  ctr: string;
}> = [
  {
    platform: 'youtube',
    title: 'Creator Channel Trailer',
    slug: 'yt-trailer',
    destination: 'youtube.com/@yourchannel',
    clicks: 1842,
    ctr: '28.7%',
  },
  {
    platform: 'tiktok',
    title: 'Short-Form Clips Feed',
    slug: 'tt-clips',
    destination: 'tiktok.com/@yourhandle',
    clicks: 1295,
    ctr: '25.3%',
  },
  {
    platform: 'instagram',
    title: 'Instagram Bio Hub',
    slug: 'ig-bio',
    destination: 'instagram.com/yourhandle',
    clicks: 964,
    ctr: '27.7%',
  },
  {
    platform: 'bluesky',
    title: 'Bluesky Updates',
    slug: 'bsky-feed',
    destination: 'bsky.app/profile/you',
    clicks: 486,
    ctr: '30.8%',
  },
];

export const HeroVisual: React.FC = () => {
  const [activePlatform, setActivePlatform] = useState<SocialPlatformId>('youtube');
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  const activeItem =
    PREVIEW_LINKS.find((item) => item.platform === activePlatform) || PREVIEW_LINKS[0];
  const platformMeta = PLATFORM_MAP[activeItem.platform];

  const handleCopyPreview = (slug: string) => {
    const sampleUrl = `${window.location.origin}/#/go/${slug}`;
    navigator.clipboard?.writeText(sampleUrl).catch(() => {});
    setCopiedSlug(slug);
    setTimeout(() => setCopiedSlug(null), 1600);
  };

  return (
    <div className="relative w-full">
      {/* Ambient gradient halo behind panel */}
      <div
        className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-tr from-violet-600/20 via-indigo-600/10 to-blue-500/20 blur-2xl"
        aria-hidden="true"
      />

      <div className="relative rounded-2xl surface-card p-5 sm:p-6 shadow-2xl">
        {/* Top bar of preview */}
        <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
          <div>
            <p className="text-xs font-medium text-zinc-400">Live Link Router Preview</p>
            <p className="font-display text-base font-semibold text-white mt-0.5">
              {activeItem.title}
            </p>
          </div>
          <span className="font-mono text-xs text-blue-400 tabular-nums">
            {activeItem.clicks.toLocaleString()} real clicks
          </span>
        </div>

        {/* Platform Switcher Tabs */}
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2" role="tablist" aria-label="Preview Social Platforms">
          {PREVIEW_LINKS.map((item) => {
            const isSelected = item.platform === activePlatform;
            const info = PLATFORM_MAP[item.platform];
            return (
              <button
                key={item.platform}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActivePlatform(item.platform)}
                className={`flex items-center justify-center gap-2 min-h-[42px] px-3 rounded-xl text-xs font-medium transition-all whitespace-nowrap ${
                  isSelected
                    ? 'bg-gradient-to-r from-violet-600/30 to-blue-600/30 border border-violet-400/50 text-white shadow-[0_0_20px_-6px_rgba(124,58,237,0.7)]'
                    : 'bg-white/[0.03] border border-white/[0.07] text-zinc-400 hover:text-white hover:bg-white/[0.06]'
                }`}
              >
                <span style={{ color: info.accentColor }}>
                  <PlatformIcon platform={item.platform} className="w-3.5 h-3.5" />
                </span>
                <span>{info.name}</span>
              </button>
            );
          })}
        </div>

        {/* Generated Route Box */}
        <div className="mt-4 rounded-xl bg-[#060609] border border-white/[0.08] p-4 space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs text-zinc-500">Generated Short Link</p>
              <p className="font-mono text-sm text-violet-300 truncate mt-0.5">
                treas.links/{activeItem.slug}
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleCopyPreview(activeItem.slug)}
              className="inline-flex items-center gap-1.5 min-h-[38px] px-3 rounded-lg border border-white/10 bg-white/[0.04] hover:bg-white/[0.09] text-xs font-medium text-zinc-200 transition-colors shrink-0"
            >
              {copiedSlug === activeItem.slug ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          <div className="flex items-center justify-between gap-3 pt-3 border-t border-white/[0.06] text-xs">
            <div className="flex items-center gap-2 text-zinc-400 min-w-0">
              <span style={{ color: platformMeta.accentColor }}>
                <PlatformIcon platform={activeItem.platform} className="w-3.5 h-3.5 shrink-0" />
              </span>
              <span className="truncate">Directs visitors to {activeItem.destination}</span>
            </div>
            <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
          </div>
        </div>

        {/* 3-Metric Row */}
        <div className="mt-4 grid grid-cols-3 gap-3 pt-2">
          <div className="rounded-xl bg-white/[0.02] border border-white/[0.06] p-3">
            <p className="text-[11px] text-zinc-500">Verified Clicks</p>
            <p className="font-mono text-lg font-semibold text-white tabular-nums mt-0.5">
              {activeItem.clicks.toLocaleString()}
            </p>
          </div>
          <div className="rounded-xl bg-white/[0.02] border border-white/[0.06] p-3">
            <p className="text-[11px] text-zinc-500">Click Rate</p>
            <p className="font-mono text-lg font-semibold text-blue-400 tabular-nums mt-0.5">
              {activeItem.ctr}
            </p>
          </div>
          <div className="rounded-xl bg-white/[0.02] border border-white/[0.06] p-3">
            <p className="text-[11px] text-zinc-500">Routing</p>
            <p className="font-mono text-lg font-semibold text-violet-300 mt-0.5">Direct</p>
          </div>
        </div>
      </div>
    </div>
  );
};
