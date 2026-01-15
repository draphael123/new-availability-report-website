// Historical data types for multi-day tracking

export interface DailySnapshot {
  date: string; // ISO date string (YYYY-MM-DD)
  scrapedAt: string; // Full ISO timestamp
  summary: {
    total: number;
    successRate: number;
    averageDaysOut: number;
    bestDays: number;
    worstDays: number;
    immediateCount: number; // 1-3 days
    soonCount: number; // 4-7 days
    delayedCount: number; // 8+ days
  };
  changes: {
    improved: number;
    stable: number;
    worsened: number;
  };
  locations: LocationSnapshot[];
}

export interface LocationSnapshot {
  id: string;
  category: "HRT" | "TRT" | "Provider";
  name: string;
  location: string;
  daysOut: number;
  score: number;
  change: "improved" | "stable" | "worsened";
  firstAvailable: string;
}

export interface HistoricalData {
  lastUpdated: string;
  snapshots: DailySnapshot[];
  // Aggregated trends computed from snapshots
  trends: {
    avgDaysOutByDay: { date: string; value: number }[];
    immediateCountByDay: { date: string; value: number }[];
    categoryAvgByDay: {
      date: string;
      hrt: number;
      trt: number;
      provider: number;
    }[];
  };
  // Location-specific history
  locationHistory: {
    [locationId: string]: {
      name: string;
      category: string;
      history: { date: string; daysOut: number; change: string }[];
    };
  };
}

// Helper to get date range for display
export function getDateRange(snapshots: DailySnapshot[]): {
  start: string;
  end: string;
  days: number;
} {
  if (snapshots.length === 0) {
    return { start: "", end: "", days: 0 };
  }
  const sorted = [...snapshots].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  );
  return {
    start: sorted[0].date,
    end: sorted[sorted.length - 1].date,
    days: sorted.length,
  };
}

// Helper to compute change from previous day
export function computeChange(
  current: number,
  previous: number | undefined
): "improved" | "stable" | "worsened" {
  if (previous === undefined) return "stable";
  if (current < previous) return "improved";
  if (current > previous) return "worsened";
  return "stable";
}

