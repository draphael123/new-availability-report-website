"use client";

import { useState } from "react";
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

interface EnhancedCardProps {
  entry: AvailabilityEntry;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onViewProfile: () => void;
}

export function EnhancedCard({
  entry,
  isFavorite,
  onToggleFavorite,
  onViewProfile,
}: EnhancedCardProps) {
  const [copied, setCopied] = useState(false);
  const status = getAvailabilityStatus(entry.daysOut);
  const statusColors = getStatusColor(status);
  const changeColor = getChangeColor(entry.change);
  const trendIcon = getTrendIcon(entry.change);

  const getDaysLabel = (days: number) => {
    if (days === 1) return "1 day";
    return `${days} days`;
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(entry.url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  return (
    <div
      className={cn(
        "group relative bg-[#161618] border rounded-xl p-5 transition-all duration-300",
        "hover:translate-y-[-2px] hover:shadow-lg hover:shadow-black/20",
        statusColors.border,
        "hover:border-opacity-60",
        isFavorite && "ring-1 ring-amber-500/30"
      )}
    >
      {/* Favorite button */}
      <button
        onClick={onToggleFavorite}
        className={cn(
          "absolute top-3 right-3 p-1.5 rounded-lg transition-all",
          isFavorite
            ? "bg-amber-500/20 text-amber-400"
            : "bg-zinc-800/50 text-zinc-500 opacity-0 group-hover:opacity-100 hover:text-amber-400"
        )}
        title={isFavorite ? "Remove from favorites" : "Add to favorites"}
      >
        <svg
          className="w-4 h-4"
          fill={isFavorite ? "currentColor" : "none"}
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
          />
        </svg>
      </button>

      {/* Header */}
      <div className="flex items-start justify-between mb-4 pr-8">
        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-white text-lg truncate pr-2">
            {entry.name}
          </h3>
          <div className="flex flex-wrap gap-1.5 mt-1.5">
            {entry.location && (
              <Badge
                variant="secondary"
                className="bg-zinc-800/50 text-zinc-400 hover:bg-zinc-800 border-0"
              >
                {entry.location}
              </Badge>
            )}
            {entry.category === "Provider" && (
              <Badge
                variant="secondary"
                className="bg-purple-500/10 text-purple-400 hover:bg-purple-500/20 border-0"
              >
                Provider
              </Badge>
            )}
            {entry.category === "HRT" && (
              <Badge
                variant="secondary"
                className="bg-cyan-500/10 text-cyan-400 hover:bg-cyan-500/20 border-0"
              >
                HRT
              </Badge>
            )}
            {entry.category === "TRT" && (
              <Badge
                variant="secondary"
                className="bg-indigo-500/10 text-indigo-400 hover:bg-indigo-500/20 border-0"
              >
                TRT
              </Badge>
            )}
          </div>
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

      {/* Actions */}
      <div className="flex gap-2">
        <Button
          asChild
          className={cn(
            "flex-1 bg-transparent border transition-all",
            statusColors.border,
            statusColors.text,
            "hover:bg-white/5"
          )}
          variant="outline"
        >
          <a href={entry.url} target="_blank" rel="noopener noreferrer">
            Book
            <svg
              className="w-4 h-4 ml-1.5 transition-transform group-hover:translate-x-0.5"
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

        {/* Copy Link Button */}
        <Button
          variant="outline"
          size="icon"
          onClick={handleCopyLink}
          className="bg-transparent border-zinc-800 text-zinc-400 hover:bg-zinc-800/50 hover:text-white shrink-0"
          title="Copy booking link"
        >
          {copied ? (
            <svg className="w-4 h-4 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          ) : (
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
              />
            </svg>
          )}
        </Button>

        {/* View Profile Button */}
        <Button
          variant="outline"
          size="icon"
          onClick={onViewProfile}
          className="bg-transparent border-zinc-800 text-zinc-400 hover:bg-zinc-800/50 hover:text-white shrink-0"
          title="View history"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
            />
          </svg>
        </Button>
      </div>
    </div>
  );
}

