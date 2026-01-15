"use client";

import { useState } from "react";
import { AvailabilityEntry } from "@/lib/types";
import { cn } from "@/lib/utils";

interface USMapProps {
  locations: AvailabilityEntry[];
  onStateClick: (state: string) => void;
  selectedState: string | null;
}

// State abbreviation to full name mapping
const STATE_NAMES: Record<string, string> = {
  AL: "Alabama", AK: "Alaska", AZ: "Arizona", AR: "Arkansas", CA: "California",
  CO: "Colorado", CT: "Connecticut", DE: "Delaware", FL: "Florida", GA: "Georgia",
  HI: "Hawaii", ID: "Idaho", IL: "Illinois", IN: "Indiana", IA: "Iowa",
  KS: "Kansas", KY: "Kentucky", LA: "Louisiana", ME: "Maine", MD: "Maryland",
  MA: "Massachusetts", MI: "Michigan", MN: "Minnesota", MS: "Mississippi", MO: "Missouri",
  MT: "Montana", NE: "Nebraska", NV: "Nevada", NH: "New Hampshire", NJ: "New Jersey",
  NM: "New Mexico", NY: "New York", NC: "North Carolina", ND: "North Dakota", OH: "Ohio",
  OK: "Oklahoma", OR: "Oregon", PA: "Pennsylvania", RI: "Rhode Island", SC: "South Carolina",
  SD: "South Dakota", TN: "Tennessee", TX: "Texas", UT: "Utah", VT: "Vermont",
  VA: "Virginia", WA: "Washington", WV: "West Virginia", WI: "Wisconsin", WY: "Wyoming"
};

// Reverse mapping
const STATE_ABBREVS = Object.entries(STATE_NAMES).reduce((acc, [abbr, name]) => {
  acc[name] = abbr;
  return acc;
}, {} as Record<string, string>);

// Simple grid positions for states (simplified US layout)
const STATE_POSITIONS: Record<string, { row: number; col: number }> = {
  WA: { row: 0, col: 1 }, MT: { row: 0, col: 2 }, ND: { row: 0, col: 4 }, MN: { row: 0, col: 5 }, WI: { row: 0, col: 6 }, MI: { row: 0, col: 7 },
  OR: { row: 1, col: 0 }, ID: { row: 1, col: 1 }, WY: { row: 1, col: 2 }, SD: { row: 1, col: 4 }, IA: { row: 1, col: 5 }, IL: { row: 1, col: 6 }, IN: { row: 1, col: 7 }, OH: { row: 1, col: 8 }, PA: { row: 1, col: 9 }, NY: { row: 1, col: 10 }, VT: { row: 0, col: 10 }, NH: { row: 0, col: 11 }, ME: { row: 0, col: 12 },
  CA: { row: 2, col: 0 }, NV: { row: 2, col: 1 }, UT: { row: 2, col: 2 }, CO: { row: 2, col: 3 }, NE: { row: 2, col: 4 }, KS: { row: 2, col: 5 }, MO: { row: 2, col: 6 }, KY: { row: 2, col: 7 }, WV: { row: 2, col: 8 }, VA: { row: 2, col: 9 }, MD: { row: 2, col: 10 }, NJ: { row: 1, col: 11 }, CT: { row: 1, col: 12 }, RI: { row: 2, col: 12 }, MA: { row: 2, col: 11 },
  AZ: { row: 3, col: 1 }, NM: { row: 3, col: 2 }, OK: { row: 3, col: 4 }, AR: { row: 3, col: 5 }, TN: { row: 3, col: 6 }, NC: { row: 3, col: 8 }, SC: { row: 3, col: 9 }, DE: { row: 3, col: 10 },
  TX: { row: 4, col: 3 }, LA: { row: 4, col: 5 }, MS: { row: 4, col: 6 }, AL: { row: 4, col: 7 }, GA: { row: 4, col: 8 }, FL: { row: 5, col: 8 },
  AK: { row: 5, col: 0 }, HI: { row: 5, col: 2 },
};

export function USMap({ locations, onStateClick, selectedState }: USMapProps) {
  const [hoveredState, setHoveredState] = useState<string | null>(null);

  // Calculate best availability per state (combining HRT and TRT)
  const stateData = locations.reduce((acc, loc) => {
    if (!loc.location) return acc;
    const abbr = STATE_ABBREVS[loc.location];
    if (!abbr) return acc;

    if (!acc[abbr]) {
      acc[abbr] = { bestDays: loc.daysOut, count: 1, categories: [loc.category] };
    } else {
      acc[abbr].bestDays = Math.min(acc[abbr].bestDays, loc.daysOut);
      acc[abbr].count++;
      if (!acc[abbr].categories.includes(loc.category)) {
        acc[abbr].categories.push(loc.category);
      }
    }
    return acc;
  }, {} as Record<string, { bestDays: number; count: number; categories: string[] }>);

  const getStateColor = (abbr: string) => {
    const data = stateData[abbr];
    if (!data) return "bg-zinc-800/30 text-zinc-600";
    if (data.bestDays <= 1) return "bg-green-500 text-black";
    if (data.bestDays <= 3) return "bg-green-400 text-black";
    if (data.bestDays <= 5) return "bg-yellow-400 text-black";
    if (data.bestDays <= 7) return "bg-orange-400 text-black";
    return "bg-red-400 text-black";
  };

  const maxRow = Math.max(...Object.values(STATE_POSITIONS).map(p => p.row)) + 1;
  const maxCol = Math.max(...Object.values(STATE_POSITIONS).map(p => p.col)) + 1;

  return (
    <div className="bg-gradient-to-br from-[#161618] to-[#1a1a1d] border border-zinc-800/50 rounded-xl p-6 mb-8">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="h-6 w-1 bg-gradient-to-b from-blue-400 to-purple-500 rounded-full" />
          <h3 className="text-lg font-medium text-white">Availability by State</h3>
        </div>
        
        {/* Legend */}
        <div className="flex items-center gap-3 text-xs text-zinc-400">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded bg-green-500" />
            <span>1d</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded bg-yellow-400" />
            <span>4-5d</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded bg-red-400" />
            <span>8+d</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded bg-zinc-800/50" />
            <span>N/A</span>
          </div>
        </div>
      </div>

      {/* Map Grid */}
      <div 
        className="grid gap-1"
        style={{ 
          gridTemplateColumns: `repeat(${maxCol}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${maxRow}, minmax(0, 1fr))`,
        }}
      >
        {Object.entries(STATE_POSITIONS).map(([abbr, pos]) => {
          const data = stateData[abbr];
          const isSelected = selectedState === STATE_NAMES[abbr];
          const isHovered = hoveredState === abbr;

          return (
            <button
              key={abbr}
              onClick={() => data && onStateClick(STATE_NAMES[abbr])}
              onMouseEnter={() => setHoveredState(abbr)}
              onMouseLeave={() => setHoveredState(null)}
              disabled={!data}
              className={cn(
                "relative aspect-square rounded-lg text-xs font-bold transition-all",
                getStateColor(abbr),
                data && "cursor-pointer hover:scale-110 hover:z-10",
                !data && "cursor-default opacity-50",
                isSelected && "ring-2 ring-white ring-offset-2 ring-offset-[#0a0a0b]",
              )}
              style={{
                gridColumn: pos.col + 1,
                gridRow: pos.row + 1,
              }}
              title={data ? `${STATE_NAMES[abbr]}: ${data.bestDays} day${data.bestDays === 1 ? "" : "s"} (${data.categories.join(", ")})` : STATE_NAMES[abbr]}
            >
              {abbr}

              {/* Hover tooltip */}
              {isHovered && data && (
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 bg-zinc-900 border border-zinc-700 rounded-lg shadow-xl z-20 whitespace-nowrap">
                  <div className="text-white font-medium">{STATE_NAMES[abbr]}</div>
                  <div className="text-zinc-400 text-xs">
                    Best: {data.bestDays}d • {data.categories.join(" & ")}
                  </div>
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Selected state info */}
      {selectedState && (
        <div className="mt-4 pt-4 border-t border-zinc-800/50">
          <div className="flex items-center justify-between">
            <span className="text-zinc-400">
              Showing results for <span className="text-white font-medium">{selectedState}</span>
            </span>
            <button
              onClick={() => onStateClick("")}
              className="text-sm text-zinc-500 hover:text-white transition-colors"
            >
              Clear filter
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

