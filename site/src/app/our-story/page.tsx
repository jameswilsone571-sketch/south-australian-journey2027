import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, UserRound, Palette, Type, ShieldCheck } from "lucide-react";
import PageIntro from "@/components/PageIntro";
import Reveal from "@/components/Reveal";
import CtaBanner from "@/components/CtaBanner";
import BrandLogo from "@/components/BrandLogo";
import { BRAND } from "@/data/site";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Learn about the boutique touring philosophy behind this five-day South Australian journey — personally explored destinations, regional hospitality and thoughtful detail.",
};

const PALETTE = [
  { name: "Forest Green", hex: "#173D35" },
  { name: "Champagne Gold", hex: "#C5A46D" },
  { name: "Warm Ivory", hex: "#F8F6F0" },
  { name: "Sandstone", hex: "#D8C7AA" },
  { name: "Deep Charcoal", hex: "#292D2B" },
  { name: "Soft White", hex: "#FFFFFF" },
];

export default function OurStoryPage() {
  return (
    <>
      <PageIntro
        eyebrow="About the Business"
        title="A Journey Created With Care and a Passion for Discovery"
        subtitle="A boutique South Australian touring experience built around the destinations, communities and stories that make regional South Australia worth travelling for."
        image="/images/clare-valley-landscape.jpg"
      />

      <section className="section-pad bg-ivory">
        <div className="container-lux grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow">The Philosophy</p>
            <h2 className="mt-5 font-display text-[34px] md:text-[46px]">Beyond the Conventional Tourist Route</h2>
            <div className="gold-rule my-7" />
            <div className="prose-lux">
              <p>This boutique touring experience has been developed around a genuine appreciation for South Australia and the remarkable destinations, communities and experiences found throughout its regional landscape.</p>
              <p>The journey brings together personally explored locations, carefully considered stops and a variety of experiences that showcase the character of South Australia.</p>
              <p>From beautiful coastal destinations and regional food to agricultural experiences, historic landmarks and industrial heritage, the aim is to give travellers an opportunity to discover more of what makes this part of Australia special.</p>
              <p>Every destination on the five-day itinerary has been selected to offer something distinct — a historic estate in the Clare Valley, silo art at Cowell, a farmgate tour near Cummins, oysters at Coffin Bay, mining heritage at Iron Knob and the sweeping views of Hummock Hill.</p>
            </div>
            <Link href="/itinerary" className="btn-forest mt-4">
              Explore the Five-Day Itinerary <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </Reveal>
          <Reveal className="lg:col-span-5" delay={120}>
            <div className="relative">
              <img src="/images/auburn-history.jpg" alt="Historic sandstone architecture in Auburn, South Australia"
                loading="lazy" className="w-full aspect-[4/5] object-cover shadow-lift" />
              <div className="bg-forest text-ivory p-7 md:p-8 -mt-12 ml-4 md:ml-10 relative z-10 border-l-4 border-gold shadow-lift">
                <p className="eyebrow">Designed For Mature-Age Travellers</p>
                <p className="mt-3 font-display text-[21px] italic text-ivory/95">
                  “Discover More. Travel Deeper. Experience South Australia.”
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* MEET YOUR TOUR HOST */}
      <section className="section-pad bg-[#EFECE3]">
        <div className="container-lux">
          <Reveal className="max-w-3xl">
            <p className="eyebrow">Meet Your Tour Host</p>
            <h2 className="mt-5 font-display text-[36px] md:text-[48px]">A Personal Welcome</h2>
            <div className="gold-rule my-7" />
            <p className="text-[17px] md:text-[18px] leading-[1.85] text-charcoal/85">
              The owner personally explores and tests the different aspects of the tour experience. Space is reserved here for
              Karen&apos;s personal introduction and photograph, to be supplied and approved before launch.
            </p>
          </Reveal>
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <Reveal className="lg:col-span-5">
              <div className="w-full aspect-[4/5] bg-forest/10 border border-dashed border-forest/30 flex flex-col items-center justify-center text-center p-8">
                <div className="w-24 h-24 rounded-full border border-gold flex items-center justify-center text-forest/45">
                  <UserRound className="w-11 h-11" aria-hidden="true" />
                </div>
                <p className="mt-6 font-sans text-[12px] uppercase tracking-[0.22em] text-forest/70">Portrait Placeholder</p>
                <p className="mt-2 font-display text-[22px] italic text-forest/75">Portrait of your tour host to be added</p>
                <p className="mt-3 text-[14px] text-charcoal/60 max-w-xs">Owner photograph pending approval.</p>
              </div>
            </Reveal>
            <Reveal className="lg:col-span-7" delay={100}>
              <div className="bg-white border border-sandstone/60 shadow-card p-8 md:p-12 h-full flex flex-col justify-center">
                <p className="eyebrow">Personal Introduction · Coming Soon</p>
                <h3 className="mt-4 font-display text-[30px] md:text-[36px] text-forest">Karen Williams</h3>
                <div className="gold-rule my-6" />
                <p className="text-[17px] leading-[1.85] text-charcoal/80">
                  A personal introduction from Karen — her connection to South Australia, what inspired this journey and what
                  travellers can expect — will be added here once approved.
                </p>
                <p className="mt-5 text-[14px] leading-relaxed text-charcoal/60">
                  In keeping with our commitment to accuracy, no biography, qualifications or experience claims have been
                  invented for this demonstration website.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* BRAND IDENTITY SHOWCASE */}
      <section className="section-pad bg-ivory">
        <div className="container-lux">
          <Reveal className="max-w-3xl">
            <p className="eyebrow">The Brand Identity</p>
            <h2 className="mt-5 font-display text-[36px] md:text-[48px]">An Original Mark of Discovery</h2>
            <p className="mt-5 text-[17px] leading-[1.8] text-charcoal/80">
              The emblem unites a rising South Australian sun, the flowing coastline of the Eyre Peninsula, a winding road and
              subtle landscape contours — a simple, timeless symbol of a personal journey through land and sea.
            </p>
          </Reveal>

          <Reveal className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#F8F6F0] border border-sandstone/60 p-8 md:p-10 flex flex-col items-center justify-center min-h-[260px]">
              <BrandLogo tone="dark" layout="horizontal" className="w-full max-w-[520px] h-auto" />
              <p className="mt-6 font-sans text-[11px] uppercase tracking-[0.2em] text-forest/60">Primary Horizontal · Dark on Light</p>
            </div>
            <div className="bg-forest p-8 md:p-10 flex flex-col items-center justify-center min-h-[260px]">
              <BrandLogo tone="light" layout="stacked" className="w-[240px] h-auto" />
              <p className="mt-6 font-sans text-[11px] uppercase tracking-[0.2em] text-gold-light">Stacked · Light on Dark</p>
            </div>
            <div className="bg-white border border-sandstone/60 p-8 flex flex-col items-center justify-center min-h-[240px]">
              <BrandLogo tone="mono" layout="emblem" className="w-[120px] h-[120px]" />
              <p className="mt-5 font-sans text-[11px] uppercase tracking-[0.2em] text-forest/60">Emblem · Monochrome</p>
            </div>
            <div className="bg-sandstone/35 border border-sandstone/60 p-8 flex flex-col justify-center min-h-[240px]">
              <div className="flex items-center gap-4">
                <img src="/logo/favicon-32.png" alt="Standalone brand favicon emblem" className="w-10 h-10" />
                <div>
                  <p className="font-display text-[22px] text-forest">Favicon &amp; Standalone Icon</p>
                  <p className="text-[14px] text-charcoal/70">Scalable for browser tabs, social profiles and stationery.</p>
                </div>
              </div>
              <p className="mt-6 font-sans text-[11px] uppercase tracking-[0.2em] text-forest/60">Complete variation set in /public/logo</p>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Reveal className="bg-white border border-sandstone/60 p-8 md:p-10">
              <div className="flex items-center gap-3 text-forest"><Palette className="w-5 h-5 text-gold" aria-hidden="true" /><h3 className="font-display text-[26px]">Colour Palette</h3></div>
              <div className="mt-7 grid grid-cols-2 sm:grid-cols-3 gap-4">
                {PALETTE.map((c) => (
                  <div key={c.hex}>
                    <div className="h-16 border border-charcoal/10" style={{ background: c.hex }} />
                    <p className="mt-2 font-sans text-[12px] font-semibold text-forest">{c.name}</p>
                    <p className="font-sans text-[12px] text-charcoal/60">{c.hex}</p>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal className="bg-white border border-sandstone/60 p-8 md:p-10" delay={80}>
              <div className="flex items-center gap-3 text-forest"><Type className="w-5 h-5 text-gold" aria-hidden="true" /><h3 className="font-display text-[26px]">Typography</h3></div>
              <div className="mt-6">
                <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-gold">Headings · Playfair Display</p>
                <p className="mt-2 font-display text-[34px] text-forest">Discovery, elegantly told.</p>
              </div>
              <div className="mt-7">
                <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-gold">Body · Lato &amp; Inter</p>
                <p className="mt-2 text-[17px] leading-[1.8] text-charcoal/85">Generous sizing, clear contrast and comfortable spacing designed for mature-age readers.</p>
              </div>
            </Reveal>
          </div>

          <Reveal className="mt-8 bg-forest/5 border-l-4 border-gold p-6 md:p-7 flex items-start gap-4">
            <ShieldCheck className="w-6 h-6 text-forest shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-[15px] leading-[1.8] text-charcoal/85">
              <strong className="text-forest">Provisional identity note:</strong> {BRAND.provisionalNote} The name is configured in a
              single site data file so it can be replaced cleanly throughout the website when confirmed.
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBanner
        eyebrow="Next Step"
        heading="See How the Journey Comes Together"
        content="Explore the five-day route, discover each destination and register your interest in this boutique South Australian touring experience."
        cta="Explore the Journey"
        href="/the-journey"
        tone="ivory"
      />
    </>
  );
}
