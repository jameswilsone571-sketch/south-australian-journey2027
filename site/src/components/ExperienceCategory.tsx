"use client";

import Link from "next/link";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import Reveal from "./Reveal";

interface Cat {
  title: string;
  description: string;
  days: string;
  image: string;
  alt: string;
  gallery: string[];
}

export default function ExperienceCategory({ cat, index }: { cat: Cat; index: number }) {
  const reverse = index % 2 === 1;
  return (
    <Reveal>
      <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
        <div className={`lg:col-span-7 ${reverse ? "lg:order-2" : ""}`}>
          <div className="relative overflow-hidden shadow-lift group">
            <img src={cat.image} alt={cat.alt} loading="lazy" className="image-zoom w-full aspect-[16/10] object-cover" />
            <span className="absolute top-5 left-5 bg-forest/90 text-gold font-sans text-[11px] uppercase tracking-[0.2em] px-4 py-2">
              0{index + 1} · {cat.title}
            </span>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {cat.gallery.map((src, i) => (
              <div key={src} className="overflow-hidden aspect-[4/3] bg-sandstone/30">
                <img src={src} alt={`${cat.title} — view ${i + 1}`} loading="lazy" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
              </div>
            ))}
          </div>
        </div>
        <div className={`lg:col-span-5 ${reverse ? "lg:order-1" : ""}`}>
          <p className="eyebrow flex items-center gap-2"><CalendarDays className="w-4 h-4" aria-hidden="true" /> Related Tour {cat.days}</p>
          <h2 className="mt-4 font-display text-[32px] md:text-[42px] text-forest">{cat.title}</h2>
          <div className="gold-rule my-6" />
          <p className="text-[17px] leading-[1.85] text-charcoal/80">{cat.description}</p>
          <Link href="/itinerary" className="mt-7 inline-flex items-center gap-2 font-sans text-[13px] font-semibold uppercase tracking-[0.16em] text-forest hover:text-gold transition-colors">
            See in the Itinerary <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </article>
    </Reveal>
  );
}
