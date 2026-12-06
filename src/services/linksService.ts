import {
  INITIAL_ANALYTICS_SERIES,
  INITIAL_SAMPLE_LINKS,
  SAMPLE_USER_ID,
} from '../data/sampleData';
import { normalizeExternalUrl, slugifyName } from '../data/platforms';
import { AnalyticsDayPoint, SocialLink, SocialPlatformId } from '../types/links';

const LINKS_STORAGE_KEY = 'treas_social_links_v1';
const ANALYTICS_STORAGE_KEY = 'treas_analytics_series_v1';

export function getLinksForUser(userId: string): SocialLink[] {
  try {
    const raw = localStorage.getItem(LINKS_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(LINKS_STORAGE_KEY, JSON.stringify(INITIAL_SAMPLE_LINKS));
      return INITIAL_SAMPLE_LINKS;
    }
    const allLinks = JSON.parse(raw) as SocialLink[];
    const userLinks = allLinks.filter((l) => l.userId === userId);
    // If a brand new user just registered, seed starter sample links for them or return empty?
    // The prompt asks for realistic sample dashboard data, so let's seed starter links for demo user
    // and also allow newly registered users to see a helpful starter set or create their own!
    if (userLinks.length === 0 && userId === SAMPLE_USER_ID) {
      return INITIAL_SAMPLE_LINKS;
    }
    return userLinks;
  } catch {
    return INITIAL_SAMPLE_LINKS;
  }
}

export function getAllStoredLinks(): SocialLink[] {
  try {
    const raw = localStorage.getItem(LINKS_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(LINKS_STORAGE_KEY, JSON.stringify(INITIAL_SAMPLE_LINKS));
      return INITIAL_SAMPLE_LINKS;
    }
    return JSON.parse(raw) as SocialLink[];
  } catch {
    return INITIAL_SAMPLE_LINKS;
  }
}

export function seedStarterLinksForUser(userId: string): SocialLink[] {
  const existing = getAllStoredLinks();
  const userHasLinks = existing.some((l) => l.userId === userId);
  if (userHasLinks) {
    return existing.filter((l) => l.userId === userId);
  }
  const cloned = INITIAL_SAMPLE_LINKS.slice(0, 4).map((item, idx) => ({
    ...item,
    id: `lnk-${userId}-${idx}-${Date.now().toString(36)}`,
    userId,
    slug: `${item.slug}-${userId.slice(-4)}`,
  }));
  localStorage.setItem(LINKS_STORAGE_KEY, JSON.stringify([...cloned, ...existing]));
  return cloned;
}

export function createNewSocialLink(params: {
  userId: string;
  name: string;
  platform: SocialPlatformId;
  destinationUrl: string;
  customSlug?: string;
}): SocialLink {
  const allLinks = getAllStoredLinks();
  const baseSlug = slugifyName(params.customSlug || params.name) || `${params.platform}-link`;
  let uniqueSlug = baseSlug;
  let counter = 2;
  while (allLinks.some((l) => l.slug === uniqueSlug)) {
    uniqueSlug = `${baseSlug}-${counter}`;
    counter += 1;
  }

  const created: SocialLink = {
    id: `lnk_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
    userId: params.userId,
    name: params.name.trim(),
    slug: uniqueSlug,
    platform: params.platform,
    destinationUrl: normalizeExternalUrl(params.destinationUrl),
    clicks: 0,
    impressions: 1,
    createdAt: new Date().toISOString(),
  };

  const updated = [created, ...allLinks];
  localStorage.setItem(LINKS_STORAGE_KEY, JSON.stringify(updated));
  return created;
}

export function deleteSocialLink(linkId: string): void {
  const allLinks = getAllStoredLinks();
  const updated = allLinks.filter((l) => l.id !== linkId);
  localStorage.setItem(LINKS_STORAGE_KEY, JSON.stringify(updated));
}

export function recordRealLinkClick(linkIdOrSlug: string): SocialLink | null {
  const allLinks = getAllStoredLinks();
  const now = new Date().toISOString();
  let matched: SocialLink | null = null;

  const updated = allLinks.map((link) => {
    if (link.id === linkIdOrSlug || link.slug === linkIdOrSlug) {
      matched = {
        ...link,
        clicks: link.clicks + 1,
        impressions: link.impressions + 1,
        lastClickedAt: now,
      };
      return matched;
    }
    return link;
  });

  if (matched) {
    localStorage.setItem(LINKS_STORAGE_KEY, JSON.stringify(updated));
    incrementTodayAnalytics();
  }
  return matched;
}

export function findLinkBySlug(slug: string): SocialLink | null {
  const allLinks = getAllStoredLinks();
  return allLinks.find((l) => l.slug === slug) || null;
}

export function getAnalyticsSeries(): AnalyticsDayPoint[] {
  try {
    const raw = localStorage.getItem(ANALYTICS_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(ANALYTICS_STORAGE_KEY, JSON.stringify(INITIAL_ANALYTICS_SERIES));
      return INITIAL_ANALYTICS_SERIES;
    }
    return JSON.parse(raw) as AnalyticsDayPoint[];
  } catch {
    return INITIAL_ANALYTICS_SERIES;
  }
}

function incrementTodayAnalytics(): void {
  const series = getAnalyticsSeries();
  if (series.length === 0) return;
  const lastIndex = series.length - 1;
  const updated = series.map((point, idx) =>
    idx === lastIndex
      ? {
          ...point,
          clicks: point.clicks + 1,
          impressions: point.impressions + 1,
        }
      : point
  );
  localStorage.setItem(ANALYTICS_STORAGE_KEY, JSON.stringify(updated));
}

export function buildShareableUrl(slug: string): string {
  const origin = window.location.origin;
  const pathname = window.location.pathname === '/' ? '' : window.location.pathname;
  return `${origin}${pathname}#/go/${slug}`;
}
