import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MapPin, MessageCircle, ShieldCheck, CalendarDays } from "lucide-react";
import PageIntro from "@/components/PageIntro";
import EnquiryForm from "@/components/EnquiryForm";
import Reveal from "@/components/Reveal";
import { BRAND } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact & Enquire",
  description:
    "Enquire about the five-day boutique South Australia touring experience. Register your interest in dates, availability and journey details.",
};

export default function ContactPage() {
  return (
    <>
      <PageIntro
        eyebrow="Enquire & Connect"
        title="Let's Plan Your South Australian Journey"
        subtitle="Interested in discovering South Australia with us? Tell us a little about your travel plans and we'll be happy to discuss the journey with you."
        image="/images/port-lincoln-waterfront.jpg"
      />

      <section className="section-pad bg-ivory">
        <div className="container-lux grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <Reveal className="lg:col-span-8">
            <EnquiryForm />
          </Reveal>

          <Reveal className="lg:col-span-4 space-y-6" delay={120}>
            <div className="bg-forest text-ivory p-8 md:p-9 border-t-4 border-gold">
              <p className="eyebrow">Before You Enquire</p>
              <h2 className="mt-4 font-display text-[28px] text-ivory">What Would You Like to Know?</h2>
              <div className="gold-rule my-6" />
              <ul className="space-y-4 text-[15px] leading-[1.7] text-ivory/80">
                <li className="flex gap-3"><CalendarDays className="w-5 h-5 text-gold shrink-0 mt-0.5" aria-hidden="true" /> Available departure dates and availability</li>
                <li className="flex gap-3"><MessageCircle className="w-5 h-5 text-gold shrink-0 mt-0.5" aria-hidden="true" /> Final meal, accommodation and tour inclusions</li>
                <li className="flex gap-3"><ShieldCheck className="w-5 h-5 text-gold shrink-0 mt-0.5" aria-hidden="true" /> Accessibility or special requirements</li>
              </ul>
              <Link href="/faq" className="mt-8 inline-flex items-center gap-2 font-sans text-[12px] font-semibold uppercase tracking-[0.16em] text-gold hover:text-gold-light transition-colors">
                Read Frequently Asked Questions <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="bg-white border border-sandstone/60 p-8">
              <div className="flex items-center gap-2 text-gold font-sans text-[11px] uppercase tracking-[0.22em]">
                <MapPin className="w-4 h-4" aria-hidden="true" /> Location
              </div>
              <p className="mt-3 font-display text-[24px] text-forest">South Australia, Australia</p>
              <p className="mt-4 text-[15px] leading-[1.8] text-charcoal/80">
                Departing from Adelaide and travelling through the Clare Valley, Port Augusta, the Eyre Peninsula and Whyalla.
              </p>
              <div className="mt-6 pt-5 border-t border-sandstone/60 text-[14px] text-charcoal/65">
                <p>{BRAND.contactPlaceholder}</p>
                <p className="mt-1">{BRAND.emailPlaceholder}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
