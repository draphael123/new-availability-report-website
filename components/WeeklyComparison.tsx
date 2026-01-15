"use client";

interface WeeklyComparisonProps {
  thisWeek: {
    avgDaysOut: number;
    immediatePercent: number;
    improvedCount: number;
  };
  lastWeek: {
    avgDaysOut: number;
    immediatePercent: number;
    improvedCount: number;
  };
}

export function WeeklyComparison({ thisWeek, lastWeek }: WeeklyComparisonProps) {
  const metrics = [
    {
      label: "Average Wait",
      thisWeek: `${thisWeek.avgDaysOut}d`,
      lastWeek: `${lastWeek.avgDaysOut}d`,
      change: lastWeek.avgDaysOut - thisWeek.avgDaysOut,
      isGoodWhenNegative: true,
      format: (v: number) => `${Math.abs(v).toFixed(1)}d`,
    },
    {
      label: "Immediate %",
      thisWeek: `${thisWeek.immediatePercent}%`,
      lastWeek: `${lastWeek.immediatePercent}%`,
      change: thisWeek.immediatePercent - lastWeek.immediatePercent,
      isGoodWhenNegative: false,
      format: (v: number) => `${Math.abs(v)}%`,
    },
    {
      label: "Improved",
      thisWeek: thisWeek.improvedCount.toString(),
      lastWeek: lastWeek.improvedCount.toString(),
      change: thisWeek.improvedCount - lastWeek.improvedCount,
      isGoodWhenNegative: false,
      format: (v: number) => Math.abs(v).toString(),
    },
  ];

  return (
    <div className="bg-gradient-to-br from-[#161618] to-[#1a1a1d] border border-zinc-800/50 rounded-xl p-6 mb-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="h-6 w-1 bg-gradient-to-b from-orange-400 to-pink-500 rounded-full" />
        <h3 className="text-lg font-medium text-white">Week-over-Week Comparison</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {metrics.map((metric) => {
          const isPositive = metric.isGoodWhenNegative
            ? metric.change > 0
            : metric.change > 0;
          const isNegative = metric.isGoodWhenNegative
            ? metric.change < 0
            : metric.change < 0;
          const isGood = metric.isGoodWhenNegative ? isPositive : isPositive;

          return (
            <div
              key={metric.label}
              className="bg-zinc-900/50 rounded-lg p-4 border border-zinc-800/30"
            >
              <div className="text-sm text-zinc-500 mb-2">{metric.label}</div>
              <div className="flex items-end justify-between">
                <div>
                  <div className="text-2xl font-semibold text-white">
                    {metric.thisWeek}
                  </div>
                  <div className="text-xs text-zinc-500">
                    vs {metric.lastWeek} last week
                  </div>
                </div>
                <div
                  className={`flex items-center gap-1 px-2 py-1 rounded-full text-sm font-medium ${
                    isGood
                      ? "bg-green-500/10 text-green-400"
                      : metric.change === 0
                      ? "bg-zinc-500/10 text-zinc-400"
                      : "bg-red-500/10 text-red-400"
                  }`}
                >
                  {metric.change !== 0 && (
                    <span>
                      {isGood ? "↑" : "↓"}
                    </span>
                  )}
                  <span>{metric.format(metric.change)}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

