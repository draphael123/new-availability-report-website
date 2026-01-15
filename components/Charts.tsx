"use client";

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
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

interface TrendData {
  date: string;
  avgDaysOut: number;
  immediateCount: number;
  soonCount: number;
  delayedCount: number;
  improved: number;
  worsened: number;
  stable: number;
}

interface CategoryTrendData {
  date: string;
  avgDays: number;
}

interface ChartsProps {
  dailyTrends: TrendData[];
  categoryTrends: {
    HRT: CategoryTrendData[];
    TRT: CategoryTrendData[];
    Provider: CategoryTrendData[];
  };
  currentDistribution: {
    immediate: number;
    soon: number;
    delayed: number;
  };
  categoryDistribution: {
    hrt: number;
    trt: number;
    provider: number;
  };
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

export function Charts({
  dailyTrends,
  categoryTrends,
  currentDistribution,
  categoryDistribution,
}: ChartsProps) {
  const availabilityPieData = [
    { name: "Immediate (1-3d)", value: currentDistribution.immediate, color: COLORS.green },
    { name: "Soon (4-7d)", value: currentDistribution.soon, color: COLORS.yellow },
    { name: "Delayed (8+d)", value: currentDistribution.delayed, color: COLORS.red },
  ];

  const categoryPieData = [
    { name: "HRT", value: categoryDistribution.hrt, color: COLORS.cyan },
    { name: "TRT", value: categoryDistribution.trt, color: COLORS.purple },
    { name: "Providers", value: categoryDistribution.provider, color: COLORS.pink },
  ];

  const changeData = dailyTrends.map((d) => ({
    date: formatDate(d.date),
    improved: d.improved,
    worsened: -d.worsened,
    stable: d.stable,
  }));

  const combinedTrends = dailyTrends.map((d, i) => ({
    date: formatDate(d.date),
    HRT: categoryTrends.HRT[i]?.avgDays || 0,
    TRT: categoryTrends.TRT[i]?.avgDays || 0,
    Provider: categoryTrends.Provider[i]?.avgDays || 0,
  }));

  return (
    <div className="space-y-8 mb-12">
      {/* Section Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="h-8 w-1 bg-gradient-to-b from-cyan-400 to-purple-500 rounded-full" />
        <h2 className="text-2xl font-semibold text-white">Analytics & Trends</h2>
      </div>

      {/* Top Row - Pie Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Availability Distribution */}
        <div className="bg-gradient-to-br from-[#161618] to-[#1a1a1d] border border-zinc-800/50 rounded-xl p-6 hover:border-zinc-700/50 transition-all">
          <h3 className="text-lg font-medium text-white mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-400" />
            Availability Distribution
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={availabilityPieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={4}
                  dataKey="value"
                  stroke="transparent"
                >
                  {availabilityPieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1c1c1f",
                    border: "1px solid #27272a",
                    borderRadius: "8px",
                    color: "#fafafa",
                  }}
                />
                <Legend
                  formatter={(value) => <span className="text-zinc-300">{value}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Distribution */}
        <div className="bg-gradient-to-br from-[#161618] to-[#1a1a1d] border border-zinc-800/50 rounded-xl p-6 hover:border-zinc-700/50 transition-all">
          <h3 className="text-lg font-medium text-white mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-purple-400" />
            Category Breakdown
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryPieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={4}
                  dataKey="value"
                  stroke="transparent"
                >
                  {categoryPieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1c1c1f",
                    border: "1px solid #27272a",
                    borderRadius: "8px",
                    color: "#fafafa",
                  }}
                />
                <Legend
                  formatter={(value) => <span className="text-zinc-300">{value}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Middle Row - Line Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Average Wait Time Trend */}
        <div className="bg-gradient-to-br from-[#161618] to-[#1a1a1d] border border-zinc-800/50 rounded-xl p-6 hover:border-zinc-700/50 transition-all">
          <h3 className="text-lg font-medium text-white mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-400" />
            Average Wait Time (7-Day Trend)
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={dailyTrends.map((d) => ({ ...d, date: formatDate(d.date) }))}>
                <defs>
                  <linearGradient id="colorAvg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={COLORS.blue} stopOpacity={0.3} />
                    <stop offset="95%" stopColor={COLORS.blue} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                <XAxis dataKey="date" stroke="#71717a" fontSize={12} />
                <YAxis stroke="#71717a" fontSize={12} domain={[0, 5]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1c1c1f",
                    border: "1px solid #27272a",
                    borderRadius: "8px",
                    color: "#fafafa",
                  }}
                  formatter={(value) => [`${Number(value).toFixed(1)} days`, "Avg Wait"]}
                />
                <Area
                  type="monotone"
                  dataKey="avgDaysOut"
                  stroke={COLORS.blue}
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorAvg)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Comparison */}
        <div className="bg-gradient-to-br from-[#161618] to-[#1a1a1d] border border-zinc-800/50 rounded-xl p-6 hover:border-zinc-700/50 transition-all">
          <h3 className="text-lg font-medium text-white mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400" />
            Category Trends Comparison
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={combinedTrends}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                <XAxis dataKey="date" stroke="#71717a" fontSize={12} />
                <YAxis stroke="#71717a" fontSize={12} domain={[0, 5]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1c1c1f",
                    border: "1px solid #27272a",
                    borderRadius: "8px",
                    color: "#fafafa",
                  }}
                  formatter={(value) => [`${Number(value).toFixed(1)} days`]}
                />
                <Legend
                  formatter={(value) => <span className="text-zinc-300">{value}</span>}
                />
                <Line
                  type="monotone"
                  dataKey="HRT"
                  stroke={COLORS.cyan}
                  strokeWidth={2}
                  dot={{ fill: COLORS.cyan, strokeWidth: 0, r: 3 }}
                />
                <Line
                  type="monotone"
                  dataKey="TRT"
                  stroke={COLORS.purple}
                  strokeWidth={2}
                  dot={{ fill: COLORS.purple, strokeWidth: 0, r: 3 }}
                />
                <Line
                  type="monotone"
                  dataKey="Provider"
                  stroke={COLORS.pink}
                  strokeWidth={2}
                  dot={{ fill: COLORS.pink, strokeWidth: 0, r: 3 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Bottom Row - Bar Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Daily Changes */}
        <div className="bg-gradient-to-br from-[#161618] to-[#1a1a1d] border border-zinc-800/50 rounded-xl p-6 hover:border-zinc-700/50 transition-all">
          <h3 className="text-lg font-medium text-white mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-400" />
            Daily Availability Changes
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={changeData} stackOffset="sign">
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
                  formatter={(value, name) => [
                    Math.abs(Number(value)),
                    String(name).charAt(0).toUpperCase() + String(name).slice(1),
                  ]}
                />
                <Legend
                  formatter={(value) => <span className="text-zinc-300 capitalize">{value}</span>}
                />
                <Bar dataKey="improved" fill={COLORS.green} radius={[4, 4, 0, 0]} />
                <Bar dataKey="worsened" fill={COLORS.red} radius={[0, 0, 4, 4]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Immediate Availability Trend */}
        <div className="bg-gradient-to-br from-[#161618] to-[#1a1a1d] border border-zinc-800/50 rounded-xl p-6 hover:border-zinc-700/50 transition-all">
          <h3 className="text-lg font-medium text-white mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            Immediate Availability Count
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={dailyTrends.map((d) => ({
                  date: formatDate(d.date),
                  immediate: d.immediateCount,
                  soon: d.soonCount,
                  delayed: d.delayedCount,
                }))}
              >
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
                />
                <Legend
                  formatter={(value) => <span className="text-zinc-300 capitalize">{value}</span>}
                />
                <Bar dataKey="immediate" fill={COLORS.green} radius={[4, 4, 0, 0]} name="Immediate" />
                <Bar dataKey="soon" fill={COLORS.yellow} radius={[4, 4, 0, 0]} name="Soon" />
                <Bar dataKey="delayed" fill={COLORS.red} radius={[4, 4, 0, 0]} name="Delayed" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

