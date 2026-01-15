"use client";

import { Button } from "@/components/ui/button";
import { formatLastUpdated } from "@/lib/utils";

interface HeaderProps {
  lastUpdated: string;
  sheetUrl: string;
}

export function Header({ lastUpdated, sheetUrl }: HeaderProps) {
  return (
    <header className="text-center mb-12 relative">
      {/* Decorative gradient orbs */}
      <div className="absolute -top-20 left-1/4 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -top-10 right-1/4 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
      
      <div className="relative">
        {/* Logo/Icon */}
        <div className="inline-flex items-center justify-center w-16 h-16 mb-6 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border border-cyan-500/20">
          <svg
            className="w-8 h-8 text-cyan-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
            />
          </svg>
        </div>

        <h1 className="font-serif text-5xl md:text-7xl font-normal tracking-tight mb-4">
          <span className="bg-gradient-to-r from-white via-cyan-100 to-white bg-clip-text text-transparent">
            Fountain Availability
          </span>
        </h1>
        
        <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto mb-8">
          Real-time appointment availability across all locations and providers
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 mb-6">
          {/* Live indicator */}
          <div className="flex items-center gap-2 text-sm text-zinc-500 bg-zinc-900/50 px-4 py-2 rounded-full border border-zinc-800/50">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
            </span>
            <span>Last updated: {formatLastUpdated(lastUpdated)}</span>
          </div>

          {/* Google Sheet Link */}
          <Button
            asChild
            variant="outline"
            className="bg-zinc-900/50 border-zinc-800/50 text-zinc-300 hover:bg-zinc-800/50 hover:text-white hover:border-zinc-700"
          >
            <a href={sheetUrl} target="_blank" rel="noopener noreferrer">
              <svg
                className="w-4 h-4 mr-2"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M19.385 2H4.615C3.17 2 2 3.17 2 4.615v14.77C2 20.83 3.17 22 4.615 22h14.77C20.83 22 22 20.83 22 19.385V4.615C22 3.17 20.83 2 19.385 2zM7 18V6h2v12H7zm4 0V6h2v12h-2zm4 0V6h2v12h-2z" />
              </svg>
              View Source Data
              <svg
                className="w-3.5 h-3.5 ml-1.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
            </a>
          </Button>
        </div>
      </div>
    </header>
  );
}
