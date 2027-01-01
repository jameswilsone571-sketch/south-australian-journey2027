"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Compass, Info, MapPin } from "lucide-react";
import { DESTINATIONS, ROUTE_POINTS } from "@/data/site";

const W = 800;
const H = 620;
const project = (lng: number, lat: number) => ({
  x: (lng - 134.6) * 160,
  y: (-lat - 31.6) * 158.97,
});

const LAND_COORDS: [number, number][] = [
  [134.6, -31.6], [134.6, -32.25], [134.85, -32.7], [135.05, -33.2],
  [135.1, -33.7], [135.2, -34.15], [135.4, -34.5], [135.6, -34.68],
  [135.85, -34.76], [136.1, -34.58], [136.35, -34.32], [136.65, -34.08],
  [136.9, -33.72], [137.2, -33.2], [137.45, -32.75], [137.68, -32.48],
  [137.88, -32.46], [137.95, -32.75], [137.8, -33.25], [137.55, -33.85],
  [137.52, -34.35], [137.9, -34.75], [138.15, -34.4], [138.15, -34.0],
  [138.25, -33.7], [138.36, -33.48], [138.52, -33.65], [138.5, -34.2],
  [138.56, -34.9], [138.72, -35.2], [139.02, -35.48], [139.6, -35.5],
  [139.6, -31.6],
];
const LAND_PATH = LAND_COORDS.map(([lng, lat], i) => {
  const { x, y } = project(lng, lat);
  return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
}).join(" ") + " Z";

const DAY_SEGMENTS: Record<number, number[][]> = {
  1: [[0, 1], [1, 2], [2, 3]],
  2: [[3, 4], [4, 5], [5, 6]],
  3: [[6, 7], [7, 8], [8, 6]],
  4: [[6, 9], [9, 10], [10, 11]],
  5: [[11, 12], [12, 13], [13, 0]],
};
const DAY_NAMES: Record<number, string> = {
  1: "Monday · Adelaide to Port Augusta",
  2: "Tuesday · Port Augusta to Port Lincoln",
  3: "Wednesday · Boston Bay & Coffin Bay",
  4: "Thursday · Port Lincoln to Whyalla",
  5: "Friday · Whyalla to Adelaide",
};

export default function RouteMap() {
  const [activeDay, setActiveDay] = useState<number | null>(null);
  const [selectedName, setSelectedName] = useState<string>("Port Lincoln");

  const selectedPoint = ROUTE_POINTS.find((p) => p.name === selectedName) || ROUTE_POINTS[6];
  const related = DESTINATIONS.find(
    (d) => d.name.toLowerCase() === selectedPoint.name.toLowerCase().replace(" (return)", "")
  );

  const isDimmed = (day: number) => activeDay !== null && activeDay !== day;

  return (
    <div className="bg-forest text-ivory shadow-lift overflow-hidden border border-gold/25">
      <div className="p-5 md:p-8 border-b border-ivory/10 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div>
          <p className="eyebrow">Interactive Route Overview</p>
          <h3 className="mt-2 font-display text-[26px] md:text-[32px] text-ivory">The Five-Day Journey</h3>
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter route by day">
          <button
            type="button"
            onClick={() => setActiveDay(null)}
            aria-pressed={activeDay === null}
            className={`min-h-[46px] px-4 font-sans text-[12px] uppercase tracking-[0.14em] border transition-colors ${
              activeDay === null ? "bg-gold text-forest border-gold font-semibold" : "border-gold/40 text-ivory/85 hover:border-gold"
            }`}
          >
            Full Journey
          </button>
          {[1, 2, 3, 4, 5].map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setActiveDay(d)}
              aria-pressed={activeDay === d}
              className={`min-h-[46px] px-4 font-sans text-[12px] uppercase tracking-[0.14em] border transition-colors ${
                activeDay === d ? "bg-gold text-forest border-gold font-semibold" : "border-gold/40 text-ivory/85 hover:border-gold"
              }`}
            >
              Day {d}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12">
        <div className="xl:col-span-8 relative bg-[#102B2C] p-3 sm:p-5">
          <div className="relative w-full" style={{ aspectRatio: `${W} / ${H}` }}>
            <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-full" role="img" aria-label="Illustrative map of the five-day touring route through South Australia">
              <defs>
                <linearGradient id="mapOcean" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#0D2528" />
                  <stop offset="100%" stopColor="#153A3B" />
                </linearGradient>
                <linearGradient id="mapLand" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#E5D9C3" />
                  <stop offset="100%" stopColor="#D8C7AA" />
                </linearGradient>
              </defs>
              <rect width={W} height={H} fill="url(#mapOcean)" />
              {/* Subtle graticule */}
              {[100, 200, 300, 400, 500, 600, 700].map((x) => (
                <line key={`gx${x}`} x1={x} y1="0" x2={x} y2={H} stroke="#C5A46D" strokeOpacity="0.07" strokeWidth="1" />
              ))}
              {[100, 200, 300, 400, 500].map((y) => (
                <line key={`gy${y}`} x1="0" y1={y} x2={W} y2={y} stroke="#C5A46D" strokeOpacity="0.07" strokeWidth="1" />
              ))}
              {/* Landmass silhouette */}
              <path d={LAND_PATH} fill="url(#mapLand)" stroke="#C5A46D" strokeWidth="1.8" />
              <text x="240" y="150" fill="#173D35" fillOpacity="0.40" fontSize="14" letterSpacing="6" fontFamily="Inter, Arial, sans-serif">
                SOUTH AUSTRALIA
              </text>
              <text x="68" y="575" fill="#C5A46D" fillOpacity="0.55" fontSize="11" letterSpacing="4" fontFamily="Inter, Arial, sans-serif">
                SOUTHERN OCEAN
              </text>
              <text x="424" y="270" textAnchor="middle" fill="#C5A46D" fillOpacity="0.72" fontSize="10" letterSpacing="3" fontFamily="Inter, Arial, sans-serif">
                SPENCER GULF
              </text>
              {/* Route segments */}
              {[1, 2, 3, 4, 5].map((day) =>
                DAY_SEGMENTS[day].map(([a, b], idx) => {
                  const p1 = project(ROUTE_POINTS[a].lng, ROUTE_POINTS[a].lat);
                  const p2 = project(ROUTE_POINTS[b].lng, ROUTE_POINTS[b].lat);
                  const active = activeDay === null || activeDay === day;
                  return (
                    <g key={`r-${day}-${idx}`}>
                      <line
                        x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y}
                        stroke="#173D35" strokeOpacity={active ? 0.18 : 0.06}
                        strokeWidth="9" strokeLinecap="round"
                      />
                      <line
                        x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y}
                        stroke={active ? "#A87E3E" : "#8A8578"}
                        strokeOpacity={active ? 0.95 : 0.35}
                        strokeWidth={activeDay === day ? 3.6 : 2.6}
                        strokeLinecap="round"
                        strokeDasharray={active ? undefined : "5 6"}
                      />
                    </g>
                  );
                })
              )}
              {/* Compass */}
              <g transform="translate(735,68)" opacity="0.8">
                <circle r="24" fill="none" stroke="#C5A46D" strokeWidth="0.8" />
                <path d="M 0 -18 L 5 0 L 0 -4 L -5 0 Z" fill="#C5A46D" />
                <text y="-30" textAnchor="middle" fill="#C5A46D" fontSize="10" fontFamily="Inter, Arial, sans-serif">N</text>
              </g>
            </svg>

            {/* Interactive HTML markers */}
            {ROUTE_POINTS.map((p, i) => {
              const { x, y } = project(p.lng, p.lat);
              const dim = isDimmed(p.day);
              const isSelected = selectedPoint.name === p.name;
              return (
                <button
                  key={`${p.name}-${i}`}
                  type="button"
                  onClick={() => setSelectedName(p.name)}
                  aria-label={`${p.name}, Day ${p.day}. Show destination details`}
                  aria-pressed={isSelected}
                  title={p.name}
                  style={{ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ${
                    dim ? "opacity-30" : "opacity-100"
                  } ${isSelected ? "z-20 scale-110" : "z-10 hover:scale-110"}`}
                >
                  <span className={`w-3 h-3 rounded-full border-2 shadow ${
                    isSelected ? "bg-gold border-ivory ring-4 ring-gold/35" : "bg-gold border-forest"
                  }`} />
                </button>
              );
            })}
          </div>
        </div>

        <aside className="xl:col-span-4 p-6 md:p-8 bg-forest flex flex-col justify-between border-t xl:border-t-0 xl:border-l border-ivory/10">
          <div>
            <div className="flex items-center gap-2 text-gold font-sans text-[11px] uppercase tracking-[0.22em]">
              <MapPin className="w-4 h-4" aria-hidden="true" />
              {activeDay ? `Day ${activeDay} Highlight` : "Selected Destination"}
            </div>
            <h4 className="mt-4 font-display text-[30px] text-ivory leading-tight">{selectedPoint.name}</h4>
            <p className="mt-2 font-sans text-[12px] uppercase tracking-[0.18em] text-gold-light">
              Day {selectedPoint.day} {activeDay ? `· ${DAY_NAMES[activeDay]}` : ""}
            </p>
            {related && (
              <>
                <div className="gold-rule my-6" />
                <p className="text-[15px] leading-[1.8] text-ivory/80">{related.description}</p>
                <p className="mt-5 font-sans text-[12px] uppercase tracking-[0.16em] text-gold">Related Experience</p>
                <p className="mt-1 text-[16px] text-ivory">{related.experience}</p>
                <Link
                  href={`/itinerary#day-${Number(String(related.day).match(/\d+/)?.[0] ?? 1)}`}
                  className="mt-6 inline-flex items-center gap-2 font-sans text-[12px] font-semibold uppercase tracking-[0.16em] text-gold hover:text-gold-light transition-colors"
                >
                  View in Itinerary <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </>
            )}
            {!related && (
              <>
                <div className="gold-rule my-6" />
                <p className="text-[15px] leading-[1.8] text-ivory/80">
                  Journey departure and return point in Adelaide, South Australia.
                </p>
              </>
            )}
          </div>

          <div className="mt-8 pt-6 border-t border-ivory/10 space-y-3 text-[13px] leading-relaxed text-ivory/60">
            <p className="flex items-start gap-2"><Info className="w-4 h-4 text-gold shrink-0 mt-0.5" aria-hidden="true" /> Illustrative route based on approximate destination coordinates — not exact road directions.</p>
            <p className="flex items-start gap-2"><Compass className="w-4 h-4 text-gold shrink-0 mt-0.5" aria-hidden="true" /> Select a day tab or any gold marker to explore the journey.</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
