import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import GalleryExplorer from "@/components/GalleryExplorer";
import Reveal from "@/components/Reveal";
import CtaBanner from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Photo & Video Gallery",
  description:
    "Browse representative photography and cinematic montages of South Australia's Eyre Peninsula, Clare Valley, Coffin Bay, Port Lincoln, Whyalla and regional towns.",
};

export default function GalleryPage() {
  return (
    <>
      <PageIntro
        eyebrow="Visual Gallery"
        title="A Glimpse of the Journey"
        subtitle="Landscapes, coastlines, flavours, art, heritage and the places that make regional South Australia extraordinary."
        image="/images/eyre-waves.jpg"
      />

      <section className="section-pad bg-ivory">
        <div className="container-lux">
          <Reveal className="mb-10 max-w-3xl">
            <p className="eyebrow">Explore the Collection</p>
            <h2 className="mt-5 font-display text-[34px] md:text-[46px]">Photography &amp; Film</h2>
            <p className="mt-4 text-[16px] leading-[1.85] text-charcoal/80">
              Select any photograph to view it full screen. These representative images show the real destinations featured in the
              itinerary and are structured for easy replacement with Karen&apos;s own photography.
            </p>
          </Reveal>
          <GalleryExplorer />
        </div>
      </section>

      <CtaBanner
        eyebrow="See the Details"
        heading="Where Will Each Photograph Take You?"
        content="Every image in this gallery belongs to a real stop on the five-day itinerary. Follow the route day by day to see how it all connects."
        cta="View the Itinerary"
        href="/itinerary"
        tone="ivory"
      />
    </>
  );
}
