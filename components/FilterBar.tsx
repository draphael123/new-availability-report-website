"use client";

import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ChangeFilter } from "@/lib/types";

interface FilterBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  availabilityFilter: string;
  onAvailabilityFilterChange: (filter: string) => void;
  changeFilter: ChangeFilter;
  onChangeFilterChange: (filter: ChangeFilter) => void;
}

export function FilterBar({
  searchQuery,
  onSearchChange,
  availabilityFilter,
  onAvailabilityFilterChange,
  changeFilter,
  onChangeFilterChange,
}: FilterBarProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-4 mb-8">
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
          type="text"
          placeholder="Search by name or location..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-10 bg-[#161618] border-zinc-800 text-white placeholder:text-zinc-500 focus:border-zinc-600 focus:ring-zinc-600"
        />
      </div>

      <Select value={availabilityFilter} onValueChange={onAvailabilityFilterChange}>
        <SelectTrigger className="w-full sm:w-48 bg-[#161618] border-zinc-800 text-white">
          <SelectValue placeholder="Availability" />
        </SelectTrigger>
        <SelectContent className="bg-[#1c1c1f] border-zinc-800">
          <SelectItem value="all" className="text-white hover:bg-zinc-800 focus:bg-zinc-800">
            All Availability
          </SelectItem>
          <SelectItem value="immediate" className="text-white hover:bg-zinc-800 focus:bg-zinc-800">
            Immediate (0-3d)
          </SelectItem>
          <SelectItem value="soon" className="text-white hover:bg-zinc-800 focus:bg-zinc-800">
            Soon (4-7d)
          </SelectItem>
          <SelectItem value="delayed" className="text-white hover:bg-zinc-800 focus:bg-zinc-800">
            Delayed (8+d)
          </SelectItem>
        </SelectContent>
      </Select>

      <Select value={changeFilter} onValueChange={(v) => onChangeFilterChange(v as ChangeFilter)}>
        <SelectTrigger className="w-full sm:w-40 bg-[#161618] border-zinc-800 text-white">
          <SelectValue placeholder="Change" />
        </SelectTrigger>
        <SelectContent className="bg-[#1c1c1f] border-zinc-800">
          <SelectItem value="All" className="text-white hover:bg-zinc-800 focus:bg-zinc-800">
            All Changes
          </SelectItem>
          <SelectItem value="improved" className="text-white hover:bg-zinc-800 focus:bg-zinc-800">
            Improved
          </SelectItem>
          <SelectItem value="stable" className="text-white hover:bg-zinc-800 focus:bg-zinc-800">
            Stable
          </SelectItem>
          <SelectItem value="worsened" className="text-white hover:bg-zinc-800 focus:bg-zinc-800">
            Worsened
          </SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}


