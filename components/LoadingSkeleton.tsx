"use client";

export function CardSkeleton() {
  return (
    <div className="bg-[#161618] border border-zinc-800/50 rounded-xl p-5 animate-pulse">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="h-6 w-3/4 bg-zinc-800 rounded mb-2" />
          <div className="h-5 w-20 bg-zinc-800 rounded" />
        </div>
        <div className="h-8 w-16 bg-zinc-800 rounded-full" />
      </div>

      {/* Metrics */}
      <div className="flex items-center gap-4 mb-5 pb-4 border-b border-zinc-800/50">
        <div className="h-4 w-24 bg-zinc-800 rounded" />
        <div className="h-4 w-20 bg-zinc-800 rounded" />
        <div className="h-4 w-16 bg-zinc-800 rounded" />
      </div>

      {/* Button */}
      <div className="h-10 w-full bg-zinc-800 rounded-lg" />
    </div>
  );
}

export function StatSkeleton() {
  return (
    <div className="bg-[#161618] border border-zinc-800/50 rounded-xl p-5 animate-pulse">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-9 h-9 bg-zinc-800 rounded-lg" />
      </div>
      <div className="h-8 w-16 bg-zinc-800 rounded mb-2" />
      <div className="h-4 w-24 bg-zinc-800 rounded" />
    </div>
  );
}

export function ChartSkeleton() {
  return (
    <div className="bg-[#161618] border border-zinc-800/50 rounded-xl p-6 animate-pulse">
      <div className="h-5 w-40 bg-zinc-800 rounded mb-4" />
      <div className="h-64 bg-zinc-800/50 rounded-lg flex items-center justify-center">
        <svg
          className="w-12 h-12 text-zinc-700"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1}
            d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
          />
        </svg>
      </div>
    </div>
  );
}

export function DashboardSkeleton() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center animate-pulse">
        <div className="w-16 h-16 bg-zinc-800 rounded-2xl mx-auto mb-6" />
        <div className="h-12 w-80 bg-zinc-800 rounded mx-auto mb-4" />
        <div className="h-6 w-96 bg-zinc-800 rounded mx-auto mb-6" />
        <div className="flex justify-center gap-4">
          <div className="h-10 w-48 bg-zinc-800 rounded-full" />
          <div className="h-10 w-32 bg-zinc-800 rounded-full" />
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatSkeleton />
        <StatSkeleton />
        <StatSkeleton />
        <StatSkeleton />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartSkeleton />
        <ChartSkeleton />
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <CardSkeleton />
        <CardSkeleton />
        <CardSkeleton />
        <CardSkeleton />
        <CardSkeleton />
        <CardSkeleton />
      </div>
    </div>
  );
}

