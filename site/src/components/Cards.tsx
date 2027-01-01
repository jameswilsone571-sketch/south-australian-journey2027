import Link from "next/link";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import type { Destination, ItineraryDay } from "@/data/site";

export function DestinationCard({ item }: { item: Destination }) {
  const dayNum = Number(String(item.day).match(/\d+/)?.[0] ?? 1);
  return (
    <Link
      href={`/itinerary#day-${dayNum}`}
      className="group block bg-white shadow-card hover:shadow-lift transition-all duration-500 ease-lux overflow-hidden"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-forest-deep">
        <img
          src={item.image}
          alt={item.alt}
          loading="lazy"
          className="image-zoom h-full w-full object-cover"
        />
        <span className="absolute top-4 left-4 bg-forest/90 text-gold font-sans text-[11px] uppercase tracking-[0.18em] px-3 py-1.5">
          Day {item.day} · {item.dayLabel}
        </span>
      </div>
      <div className="p-6 md:p-7">
        <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-gold">{item.region}</p>
        <h3 className="mt-2 font-display text-[26px] text-forest group-hover:text-forest-soft transition-colors">{item.name}</h3>
        <p className="mt-3 text-[15px] leading-[1.75] text-charcoal/80">{item.description}</p>
        <div className="mt-5 pt-4 border-t border-sandstone/50 flex items-center justify-between gap-3">
          <span className="text-[13px] font-sans text-forest/80">{item.experience}</span>
          <ArrowUpRight className="w-4 h-4 text-gold shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        </div>
      </div>
    </Link>
  );
}

export function DayOverviewCard({ day }: { day: ItineraryDay }) {
  return (
    <Link
      href={`/itinerary#day-${day.number}`}
      className="group relative block overflow-hidden bg-forest text-ivory min-h-[400px] md:min-h-[460px] shadow-card hover:shadow-lift transition-all duration-500"
    >
      <img src={day.heroImage} alt={day.heroAlt} loading="lazy" className="image-zoom absolute inset-0 h-full w-full object-cover opacity-80" />
      <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/50 to-forest-deep/10" />
      <div className="relative z-10 flex h-full min-h-[400px] md:min-h-[460px] flex-col justify-end p-7 md:p-8">
        <div className="flex items-center gap-3 mb-4">
          <span className="font-sans text-[11px] uppercase tracking-[0.24em] text-gold border border-gold/60 px-3 py-1.5">{day.day}</span>
          <span className="font-display text-[15px] italic text-gold-light">Day {day.number}</span>
        </div>
        <h3 className="font-display text-[28px] md:text-[32px] text-ivory leading-tight">{day.shortTitle}</h3>
        <p className="mt-3 text-[15px] leading-[1.7] text-ivory/85 line-clamp-3">{day.description}</p>
        <span className="mt-6 inline-flex items-center gap-2 font-sans text-[12px] font-semibold uppercase tracking-[0.18em] text-gold group-hover:gap-3 transition-all">
          Explore Day <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

export function HighlightCard({ title, description, image, alt, index }: { title: string; description: string; image: string; alt: string; index: number }) {
  return (
    <article className="group relative overflow-hidden bg-forest min-h-[360px] md:min-h-[400px] shadow-card">
      <img src={image} alt={alt} loading="lazy" className="image-zoom absolute inset-0 h-full w-full object-cover opacity-85" />
      <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/95 via-forest-deep/35 to-transparent" />
      <div className="relative z-10 h-full min-h-[360px] md:min-h-[400px] flex flex-col justify-end p-7">
        <span className="font-sans text-[11px] uppercase tracking-[0.24em] text-gold mb-2">0{index + 1}</span>
        <h3 className="font-display text-[26px] text-ivory">{title}</h3>
        <p className="mt-2 text-[15px] leading-[1.7] text-ivory/80">{description}</p>
      </div>
    </article>
  );
}

export function DayBadge({ day }: { day: ItineraryDay }) {
  return (
    <div className="flex flex-wrap items-center gap-3 text-[12px] font-sans uppercase tracking-[0.16em] text-gold">
      <CalendarDays className="w-4 h-4" aria-hidden="true" />
      <span>Day {day.number} · {day.day}</span>
      <span className="text-forest/30">|</span>
      <span>{day.shortTitle}</span>
    </div>
  );
}
