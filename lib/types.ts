export interface AvailabilityEntry {
  id: string;
  category: "HRT" | "TRT" | "Provider";
  location: string;
  name: string;
  url: string;
  daysOut: number;
  score: number;
  change: "improved" | "stable" | "worsened";
  firstAvailable: string;
}

export interface Summary {
  total: number;
  successRate: number;
  averageDaysOut: number;
  bestDays: number;
  worstDays: number;
  immediateAvailability: number;
}

export interface AvailabilityData {
  lastUpdated: string;
  summary: Summary;
  locations: AvailabilityEntry[];
}

export type AvailabilityStatus = "immediate" | "soon" | "delayed";
export type CategoryFilter = "All" | "HRT" | "TRT" | "Provider";
export type ChangeFilter = "All" | "improved" | "stable" | "worsened";


