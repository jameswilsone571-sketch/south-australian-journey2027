import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Info } from "lucide-react";
import PageIntro from "@/components/PageIntro";
import FaqAccordion from "@/components/FaqAccordion";
import Reveal from "@/components/Reveal";
import CtaBanner from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about the five-day South Australia touring experience, including duration, departure and return, destinations, accommodation and meals.",
};

export default function FaqPage() {
  return (
    <>
      <PageIntro
        eyebrow="Good to Know"
        title="Frequently Asked Questions"
        subtitle="Clear answers to the questions travellers most often ask about the five-day South Australian journey."
        image="/images/sevenhill-vineyard.jpg"
      />

      <section className="section-pad bg-ivory">
        <div className="container-lux max-w-4xl">
          <Reveal>
            <FaqAccordion />
          </Reveal>
          <Reveal className="mt-10 bg-forest/5 border-l-4 border-gold p-6 md:p-7 flex items-start gap-4">
            <Info className="w-5 h-5 text-forest shrink-0 mt-1" aria-hidden="true" />
            <div className="text-[15px] leading-[1.8] text-charcoal/85">
              <p className="font-semibold text-forest">Operational details still being confirmed</p>
              <p className="mt-1">
                Departure dates, pricing, final meal inclusions, exact daily timings and final accommodation arrangements are
                confirmed directly with the operator. Please submit an enquiry for the latest information — we will not guess or
                publish unconfirmed details.
              </p>
            </div>
          </Reveal>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/contact" className="btn-forest">Ask a Question <ArrowUpRight className="w-4 h-4" aria-hidden="true" /></Link>
            <Link href="/itinerary" className="btn-outline-forest">View Full Itinerary</Link>
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrow="Personal Assistance"
        heading="We're Happy to Help You Plan"
        content="Tell us what you would like to know about the journey, available dates or special requirements, and we'll be glad to discuss it with you."
        cta="Make an Enquiry"
        href="/contact"
      />
    </>
  );
}
