"use client";

import { AvailabilityEntry, Summary } from "@/lib/types";

interface SummaryStatsProps {
  summary: Summary;
  locations: AvailabilityEntry[];
}

export function SummaryStats({ summary, locations }: SummaryStatsProps) {
  const improvedCount = locations.filter((l) => l.change === "improved").length;
  const worsenedCount = locations.filter((l) => l.change === "worsened").length;

  const stats = [
    {
      label: "Total Locations",
      value: summary.total,
      icon: (
        <svg
          className="w-5 h-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
          />
        </svg>
      ),
      gradient: "from-blue-500 to-cyan-500",
      bgGradient: "from-blue-500/10 to-cyan-500/10",
    },
    {
      label: "Immediate Availability",
      value: summary.immediateAvailability,
      subtext: `${Math.round((summary.immediateAvailability / summary.total) * 100)}% of total`,
      icon: (
        <svg
          className="w-5 h-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
      gradient: "from-green-500 to-emerald-500",
      bgGradient: "from-green-500/10 to-emerald-500/10",
    },
    {
      label: "Average Wait",
      value: `${summary.averageDaysOut}`,
      suffix: "days",
      subtext: `Best: ${summary.bestDays}d | Worst: ${summary.worstDays}d`,
      icon: (
        <svg
          className="w-5 h-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
      gradient: "from-yellow-500 to-orange-500",
      bgGradient: "from-yellow-500/10 to-orange-500/10",
    },
    {
      label: "Today's Changes",
      value: `+${improvedCount}`,
      subtext: `${worsenedCount > 0 ? `-${worsenedCount} worsened` : "No declines"}`,
      icon: (
        <svg
          className="w-5 h-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
          />
        </svg>
      ),
      gradient: "from-purple-500 to-pink-500",
      bgGradient: "from-purple-500/10 to-pink-500/10",
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {stats.map((stat, index) => (
        <div
          key={stat.label}
          className={`relative overflow-hidden bg-gradient-to-br ${stat.bgGradient} border border-zinc-800/50 rounded-xl p-5 transition-all hover:border-zinc-700/50 hover:scale-[1.02] group`}
          style={{ animationDelay: `${index * 50}ms` }}
        >
          {/* Gradient accent line */}
          <div
            className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${stat.gradient} opacity-60`}
          />

          <div className="flex items-center gap-3 mb-3">
            <div
              className={`p-2 rounded-lg bg-gradient-to-br ${stat.gradient} text-white shadow-lg`}
            >
              {stat.icon}
            </div>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-semibold text-white">{stat.value}</span>
            {stat.suffix && (
              <span className="text-lg text-zinc-400">{stat.suffix}</span>
            )}
          </div>
          <div className="text-sm text-zinc-500 mt-1">{stat.label}</div>
          {stat.subtext && (
            <div className="text-xs text-zinc-600 mt-1">{stat.subtext}</div>
          )}
        </div>
      ))}
    </div>
  );
}
