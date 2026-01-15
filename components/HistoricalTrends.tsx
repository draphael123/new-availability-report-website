"use client";

import { useMemo, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  Legend,
  ComposedChart,
  Bar,
} from "recharts";

interface Snapshot {
  date: string;
  scrapedAt: string;
  summary: {
    total: number;
    averageDaysOut: number;
    immediateCount: number;
    soonCount: number;
    delayedCount: number;
  };
  changes: {
    improved: number;
    stable: number;
    worsened: number;
  };
}

interface LocationHistory {
  name: string;
  category: string;
  history: { date: string; daysOut: number; change: string }[];
}

interface HistoricalTrendsProps {
  snapshots: Snapshot[];
  locationHistory: Record<string, LocationHistory>;
}

const COLORS = {
  green: "#22c55e",
  yellow: "#eab308",
  red: "#ef4444",
  blue: "#3b82f6",
  purple: "#a855f7",
  cyan: "#06b6d4",
  pink: "#ec4899",
  orange: "#f97316",
};

const formatDate = (dateStr: string) => {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
};

export function HistoricalTrends({ snapshots, locationHistory }: HistoricalTrendsProps) {
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);

  // Prepare chart data
  const trendData = useMemo(() => {
    return snapshots.map((s) => ({
      date: formatDate(s.date),
      fullDate: s.date,
      avgDays: s.summary.averageDaysOut,
      immediate: s.summary.immediateCount,
      soon: s.summary.soonCount,
      delayed: s.summary.delayedCount,
      improved: s.changes.improved,
      worsened: -s.changes.worsened, // Negative for visualization
      total: s.summary.total,
    }));
  }, [snapshots]);

  // Get locations with significant changes (for highlighting)
  const notableLocations = useMemo(() => {
    const notable: { id: string; name: string; category: string; trend: string; change: number }[] = [];
    
    Object.entries(locationHistory).forEach(([id, loc]) => {
      if (loc.history.length >= 2) {
        const first = loc.history[0].daysOut;
        const last = loc.history[loc.history.length - 1].daysOut;
        const change = first - last;
        
        if (Math.abs(change) >= 2) {
          notable.push({
            id,
            name: loc.name,
            category: loc.category,
            trend: change > 0 ? "improving" : "declining",
            change,
          });
        }
      }
    });
    
    return notable.sort((a, b) => Math.abs(b.change) - Math.abs(a.change)).slice(0, 10);
  }, [locationHistory]);

  // Selected location chart data
  const locationChartData = useMemo(() => {
    if (!selectedLocation || !locationHistory[selectedLocation]) return null;
    
    return locationHistory[selectedLocation].history.map((h) => ({
      date: formatDate(h.date),
      daysOut: h.daysOut,
      change: h.change,
    }));
  }, [selectedLocation, locationHistory]);

  const dateRange = useMemo(() => {
    if (snapshots.length === 0) return "";
    const first = formatDate(snapshots[0].date);
    const last = formatDate(snapshots[snapshots.length - 1].date);
    return `${first} - ${last}`;
  }, [snapshots]);

  return (
    <div className="space-y-8 mb-12">
      {/* Section Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-8 w-1 bg-gradient-to-b from-blue-400 to-indigo-500 rounded-full" />
          <div>
            <h2 className="text-2xl font-semibold text-white">Historical Trends</h2>
            <p className="text-sm text-zinc-500">{snapshots.length} days of data ({dateRange})</p>
          </div>
        </div>
      </div>

      {/* Main Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Average Wait Time Over Time */}
        <div className="bg-gradient-to-br from-[#161618] to-[#1a1a1d] border border-zinc-800/50 rounded-xl p-6">
          <h3 className="text-lg font-medium text-white mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-400" />
            Average Wait Time Trend
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="avgGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={COLORS.blue} stopOpacity={0.3} />
                    <stop offset="95%" stopColor={COLORS.blue} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                <XAxis dataKey="date" stroke="#71717a" fontSize={12} />
                <YAxis stroke="#71717a" fontSize={12} domain={[0, 'auto']} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1c1c1f",
                    border: "1px solid #27272a",
                    borderRadius: "8px",
                    color: "#fafafa",
                  }}
                  formatter={(value: number) => [`${value.toFixed(1)} days`, "Avg Wait"]}
                />
                <Area
                  type="monotone"
                  dataKey="avgDays"
                  stroke={COLORS.blue}
                  strokeWidth={2}
                  fill="url(#avgGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Availability Distribution Over Time */}
        <div className="bg-gradient-to-br from-[#161618] to-[#1a1a1d] border border-zinc-800/50 rounded-xl p-6">
          <h3 className="text-lg font-medium text-white mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-400" />
            Availability Distribution
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData} stackOffset="expand">
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                <XAxis dataKey="date" stroke="#71717a" fontSize={12} />
                <YAxis stroke="#71717a" fontSize={12} tickFormatter={(v) => `${(v * 100).toFixed(0)}%`} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1c1c1f",
                    border: "1px solid #27272a",
                    borderRadius: "8px",
                    color: "#fafafa",
                  }}
                />
                <Legend formatter={(value) => <span className="text-zinc-300 capitalize">{value}</span>} />
                <Area type="monotone" dataKey="immediate" stackId="1" stroke={COLORS.green} fill={COLORS.green} name="Immediate" />
                <Area type="monotone" dataKey="soon" stackId="1" stroke={COLORS.yellow} fill={COLORS.yellow} name="Soon" />
                <Area type="monotone" dataKey="delayed" stackId="1" stroke={COLORS.red} fill={COLORS.red} name="Delayed" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Daily Changes */}
        <div className="bg-gradient-to-br from-[#161618] to-[#1a1a1d] border border-zinc-800/50 rounded-xl p-6">
          <h3 className="text-lg font-medium text-white mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-purple-400" />
            Daily Improvements vs Declines
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                <XAxis dataKey="date" stroke="#71717a" fontSize={12} />
                <YAxis stroke="#71717a" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1c1c1f",
                    border: "1px solid #27272a",
                    borderRadius: "8px",
                    color: "#fafafa",
                  }}
                  formatter={(value: number, name: string) => [
                    Math.abs(value),
                    name === "worsened" ? "Worsened" : "Improved",
                  ]}
                />
                <Legend formatter={(value) => <span className="text-zinc-300 capitalize">{value}</span>} />
                <Bar dataKey="improved" fill={COLORS.green} radius={[4, 4, 0, 0]} name="improved" />
                <Bar dataKey="worsened" fill={COLORS.red} radius={[0, 0, 4, 4]} name="worsened" />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Notable Locations */}
        <div className="bg-gradient-to-br from-[#161618] to-[#1a1a1d] border border-zinc-800/50 rounded-xl p-6">
          <h3 className="text-lg font-medium text-white mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-orange-400" />
            Notable Trends (Click to view history)
          </h3>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {notableLocations.map((loc) => (
              <button
                key={loc.id}
                onClick={() => setSelectedLocation(selectedLocation === loc.id ? null : loc.id)}
                className={`w-full flex items-center justify-between p-3 rounded-lg transition-all ${
                  selectedLocation === loc.id
                    ? "bg-zinc-700/50 border border-zinc-600"
                    : "bg-zinc-800/30 hover:bg-zinc-800/50 border border-transparent"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`text-lg ${
                      loc.trend === "improving" ? "text-green-400" : "text-red-400"
                    }`}
                  >
                    {loc.trend === "improving" ? "↑" : "↓"}
                  </span>
                  <div className="text-left">
                    <div className="text-sm text-zinc-200">{loc.name}</div>
                    <div className="text-xs text-zinc-500">{loc.category}</div>
                  </div>
                </div>
                <span
                  className={`text-sm font-medium ${
                    loc.trend === "improving" ? "text-green-400" : "text-red-400"
                  }`}
                >
                  {loc.change > 0 ? `-${loc.change}` : `+${Math.abs(loc.change)}`} days
                </span>
              </button>
            ))}
            {notableLocations.length === 0 && (
              <p className="text-zinc-500 text-sm text-center py-4">
                No significant trends detected yet
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Selected Location Detail */}
      {selectedLocation && locationChartData && (
        <div className="bg-gradient-to-br from-[#161618] to-[#1a1a1d] border border-zinc-800/50 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-white flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              {locationHistory[selectedLocation]?.name} - Wait Time History
            </h3>
            <button
              onClick={() => setSelectedLocation(null)}
              className="text-zinc-500 hover:text-zinc-300 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={locationChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                <XAxis dataKey="date" stroke="#71717a" fontSize={12} />
                <YAxis stroke="#71717a" fontSize={12} domain={[0, 'auto']} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1c1c1f",
                    border: "1px solid #27272a",
                    borderRadius: "8px",
                    color: "#fafafa",
                  }}
                  formatter={(value: number) => [`${value} days`, "Wait Time"]}
                />
                <Line
                  type="monotone"
                  dataKey="daysOut"
                  stroke={COLORS.cyan}
                  strokeWidth={2}
                  dot={{ fill: COLORS.cyan, strokeWidth: 0, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
}

