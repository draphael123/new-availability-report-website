"use client";

import { AvailabilityEntry } from "@/lib/types";
import { AvailabilityCard } from "./AvailabilityCard";

interface CardsGridProps {
  entries: AvailabilityEntry[];
}

export function CardsGrid({ entries }: CardsGridProps) {
  if (entries.length === 0) {
    return (
      <div className="text-center py-16">
        <svg
          className="w-16 h-16 mx-auto text-zinc-700 mb-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1}
            d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <h3 className="text-xl font-medium text-zinc-400 mb-2">
          No results found
        </h3>
        <p className="text-zinc-500">
          Try adjusting your filters or search query
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {entries.map((entry, index) => (
        <div
          key={entry.id}
          className="animate-fade-in"
          style={{ animationDelay: `${index * 30}ms` }}
        >
          <AvailabilityCard entry={entry} />
        </div>
      ))}
    </div>
  );
}


