"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AvailabilityEntry } from "@/lib/types";
import {
  cn,
  formatDate,
  getAvailabilityStatus,
  getChangeColor,
  getStatusColor,
  getTrendIcon,
} from "@/lib/utils";

interface AvailabilityCardProps {
  entry: AvailabilityEntry;
}

export function AvailabilityCard({ entry }: AvailabilityCardProps) {
  const status = getAvailabilityStatus(entry.daysOut);
  const statusColors = getStatusColor(status);
  const changeColor = getChangeColor(entry.change);
  const trendIcon = getTrendIcon(entry.change);

  const getDaysLabel = (days: number) => {
    if (days === 1) return "1 day";
    return `${days} days`;
  };

  return (
    <div
      className={cn(
        "group bg-[#161618] border rounded-xl p-5 transition-all duration-300",
        "hover:translate-y-[-2px] hover:shadow-lg hover:shadow-black/20",
        statusColors.border,
        "hover:border-opacity-60"
      )}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-white text-lg truncate pr-2">
            {entry.name}
          </h3>
          {entry.location && (
            <Badge
              variant="secondary"
              className="mt-1.5 bg-zinc-800/50 text-zinc-400 hover:bg-zinc-800 border-0"
            >
              {entry.location}
            </Badge>
          )}
          {entry.category === "Provider" && (
            <Badge
              variant="secondary"
              className="mt-1.5 bg-purple-500/10 text-purple-400 hover:bg-purple-500/20 border-0"
            >
              Provider
            </Badge>
          )}
        </div>
        <div
          className={cn(
            "px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap",
            statusColors.bg,
            statusColors.text
          )}
        >
          {getDaysLabel(entry.daysOut)}
        </div>
      </div>

      {/* Metrics */}
      <div className="flex items-center gap-4 text-sm mb-5 pb-4 border-b border-zinc-800/50">
        <div className="flex items-center gap-1.5">
          <svg
            className="w-4 h-4 text-zinc-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
          <span className="text-zinc-400">{formatDate(entry.firstAvailable)}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <svg
            className="w-4 h-4 text-zinc-500"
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
          <span className="text-zinc-400">Score: {entry.score}</span>
        </div>
        <div className={cn("flex items-center gap-1", changeColor)}>
          <span className="text-lg leading-none">{trendIcon}</span>
          <span className="capitalize">{entry.change}</span>
        </div>
      </div>

      {/* Footer */}
      <Button
        asChild
        className={cn(
          "w-full bg-transparent border transition-all",
          statusColors.border,
          statusColors.text,
          "hover:bg-white/5"
        )}
        variant="outline"
      >
        <a href={entry.url} target="_blank" rel="noopener noreferrer">
          Book Appointment
          <svg
            className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M14 5l7 7m0 0l-7 7m7-7H3"
            />
          </svg>
        </a>
      </Button>
    </div>
  );
}


