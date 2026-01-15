"use client";

interface StateData {
  state: string;
  hrt: number | null;
  trt: number | null;
}

interface StateHeatmapProps {
  data: StateData[];
}

const getHeatColor = (days: number | null): string => {
  if (days === null) return "bg-zinc-800/30";
  if (days <= 1) return "bg-green-500";
  if (days <= 2) return "bg-green-400";
  if (days <= 3) return "bg-emerald-400";
  if (days <= 5) return "bg-yellow-400";
  if (days <= 7) return "bg-orange-400";
  return "bg-red-400";
};

const getHeatOpacity = (days: number | null): string => {
  if (days === null) return "opacity-30";
  return "opacity-100";
};

export function StateHeatmap({ data }: StateHeatmapProps) {
  return (
    <div className="bg-gradient-to-br from-[#161618] to-[#1a1a1d] border border-zinc-800/50 rounded-xl p-6 mb-8">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="h-6 w-1 bg-gradient-to-b from-green-400 to-red-500 rounded-full" />
          <h3 className="text-lg font-medium text-white">State Availability Heatmap</h3>
        </div>
        
        {/* Legend */}
        <div className="flex items-center gap-4 text-xs text-zinc-400">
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

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="text-xs text-zinc-500 uppercase tracking-wider">
              <th className="text-left py-2 px-3 font-medium">State</th>
              <th className="text-center py-2 px-3 font-medium">HRT</th>
              <th className="text-center py-2 px-3 font-medium">TRT</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, index) => (
              <tr
                key={row.state}
                className={`border-t border-zinc-800/30 ${
                  index % 2 === 0 ? "bg-zinc-900/20" : ""
                }`}
              >
                <td className="py-2 px-3 text-sm text-zinc-300 font-medium">
                  {row.state}
                </td>
                <td className="py-2 px-3 text-center">
                  <div
                    className={`inline-flex items-center justify-center w-8 h-8 rounded-lg text-xs font-bold transition-all ${getHeatColor(
                      row.hrt
                    )} ${getHeatOpacity(row.hrt)} ${
                      row.hrt !== null ? "text-black" : "text-zinc-600"
                    }`}
                  >
                    {row.hrt !== null ? row.hrt : "—"}
                  </div>
                </td>
                <td className="py-2 px-3 text-center">
                  <div
                    className={`inline-flex items-center justify-center w-8 h-8 rounded-lg text-xs font-bold transition-all ${getHeatColor(
                      row.trt
                    )} ${getHeatOpacity(row.trt)} ${
                      row.trt !== null ? "text-black" : "text-zinc-600"
                    }`}
                  >
                    {row.trt !== null ? row.trt : "—"}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

