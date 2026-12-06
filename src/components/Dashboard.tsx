import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  BarChart3,
  Check,
  Copy,
  ExternalLink,
  LayoutDashboard,
  Link2,
  LogOut,
  Plus,
  Search,
  Share2,
  Trash2,
} from 'lucide-react';
import {
  AnalyticsDayPoint,
  SocialLink,
  SocialPlatformId,
  UserProfile,
} from '../types/links';
import { PLATFORM_MAP, PlatformIcon, SOCIAL_PLATFORMS } from '../data/platforms';
import { AnalyticsChart } from './AnalyticsChart';
import { LinkGenerator } from './LinkGenerator';
import { buildShareableUrl } from '../services/linksService';

type DashboardTab = 'overview' | 'links' | 'create' | 'analytics';

interface DashboardProps {
  user: UserProfile;
  links: SocialLink[];
  analyticsSeries: AnalyticsDayPoint[];
  onCreateLink: (payload: {
    name: string;
    platform: SocialPlatformId;
    destinationUrl: string;
    customSlug?: string;
  }) => SocialLink;
  onTrackClick: (linkId: string) => void;
  onDeleteLink: (linkId: string) => void;
  onLogout: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  user,
  links,
  analyticsSeries,
  onCreateLink,
  onTrackClick,
  onDeleteLink,
  onLogout,
}) => {
  const [activeTab, setActiveTab] = useState<DashboardTab>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [platformFilter, setPlatformFilter] = useState<SocialPlatformId | 'all'>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2200);
  };

  const totals = useMemo(() => {
    const totalLinks = links.length;
    const totalClicks = links.reduce((sum, l) => sum + l.clicks, 0);
    const totalImpressions = links.reduce((sum, l) => sum + l.impressions, 0);
    const ctr =
      totalImpressions > 0 ? ((totalClicks / totalImpressions) * 100).toFixed(1) : '0.0';
    return { totalLinks, totalClicks, totalImpressions, ctr };
  }, [links]);

  const filteredLinks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return links.filter((link) => {
      const matchesPlatform = platformFilter === 'all' || link.platform === platformFilter;
      const matchesQuery =
        !q ||
        link.name.toLowerCase().includes(q) ||
        link.slug.toLowerCase().includes(q) ||
        link.destinationUrl.toLowerCase().includes(q) ||
        PLATFORM_MAP[link.platform].name.toLowerCase().includes(q);
      return matchesPlatform && matchesQuery;
    });
  }, [links, searchQuery, platformFilter]);

  const recentLinks = useMemo(() => filteredLinks.slice(0, 5), [filteredLinks]);

  const handleCopyLink = (link: SocialLink) => {
    const url = buildShareableUrl(link.slug);
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopiedId(link.id);
    showToast(`Copied ${link.name}`);
    setTimeout(() => setCopiedId(null), 1600);
  };

  const handleShareLink = async (link: SocialLink) => {
    const url = buildShareableUrl(link.slug);
    if (navigator.share) {
      try {
        await navigator.share({
          title: link.name,
          text: `${link.name} — ${PLATFORM_MAP[link.platform].name}`,
          url,
        });
        return;
      } catch {
        // Fallback to copy
      }
    }
    handleCopyLink(link);
  };

  const navItems: Array<{ id: DashboardTab; label: string; icon: React.ReactNode }> = [
    { id: 'overview', label: 'Overview', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'links', label: 'My Links', icon: <Link2 className="w-4 h-4" /> },
    { id: 'create', label: 'Create Link', icon: <Plus className="w-4 h-4" /> },
    { id: 'analytics', label: 'Analytics', icon: <BarChart3 className="w-4 h-4" /> },
  ];

  const renderLinksList = (items: SocialLink[], emptyTitle: string) => {
    if (items.length === 0) {
      return (
        <div className="rounded-2xl surface-card p-8 text-center space-y-3">
          <p className="font-display text-base font-semibold text-white">{emptyTitle}</p>
          <p className="text-sm text-zinc-400 max-w-md mx-auto">
            Create a social media link to start tracking real visitor clicks across any of
            the 11 supported networks.
          </p>
          <button
            type="button"
            onClick={() => setActiveTab('create')}
            className="inline-flex items-center justify-center gap-2 glow-btn min-h-[44px] px-5 rounded-xl text-sm font-semibold text-white mt-2"
          >
            <Plus className="w-4 h-4" />
            <span>Create New Link</span>
          </button>
        </div>
      );
    }

    return (
      <>
        {/* Mobile & Tablet Card Stack (Android optimized) */}
        <div className="space-y-3 lg:hidden">
          {items.map((link) => {
            const platform = PLATFORM_MAP[link.platform];
            const shortUrl = buildShareableUrl(link.slug);
            return (
              <div key={link.id} className="rounded-2xl surface-card p-4 space-y-3.5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.04] border border-white/[0.08]"
                      style={{ color: platform.accentColor }}
                    >
                      <PlatformIcon platform={link.platform} className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-display text-sm font-bold text-white truncate">
                        {link.name}
                      </p>
                      <p className="text-xs text-zinc-400 truncate">
                        {platform.name} · <span className="font-mono text-violet-300">/{link.slug}</span>
                      </p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-mono text-sm font-bold text-white tabular-nums">
                      {link.clicks.toLocaleString()}
                    </p>
                    <p className="text-[11px] text-zinc-500">clicks</p>
                  </div>
                </div>

                <div className="text-xs text-zinc-500 truncate bg-[#060609] rounded-lg px-3 py-2 border border-white/[0.06] font-mono">
                  {link.destinationUrl}
                </div>

                <div className="flex items-center justify-between gap-2 text-xs text-zinc-400">
                  <span className="font-mono tabular-nums">
                    {link.impressions.toLocaleString()} impressions
                  </span>
                  <span className="font-mono truncate max-w-[160px] text-zinc-500">
                    {shortUrl.replace(/^https?:\/\//, '')}
                  </span>
                </div>

                <div className="grid grid-cols-4 gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => handleCopyLink(link)}
                    className="flex items-center justify-center gap-1 min-h-[44px] rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs font-medium text-zinc-200"
                    aria-label={`Copy ${link.name}`}
                  >
                    {copiedId === link.id ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                    <span>Copy</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleShareLink(link)}
                    className="flex items-center justify-center gap-1 min-h-[44px] rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs font-medium text-zinc-200"
                    aria-label={`Share ${link.name}`}
                  >
                    <Share2 className="w-4 h-4" />
                    <span>Share</span>
                  </button>
                  <a
                    href={link.destinationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      onTrackClick(link.id);
                      showToast(`Click recorded for ${link.name}`);
                    }}
                    className="flex items-center justify-center gap-1 min-h-[44px] rounded-xl bg-violet-600/25 hover:bg-violet-600/35 border border-violet-500/40 text-xs font-semibold text-white"
                  >
                    <span>Visit</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => onDeleteLink(link.id)}
                    className="flex items-center justify-center min-h-[44px] rounded-xl bg-white/[0.03] hover:bg-red-500/15 border border-white/[0.08] hover:border-red-500/30 text-zinc-400 hover:text-red-300 transition-colors"
                    aria-label={`Delete ${link.name}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Desktop Data Table */}
        <div className="hidden lg:block rounded-2xl surface-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/[0.08] text-xs font-medium text-zinc-400">
                  <th className="py-3.5 px-5">Link & Platform</th>
                  <th className="py-3.5 px-4">Short Handle</th>
                  <th className="py-3.5 px-4">Destination URL</th>
                  <th className="py-3.5 px-4 text-right">Clicks</th>
                  <th className="py-3.5 px-4 text-right">Impressions</th>
                  <th className="py-3.5 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-sm">
                {items.map((link) => {
                  const platform = PLATFORM_MAP[link.platform];
                  return (
                    <tr
                      key={link.id}
                      className="hover:bg-white/[0.025] transition-colors"
                    >
                      <td className="py-3.5 px-5">
                        <div className="flex items-center gap-3">
                          <span
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/[0.04] border border-white/[0.08]"
                            style={{ color: platform.accentColor }}
                          >
                            <PlatformIcon platform={link.platform} className="w-4 h-4" />
                          </span>
                          <div className="min-w-0">
                            <p className="font-medium text-white truncate max-w-[220px]">
                              {link.name}
                            </p>
                            <p className="text-xs text-zinc-500">{platform.name}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 font-mono text-xs text-violet-300 whitespace-nowrap">
                        #/go/{link.slug}
                      </td>
                      <td className="py-3.5 px-4">
                        <a
                          href={link.destinationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => {
                            onTrackClick(link.id);
                            showToast(`Click recorded for ${link.name}`);
                          }}
                          className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white max-w-[240px] truncate"
                        >
                          <span className="truncate">{link.destinationUrl}</span>
                          <ExternalLink className="w-3 h-3 shrink-0" />
                        </a>
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono font-semibold text-white tabular-nums">
                        {link.clicks.toLocaleString()}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono text-zinc-400 tabular-nums">
                        {link.impressions.toLocaleString()}
                      </td>
                      <td className="py-3.5 px-5">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleCopyLink(link)}
                            className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.08] text-xs font-medium text-zinc-200 transition-colors"
                            title="Copy shareable link"
                          >
                            {copiedId === link.id ? (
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
                          <button
                            type="button"
                            onClick={() => handleShareLink(link)}
                            className="inline-flex items-center justify-center h-9 w-9 rounded-lg bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.08] text-zinc-300 transition-colors"
                            aria-label={`Share ${link.name}`}
                            title="Share link"
                          >
                            <Share2 className="w-3.5 h-3.5" />
                          </button>
                          <a
                            href={link.destinationUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => {
                              onTrackClick(link.id);
                              showToast(`Click recorded for ${link.name}`);
                            }}
                            className="inline-flex items-center gap-1 h-9 px-3 rounded-lg bg-violet-600/25 hover:bg-violet-600/40 border border-violet-500/40 text-xs font-semibold text-white transition-colors"
                            title="Open destination & record real click"
                          >
                            <span>Open</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                          <button
                            type="button"
                            onClick={() => onDeleteLink(link.id)}
                            className="inline-flex items-center justify-center h-9 w-9 rounded-lg hover:bg-red-500/15 text-zinc-500 hover:text-red-300 transition-colors"
                            aria-label={`Delete ${link.name}`}
                            title="Delete link"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </>
    );
  };

  return (
    <div className="min-h-screen bg-[#050507] text-[#F4F4F8] flex flex-col lg:flex-row">
      {/* Desktop Sidebar (240px) */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 border-r border-white/[0.08] bg-[#07070b]">
        <div className="flex h-16 items-center gap-2.5 px-6 border-b border-white/[0.08]">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 to-blue-600">
            <Link2 className="h-4 w-4 text-white" />
          </span>
          <span className="font-display text-base font-bold tracking-tight text-white whitespace-nowrap">
            TREAS AUTO LINKS
          </span>
        </div>

        <nav className="flex-1 px-3 py-5 space-y-1" aria-label="Dashboard Sidebar">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`flex w-full items-center gap-3 min-h-[44px] px-3.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-gradient-to-r from-violet-600/25 to-blue-600/20 text-white border border-violet-500/35'
                    : 'text-zinc-400 hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/[0.08] space-y-3">
          <div className="px-2">
            <p className="text-sm font-semibold text-white truncate">{user.name}</p>
            <p className="text-xs text-zinc-500 truncate">{user.email}</p>
          </div>
          <button
            type="button"
            onClick={onLogout}
            className="flex w-full items-center gap-2.5 min-h-[42px] px-3 rounded-xl border border-white/[0.08] bg-white/[0.02] hover:bg-white/[0.06] text-xs font-medium text-zinc-300 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-64 flex flex-col min-h-screen pb-20 lg:pb-10">
        {/* Compact Sticky Mobile Top App Bar (48px) */}
        <header className="sticky top-0 z-30 flex lg:hidden h-12 items-center justify-between px-4 border-b border-white/[0.08] bg-[#050507]/90 backdrop-blur-xl">
          <div className="flex items-center gap-2 min-w-0">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-violet-600 to-blue-600">
              <Link2 className="h-3.5 w-3.5 text-white" />
            </span>
            <span className="font-display text-sm font-bold text-white truncate">
              TREAS AUTO LINKS
            </span>
          </div>
          <button
            type="button"
            onClick={onLogout}
            className="inline-flex items-center gap-1.5 min-h-[36px] px-2.5 rounded-lg text-xs font-medium text-zinc-300 hover:text-white hover:bg-white/[0.06]"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </header>

        {/* Desktop Header */}
        <header className="hidden lg:flex h-16 items-center justify-between px-8 border-b border-white/[0.08] bg-[#050507]/85 backdrop-blur-xl sticky top-0 z-20">
          <div className="text-sm text-zinc-400">
            <span>Workspace</span>
            <span className="mx-2 text-zinc-600">/</span>
            <span className="text-white font-medium capitalize">{activeTab}</span>
          </div>
          <button
            type="button"
            onClick={() => setActiveTab('create')}
            className="inline-flex items-center gap-2 glow-btn min-h-[40px] px-4 rounded-xl text-sm font-semibold text-white whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            <span>Create New Link</span>
          </button>
        </header>

        {/* Main Viewport */}
        <main className="flex-1 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-7">
          {/* Welcome Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Welcome back, {user.name.split(' ')[0]}
              </h1>
              <p className="text-sm text-zinc-400 mt-1">
                Manage your social destinations and track authentic visitor engagement.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveTab('create')}
              className="inline-flex lg:hidden items-center justify-center gap-2 glow-btn min-h-[46px] px-5 rounded-xl text-sm font-semibold text-white whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              <span>Create New Link</span>
            </button>
          </div>

          {/* 4 KPI Summary Cards */}
          {activeTab !== 'create' && (
            <section aria-label="Key Metrics" className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              <div className="rounded-2xl surface-card p-4 sm:p-5">
                <p className="text-xs text-zinc-400">Total Links Created</p>
                <p className="font-mono text-2xl sm:text-3xl font-bold text-white tabular-nums mt-1.5">
                  {totals.totalLinks.toLocaleString()}
                </p>
                <p className="text-[11px] text-zinc-500 mt-1">Across 11 platforms</p>
              </div>
              <div className="rounded-2xl surface-card p-4 sm:p-5">
                <p className="text-xs text-zinc-400">Total Clicks</p>
                <p className="font-mono text-2xl sm:text-3xl font-bold text-violet-300 tabular-nums mt-1.5">
                  {totals.totalClicks.toLocaleString()}
                </p>
                <p className="text-[11px] text-zinc-500 mt-1">Verified redirects</p>
              </div>
              <div className="rounded-2xl surface-card p-4 sm:p-5">
                <p className="text-xs text-zinc-400">Total Impressions</p>
                <p className="font-mono text-2xl sm:text-3xl font-bold text-blue-400 tabular-nums mt-1.5">
                  {totals.totalImpressions.toLocaleString()}
                </p>
                <p className="text-[11px] text-zinc-500 mt-1">Link views recorded</p>
              </div>
              <div className="rounded-2xl surface-card p-4 sm:p-5">
                <p className="text-xs text-zinc-400">Avg. Click Rate</p>
                <p className="font-mono text-2xl sm:text-3xl font-bold text-white tabular-nums mt-1.5">
                  {totals.ctr}%
                </p>
                <p className="text-[11px] text-zinc-500 mt-1">Clicks per impression</p>
              </div>
            </section>
          )}

          {/* TAB: CREATE LINK */}
          {activeTab === 'create' && (
            <LinkGenerator onCreateLink={onCreateLink} onTrackClick={onTrackClick} />
          )}

          {/* TAB: OVERVIEW */}
          {activeTab === 'overview' && (
            <>
              <AnalyticsChart series={analyticsSeries} links={links} />

              <section className="space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h2 className="font-display text-lg font-bold text-white">Recent Links</h2>
                    <p className="text-xs text-zinc-400">
                      Click Open or Visit on any link to test real click tracking.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('links')}
                    className="text-xs sm:text-sm font-medium text-violet-300 hover:text-white transition-colors min-h-[40px] px-2"
                  >
                    View All ({links.length})
                  </button>
                </div>

                {renderLinksList(recentLinks, 'No links created yet')}
              </section>
            </>
          )}

          {/* TAB: ANALYTICS */}
          {activeTab === 'analytics' && (
            <div className="space-y-6">
              <AnalyticsChart series={analyticsSeries} links={links} />
              <div className="rounded-2xl surface-card p-5 sm:p-6">
                <h3 className="font-display text-base font-bold text-white mb-4">
                  Top Performing Social Links
                </h3>
                <div className="space-y-3">
                  {[...links]
                    .sort((a, b) => b.clicks - a.clicks)
                    .slice(0, 6)
                    .map((item) => {
                      const p = PLATFORM_MAP[item.platform];
                      const linkCtr =
                        item.impressions > 0
                          ? ((item.clicks / item.impressions) * 100).toFixed(1)
                          : '0.0';
                      return (
                        <div
                          key={item.id}
                          className="flex items-center justify-between gap-4 py-2.5 border-b border-white/[0.06] last:border-0"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span style={{ color: p.accentColor }} className="shrink-0">
                              <PlatformIcon platform={item.platform} className="w-4 h-4" />
                            </span>
                            <div className="min-w-0">
                              <p className="text-sm font-medium text-white truncate">
                                {item.name}
                              </p>
                              <p className="text-xs text-zinc-500">
                                {p.name} · {linkCtr}% CTR
                              </p>
                            </div>
                          </div>
                          <div className="text-right shrink-0">
                            <p className="font-mono text-sm font-semibold text-white tabular-nums">
                              {item.clicks.toLocaleString()} clicks
                            </p>
                            <p className="font-mono text-xs text-zinc-500 tabular-nums">
                              {item.impressions.toLocaleString()} impr.
                            </p>
                          </div>
                        </div>
                      );
                    })}
                </div>
              </div>
            </div>
          )}

          {/* TAB: MY LINKS */}
          {activeTab === 'links' && (
            <section className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by link name, slug, or platform..."
                    className="w-full min-h-[46px] rounded-xl bg-[#0b0b10] border border-white/10 pl-10 pr-4 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-violet-500"
                  />
                </div>
                <select
                  aria-label="Filter by platform"
                  value={platformFilter}
                  onChange={(e) =>
                    setPlatformFilter(e.target.value as SocialPlatformId | 'all')
                  }
                  className="min-h-[46px] rounded-xl bg-[#0b0b10] border border-white/10 px-4 text-sm text-white focus:outline-none focus:border-violet-500"
                >
                  <option value="all">All Platforms ({links.length})</option>
                  {SOCIAL_PLATFORMS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>

              {renderLinksList(
                filteredLinks,
                searchQuery || platformFilter !== 'all'
                  ? 'No matching links found'
                  : 'No links created yet'
              )}
            </section>
          )}
        </main>
      </div>

      {/* Android Mobile Fixed Bottom Tab Bar (56px height) */}
      <nav
        className="fixed bottom-0 left-0 right-0 z-40 lg:hidden border-t border-white/[0.09] bg-[#07070b]/95 backdrop-blur-xl pb-safe"
        aria-label="Mobile Dashboard Navigation"
      >
        <div className="grid grid-cols-4 h-14">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors ${
                  isActive ? 'text-violet-300' : 'text-zinc-400 hover:text-white'
                }`}
              >
                <span
                  className={`p-1 rounded-lg ${
                    isActive ? 'bg-violet-600/25 text-violet-300' : ''
                  }`}
                >
                  {item.icon}
                </span>
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Non-blocking Toast */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-18 lg:bottom-6 right-4 sm:right-6 z-50 rounded-xl border border-violet-500/40 bg-[#111118]/95 backdrop-blur-md px-4 py-3 text-xs sm:text-sm font-medium text-white shadow-xl"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
};
