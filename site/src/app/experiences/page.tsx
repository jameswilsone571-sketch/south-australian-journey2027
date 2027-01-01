import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import ExperienceCategory from "@/components/ExperienceCategory";
import CtaBanner from "@/components/CtaBanner";
import { EXPERIENCE_CATEGORIES } from "@/data/site";

export const metadata: Metadata = {
  title: "Experiences",
  description:
    "Discover six experience themes on the five-day South Australia tour: coastal beauty, food and wine, art and culture, agriculture, industrial heritage and scenic discovery.",
};

export default function ExperiencesPage() {
  return (
    <>
      <PageIntro
        eyebrow="Experiences"
        title="Six Ways to Experience South Australia"
        subtitle="Coastlines and cellar doors, silo art and farmgates, mining heritage and pink lakes — every day brings a different perspective on this remarkable region."
        image="/images/boston-bay-vineyard.jpg"
      />

      <section className="section-pad bg-ivory">
        <div className="container-lux space-y-24 md:space-y-32">
          {EXPERIENCE_CATEGORIES.map((cat, i) => <ExperienceCategory key={cat.title} cat={cat} index={i} />)}
        </div>
      </section>

      <CtaBanner
        eyebrow="Your Journey Awaits"
        heading="Every Experience, One Extraordinary Journey"
        content="View the complete five-day itinerary to see how these experiences come together, or get in touch to discuss your travel plans."
        cta="View the Itinerary"
        href="/itinerary"
        tone="ivory"
      />
    </>
  );
}
