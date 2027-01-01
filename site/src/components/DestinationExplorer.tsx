"use client";

import { useState } from "react";
import { DestinationCard } from "./Cards";
import { DESTINATIONS } from "@/data/site";

export default function DestinationExplorer() {
  const [day, setDay] = useState<string>("All");
  const filtered = day === "All" ? DESTINATIONS : DESTINATIONS.filter((d) => String(d.day) === day);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2 mb-10" role="group" aria-label="Filter destinations by day">
        {["All", "1", "2", "3", "4", "5"].map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => setDay(d)}
            aria-pressed={day === d}
            className={`min-h-[48px] px-5 font-sans text-[12px] uppercase tracking-[0.16em] border transition-colors ${
              day === d ? "bg-forest text-ivory border-forest" : "bg-white text-forest border-sandstone hover:border-forest"
            }`}
          >
            {d === "All" ? `All Destinations (${DESTINATIONS.length})` : `Day ${d}`}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
        {filtered.map((item) => <DestinationCard key={item.slug} item={item} />)}
      </div>
    </div>
  );
}
