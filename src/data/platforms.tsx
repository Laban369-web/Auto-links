import React from 'react';
import { SocialPlatform, SocialPlatformId } from '../types/links';

export const SOCIAL_PLATFORMS: SocialPlatform[] = [
  {
    id: 'youtube',
    name: 'YouTube',
    accentColor: '#EF4444',
    domains: ['youtube.com', 'youtu.be'],
    placeholderUrl: 'https://www.youtube.com/@yourchannel',
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    accentColor: '#EC4899',
    domains: ['tiktok.com'],
    placeholderUrl: 'https://www.tiktok.com/@yourhandle',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    accentColor: '#E1306C',
    domains: ['instagram.com', 'instagr.am'],
    placeholderUrl: 'https://www.instagram.com/yourhandle',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    accentColor: '#3B82F6',
    domains: ['facebook.com', 'fb.com', 'fb.me'],
    placeholderUrl: 'https://www.facebook.com/yourpage',
  },
  {
    id: 'x',
    name: 'X',
    accentColor: '#E4E4E7',
    domains: ['x.com', 'twitter.com'],
    placeholderUrl: 'https://x.com/yourhandle',
  },
  {
    id: 'threads',
    name: 'Threads',
    accentColor: '#A855F7',
    domains: ['threads.net', 'threads.com'],
    placeholderUrl: 'https://www.threads.net/@yourhandle',
  },
  {
    id: 'bluesky',
    name: 'Bluesky',
    accentColor: '#0EA5E9',
    domains: ['bsky.app', 'bsky.social'],
    placeholderUrl: 'https://bsky.app/profile/yourhandle.bsky.social',
  },
  {
    id: 'discord',
    name: 'Discord',
    accentColor: '#6366F1',
    domains: ['discord.gg', 'discord.com'],
    placeholderUrl: 'https://discord.gg/yourserver',
  },
  {
    id: 'quora',
    name: 'Quora',
    accentColor: '#DC2626',
    domains: ['quora.com'],
    placeholderUrl: 'https://www.quora.com/profile/yourname',
  },
  {
    id: 'pinterest',
    name: 'Pinterest',
    accentColor: '#E11D48',
    domains: ['pinterest.com', 'pin.it'],
    placeholderUrl: 'https://www.pinterest.com/yourboard',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    accentColor: '#2563EB',
    domains: ['linkedin.com', 'lnkd.in'],
    placeholderUrl: 'https://www.linkedin.com/in/yourprofile',
  },
];

export const PLATFORM_MAP: Record<SocialPlatformId, SocialPlatform> = SOCIAL_PLATFORMS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<SocialPlatformId, SocialPlatform>
);

export function detectPlatformFromUrl(url: string): SocialPlatformId | null {
  const normalized = url.trim().toLowerCase();
  if (!normalized) return null;
  for (const platform of SOCIAL_PLATFORMS) {
    if (platform.domains.some((domain) => normalized.includes(domain))) {
      return platform.id;
    }
  }
  return null;
}

export function normalizeExternalUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

export function isValidSocialUrl(rawUrl: string): boolean {
  try {
    const url = new URL(normalizeExternalUrl(rawUrl));
    return (url.protocol === 'http:' || url.protocol === 'https:') && url.hostname.includes('.');
  } catch {
    return false;
  }
}

export function slugifyName(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 32);
}

interface PlatformIconProps {
  platform: SocialPlatformId;
  className?: string;
}

export const PlatformIcon: React.FC<PlatformIconProps> = ({ platform, className = 'w-4 h-4' }) => {
  switch (platform) {
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81ZM9.55 15.57V8.43L15.82 12l-6.27 3.57Z" />
        </svg>
      );
    case 'tiktok':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.73a8.26 8.26 0 0 0 4.77 1.52V6.79a4.85 4.85 0 0 1-1-.1Z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.7v3h2.6v8h3.2Z" />
        </svg>
      );
    case 'x':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case 'threads':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M19 12a7 7 0 1 0-2.5 5.36" />
          <path d="M15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0Z" />
          <path d="M15.5 12v1.5a2.5 2.5 0 0 0 5 0V12a8.5 8.5 0 1 0-3.2 6.65" />
        </svg>
      );
    case 'bluesky':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12 10.8c-1.087-2.114-4.046-6.053-6.798-7.995C2.566.944 1.561 1.266.902 1.565.139 1.908 0 3.08 0 3.768c0 .69.378 5.65.624 6.479.815 2.736 3.713 3.66 6.383 3.364.136-.02.275-.039.415-.056-.138.022-.276.04-.415.056-3.912.58-7.387 2.005-2.83 7.078 5.013 5.19 6.87-1.113 7.823-4.308.953 3.195 2.05 9.271 7.733 4.308 4.267-4.308 1.172-6.498-2.74-7.078a8.741 8.741 0 0 1-.415-.056c.14.017.279.036.415.056 2.67.297 5.568-.628 6.383-3.364.246-.828.624-5.79.624-6.478 0-.69-.139-1.861-.902-2.206-.659-.298-1.664-.62-4.3 1.24C16.046 4.748 13.087 8.687 12 10.8Z" />
        </svg>
      );
    case 'discord':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028ZM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418Zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418Z" />
        </svg>
      );
    case 'quora':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12.2 2C6.4 2 2.4 6 2.4 11.4c0 5.3 3.9 9.2 9.4 9.3 1.4 0 2.8-.3 4-.9.9 1.3 2 2.2 3.8 2.2 1.3 0 2.1-.6 2.4-1.4-.7.1-1.6-.2-2.2-1.4 1.3-1.6 2-3.8 2-6.4C21.8 6 17.8 2 12.2 2Zm3.5 14.3c-.6-1-1.3-2.1-2.5-2.1-.8 0-1.5.4-1.9.8l.9 1.4c.3-.3.6-.4.9-.4.7 0 1.2.8 1.6 1.7-.7.3-1.6.5-2.5.5-3.4 0-5.4-2.7-5.4-6.8 0-4.1 2-6.8 5.4-6.8s5.4 2.7 5.4 6.8c0 2-.5 3.7-1.9 4.9Z" />
        </svg>
      );
    case 'pinterest':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12 2C6.48 2 2 6.48 2 12c0 4.24 2.65 7.86 6.39 9.29-.09-.78-.17-1.98.04-2.83.18-.77 1.19-5.04 1.19-5.04s-.3-.61-.3-1.51c0-1.41.82-2.46 1.84-2.46.87 0 1.29.65 1.29 1.43 0 .87-.55 2.18-.84 3.39-.24 1.01.51 1.84 1.51 1.84 1.81 0 3.21-1.91 3.21-4.67 0-2.44-1.75-4.15-4.26-4.15-2.9 0-4.61 2.18-4.61 4.43 0 .88.34 1.82.76 2.33.08.1.1.19.07.29-.08.32-.25 1.01-.28 1.15-.04.18-.15.22-.34.13-1.26-.59-2.05-2.43-2.05-3.91 0-3.18 2.31-6.11 6.67-6.11 3.5 0 6.22 2.5 6.22 5.83 0 3.48-2.19 6.28-5.24 6.28-1.02 0-1.98-.53-2.31-1.16l-.63 2.4c-.23.88-.84 1.98-1.25 2.65.94.29 1.94.45 2.98.45 5.52 0 10-4.48 10-10S17.52 2 12 2Z" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
        </svg>
      );
  }
};
