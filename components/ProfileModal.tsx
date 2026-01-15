"use client";

import { useEffect } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AvailabilityEntry } from "@/lib/types";
import { cn, formatDate, getAvailabilityStatus, getStatusColor } from "@/lib/utils";

interface LocationHistory {
  name: string;
  category: string;
  history: { date: string; daysOut: number; change: string }[];
}

interface ProfileModalProps {
  entry: AvailabilityEntry;
  history?: LocationHistory;
  onClose: () => void;
  onCompare?: () => void;
}

const formatChartDate = (dateStr: string) => {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
};

export function ProfileModal({ entry, history, onClose, onCompare }: ProfileModalProps) {
  const status = getAvailabilityStatus(entry.daysOut);
  const statusColors = getStatusColor(status);

  // Close on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  const chartData = history?.history.map((h) => ({
    date: formatChartDate(h.date),
    daysOut: h.daysOut,
  })) || [];

  // Calculate stats from history
  const stats = history?.history.length
    ? {
        avgWait: (
          history.history.reduce((sum, h) => sum + h.daysOut, 0) / history.history.length
        ).toFixed(1),
        bestDay: Math.min(...history.history.map((h) => h.daysOut)),
        worstDay: Math.max(...history.history.map((h) => h.daysOut)),
        trend:
          history.history.length >= 2
            ? history.history[0].daysOut - history.history[history.history.length - 1].daysOut
            : 0,
        improvedCount: history.history.filter((h) => h.change === "improved").length,
      }
    : null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#0f0f10] border border-zinc-800 rounded-2xl shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 bg-[#0f0f10] border-b border-zinc-800 p-6 z-10">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h2 className="text-2xl font-semibold text-white">{entry.name}</h2>
                <div
                  className={cn(
                    "px-3 py-1 rounded-full text-sm font-medium",
                    statusColors.bg,
                    statusColors.text
                  )}
                >
                  {entry.daysOut} {entry.daysOut === 1 ? "day" : "days"}
                </div>
              </div>
              <div className="flex items-center gap-2">
                {entry.location && (
                  <Badge variant="secondary" className="bg-zinc-800 text-zinc-400">
                    {entry.location}
                  </Badge>
                )}
                <Badge
                  variant="secondary"
                  className={cn(
                    entry.category === "HRT"
                      ? "bg-cyan-500/10 text-cyan-400"
                      : entry.category === "TRT"
                      ? "bg-indigo-500/10 text-indigo-400"
                      : "bg-purple-500/10 text-purple-400"
                  )}
                >
                  {entry.category}
                </Badge>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-lg text-zinc-500 hover:text-white hover:bg-zinc-800 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Current Status */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-zinc-900/50 rounded-xl p-4 border border-zinc-800/50">
              <div className="text-sm text-zinc-500 mb-1">Next Available</div>
              <div className="text-lg font-semibold text-white">
                {formatDate(entry.firstAvailable)}
              </div>
            </div>
            <div className="bg-zinc-900/50 rounded-xl p-4 border border-zinc-800/50">
              <div className="text-sm text-zinc-500 mb-1">Score</div>
              <div className="text-lg font-semibold text-white">{entry.score}/100</div>
            </div>
            <div className="bg-zinc-900/50 rounded-xl p-4 border border-zinc-800/50">
              <div className="text-sm text-zinc-500 mb-1">Today&apos;s Change</div>
              <div
                className={cn(
                  "text-lg font-semibold capitalize",
                  entry.change === "improved"
                    ? "text-green-400"
                    : entry.change === "worsened"
                    ? "text-red-400"
                    : "text-zinc-400"
                )}
              >
                {entry.change === "improved" && "↑ "}
                {entry.change === "worsened" && "↓ "}
                {entry.change}
              </div>
            </div>
            {stats && (
              <div className="bg-zinc-900/50 rounded-xl p-4 border border-zinc-800/50">
                <div className="text-sm text-zinc-500 mb-1">7-Day Avg</div>
                <div className="text-lg font-semibold text-white">{stats.avgWait} days</div>
              </div>
            )}
          </div>

          {/* Historical Chart */}
          {chartData.length > 0 && (
            <div className="bg-zinc-900/50 rounded-xl p-6 border border-zinc-800/50">
              <h3 className="text-lg font-medium text-white mb-4">Wait Time History</h3>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                    <XAxis dataKey="date" stroke="#71717a" fontSize={12} />
                    <YAxis stroke="#71717a" fontSize={12} domain={[0, "auto"]} />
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
                      stroke="#06b6d4"
                      strokeWidth={2}
                      dot={{ fill: "#06b6d4", strokeWidth: 0, r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Stats Row */}
              {stats && (
                <div className="flex items-center gap-6 mt-4 pt-4 border-t border-zinc-800/50 text-sm">
                  <div>
                    <span className="text-zinc-500">Best: </span>
                    <span className="text-green-400 font-medium">{stats.bestDay}d</span>
                  </div>
                  <div>
                    <span className="text-zinc-500">Worst: </span>
                    <span className="text-red-400 font-medium">{stats.worstDay}d</span>
                  </div>
                  <div>
                    <span className="text-zinc-500">Trend: </span>
                    <span
                      className={cn(
                        "font-medium",
                        stats.trend > 0
                          ? "text-green-400"
                          : stats.trend < 0
                          ? "text-red-400"
                          : "text-zinc-400"
                      )}
                    >
                      {stats.trend > 0 ? `↓ ${stats.trend}d better` : stats.trend < 0 ? `↑ ${Math.abs(stats.trend)}d worse` : "No change"}
                    </span>
                  </div>
                  <div>
                    <span className="text-zinc-500">Improved: </span>
                    <span className="text-white font-medium">{stats.improvedCount}x</span>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* No history message */}
          {chartData.length === 0 && (
            <div className="bg-zinc-900/50 rounded-xl p-6 border border-zinc-800/50 text-center">
              <svg
                className="w-12 h-12 mx-auto text-zinc-600 mb-3"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                />
              </svg>
              <p className="text-zinc-400">No historical data available yet</p>
              <p className="text-zinc-500 text-sm mt-1">
                History will appear after multiple daily scrapes
              </p>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3">
            <Button
              asChild
              className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-500 text-white hover:from-cyan-600 hover:to-blue-600"
            >
              <a href={entry.url} target="_blank" rel="noopener noreferrer">
                Book Appointment
                <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  />
                </svg>
              </a>
            </Button>
            {onCompare && (
              <Button
                variant="outline"
                onClick={onCompare}
                className="bg-transparent border-zinc-800 text-zinc-400 hover:bg-zinc-800/50 hover:text-white"
              >
                <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  />
                </svg>
                Compare
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

