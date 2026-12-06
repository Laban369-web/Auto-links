import React, { useMemo, useState } from 'react';
import { AnalyticsDayPoint, SocialLink } from '../types/links';
import { PLATFORM_MAP, PlatformIcon } from '../data/platforms';

interface AnalyticsChartProps {
  series: AnalyticsDayPoint[];
  links: SocialLink[];
}

export const AnalyticsChart: React.FC<AnalyticsChartProps> = ({ series, links }) => {
  const [range, setRange] = useState<'7d' | '14d'>('14d');
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const visibleSeries = useMemo(() => {
    return range === '7d' ? series.slice(-7) : series;
  }, [series, range]);

  const maxClicks = useMemo(() => {
    return Math.max(...visibleSeries.map((d) => d.clicks), 10);
  }, [visibleSeries]);

  const maxImpressions = useMemo(() => {
    return Math.max(...visibleSeries.map((d) => d.impressions), 20);
  }, [visibleSeries]);

  // SVG coordinate dimensions
  const width = 640;
  const height = 220;
  const padX = 16;
  const padTop = 20;
  const padBottom = 26;
  const plotW = width - padX * 2;
  const plotH = height - padTop - padBottom;

  const clickPoints = visibleSeries.map((d, i) => {
    const x =
      visibleSeries.length === 1
        ? padX + plotW / 2
        : padX + (i / (visibleSeries.length - 1)) * plotW;
    const y = padTop + plotH - (d.clicks / (maxClicks * 1.15)) * plotH;
    return { x, y, data: d };
  });

  const impressionPoints = visibleSeries.map((d, i) => {
    const x =
      visibleSeries.length === 1
        ? padX + plotW / 2
        : padX + (i / (visibleSeries.length - 1)) * plotW;
    const y = padTop + plotH - (d.impressions / (maxImpressions * 1.15)) * plotH;
    return { x, y, data: d };
  });

  const clickPath = clickPoints
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');

  const areaPath =
    clickPoints.length > 0
      ? `${clickPath} L ${clickPoints[clickPoints.length - 1].x.toFixed(1)} ${(
          padTop + plotH
        ).toFixed(1)} L ${clickPoints[0].x.toFixed(1)} ${(padTop + plotH).toFixed(1)} Z`
      : '';

  const impressionPath = impressionPoints
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');

  const activePoint =
    hoveredIdx !== null && clickPoints[hoveredIdx]
      ? clickPoints[hoveredIdx]
      : clickPoints[clickPoints.length - 1];

  // Top platforms by clicks
  const platformTotals = useMemo(() => {
    const totals = new Map<string, number>();
    for (const link of links) {
      totals.set(link.platform, (totals.get(link.platform) || 0) + link.clicks);
    }
    const entries = Array.from(totals.entries())
      .map(([platformId, totalClicks]) => ({
        platform: PLATFORM_MAP[platformId as keyof typeof PLATFORM_MAP],
        clicks: totalClicks,
      }))
      .filter((e) => Boolean(e.platform))
      .sort((a, b) => b.clicks - a.clicks);

    const topSum = Math.max(entries[0]?.clicks || 1, 1);
    return entries.slice(0, 5).map((e) => ({
      ...e,
      percentOfTop: Math.round((e.clicks / topSum) * 100),
    }));
  }, [links]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      {/* Main Time-Series Chart */}
      <div className="lg:col-span-8 rounded-2xl surface-card p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <div>
            <h3 className="font-display text-base sm:text-lg font-bold text-white">
              Click & Impression Overview
            </h3>
            <p className="text-xs text-zinc-400 mt-0.5">
              {activePoint ? (
                <>
                  <span>{activePoint.data.label}</span>
                  <span aria-hidden="true"> · </span>
                  <span className="font-mono text-violet-300 tabular-nums">
                    {activePoint.data.clicks.toLocaleString()} clicks
                  </span>
                  <span aria-hidden="true"> · </span>
                  <span className="font-mono text-blue-400 tabular-nums">
                    {activePoint.data.impressions.toLocaleString()} impressions
                  </span>
                </>
              ) : (
                'Real visitor traffic over time'
              )}
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 rounded-lg bg-[#060609] border border-white/[0.08] self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setRange('7d')}
              className={`px-3 py-1.5 min-h-[34px] rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                range === '7d'
                  ? 'bg-gradient-to-r from-violet-600/40 to-blue-600/40 text-white'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Last 7 Days
            </button>
            <button
              type="button"
              onClick={() => setRange('14d')}
              className={`px-3 py-1.5 min-h-[34px] rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                range === '14d'
                  ? 'bg-gradient-to-r from-violet-600/40 to-blue-600/40 text-white'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Last 14 Days
            </button>
          </div>
        </div>

        <div className="w-full overflow-hidden">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="w-full h-48 sm:h-56 overflow-visible"
            role="img"
            aria-label="Clicks and impressions trend chart"
          >
            <defs>
              <linearGradient id="clicksAreaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.42" />
                <stop offset="100%" stopColor="#2563eb" stopOpacity="0.0" />
              </linearGradient>
              <linearGradient id="clicksLineGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#a855f7" />
                <stop offset="100%" stopColor="#3b82f6" />
              </linearGradient>
            </defs>

            {/* Horizontal hairline gridlines */}
            {[0.25, 0.5, 0.75, 1].map((step) => {
              const y = padTop + plotH * (1 - step);
              return (
                <line
                  key={step}
                  x1={padX}
                  x2={width - padX}
                  y1={y}
                  y2={y}
                  stroke="rgba(255,255,255,0.06)"
                  strokeDasharray="3 4"
                />
              );
            })}

            {/* Impressions secondary dashed line */}
            {impressionPath && (
              <path
                d={impressionPath}
                fill="none"
                stroke="#3b82f6"
                strokeOpacity="0.45"
                strokeWidth="1.75"
                strokeDasharray="4 4"
              />
            )}

            {/* Clicks area + primary line */}
            {areaPath && <path d={areaPath} fill="url(#clicksAreaGrad)" />}
            {clickPath && (
              <path
                d={clickPath}
                fill="none"
                stroke="url(#clicksLineGrad)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}

            {/* Interactive vertical hit zones & nodes */}
            {clickPoints.map((pt, i) => {
              const isActive =
                hoveredIdx === i || (hoveredIdx === null && i === clickPoints.length - 1);
              return (
                <g
                  key={pt.data.date}
                  onMouseEnter={() => setHoveredIdx(i)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  onClick={() => setHoveredIdx(i)}
                  className="cursor-pointer"
                >
                  <rect
                    x={pt.x - plotW / Math.max(clickPoints.length * 2, 2)}
                    y={0}
                    width={plotW / Math.max(clickPoints.length, 1)}
                    height={height}
                    fill="transparent"
                  />
                  {isActive && (
                    <line
                      x1={pt.x}
                      x2={pt.x}
                      y1={padTop}
                      y2={padTop + plotH}
                      stroke="rgba(168,85,247,0.35)"
                      strokeWidth="1"
                    />
                  )}
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={isActive ? 5 : 3}
                    fill={isActive ? '#ffffff' : '#8b5cf6'}
                    stroke={isActive ? '#8b5cf6' : '#0b0b10'}
                    strokeWidth="2"
                  />
                </g>
              );
            })}

            {/* X-axis labels */}
            {clickPoints.map((pt, idx) => {
              const showLabel =
                visibleSeries.length <= 7 ||
                idx === 0 ||
                idx === Math.floor(visibleSeries.length / 2) ||
                idx === visibleSeries.length - 1;
              if (!showLabel) return null;
              return (
                <text
                  key={`lbl-${pt.data.date}`}
                  x={pt.x}
                  y={height - 4}
                  textAnchor={
                    idx === 0
                      ? 'start'
                      : idx === visibleSeries.length - 1
                        ? 'end'
                        : 'middle'
                  }
                  fill="#71717a"
                  fontSize="11"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {pt.data.label}
                </text>
              );
            })}
          </svg>
        </div>

        <div className="mt-3 flex items-center gap-6 text-xs text-zinc-400">
          <span className="inline-flex items-center gap-2">
            <span className="h-0.5 w-4 bg-gradient-to-r from-violet-500 to-blue-500 rounded" />
            <span>Verified Clicks</span>
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-0.5 w-4 border-t-2 border-dashed border-blue-500/60" />
            <span>Impressions</span>
          </span>
        </div>
      </div>

      {/* Top Platforms Breakdown */}
      <div className="lg:col-span-4 rounded-2xl surface-card p-5 sm:p-6 flex flex-col justify-between">
        <div>
          <h3 className="font-display text-base sm:text-lg font-bold text-white">
            Top Platforms
          </h3>
          <p className="text-xs text-zinc-400 mt-0.5">Click distribution across networks</p>

          {platformTotals.length === 0 ? (
            <p className="mt-8 text-sm text-zinc-500">
              Create your first social link to see platform performance here.
            </p>
          ) : (
            <div className="mt-5 space-y-4">
              {platformTotals.map(({ platform, clicks, percentOfTop }) => (
                <div key={platform.id} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2 text-zinc-200 font-medium">
                      <span style={{ color: platform.accentColor }}>
                        <PlatformIcon platform={platform.id} className="w-3.5 h-3.5" />
                      </span>
                      <span>{platform.name}</span>
                    </div>
                    <span className="font-mono text-zinc-300 tabular-nums">
                      {clicks.toLocaleString()}
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-white/[0.06] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-violet-600 to-blue-500 transition-all duration-300"
                      style={{ width: `${Math.max(percentOfTop, 6)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <p className="mt-6 pt-4 border-t border-white/[0.06] text-[11px] text-zinc-500">
          Updates automatically when real visitors click your generated links.
        </p>
      </div>
    </div>
  );
};
