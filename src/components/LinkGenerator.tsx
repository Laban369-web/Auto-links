import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Link2,
  Share2,
  Sparkles,
} from 'lucide-react';
import {
  detectPlatformFromUrl,
  isValidSocialUrl,
  PLATFORM_MAP,
  PlatformIcon,
  slugifyName,
  SOCIAL_PLATFORMS,
} from '../data/platforms';
import { SocialLink, SocialPlatformId } from '../types/links';
import { buildShareableUrl } from '../services/linksService';

interface LinkGeneratorProps {
  onCreateLink: (payload: {
    name: string;
    platform: SocialPlatformId;
    destinationUrl: string;
    customSlug?: string;
  }) => SocialLink;
  onTrackClick: (linkId: string) => void;
  compact?: boolean;
}

export const LinkGenerator: React.FC<LinkGeneratorProps> = ({
  onCreateLink,
  onTrackClick,
  compact = false,
}) => {
  const [destinationUrl, setDestinationUrl] = useState('');
  const [selectedPlatform, setSelectedPlatform] = useState<SocialPlatformId>('youtube');
  const [linkName, setLinkName] = useState('');
  const [customSlug, setCustomSlug] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [generatedLink, setGeneratedLink] = useState<SocialLink | null>(null);
  const [copied, setCopied] = useState(false);
  const [sharedFeedback, setSharedFeedback] = useState<string | null>(null);

  const handleUrlChange = (value: string) => {
    setDestinationUrl(value);
    setError(null);
    const detected = detectPlatformFromUrl(value);
    if (detected) {
      setSelectedPlatform(detected);
    }
  };

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!destinationUrl.trim()) {
      setError('Please enter your social media URL.');
      return;
    }
    if (!isValidSocialUrl(destinationUrl)) {
      setError('Please enter a valid URL (for example, https://youtube.com/@yourchannel).');
      return;
    }

    const platformName = PLATFORM_MAP[selectedPlatform].name;
    const finalName = linkName.trim() || `${platformName} Official Link`;
    const created = onCreateLink({
      name: finalName,
      platform: selectedPlatform,
      destinationUrl,
      customSlug: customSlug.trim() || undefined,
    });

    setGeneratedLink(created);
    setDestinationUrl('');
    setLinkName('');
    setCustomSlug('');
  };

  const shareUrl = generatedLink ? buildShareableUrl(generatedLink.slug) : '';

  const handleCopy = () => {
    if (!shareUrl) return;
    navigator.clipboard?.writeText(shareUrl).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleShare = async () => {
    if (!generatedLink || !shareUrl) return;
    if (navigator.share) {
      try {
        await navigator.share({
          title: generatedLink.name,
          text: `Check out ${generatedLink.name} on ${PLATFORM_MAP[generatedLink.platform].name}`,
          url: shareUrl,
        });
        setSharedFeedback('Shared via device share sheet');
        setTimeout(() => setSharedFeedback(null), 2200);
        return;
      } catch {
        // User cancelled or Web Share unavailable; fall back to copy
      }
    }
    handleCopy();
    setSharedFeedback('Link copied for sharing');
    setTimeout(() => setSharedFeedback(null), 2200);
  };

  const activePlatformMeta = PLATFORM_MAP[selectedPlatform];
  const slugPreview =
    slugifyName(customSlug || linkName) || `${selectedPlatform}-link`;

  return (
    <div className="rounded-2xl surface-card p-5 sm:p-7 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/[0.08] pb-4">
        <div>
          <h2 className="font-display text-lg sm:text-xl font-bold text-white">
            Social Link Generator
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400 mt-0.5">
            Create a trackable short link that routes real visitors directly to your profile.
          </p>
        </div>
        <span className="text-xs text-violet-300 inline-flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Auto-detects 11 platforms</span>
        </span>
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200"
        >
          <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleGenerate} className="space-y-5">
        {/* Step 1: Social URL Input */}
        <div className="space-y-1.5">
          <label htmlFor="social-url-input" className="block text-xs font-medium text-zinc-300">
            Destination Social Media URL
          </label>
          <div className="relative">
            <Link2 className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="social-url-input"
              type="text"
              value={destinationUrl}
              onChange={(e) => handleUrlChange(e.target.value)}
              placeholder={activePlatformMeta.placeholderUrl}
              className="w-full min-h-[48px] rounded-xl bg-[#060609] border border-white/10 pl-10 pr-4 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
            />
          </div>
        </div>

        {/* Step 2: 11-Platform Selector */}
        <div className="space-y-2">
          <span className="block text-xs font-medium text-zinc-300">
            Select Social Platform
          </span>
          <div
            className={`grid gap-2 ${
              compact
                ? 'grid-cols-3 sm:grid-cols-4 lg:grid-cols-6'
                : 'grid-cols-3 sm:grid-cols-4 md:grid-cols-6'
            }`}
          >
            {SOCIAL_PLATFORMS.map((platform) => {
              const isSelected = selectedPlatform === platform.id;
              return (
                <button
                  key={platform.id}
                  type="button"
                  onClick={() => setSelectedPlatform(platform.id)}
                  className={`flex items-center gap-2 min-h-[44px] px-3 rounded-xl text-xs font-medium transition-all text-left ${
                    isSelected
                      ? 'bg-gradient-to-r from-violet-600/30 to-blue-600/30 border border-violet-400/60 text-white shadow-[0_0_18px_-6px_rgba(124,58,237,0.7)]'
                      : 'bg-[#060609] border border-white/[0.08] text-zinc-400 hover:text-white hover:border-white/20'
                  }`}
                >
                  <span style={{ color: platform.accentColor }} className="shrink-0">
                    <PlatformIcon platform={platform.id} className="w-3.5 h-3.5" />
                  </span>
                  <span className="truncate">{platform.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 3: Custom Link Name & Optional Custom Slug */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="custom-link-name" className="block text-xs font-medium text-zinc-300">
              Custom Link Name
            </label>
            <input
              id="custom-link-name"
              type="text"
              value={linkName}
              onChange={(e) => setLinkName(e.target.value)}
              placeholder={`e.g. ${activePlatformMeta.name} Spring Campaign`}
              className="w-full min-h-[46px] rounded-xl bg-[#060609] border border-white/10 px-3.5 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="custom-slug" className="block text-xs font-medium text-zinc-300">
              Custom Short Handle (Optional)
            </label>
            <div className="flex items-center min-h-[46px] rounded-xl bg-[#060609] border border-white/10 px-3.5 focus-within:border-violet-500 focus-within:ring-1 focus-within:ring-violet-500">
              <span className="font-mono text-xs text-zinc-500 shrink-0 mr-1">#/go/</span>
              <input
                id="custom-slug"
                type="text"
                value={customSlug}
                onChange={(e) => setCustomSlug(e.target.value)}
                placeholder={slugPreview}
                className="w-full bg-transparent text-sm font-mono text-violet-300 placeholder:text-zinc-600 focus:outline-none"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
          <p className="text-xs text-zinc-500">
            Saves directly to your dashboard with live click tracking.
          </p>
          <button
            type="submit"
            className="glow-btn min-h-[48px] px-6 rounded-xl text-sm font-semibold text-white whitespace-nowrap shrink-0"
          >
            Generate & Save Link
          </button>
        </div>
      </form>

      {/* Generated Output Card */}
      {generatedLink && (
        <div className="rounded-xl bg-[#07070c] border border-violet-500/40 p-4 sm:p-5 space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs font-medium text-emerald-400">
                Link saved to your dashboard
              </p>
              <p className="font-display text-base font-bold text-white mt-0.5 truncate">
                {generatedLink.name}
              </p>
              <p className="font-mono text-xs sm:text-sm text-violet-300 break-all mt-1">
                {shareUrl}
              </p>
            </div>
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/[0.05] border border-white/10"
              style={{ color: PLATFORM_MAP[generatedLink.platform].accentColor }}
            >
              <PlatformIcon platform={generatedLink.platform} className="w-4 h-4" />
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs sm:text-sm font-medium text-white transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Copy Link</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs sm:text-sm font-medium text-white transition-colors"
            >
              <Share2 className="w-4 h-4" />
              <span>Share</span>
            </button>

            <a
              href={generatedLink.destinationUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => onTrackClick(generatedLink.id)}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-xl glow-btn text-xs sm:text-sm font-semibold text-white"
            >
              <span>Test & Track Click</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          {sharedFeedback && (
            <p className="text-xs text-blue-300">{sharedFeedback}</p>
          )}
        </div>
      )}
    </div>
  );
};
