"use client";

import { useState, useMemo, useCallback } from "react";
import { Header } from "@/components/Header";
import { SummaryStats } from "@/components/SummaryStats";
import { DailySummary } from "@/components/DailySummary";
import { CategoryTabs } from "@/components/CategoryTabs";
import { EnhancedFilterBar, SortOption } from "@/components/EnhancedFilterBar";
import { EnhancedCard } from "@/components/EnhancedCard";
import { Charts } from "@/components/Charts";
import { WeeklyComparison } from "@/components/WeeklyComparison";
import { USMap } from "@/components/USMap";
import { HistoricalTrends } from "@/components/HistoricalTrends";
import { ProfileModal } from "@/components/ProfileModal";
import { CompareModal } from "@/components/CompareModal";
import { ThemeToggle } from "@/components/ThemeToggle";
import { LastUpdated } from "@/components/LastUpdated";
import { useFavorites } from "@/hooks/useFavorites";
import availabilityData from "@/data/availability.json";
import historicalData from "@/data/historical.json";
import historicalSnapshots from "@/data/historicalSnapshots.json";
import { AvailabilityData, AvailabilityEntry, CategoryFilter, ChangeFilter } from "@/lib/types";
import { getAvailabilityStatus } from "@/lib/utils";

const data = availabilityData as AvailabilityData;
const SHEET_URL = "https://docs.google.com/spreadsheets/d/1vOXJEegJHJizatcXErv_dOLuWCiz_z8fGZasSDde2tc/edit?pli=1&gid=1018256130#gid=1018256130";

export default function Home() {
  // Filters
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [availabilityFilter, setAvailabilityFilter] = useState("all");
  const [changeFilter, setChangeFilter] = useState<ChangeFilter>("All");
  const [sortBy, setSortBy] = useState<SortOption>("daysAsc");
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [selectedState, setSelectedState] = useState<string | null>(null);

  // Modals
  const [profileEntry, setProfileEntry] = useState<AvailabilityEntry | null>(null);
  const [compareEntries, setCompareEntries] = useState<AvailabilityEntry[]>([]);
  const [showCompare, setShowCompare] = useState(false);

  // Collapsible sections
  const [chartsExpanded, setChartsExpanded] = useState(true);

  // Favorites hook
  const { favorites, toggleFavorite, isFavorite, favoritesCount } = useFavorites();

  const categoryCounts = useMemo(() => {
    return {
      all: data.locations.length,
      hrt: data.locations.filter((l) => l.category === "HRT").length,
      trt: data.locations.filter((l) => l.category === "TRT").length,
      provider: data.locations.filter((l) => l.category === "Provider").length,
    };
  }, []);

  const currentDistribution = useMemo(() => {
    const immediate = data.locations.filter((l) => l.daysOut <= 3).length;
    const soon = data.locations.filter((l) => l.daysOut > 3 && l.daysOut <= 7).length;
    const delayed = data.locations.filter((l) => l.daysOut > 7).length;
    return { immediate, soon, delayed };
  }, []);

  const filteredEntries = useMemo(() => {
    let filtered = data.locations.filter((entry) => {
      // Category filter
      if (activeCategory !== "All" && entry.category !== activeCategory) {
        return false;
      }

      // State filter (from map)
      if (selectedState && entry.location !== selectedState) {
        return false;
      }

      // Favorites filter
      if (showFavoritesOnly && !favorites.has(entry.id)) {
        return false;
      }

      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesName = entry.name.toLowerCase().includes(query);
        const matchesLocation = entry.location.toLowerCase().includes(query);
        if (!matchesName && !matchesLocation) {
          return false;
        }
      }

      // Availability filter
      if (availabilityFilter !== "all") {
        const status = getAvailabilityStatus(entry.daysOut);
        if (status !== availabilityFilter) {
          return false;
        }
      }

      // Change filter
      if (changeFilter !== "All" && entry.change !== changeFilter) {
        return false;
      }

      return true;
    });

    // Sort
    filtered = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "name":
          return a.name.localeCompare(b.name);
        case "daysAsc":
          return a.daysOut - b.daysOut;
        case "daysDesc":
          return b.daysOut - a.daysOut;
        case "score":
          return b.score - a.score;
        case "change":
          const order = { improved: 0, worsened: 1, stable: 2 };
          return order[a.change] - order[b.change];
        default:
          return 0;
      }
    });

    // Put favorites first
    if (!showFavoritesOnly) {
      filtered.sort((a, b) => {
        const aFav = favorites.has(a.id) ? 0 : 1;
        const bFav = favorites.has(b.id) ? 0 : 1;
        return aFav - bFav;
      });
    }

    return filtered;
  }, [activeCategory, searchQuery, availabilityFilter, changeFilter, sortBy, showFavoritesOnly, favorites, selectedState]);

  // Export CSV
  const handleExportCSV = useCallback(() => {
    const headers = ["Name", "Category", "Location", "Days Out", "Score", "Change", "First Available", "URL"];
    const rows = filteredEntries.map((e) => [
      e.name,
      e.category,
      e.location,
      e.daysOut.toString(),
      e.score.toString(),
      e.change,
      e.firstAvailable,
      e.url,
    ]);

    const csv = [headers, ...rows].map((row) => row.map((cell) => `"${cell}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `fountain-availability-${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }, [filteredEntries]);

  // Compare handlers
  const handleAddToCompare = useCallback((entry: AvailabilityEntry) => {
    if (compareEntries.length < 4 && !compareEntries.find((e) => e.id === entry.id)) {
      setCompareEntries((prev) => [...prev, entry]);
    }
  }, [compareEntries]);

  const handleRemoveFromCompare = useCallback((id: string) => {
    setCompareEntries((prev) => prev.filter((e) => e.id !== id));
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0b] dark:bg-[#0a0a0b] light:bg-[#fafafa]">
      {/* Background effects */}
      <div className="fixed inset-0 bg-grid-pattern opacity-30 pointer-events-none dark:opacity-30 light:opacity-10" />
      <div className="fixed inset-0 bg-gradient-to-b from-[#0a0a0b] via-transparent to-[#0a0a0b] pointer-events-none dark:from-[#0a0a0b] dark:to-[#0a0a0b] light:from-[#fafafa] light:to-[#fafafa]" />
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-gradient-radial from-cyan-500/5 via-purple-500/5 to-transparent blur-3xl pointer-events-none" />
      
      {/* Theme Toggle - Fixed position */}
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>

      <main className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header with Last Updated */}
        <div className="flex flex-col items-center mb-8">
          <Header lastUpdated={data.lastUpdated} sheetUrl={SHEET_URL} />
          <LastUpdated timestamp={data.lastUpdated} />
        </div>
        
        <SummaryStats summary={data.summary} locations={data.locations} />

        {/* Daily Summary */}
        <DailySummary locations={data.locations} lastUpdated={data.lastUpdated} />

        {/* Weekly Comparison */}
        <WeeklyComparison
          thisWeek={historicalData.weeklyComparison.thisWeek}
          lastWeek={historicalData.weeklyComparison.lastWeek}
        />

        {/* Charts Section (Collapsible) */}
        <div className="mb-8">
          <button
            onClick={() => setChartsExpanded(!chartsExpanded)}
            className="flex items-center gap-3 mb-4 group"
          >
            <div className="h-8 w-1 bg-gradient-to-b from-cyan-400 to-purple-500 rounded-full" />
            <h2 className="text-2xl font-semibold text-white">Analytics & Trends</h2>
            <svg
              className={`w-5 h-5 text-zinc-500 transition-transform ${chartsExpanded ? "rotate-180" : ""}`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {chartsExpanded && (
            <>
              <Charts
                dailyTrends={historicalData.dailyTrends}
                categoryTrends={historicalData.categoryTrends}
                currentDistribution={currentDistribution}
                categoryDistribution={{
                  hrt: categoryCounts.hrt,
                  trt: categoryCounts.trt,
                  provider: categoryCounts.provider,
                }}
              />

              {/* US Map */}
              <USMap
                locations={data.locations}
                onStateClick={(state) => setSelectedState(state === selectedState ? null : state)}
                selectedState={selectedState}
              />

              {/* Historical Trends */}
              <HistoricalTrends
                snapshots={historicalSnapshots.snapshots}
                locationHistory={historicalSnapshots.locationHistory}
              />
            </>
          )}
        </div>
        
        {/* Availability Cards Section */}
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-8 w-1 bg-gradient-to-b from-green-400 to-blue-500 rounded-full" />
              <h2 className="text-2xl font-semibold text-white">All Locations & Providers</h2>
            </div>
            {compareEntries.length > 0 && (
              <button
                onClick={() => setShowCompare(true)}
                className="flex items-center gap-2 px-4 py-2 bg-purple-500/10 text-purple-400 rounded-lg hover:bg-purple-500/20 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                Compare ({compareEntries.length})
              </button>
            )}
          </div>
        </div>

        <CategoryTabs
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          counts={categoryCounts}
        />
        
        <EnhancedFilterBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          availabilityFilter={availabilityFilter}
          onAvailabilityFilterChange={setAvailabilityFilter}
          changeFilter={changeFilter}
          onChangeFilterChange={setChangeFilter}
          sortBy={sortBy}
          onSortChange={setSortBy}
          onExportCSV={handleExportCSV}
          showFavoritesOnly={showFavoritesOnly}
          onToggleFavorites={() => setShowFavoritesOnly(!showFavoritesOnly)}
          favoritesCount={favoritesCount}
        />
        
        <div className="mb-4 text-sm text-zinc-500">
          Showing {filteredEntries.length} of {data.locations.length} entries
          {selectedState && <span className="ml-2">• Filtered by {selectedState}</span>}
          {showFavoritesOnly && <span className="ml-2">• Favorites only</span>}
        </div>
        
        {/* Cards Grid */}
        {filteredEntries.length === 0 ? (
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
            <h3 className="text-xl font-medium text-zinc-400 mb-2">No results found</h3>
            <p className="text-zinc-500">Try adjusting your filters or search query</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredEntries.map((entry, index) => (
              <div
                key={entry.id}
                className="animate-fade-in"
                style={{ animationDelay: `${Math.min(index * 30, 300)}ms` }}
              >
                <EnhancedCard
                  entry={entry}
                  isFavorite={isFavorite(entry.id)}
                  onToggleFavorite={() => toggleFavorite(entry.id)}
                  onViewProfile={() => setProfileEntry(entry)}
                />
              </div>
            ))}
          </div>
        )}
        
        {/* Footer */}
        <footer className="mt-16 pt-8 border-t border-zinc-800/50 text-center">
          <div className="flex flex-wrap items-center justify-center gap-6 mb-6">
            <a
              href={SHEET_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-cyan-400 transition-colors flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19.385 2H4.615C3.17 2 2 3.17 2 4.615v14.77C2 20.83 3.17 22 4.615 22h14.77C20.83 22 22 20.83 22 19.385V4.615C22 3.17 20.83 2 19.385 2zM7 18V6h2v12H7zm4 0V6h2v12h-2zm4 0V6h2v12h-2z" />
              </svg>
              View Source Data
            </a>
            <span className="text-zinc-700">•</span>
            <span className="text-zinc-500 text-sm">Data refreshed daily at ~3:15 AM ET</span>
            <span className="text-zinc-700">•</span>
            <span className="text-zinc-500 text-sm">Press / to search, F for favorites</span>
          </div>
          <p className="text-zinc-600 text-sm">
            © {new Date().getFullYear()} Fountain Healthcare. All rights reserved.
          </p>
        </footer>
      </main>

      {/* Profile Modal */}
      {profileEntry && (
        <ProfileModal
          entry={profileEntry}
          history={(historicalSnapshots.locationHistory as Record<string, { name: string; category: string; history: { date: string; daysOut: number; change: string }[] }>)[profileEntry.id]}
          onClose={() => setProfileEntry(null)}
          onCompare={() => {
            handleAddToCompare(profileEntry);
            setProfileEntry(null);
            setShowCompare(true);
          }}
        />
      )}

      {/* Compare Modal */}
      {showCompare && (
        <CompareModal
          entries={compareEntries}
          allEntries={data.locations}
          locationHistory={historicalSnapshots.locationHistory}
          onClose={() => setShowCompare(false)}
          onAddToCompare={handleAddToCompare}
          onRemoveFromCompare={handleRemoveFromCompare}
        />
      )}
    </div>
  );
}
