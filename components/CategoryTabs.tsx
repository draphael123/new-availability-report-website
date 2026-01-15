"use client";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CategoryFilter } from "@/lib/types";

interface CategoryTabsProps {
  activeCategory: CategoryFilter;
  onCategoryChange: (category: CategoryFilter) => void;
  counts: {
    all: number;
    hrt: number;
    trt: number;
    provider: number;
  };
}

export function CategoryTabs({
  activeCategory,
  onCategoryChange,
  counts,
}: CategoryTabsProps) {
  const tabs: { value: CategoryFilter; label: string; count: number }[] = [
    { value: "All", label: "All", count: counts.all },
    { value: "HRT", label: "HRT", count: counts.hrt },
    { value: "TRT", label: "TRT", count: counts.trt },
    { value: "Provider", label: "Providers", count: counts.provider },
  ];

  return (
    <Tabs value={activeCategory} className="mb-6">
      <TabsList className="bg-[#161618] border border-zinc-800/50 p-1 h-auto">
        {tabs.map((tab) => (
          <TabsTrigger
            key={tab.value}
            value={tab.value}
            onClick={() => onCategoryChange(tab.value)}
            className="data-[state=active]:bg-zinc-700/50 data-[state=active]:text-white text-zinc-400 px-4 py-2 rounded-lg transition-all"
          >
            {tab.label}
            <span className="ml-2 text-xs bg-zinc-800 px-2 py-0.5 rounded-full">
              {tab.count}
            </span>
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}


