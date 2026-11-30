"use client";

import { useState } from "react";
import { type Landscape, type Park, landscapeLabel } from "@/lib/parks";
import { ParkCard } from "./ParkCard";

type Filter = "all" | Landscape;

const options: { id: Filter; label: string }[] = [
  { id: "all", label: "All parks" },
  { id: "savanna", label: landscapeLabel.savanna },
  { id: "rainforest", label: landscapeLabel.rainforest },
];

export function ParkFilter({ parks }: { parks: Park[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const shown = filter === "all" ? parks : parks.filter((p) => p.landscape === filter);

  return (
    <div className="flex flex-col gap-8">
      <div role="group" aria-label="Filter parks by landscape" className="flex flex-wrap gap-2">
        {options.map((o) => {
          const on = filter === o.id;
          return (
            <button
              key={o.id}
              type="button"
              aria-pressed={on}
              onClick={() => setFilter(o.id)}
              className={`min-h-11 cursor-pointer rounded-full border-2 px-5 font-medium transition-colors duration-200 ${
                on
                  ? "border-forest-700 bg-forest-700 text-white"
                  : "border-border-strong bg-white text-forest-700 hover:border-forest-700"
              }`}
            >
              {o.label}
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {shown.length} {shown.length === 1 ? "park" : "parks"}
      </p>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => (
          <ParkCard key={p.slug} park={p} />
        ))}
      </div>
    </div>
  );
}
