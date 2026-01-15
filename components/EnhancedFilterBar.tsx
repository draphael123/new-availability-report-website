"use client";

import { useEffect } from "react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { ChangeFilter } from "@/lib/types";

export type SortOption = "name" | "daysAsc" | "daysDesc" | "score" | "change";

interface EnhancedFilterBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  availabilityFilter: string;
  onAvailabilityFilterChange: (filter: string) => void;
  changeFilter: ChangeFilter;
  onChangeFilterChange: (filter: ChangeFilter) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  onExportCSV: () => void;
  showFavoritesOnly: boolean;
  onToggleFavorites: () => void;
  favoritesCount: number;
}

export function EnhancedFilterBar({
  searchQuery,
  onSearchChange,
  availabilityFilter,
  onAvailabilityFilterChange,
  changeFilter,
  onChangeFilterChange,
  sortBy,
  onSortChange,
  onExportCSV,
  showFavoritesOnly,
  onToggleFavorites,
  favoritesCount,
}: EnhancedFilterBarProps) {
  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // "/" to focus search
      if (e.key === "/" && !e.ctrlKey && !e.metaKey) {
        const target = e.target as HTMLElement;
        if (target.tagName !== "INPUT" && target.tagName !== "TEXTAREA") {
          e.preventDefault();
          document.getElementById("search-input")?.focus();
        }
      }
      // "Escape" to clear search
      if (e.key === "Escape") {
        onSearchChange("");
        (document.activeElement as HTMLElement)?.blur();
      }
      // "f" to toggle favorites
      if (e.key === "f" && !e.ctrlKey && !e.metaKey) {
        const target = e.target as HTMLElement;
        if (target.tagName !== "INPUT" && target.tagName !== "TEXTAREA") {
          e.preventDefault();
          onToggleFavorites();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onSearchChange, onToggleFavorites]);

  return (
    <div className="space-y-4 mb-8">
      {/* Main filter row */}
      <div className="flex flex-col lg:flex-row gap-4">
        {/* Search */}
        <div className="relative flex-1">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <Input
            id="search-input"
            type="text"
            placeholder="Search by name or location... (press / to focus)"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10 pr-10 bg-[#161618] border-zinc-800 text-white placeholder:text-zinc-500 focus:border-zinc-600 focus:ring-zinc-600"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>

        {/* Availability Filter */}
        <Select value={availabilityFilter} onValueChange={onAvailabilityFilterChange}>
          <SelectTrigger className="w-full lg:w-44 bg-[#161618] border-zinc-800 text-white">
            <SelectValue placeholder="Availability" />
          </SelectTrigger>
          <SelectContent className="bg-[#1c1c1f] border-zinc-800">
            <SelectItem value="all" className="text-white hover:bg-zinc-800 focus:bg-zinc-800">
              All Availability
            </SelectItem>
            <SelectItem value="immediate" className="text-white hover:bg-zinc-800 focus:bg-zinc-800">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500" />
                Immediate (0-3d)
              </span>
            </SelectItem>
            <SelectItem value="soon" className="text-white hover:bg-zinc-800 focus:bg-zinc-800">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-yellow-500" />
                Soon (4-7d)
              </span>
            </SelectItem>
            <SelectItem value="delayed" className="text-white hover:bg-zinc-800 focus:bg-zinc-800">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-red-500" />
                Delayed (8+d)
              </span>
            </SelectItem>
          </SelectContent>
        </Select>

        {/* Change Filter */}
        <Select value={changeFilter} onValueChange={(v) => onChangeFilterChange(v as ChangeFilter)}>
          <SelectTrigger className="w-full lg:w-36 bg-[#161618] border-zinc-800 text-white">
            <SelectValue placeholder="Change" />
          </SelectTrigger>
          <SelectContent className="bg-[#1c1c1f] border-zinc-800">
            <SelectItem value="All" className="text-white hover:bg-zinc-800 focus:bg-zinc-800">
              All Changes
            </SelectItem>
            <SelectItem value="improved" className="text-white hover:bg-zinc-800 focus:bg-zinc-800">
              <span className="flex items-center gap-2">
                <span className="text-green-400">↑</span>
                Improved
              </span>
            </SelectItem>
            <SelectItem value="stable" className="text-white hover:bg-zinc-800 focus:bg-zinc-800">
              <span className="flex items-center gap-2">
                <span className="text-zinc-400">→</span>
                Stable
              </span>
            </SelectItem>
            <SelectItem value="worsened" className="text-white hover:bg-zinc-800 focus:bg-zinc-800">
              <span className="flex items-center gap-2">
                <span className="text-red-400">↓</span>
                Worsened
              </span>
            </SelectItem>
          </SelectContent>
        </Select>

        {/* Sort */}
        <Select value={sortBy} onValueChange={(v) => onSortChange(v as SortOption)}>
          <SelectTrigger className="w-full lg:w-44 bg-[#161618] border-zinc-800 text-white">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent className="bg-[#1c1c1f] border-zinc-800">
            <SelectItem value="name" className="text-white hover:bg-zinc-800 focus:bg-zinc-800">
              Name (A-Z)
            </SelectItem>
            <SelectItem value="daysAsc" className="text-white hover:bg-zinc-800 focus:bg-zinc-800">
              Wait Time (Low → High)
            </SelectItem>
            <SelectItem value="daysDesc" className="text-white hover:bg-zinc-800 focus:bg-zinc-800">
              Wait Time (High → Low)
            </SelectItem>
            <SelectItem value="score" className="text-white hover:bg-zinc-800 focus:bg-zinc-800">
              Score (Best First)
            </SelectItem>
            <SelectItem value="change" className="text-white hover:bg-zinc-800 focus:bg-zinc-800">
              Recently Changed
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Secondary row - Favorites & Export */}
      <div className="flex flex-wrap items-center gap-3">
        {/* Favorites Toggle */}
        <Button
          variant={showFavoritesOnly ? "default" : "outline"}
          size="sm"
          onClick={onToggleFavorites}
          className={`${
            showFavoritesOnly
              ? "bg-amber-500/20 text-amber-400 border-amber-500/30 hover:bg-amber-500/30"
              : "bg-transparent border-zinc-800 text-zinc-400 hover:bg-zinc-800/50 hover:text-white"
          }`}
        >
          <svg
            className={`w-4 h-4 mr-1.5 ${showFavoritesOnly ? "fill-amber-400" : ""}`}
            fill={showFavoritesOnly ? "currentColor" : "none"}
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
          Favorites {favoritesCount > 0 && `(${favoritesCount})`}
          <span className="ml-2 text-xs text-zinc-500 hidden sm:inline">[F]</span>
        </Button>

        {/* Export CSV */}
        <Button
          variant="outline"
          size="sm"
          onClick={onExportCSV}
          className="bg-transparent border-zinc-800 text-zinc-400 hover:bg-zinc-800/50 hover:text-white"
        >
          <svg className="w-4 h-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
          Export CSV
        </Button>

        {/* Keyboard shortcuts hint */}
        <div className="hidden md:flex items-center gap-2 ml-auto text-xs text-zinc-600">
          <kbd className="px-1.5 py-0.5 bg-zinc-800 rounded text-zinc-400">/</kbd>
          <span>Search</span>
          <kbd className="px-1.5 py-0.5 bg-zinc-800 rounded text-zinc-400 ml-2">F</kbd>
          <span>Favorites</span>
          <kbd className="px-1.5 py-0.5 bg-zinc-800 rounded text-zinc-400 ml-2">Esc</kbd>
          <span>Clear</span>
        </div>
      </div>
    </div>
  );
}

