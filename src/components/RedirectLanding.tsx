import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { SocialLink } from '../types/links';
import { PLATFORM_MAP, PlatformIcon } from '../data/platforms';
import { findLinkBySlug, recordRealLinkClick } from '../services/linksService';

interface RedirectLandingProps {
  slug: string;
  onBackToApp: () => void;
}

export const RedirectLanding: React.FC<RedirectLandingProps> = ({ slug, onBackToApp }) => {
  const [link, setLink] = useState<SocialLink | null>(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const found = findLinkBySlug(slug);
    if (found) {
      const updated = recordRealLinkClick(found.id);
      setLink(updated || found);
    } else {
      setLink(null);
    }
    setChecked(true);
  }, [slug]);

  useEffect(() => {
    if (!link) return;
    const timer = setTimeout(() => {
      window.location.assign(link.destinationUrl);
    }, 1500);
    return () => clearTimeout(timer);
  }, [link]);

  if (!checked) return null;

  if (!link) {
    return (
      <div className="min-h-screen bg-[#050507] text-[#F4F4F8] flex items-center justify-center px-4">
        <div className="max-w-md w-full rounded-2xl surface-card p-7 text-center space-y-4">
          <h1 className="font-display text-xl font-bold text-white">Link Not Found</h1>
          <p className="text-sm text-zinc-400">
            The short link <span className="font-mono text-zinc-200">#{slug}</span> does not
            exist or was removed by its owner.
          </p>
          <button
            type="button"
            onClick={onBackToApp}
            className="inline-flex items-center justify-center gap-2 glow-btn min-h-[46px] px-5 rounded-xl text-sm font-semibold text-white"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to TREAS AUTO LINKS</span>
          </button>
        </div>
      </div>
    );
  }

  const platform = PLATFORM_MAP[link.platform];

  return (
    <div className="min-h-screen bg-[#050507] text-[#F4F4F8] flex items-center justify-center px-4">
      <div className="max-w-md w-full rounded-2xl surface-card p-7 text-center space-y-5">
        <div
          className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/[0.05] border border-white/10"
          style={{ color: platform.accentColor }}
        >
          <PlatformIcon platform={link.platform} className="w-7 h-7" />
        </div>

        <div className="space-y-1.5">
          <p className="text-xs font-medium text-violet-300">
            Redirecting to {platform.name}
          </p>
          <h1 className="font-display text-xl font-bold text-white">{link.name}</h1>
          <p className="font-mono text-xs text-zinc-400 break-all">{link.destinationUrl}</p>
        </div>

        <a
          href={link.destinationUrl}
          className="flex w-full items-center justify-center gap-2 glow-btn min-h-[48px] rounded-xl text-sm font-semibold text-white"
        >
          <span>Continue to {platform.name}</span>
          <ArrowUpRight className="w-4 h-4" />
        </a>

        <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between text-xs text-zinc-500">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
            <span>Verified real visitor redirect</span>
          </span>
          <button
            type="button"
            onClick={onBackToApp}
            className="text-zinc-400 hover:text-white underline"
          >
            Home
          </button>
        </div>
      </div>
    </div>
  );
};
