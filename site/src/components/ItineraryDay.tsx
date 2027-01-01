import { ArrowRight, Clock, Coffee, Utensils, BedDouble, MapPin } from "lucide-react";
import Reveal from "./Reveal";
import type { ItineraryDay as DayType } from "@/data/site";

export default function ItineraryDaySection({ day }: { day: DayType }) {
  const dark = day.theme === "dark";
  return (
    <section
      id={`day-${day.number}`}
      className={`scroll-mt-[92px] ${dark ? "bg-forest text-ivory" : "bg-ivory text-charcoal"}`}
    >
      {/* Day hero band */}
      <div className="relative min-h-[380px] md:min-h-[460px] flex items-end overflow-hidden">
        <img src={day.heroImage} alt={day.heroAlt} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/60 to-forest-deep/15" />
        <div className="container-lux relative z-10 py-12 md:py-16">
          <Reveal>
            <div className="flex flex-wrap items-center gap-3">
              <span className="bg-gold text-forest font-sans text-[12px] font-semibold uppercase tracking-[0.22em] px-4 py-2">
                Day {day.number} · {day.day}
              </span>
              <span className="font-sans text-[12px] uppercase tracking-[0.2em] text-gold-light">{day.routeTitle}</span>
            </div>
            <h2 className="mt-6 font-display text-[36px] sm:text-[48px] lg:text-[60px] text-ivory max-w-4xl leading-[1.08]">
              {day.title}
            </h2>
            <p className="mt-5 text-[17px] md:text-[19px] leading-[1.8] text-ivory/90 max-w-2xl">{day.description}</p>
          </Reveal>
        </div>
      </div>

      <div className="container-lux py-16 md:py-24">
        {/* Route ribbon */}
        <Reveal>
          <div className={`border-y ${dark ? "border-gold/25" : "border-sandstone"} py-6`}>
            <div className="flex items-center gap-2 font-sans text-[11px] uppercase tracking-[0.22em] text-gold mb-4">
              <MapPin className="w-4 h-4" aria-hidden="true" /> Route · {day.routeTitle}
            </div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-sans text-[14px] md:text-[16px]">
              {day.routeStops.map((stop, i) => (
                <span key={`${stop}-${i}`} className="inline-flex items-center gap-3">
                  <span className={dark ? "text-ivory" : "text-forest"}>{stop}</span>
                  {i < day.routeStops.length - 1 && <ArrowRight className="w-4 h-4 text-gold" aria-hidden="true" />}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Break arrangements */}
        <Reveal className="mt-8">
          <div className={`flex flex-wrap gap-x-8 gap-y-3 p-5 border ${dark ? "border-gold/25 bg-forest-deep/40" : "border-sandstone/70 bg-white"} text-[14px] font-sans`}>
            <span className="flex items-center gap-2 text-gold uppercase tracking-[0.15em] text-[11px] font-semibold">
              <Clock className="w-4 h-4" aria-hidden="true" /> Scheduled Breaks
            </span>
            <span className={`flex items-center gap-2 ${dark ? "text-ivory/90" : "text-charcoal/85"}`}>
              <Coffee className="w-4 h-4 text-gold" aria-hidden="true" /> {day.breaks.morning}
            </span>
            <span className={`flex items-center gap-2 ${dark ? "text-ivory/90" : "text-charcoal/85"}`}>
              <Utensils className="w-4 h-4 text-gold" aria-hidden="true" /> {day.breaks.lunch}
            </span>
          </div>
          <p className={`mt-3 text-[13px] font-sans ${dark ? "text-ivory/55" : "text-charcoal/55"}`}>
            Exact departure and arrival times have not yet been provided and are subject to confirmation.
          </p>
        </Reveal>

        {/* Experiences */}
        <div className="mt-16 space-y-16 md:space-y-24">
          {day.steps.map((step, i) => (
            <Reveal key={`${day.number}-${step.title}`} delay={40}>
              <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
                <div className={`lg:col-span-6 ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                  <div className="relative overflow-hidden shadow-lift group">
                    <img src={step.image} alt={step.alt} loading="lazy" className="image-zoom w-full aspect-[4/3] object-cover" />
                    <span className="absolute top-4 left-4 bg-forest/90 text-gold font-sans text-[11px] uppercase tracking-[0.2em] px-3 py-1.5">
                      Experience {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                </div>
                <div className={`lg:col-span-6 ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                  {step.place && <p className="eyebrow">{step.place}</p>}
                  <h3 className={`mt-3 font-display text-[28px] md:text-[36px] ${dark ? "text-ivory" : "text-forest"}`}>{step.title}</h3>
                  <div className="gold-rule my-6" />
                  <p className={`text-[17px] leading-[1.85] ${dark ? "text-ivory/85" : "text-charcoal/85"}`}>{step.description}</p>
                  {step.note && (
                    <p className={`mt-5 inline-block font-sans text-[12px] uppercase tracking-[0.18em] border px-3 py-1.5 ${
                      dark ? "border-gold/50 text-gold" : "border-forest/30 text-forest"
                    }`}>
                      {step.note}
                    </p>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Accommodation highlight */}
        {day.accommodation && (
          <Reveal className="mt-20">
            <div className={`grid grid-cols-1 md:grid-cols-12 border overflow-hidden ${dark ? "border-gold/30 bg-forest-deep/50" : "border-sandstone bg-white"}`}>
              <div className="md:col-span-5">
                <img src={day.accommodation.image} alt={day.accommodation.alt} loading="lazy" className="h-full min-h-[240px] w-full object-cover" />
              </div>
              <div className="md:col-span-7 p-8 md:p-10 flex flex-col justify-center">
                <div className="flex items-center gap-2 text-gold font-sans text-[11px] uppercase tracking-[0.22em]">
                  <BedDouble className="w-4 h-4" aria-hidden="true" /> Accommodation Highlight
                </div>
                <h3 className={`mt-4 font-display text-[28px] md:text-[32px] ${dark ? "text-ivory" : "text-forest"}`}>{day.accommodation.name}</h3>
                <p className={`mt-4 text-[16px] leading-[1.8] ${dark ? "text-ivory/80" : "text-charcoal/80"}`}>{day.accommodation.note}</p>
              </div>
            </div>
          </Reveal>
        )}

        {/* Day 5 closing */}
        {day.closing && (
          <Reveal className="mt-20">
            <div className="bg-forest text-ivory p-10 md:p-14 text-center border border-gold/35">
              <div className="gold-rule mx-auto mb-7" />
              <p className="font-display text-[24px] md:text-[32px] italic leading-[1.5] text-gold-light">{day.closing}</p>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
