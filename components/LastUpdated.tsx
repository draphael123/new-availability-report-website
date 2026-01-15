"use client";

import { useState, useEffect } from "react";

interface LastUpdatedProps {
  timestamp: string;
}

export function LastUpdated({ timestamp }: LastUpdatedProps) {
  const [timeAgo, setTimeAgo] = useState("");

  useEffect(() => {
    const updateTimeAgo = () => {
      const now = new Date();
      const updated = new Date(timestamp);
      const diffMs = now.getTime() - updated.getTime();
      const diffMins = Math.floor(diffMs / 60000);
      const diffHours = Math.floor(diffMins / 60);
      const diffDays = Math.floor(diffHours / 24);

      if (diffMins < 1) {
        setTimeAgo("just now");
      } else if (diffMins < 60) {
        setTimeAgo(`${diffMins} minute${diffMins === 1 ? "" : "s"} ago`);
      } else if (diffHours < 24) {
        setTimeAgo(`${diffHours} hour${diffHours === 1 ? "" : "s"} ago`);
      } else {
        setTimeAgo(`${diffDays} day${diffDays === 1 ? "" : "s"} ago`);
      }
    };

    updateTimeAgo();
    const interval = setInterval(updateTimeAgo, 60000); // Update every minute

    return () => clearInterval(interval);
  }, [timestamp]);

  const formattedDate = new Date(timestamp).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  return (
    <div className="flex items-center gap-2 text-sm text-zinc-500 bg-zinc-900/50 px-4 py-2 rounded-full border border-zinc-800/50">
      <span className="relative flex h-2.5 w-2.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
      </span>
      <span className="hidden sm:inline">{formattedDate}</span>
      <span className="text-zinc-600">•</span>
      <span className="text-zinc-400">{timeAgo}</span>
    </div>
  );
}

