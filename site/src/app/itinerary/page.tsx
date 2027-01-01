import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Info } from "lucide-react";
import PageIntro from "@/components/PageIntro";
import RouteMap from "@/components/RouteMap";
import ItineraryDaySection from "@/components/ItineraryDay";
import CtaBanner from "@/components/CtaBanner";
import { ITINERARY } from "@/data/site";

export const metadata: Metadata = {
  title: "Five-Day Itinerary",
  description:
    "Explore the complete five-day, four-night South Australia itinerary: Adelaide, Clare Valley, Port Augusta, Eyre Peninsula, Port Lincoln, Coffin Bay, Whyalla and Lochiel.",
};

export default function ItineraryPage() {
  return (
    <>
      <PageIntro
        eyebrow="The Complete Five-Day Itinerary"
        title="Every Day, Every Discovery"
        subtitle="Monday through Friday, from Adelaide to the Clare Valley and the Eyre Peninsula, and home through Whyalla. Destinations, experiences and scheduled breaks as planned by the operator."
        image="/images/port-lincoln-bay.jpg"
      />

      {/* Quick day navigation */}
      <nav aria-label="Jump to itinerary day" className="sticky top-[82px] lg:top-[94px] z-30 bg-ivory/95 backdrop-blur-md border-b border-sandstone/60">
        <div className="container-lux flex items-center gap-2 overflow-x-auto py-3 no-scrollbar">
          <span className="hidden md:block font-sans text-[11px] uppercase tracking-[0.2em] text-forest/60 mr-3 shrink-0">Jump to day</span>
          {ITINERARY.map((day) => (
            <a
              key={day.number}
              href={`#day-${day.number}`}
              className="shrink-0 min-h-[44px] px-4 flex items-center gap-2 border border-forest/20 text-forest hover:bg-forest hover:text-ivory transition-colors font-sans text-[12px] uppercase tracking-[0.14em]"
            >
              <span className="text-gold font-semibold">0{day.number}</span> {day.day}
            </a>
          ))}
        </div>
      </nav>

      <section className="py-16 md:py-20 bg-[#EFECE3]">
        <div className="container-lux">
          <div className="max-w-3xl mb-10">
            <p className="eyebrow">Illustrative Route Map</p>
            <h2 className="mt-4 font-display text-[30px] md:text-[40px]">The Journey at a Glance</h2>
            <p className="mt-4 flex items-start gap-2 text-[15px] leading-[1.8] text-charcoal/75">
              <Info className="w-4 h-4 text-forest shrink-0 mt-1" aria-hidden="true" />
              Select a day to highlight its route, or choose a marker for destination details. Map positions are approximate and
              illustrate the order of destinations rather than exact roads or travel times.
            </p>
          </div>
          <RouteMap />
        </div>
      </section>

      {ITINERARY.map((day) => <ItineraryDaySection key={day.number} day={day} />)}

      <section className="py-16 bg-[#EFECE3] border-t border-sandstone/50">
        <div className="container-lux flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="eyebrow">Planning Your Trip</p>
            <h2 className="mt-3 font-display text-[30px] md:text-[38px]">Questions About the Journey?</h2>
            <p className="mt-3 text-[16px] text-charcoal/80">Dates, pricing, meal inclusions and final accommodation arrangements are confirmed directly with the operator.</p>
          </div>
          <div className="flex flex-wrap gap-4 shrink-0">
            <Link href="/faq" className="btn-outline-forest">Read the FAQ</Link>
            <Link href="/contact" className="btn-forest">Enquire Now <ArrowUpRight className="w-4 h-4" aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrow="Register Your Interest"
        heading="Ready to Discover South Australia?"
        content="Tell us about your travel plans and we'll be happy to discuss the five-day journey with you."
        cta="Make an Enquiry"
        href="/contact"
      />
    </>
  );
}
