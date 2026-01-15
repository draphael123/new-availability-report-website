import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { AvailabilityStatus } from "./types"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getAvailabilityStatus(days: number): AvailabilityStatus {
  if (days <= 3) return "immediate";
  if (days <= 7) return "soon";
  return "delayed";
}

export function getTrendIcon(change: string): string {
  if (change === "improved") return "↑";
  if (change === "worsened") return "↓";
  return "→";
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function formatLastUpdated(isoString: string): string {
  const date = new Date(isoString);
  return date.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

export function getStatusColor(status: AvailabilityStatus): {
  bg: string;
  border: string;
  text: string;
} {
  switch (status) {
    case "immediate":
      return {
        bg: "bg-green-500/10",
        border: "border-green-500/30",
        text: "text-green-400",
      };
    case "soon":
      return {
        bg: "bg-yellow-500/10",
        border: "border-yellow-500/30",
        text: "text-yellow-400",
      };
    case "delayed":
      return {
        bg: "bg-red-500/10",
        border: "border-red-500/30",
        text: "text-red-400",
      };
  }
}

export function getChangeColor(change: string): string {
  switch (change) {
    case "improved":
      return "text-green-400";
    case "worsened":
      return "text-red-400";
    default:
      return "text-zinc-400";
  }
}
