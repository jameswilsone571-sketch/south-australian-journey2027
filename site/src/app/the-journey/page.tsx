import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Clock, Map, Coffee, Utensils, BedDouble } from "lucide-react";
import PageIntro from "@/components/PageIntro";
import RouteMap from "@/components/RouteMap";
import VideoFeature from "@/components/VideoFeature";
import Reveal from "@/components/Reveal";
import CtaBanner from "@/components/CtaBanner";
import { VIDEOS } from "@/data/site";

export const metadata: Metadata = {
  title: "The Journey",
  description:
    "Follow the five-day route from Adelaide through the Clare Valley, Port Augusta, the Eyre Peninsula, Port Lincoln, Coffin Bay and Whyalla.",
};

const FACTS = [
  { icon: Clock, label: "Duration", value: "Five Days · Four Nights" },
  { icon: Map, label: "Departure & Return", value: "Adelaide, South Australia" },
  { icon: Coffee, label: "Morning Break", value: "30 minutes (scheduled)" },
  { icon: Utensils, label: "Lunch Break", value: "60 minutes (scheduled)" },
  { icon: BedDouble, label: "Identified Stays", value: "Port Augusta & Marina Hotel, Port Lincoln Apartments" },
];

export default function TheJourneyPage() {
  return (
    <>
      <PageIntro
        eyebrow="The Journey"
        title="Five Days Through the Heart of South Australia"
        subtitle="A carefully connected route from the vineyards of the Clare Valley to the wild Eyre Peninsula coastline, the working harbours of Spencer Gulf and the return to Adelaide."
        image="/images/eyre-cliffs.jpg"
      />

      <section className="section-pad bg-ivory">
        <div className="container-lux">
          <Reveal className="max-w-3xl">
            <p className="eyebrow">Route &amp; Discovery</p>
            <h2 className="mt-5 font-display text-[34px] md:text-[48px]">A Journey Beyond Conventional Destinations</h2>
            <p className="mt-5 text-[17px] md:text-[18px] leading-[1.85] text-charcoal/80">
              Travel from Adelaide through Auburn and the Clare Valley to Port Augusta, across the Eyre Peninsula to Cowell,
              Cummins, Port Lincoln, Boston Bay and Coffin Bay, then south-to-north through Cleve, Iron Knob and Whyalla before
              returning via Port Pirie and Lochiel Pink Lake.
            </p>
          </Reveal>
          <Reveal className="mt-12">
            <RouteMap />
          </Reveal>
        </div>
      </section>

      <VideoFeature
        video={VIDEOS.stories}
        alt="South Australian historic landmarks, murals, industrial heritage and scenic country roads"
        eyebrow="The Story of the Land"
        heading="Every Destination Has a Story"
        content="Historic landmarks, country roads, agricultural landscapes, iron sculptures, regional murals, industrial heritage and scenic lookouts — each stop adds another chapter to the journey."
        cta="View the Five-Day Itinerary"
        href="/itinerary"
      />

      <section className="section-pad bg-[#EFECE3]">
        <div className="container-lux">
          <Reveal className="max-w-3xl">
            <p className="eyebrow">Journey at a Glance</p>
            <h2 className="mt-5 font-display text-[34px] md:text-[46px]">Thoughtfully Structured, Comfortably Paced</h2>
            <div className="gold-rule my-7" />
            <p className="text-[17px] leading-[1.85] text-charcoal/80">
              Exact departure and arrival times are subject to confirmation. The itinerary identifies a 30-minute morning break
              and a 60-minute lunch break each day, with the planned Friday return to Adelaide at approximately 6:00 PM.
            </p>
          </Reveal>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {FACTS.map((f, i) => (
              <Reveal key={f.label} delay={i * 60}>
                <div className="bg-white border border-sandstone/50 p-6 h-full shadow-card">
                  <f.icon className="w-6 h-6 text-gold" aria-hidden="true" />
                  <p className="mt-5 font-sans text-[11px] uppercase tracking-[0.2em] text-forest/60">{f.label}</p>
                  <p className="mt-2 font-display text-[20px] text-forest leading-snug">{f.value}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12 flex flex-wrap gap-4">
            <Link href="/itinerary" className="btn-forest">Explore Day-by-Day <ArrowUpRight className="w-4 h-4" aria-hidden="true" /></Link>
            <Link href="/destinations" className="btn-outline-forest">Discover All Destinations</Link>
          </Reveal>
        </div>
      </section>

      <CtaBanner
        eyebrow="Register Your Interest"
        heading="Would You Like to Travel With Us?"
        content="Departure dates, final meal inclusions and accommodation details are confirmed directly with the operator. Send an enquiry to begin the conversation."
        cta="Make an Enquiry"
        href="/contact"
      />
    </>
  );
}
