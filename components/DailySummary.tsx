"use client";

import { AvailabilityEntry } from "@/lib/types";
import { formatLastUpdated } from "@/lib/utils";

interface DailySummaryProps {
  locations: AvailabilityEntry[];
  lastUpdated: string;
}

export function DailySummary({ locations, lastUpdated }: DailySummaryProps) {
  // Calculate daily stats
  const improved = locations.filter((l) => l.change === "improved");
  const worsened = locations.filter((l) => l.change === "worsened");
  const stable = locations.filter((l) => l.change === "stable");
  
  const immediate = locations.filter((l) => l.daysOut <= 3);
  const soon = locations.filter((l) => l.daysOut > 3 && l.daysOut <= 7);
  const delayed = locations.filter((l) => l.daysOut > 7);

  // Find best and worst performers
  const sortedByDays = [...locations].sort((a, b) => a.daysOut - b.daysOut);
  const bestAvailability = sortedByDays.slice(0, 5);
  const worstAvailability = sortedByDays.slice(-5).reverse();

  // Top improvers (those that improved)
  const topImprovers = improved.slice(0, 5);

  // Those that worsened
  const declines = worsened.slice(0, 5);

  const scrapeDate = new Date(lastUpdated);
  const formattedDate = scrapeDate.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="mb-12">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="h-8 w-1 bg-gradient-to-b from-amber-400 to-orange-500 rounded-full" />
          <div>
            <h2 className="text-2xl font-semibold text-white">Daily Summary</h2>
            <p className="text-sm text-zinc-500">Report generated {formattedDate}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs text-zinc-500 bg-zinc-900/50 px-3 py-1.5 rounded-full border border-zinc-800/50">
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>Updated daily at ~3:15 AM ET</span>
        </div>
      </div>

      {/* Summary Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {/* Today's Snapshot */}
        <div className="bg-gradient-to-br from-[#161618] to-[#1a1a1d] border border-zinc-800/50 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="p-2 rounded-lg bg-blue-500/10">
              <svg className="w-4 h-4 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <h3 className="text-sm font-medium text-zinc-400">Today&apos;s Snapshot</h3>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-zinc-500 text-sm">Immediate (1-3d)</span>
              <span className="text-green-400 font-semibold">{immediate.length}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-zinc-500 text-sm">Soon (4-7d)</span>
              <span className="text-yellow-400 font-semibold">{soon.length}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-zinc-500 text-sm">Delayed (8+d)</span>
              <span className="text-red-400 font-semibold">{delayed.length}</span>
            </div>
          </div>
        </div>

        {/* Changes Today */}
        <div className="bg-gradient-to-br from-[#161618] to-[#1a1a1d] border border-zinc-800/50 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="p-2 rounded-lg bg-purple-500/10">
              <svg className="w-4 h-4 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
              </svg>
            </div>
            <h3 className="text-sm font-medium text-zinc-400">Changes Today</h3>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-zinc-500 text-sm flex items-center gap-1.5">
                <span className="text-green-400">↑</span> Improved
              </span>
              <span className="text-green-400 font-semibold">{improved.length}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-zinc-500 text-sm flex items-center gap-1.5">
                <span className="text-zinc-400">→</span> Stable
              </span>
              <span className="text-zinc-400 font-semibold">{stable.length}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-zinc-500 text-sm flex items-center gap-1.5">
                <span className="text-red-400">↓</span> Worsened
              </span>
              <span className="text-red-400 font-semibold">{worsened.length}</span>
            </div>
          </div>
        </div>

        {/* Top Improvers */}
        <div className="bg-gradient-to-br from-[#161618] to-[#1a1a1d] border border-zinc-800/50 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="p-2 rounded-lg bg-green-500/10">
              <svg className="w-4 h-4 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
            <h3 className="text-sm font-medium text-zinc-400">Improved Today</h3>
          </div>
          {topImprovers.length > 0 ? (
            <div className="space-y-1.5">
              {topImprovers.map((entry) => (
                <div key={entry.id} className="flex justify-between items-center">
                  <span className="text-zinc-300 text-sm truncate pr-2">{entry.name}</span>
                  <span className="text-green-400 text-xs font-medium whitespace-nowrap">{entry.daysOut}d</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-zinc-500 text-sm">No improvements today</p>
          )}
        </div>

        {/* Declined Today */}
        <div className="bg-gradient-to-br from-[#161618] to-[#1a1a1d] border border-zinc-800/50 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="p-2 rounded-lg bg-red-500/10">
              <svg className="w-4 h-4 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
              </svg>
            </div>
            <h3 className="text-sm font-medium text-zinc-400">Worsened Today</h3>
          </div>
          {declines.length > 0 ? (
            <div className="space-y-1.5">
              {declines.map((entry) => (
                <div key={entry.id} className="flex justify-between items-center">
                  <span className="text-zinc-300 text-sm truncate pr-2">{entry.name}</span>
                  <span className="text-red-400 text-xs font-medium whitespace-nowrap">{entry.daysOut}d</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-zinc-500 text-sm">No declines today 🎉</p>
          )}
        </div>
      </div>

      {/* Key Highlights Banner */}
      <div className="bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-red-500/10 border border-amber-500/20 rounded-xl p-6">
        <div className="flex items-start gap-4">
          <div className="p-3 rounded-xl bg-amber-500/20 shrink-0">
            <svg className="w-6 h-6 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-white mb-2">Key Highlights</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
              <div className="flex items-start gap-2">
                <span className="text-green-400 mt-0.5">✓</span>
                <span className="text-zinc-300">
                  <strong className="text-white">{Math.round((immediate.length / locations.length) * 100)}%</strong> of locations have immediate availability (within 3 days)
                </span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-blue-400 mt-0.5">📊</span>
                <span className="text-zinc-300">
                  Average wait time is <strong className="text-white">{(locations.reduce((sum, l) => sum + l.daysOut, 0) / locations.length).toFixed(1)} days</strong>
                </span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-purple-400 mt-0.5">📈</span>
                <span className="text-zinc-300">
                  <strong className="text-white">{improved.length}</strong> locations improved, <strong className="text-white">{worsened.length}</strong> worsened since yesterday
                </span>
              </div>
              {bestAvailability[0] && (
                <div className="flex items-start gap-2">
                  <span className="text-emerald-400 mt-0.5">🏆</span>
                  <span className="text-zinc-300">
                    Best availability: <strong className="text-white">{bestAvailability.filter(l => l.daysOut === 1).length}</strong> locations with next-day appointments
                  </span>
                </div>
              )}
              {worstAvailability[0] && (
                <div className="flex items-start gap-2">
                  <span className="text-orange-400 mt-0.5">⏳</span>
                  <span className="text-zinc-300">
                    Longest wait: <strong className="text-white">{worstAvailability[0].name}</strong> ({worstAvailability[0].daysOut} days)
                  </span>
                </div>
              )}
              <div className="flex items-start gap-2">
                <span className="text-cyan-400 mt-0.5">🕐</span>
                <span className="text-zinc-300">
                  Data scraped at <strong className="text-white">{formatLastUpdated(lastUpdated)}</strong>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Best & Worst Availability Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        {/* Best Availability */}
        <div className="bg-gradient-to-br from-[#161618] to-[#1a1a1d] border border-zinc-800/50 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="p-2 rounded-lg bg-emerald-500/10">
              <svg className="w-4 h-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
              </svg>
            </div>
            <h3 className="text-sm font-medium text-zinc-400">Best Availability (Next Day)</h3>
          </div>
          <div className="space-y-2">
            {bestAvailability.filter(l => l.daysOut === 1).slice(0, 8).map((entry, index) => (
              <div key={entry.id} className="flex items-center justify-between py-1.5 border-b border-zinc-800/30 last:border-0">
                <div className="flex items-center gap-3">
                  <span className="text-xs text-zinc-600 w-4">{index + 1}.</span>
                  <div>
                    <span className="text-zinc-200 text-sm">{entry.name}</span>
                    {entry.location && (
                      <span className="text-zinc-500 text-xs ml-2">({entry.location})</span>
                    )}
                  </div>
                </div>
                <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-green-500/10 text-green-400">
                  {entry.daysOut} day
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Longest Wait Times */}
        <div className="bg-gradient-to-br from-[#161618] to-[#1a1a1d] border border-zinc-800/50 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="p-2 rounded-lg bg-orange-500/10">
              <svg className="w-4 h-4 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-sm font-medium text-zinc-400">Longest Wait Times</h3>
          </div>
          <div className="space-y-2">
            {worstAvailability.slice(0, 8).map((entry, index) => (
              <div key={entry.id} className="flex items-center justify-between py-1.5 border-b border-zinc-800/30 last:border-0">
                <div className="flex items-center gap-3">
                  <span className="text-xs text-zinc-600 w-4">{index + 1}.</span>
                  <div>
                    <span className="text-zinc-200 text-sm">{entry.name}</span>
                    {entry.location && (
                      <span className="text-zinc-500 text-xs ml-2">({entry.location})</span>
                    )}
                  </div>
                </div>
                <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                  entry.daysOut > 7 
                    ? "bg-red-500/10 text-red-400" 
                    : entry.daysOut > 3 
                    ? "bg-yellow-500/10 text-yellow-400"
                    : "bg-green-500/10 text-green-400"
                }`}>
                  {entry.daysOut} days
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

