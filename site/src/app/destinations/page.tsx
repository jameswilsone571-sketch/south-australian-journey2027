import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageIntro from "@/components/PageIntro";
import DestinationExplorer from "@/components/DestinationExplorer";
import Reveal from "@/components/Reveal";
import CtaBanner from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Destinations",
  description:
    "Explore all 15 destinations on the five-day South Australia journey: Auburn, Martindale Hall, Seven Hills Cellar, Port Augusta, Cowell, Cummins, Port Lincoln, Coffin Bay, Whyalla, Lochiel and more.",
};

export default function DestinationsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Destination Discovery"
        title="Explore the Places That Make This Journey Extraordinary"
        subtitle="Fifteen personally selected destinations across the Clare Valley, Upper Spencer Gulf and the Eyre Peninsula — each with its own character, story and reason to linger."
        image="/images/coffin-bay-oysters.jpg"
      />

      <section className="section-pad bg-ivory">
        <div className="container-lux">
          <Reveal className="mb-12 max-w-3xl">
            <p className="eyebrow">The Destination Collection</p>
            <h2 className="mt-5 font-display text-[34px] md:text-[46px]">From Country Towns to Coastal Icons</h2>
            <p className="mt-4 text-[17px] leading-[1.85] text-charcoal/80">
              Select a day to view the places visited, or choose any destination card to jump straight to its place in the
              five-day itinerary.
            </p>
          </Reveal>
          <DestinationExplorer />
        </div>
      </section>

      <section className="section-pad bg-forest text-ivory">
        <div className="container-lux grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-6">
            <img src="/images/eyre-coastline-2.jpg" alt="Aerial view of the rugged Eyre Peninsula coastline"
              loading="lazy" className="w-full aspect-[4/3] object-cover shadow-lift" />
          </Reveal>
          <Reveal className="lg:col-span-6" delay={100}>
            <p className="eyebrow">Region in Focus</p>
            <h2 className="mt-5 font-display text-[34px] md:text-[46px] text-ivory">The Eyre Peninsula</h2>
            <div className="gold-rule my-7" />
            <p className="text-[17px] leading-[1.85] text-ivory/85">
              From the oyster beds of Coffin Bay and the vineyards of Boston Bay to the foreshore statues of Port Lincoln and
              the silo art of Cowell, the Eyre Peninsula is the heart of this five-day journey.
            </p>
            <Link href="/itinerary#day-3" className="btn-gold mt-8">
              Explore Day Three <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      <CtaBanner
        eyebrow="Go Deeper"
        heading="See What You'll Experience at Each Stop"
        content="Discover the coastal, culinary, cultural, agricultural and industrial experiences woven through the five days."
        cta="Explore Experiences"
        href="/experiences"
        tone="ivory"
      />
    </>
  );
}
