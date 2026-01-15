"use client";

import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { Button } from "@/components/ui/button";
import { AvailabilityEntry } from "@/lib/types";
import { cn } from "@/lib/utils";

interface LocationHistory {
  name: string;
  category: string;
  history: { date: string; daysOut: number; change: string }[];
}

interface CompareModalProps {
  entries: AvailabilityEntry[];
  allEntries: AvailabilityEntry[];
  locationHistory: Record<string, LocationHistory>;
  onClose: () => void;
  onAddToCompare: (entry: AvailabilityEntry) => void;
  onRemoveFromCompare: (id: string) => void;
}

const COLORS = ["#06b6d4", "#a855f7", "#f97316", "#22c55e"];

const formatChartDate = (dateStr: string) => {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
};

export function CompareModal({
  entries,
  allEntries,
  locationHistory,
  onClose,
  onAddToCompare,
  onRemoveFromCompare,
}: CompareModalProps) {
  const [searchQuery, setSearchQuery] = useState("");

  // Close on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  // Prevent body scroll
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  // Build combined chart data
  const chartData = (() => {
    const dateMap = new Map<string, Record<string, number>>();

    entries.forEach((entry, idx) => {
      const history = locationHistory[entry.id]?.history || [];
      history.forEach((h) => {
        const existing = dateMap.get(h.date) || {};
        existing[`loc${idx}`] = h.daysOut;
        dateMap.set(h.date, existing);
      });
    });

    return Array.from(dateMap.entries())
      .sort((a, b) => new Date(a[0]).getTime() - new Date(b[0]).getTime())
      .map(([date, values]) => ({
        date: formatChartDate(date),
        ...values,
      }));
  })();

  // Filter available entries for adding
  const availableEntries = allEntries.filter(
    (e) =>
      !entries.find((selected) => selected.id === e.id) &&
      (e.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        e.location.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#0f0f10] border border-zinc-800 rounded-2xl shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 bg-[#0f0f10] border-b border-zinc-800 p-6 z-10">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-white">Compare Locations</h2>
              <p className="text-zinc-500 text-sm mt-1">
                Select up to 4 locations to compare side-by-side
              </p>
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
          {/* Selected Locations */}
          <div className="flex flex-wrap gap-2">
            {entries.map((entry, idx) => (
              <div
                key={entry.id}
                className="flex items-center gap-2 px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-lg"
              >
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: COLORS[idx % COLORS.length] }}
                />
                <span className="text-white text-sm">{entry.name}</span>
                <button
                  onClick={() => onRemoveFromCompare(entry.id)}
                  className="text-zinc-500 hover:text-red-400 transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            ))}
            {entries.length === 0 && (
              <p className="text-zinc-500 text-sm">No locations selected. Add some below.</p>
            )}
          </div>

          {/* Comparison Chart */}
          {entries.length > 0 && chartData.length > 0 && (
            <div className="bg-zinc-900/50 rounded-xl p-6 border border-zinc-800/50">
              <h3 className="text-lg font-medium text-white mb-4">Wait Time Comparison</h3>
              <div className="h-64">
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
                    />
                    <Legend
                      formatter={(value, entry) => {
                        const idx = parseInt(value.replace("loc", ""));
                        return (
                          <span className="text-zinc-300">
                            {entries[idx]?.name || value}
                          </span>
                        );
                      }}
                    />
                    {entries.map((_, idx) => (
                      <Line
                        key={idx}
                        type="monotone"
                        dataKey={`loc${idx}`}
                        name={`loc${idx}`}
                        stroke={COLORS[idx % COLORS.length]}
                        strokeWidth={2}
                        dot={{ fill: COLORS[idx % COLORS.length], strokeWidth: 0, r: 3 }}
                      />
                    ))}
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {/* Comparison Table */}
          {entries.length > 0 && (
            <div className="bg-zinc-900/50 rounded-xl border border-zinc-800/50 overflow-hidden">
              <table className="w-full">
                <thead className="bg-zinc-900">
                  <tr>
                    <th className="text-left text-sm font-medium text-zinc-400 p-4">Metric</th>
                    {entries.map((entry, idx) => (
                      <th key={entry.id} className="text-left text-sm font-medium p-4">
                        <div className="flex items-center gap-2">
                          <div
                            className="w-2 h-2 rounded-full"
                            style={{ backgroundColor: COLORS[idx % COLORS.length] }}
                          />
                          <span className="text-zinc-300">{entry.name}</span>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800/50">
                  <tr>
                    <td className="text-sm text-zinc-500 p-4">Current Wait</td>
                    {entries.map((entry) => (
                      <td key={entry.id} className="text-sm text-white p-4 font-medium">
                        {entry.daysOut} {entry.daysOut === 1 ? "day" : "days"}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="text-sm text-zinc-500 p-4">Score</td>
                    {entries.map((entry) => (
                      <td key={entry.id} className="text-sm text-white p-4">
                        {entry.score}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="text-sm text-zinc-500 p-4">Change</td>
                    {entries.map((entry) => (
                      <td
                        key={entry.id}
                        className={cn(
                          "text-sm p-4 capitalize",
                          entry.change === "improved"
                            ? "text-green-400"
                            : entry.change === "worsened"
                            ? "text-red-400"
                            : "text-zinc-400"
                        )}
                      >
                        {entry.change}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="text-sm text-zinc-500 p-4">Category</td>
                    {entries.map((entry) => (
                      <td key={entry.id} className="text-sm text-zinc-300 p-4">
                        {entry.category}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          )}

          {/* Add Location */}
          {entries.length < 4 && (
            <div className="bg-zinc-900/50 rounded-xl p-4 border border-zinc-800/50">
              <h3 className="text-sm font-medium text-zinc-400 mb-3">Add Location to Compare</h3>
              <input
                type="text"
                placeholder="Search locations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder:text-zinc-500 focus:border-zinc-600 focus:outline-none mb-3"
              />
              <div className="max-h-48 overflow-y-auto space-y-1">
                {availableEntries.slice(0, 20).map((entry) => (
                  <button
                    key={entry.id}
                    onClick={() => onAddToCompare(entry)}
                    className="w-full flex items-center justify-between p-2 rounded-lg hover:bg-zinc-800 transition-colors text-left"
                  >
                    <div>
                      <span className="text-zinc-200 text-sm">{entry.name}</span>
                      {entry.location && (
                        <span className="text-zinc-500 text-xs ml-2">({entry.location})</span>
                      )}
                    </div>
                    <span className="text-zinc-500 text-xs">{entry.daysOut}d</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex justify-end">
            <Button
              variant="outline"
              onClick={onClose}
              className="bg-transparent border-zinc-800 text-zinc-400 hover:bg-zinc-800/50 hover:text-white"
            >
              Done
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

