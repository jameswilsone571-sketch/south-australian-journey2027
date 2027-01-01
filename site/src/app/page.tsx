import Link from "next/link";
import { ArrowUpRight, Compass, HeartHandshake, Route, Sparkles, Check } from "lucide-react";
import CinematicVideo from "@/components/CinematicVideo";
import VideoFeature from "@/components/VideoFeature";
import Reveal from "@/components/Reveal";
import CtaBanner from "@/components/CtaBanner";
import { DayOverviewCard, HighlightCard } from "@/components/Cards";
import { BRAND, HIGHLIGHTS, ITINERARY, VIDEOS } from "@/data/site";

const FOOD_GALLERY = [
  { src: "/images/sevenhill-vineyard.jpg", label: "Seven Hills Cellar", alt: "Sevenhill vineyards in the Clare Valley", span: "md:col-span-5 md:row-span-2" },
  { src: "/images/boston-bay-winery.jpg", label: "Boston Bay Winery", alt: "Boston Bay Winery overlooking the vines", span: "md:col-span-4" },
  { src: "/images/coffin-bay-oyster-tasting.jpg", label: "Coffin Bay Oysters", alt: "Fresh Coffin Bay oysters with lemon", span: "md:col-span-3" },
  { src: "/images/hq-dining.jpg", label: "HQ Restaurant, Coffin Bay", alt: "Dining at HQ Restaurant, Coffin Bay", span: "md:col-span-3" },
  { src: "/images/picnic-vineyard.jpg", label: "Regional Picnic Settings", alt: "Picnic setting among vineyards", span: "md:col-span-4" },
  { src: "/images/bakery-pastry.jpg", label: "Regional Bakeries", alt: "Freshly baked regional pastry", span: "md:col-span-4" },
  { src: "/images/bbq-gathering.jpg", label: "Native-Inspired BBQ Dinner", alt: "Outdoor regional barbecue dinner gathering", span: "md:col-span-4" },
];

const DIFFERENCES = [
  {
    icon: HeartHandshake,
    title: "Personally Explored Experiences",
    text: "Every aspect of the journey has been considered by the owner, with a genuine interest in sharing the remarkable places and experiences of South Australia.",
  },
  {
    icon: Compass,
    title: "A Different Side of South Australia",
    text: "Discover the places, stories, people and landscapes that make regional South Australia special.",
  },
  {
    icon: Route,
    title: "A Varied Five-Day Experience",
    text: "Enjoy a carefully arranged combination of coastal destinations, country towns, food, wine, history, art and industry.",
  },
  {
    icon: Sparkles,
    title: "Local Character and Hospitality",
    text: "Experience the regional flavours, landscapes and local attractions that make each destination memorable.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* SECTION 1 — CINEMATIC HERO */}
      <CinematicVideo src={VIDEOS.hero.src} poster={VIDEOS.hero.poster}
        alt="Cinematic montage of South Australia's Eyre Peninsula coastline, vineyards and countryside"
        scrim="hero" className="h-[100svh] min-h-[680px]">
        <div className="container-lux h-full flex flex-col justify-between pt-32 md:pt-40 pb-12 md:pb-16">
          <Reveal className="max-w-4xl">
            <p className="font-sans text-[12px] md:text-[13px] uppercase tracking-[0.34em] text-gold-light flex items-center gap-4">
              <span className="h-[1px] w-10 bg-gold" /> {BRAND.region}
            </p>
            <h1 className="mt-7 font-display text-[44px] sm:text-[62px] lg:text-[82px] text-ivory leading-[1.05]">
              Discover South Australia <em className="italic text-gold-light font-normal">Beyond the Ordinary</em>
            </h1>
            <p className="mt-7 font-display text-[20px] md:text-[26px] text-ivory/95 italic">
              A Beautifully Curated Five-Day Journey Through the Heart of South Australia.
            </p>
            <p className="mt-5 text-[17px] md:text-[18px] leading-[1.85] text-ivory/85 max-w-2xl">
              Experience remarkable regional destinations, coastal beauty, local flavours, historic landmarks and authentic
              Australian hospitality on a journey designed to help you discover more.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/the-journey" className="btn-gold">
                Explore the Journey <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link href="/itinerary" className="btn-outline-light">Discover the Itinerary</Link>
            </div>
          </Reveal>
          <div className="flex flex-wrap items-center justify-between gap-4 pr-16 md:pr-0 text-ivory/70 font-sans text-[11px] uppercase tracking-[0.2em]">
            <span>Five Days · Four Nights · Departing Adelaide</span>
            <span className="hidden md:inline">Scroll to Discover ↓</span>
          </div>
        </div>
      </CinematicVideo>

      {/* SECTION 2 — PREMIUM INTRODUCTORY EXPERIENCE */}
      <section className="section-pad bg-ivory">
        <div className="container-lux grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <Reveal className="lg:col-span-6">
            <div className="relative">
              <img src="/images/clare-valley-vines.jpg" alt="Rows of vines in the Clare Valley, South Australia"
                loading="lazy" className="w-full aspect-[4/5] object-cover shadow-lift" />
              <img src="/images/martindale-hall-garden.jpg" alt="Historic Martindale Hall in the Clare Valley"
                loading="lazy" className="hidden sm:block absolute -right-8 -bottom-10 w-[52%] aspect-[4/3] object-cover border-8 border-ivory shadow-lift" />
            </div>
          </Reveal>
          <Reveal className="lg:col-span-6 lg:pl-6" delay={120}>
            <p className="eyebrow">A Boutique Touring Experience</p>
            <h2 className="mt-5 font-display text-[36px] md:text-[48px]">Not Just a Tour. <em className="italic">A Journey of Discovery.</em></h2>
            <div className="gold-rule my-7" />
            <div className="prose-lux">
              <p>Some journeys are about reaching a destination. Others are about everything you discover along the way.</p>
              <p>This thoughtfully developed five-day experience takes you through some of South Australia&apos;s most fascinating regions, connecting beautiful coastal scenery, country hospitality, regional culture, local food and wine, agriculture and industrial heritage.</p>
              <p>From the charming countryside of the Clare Valley to the remarkable coastline around Port Lincoln and Coffin Bay, every day introduces another side of South Australia.</p>
            </div>
            <Link href="/our-story" className="btn-forest mt-4">
              Discover Our Story <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* SECTION 3 — TOUR HIGHLIGHTS */}
      <section className="section-pad bg-[#EFECE3]">
        <div className="container-lux">
          <Reveal className="max-w-3xl">
            <p className="eyebrow">The Highlights</p>
            <h2 className="mt-5 font-display text-[36px] md:text-[50px]">A Journey Filled With <em className="italic">Remarkable Experiences</em></h2>
            <p className="mt-5 text-[17px] md:text-[18px] leading-[1.8] text-charcoal/80">
              Carefully selected stops that reveal the character, beauty and stories of regional South Australia.
            </p>
          </Reveal>
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {HIGHLIGHTS.map((h, i) => (
              <Reveal key={h.title} delay={i * 70}><HighlightCard {...h} index={i} /></Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 — FIVE-DAY OVERVIEW */}
      <section className="section-pad bg-ivory">
        <div className="container-lux">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="eyebrow">The Five-Day Itinerary</p>
              <h2 className="mt-5 font-display text-[36px] md:text-[50px]">Five Days of <em className="italic">Discovery</em></h2>
              <p className="mt-5 text-[17px] leading-[1.8] text-charcoal/80">
                From Adelaide through the Clare Valley and the Eyre Peninsula, returning via Whyalla and Port Pirie.
              </p>
            </div>
            <Link href="/itinerary" className="btn-outline-forest shrink-0">
              View Full Itinerary <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </Reveal>
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {ITINERARY.map((day, i) => (
              <Reveal key={day.number} delay={i * 70}><DayOverviewCard day={day} /></Reveal>
            ))}
          </div>
          <p className="mt-8 text-[14px] text-charcoal/60 font-sans">
            Timings are subject to confirmation. Scheduled breaks: morning break 30 minutes, lunch 60 minutes.
          </p>
        </div>
      </section>

      {/* SECTION 5 — FEATURED DESTINATION + DESTINATION VIDEO */}
      <CinematicVideo src={VIDEOS.destinations.src} poster={VIDEOS.destinations.poster}
        alt="Montage of Clare Valley, Port Lincoln, Coffin Bay, Cowell Silo Art and Whyalla"
        scrim="video" className="min-h-[580px] md:min-h-[660px]">
        <div className="container-lux h-full flex items-center py-20">
          <Reveal className="max-w-2xl">
            <p className="eyebrow text-gold-light">Featured Destination · Eyre Peninsula</p>
            <h2 className="mt-5 font-display text-[38px] md:text-[56px] text-ivory">Discover the <em className="italic text-gold-light">Eyre Peninsula</em></h2>
            <div className="gold-rule my-7" />
            <p className="text-[17px] md:text-[18px] leading-[1.85] text-ivory/90">
              An extraordinary region where beautiful coastlines, charming communities, local seafood and remarkable regional
              landscapes come together.
            </p>
            <p className="mt-4 text-[17px] md:text-[18px] leading-[1.85] text-ivory/90">
              Discover Port Lincoln, Boston Bay, Coffin Bay and the experiences that make this region such a special part of South Australia.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link href="/destinations" className="btn-gold">Explore the Region <ArrowUpRight className="w-4 h-4" aria-hidden="true" /></Link>
              <Link href="/the-journey" className="btn-outline-light">South Australia Is Waiting</Link>
            </div>
          </Reveal>
        </div>
      </CinematicVideo>

      {/* SECTION 6 — LUXURY FOOD AND WINE */}
      <section className="section-pad bg-forest text-ivory relative overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-[1px] bg-gold/40" />
        <div className="container-lux">
          <Reveal className="max-w-3xl">
            <p className="eyebrow">Food, Wine &amp; Hospitality</p>
            <h2 className="mt-5 font-display text-[36px] md:text-[52px] text-ivory">Good Food. Beautiful Places. <em className="italic text-gold-light">Memorable Moments.</em></h2>
            <p className="mt-5 text-[17px] md:text-[18px] leading-[1.85] text-ivory/80">
              A journey shaped around the flavours of South Australia — from Clare Valley cellars and vineyard picnics to the celebrated seafood of Coffin Bay.
            </p>
          </Reveal>
          <div className="mt-14 grid grid-cols-2 md:grid-cols-12 gap-4 md:gap-5">
            {FOOD_GALLERY.map((item, i) => (
              <Reveal key={item.label} delay={i * 50} className={`${i < 2 ? "col-span-1" : "col-span-2"} ${item.span}`}>
                <figure className="group relative h-full min-h-[220px] md:min-h-[280px] overflow-hidden">
                  <img src={item.src} alt={item.alt} loading="lazy" className="image-zoom absolute inset-0 h-full w-full object-cover" />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest-deep/90 to-transparent p-5 pt-12 font-display text-[18px] md:text-[20px] text-ivory">
                    {item.label}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FOOD & WINE VIDEO */}
      <VideoFeature
        video={VIDEOS.flavours}
        alt="Video montage of South Australian vineyards, oysters and regional dining"
        eyebrow="A Taste of the Journey"
        heading="Discover the Flavours of South Australia"
        content="From regional wineries and country hospitality to remarkable coastal seafood experiences, discover the flavours that make this journey unforgettable."
        cta="Explore Food & Wine Experiences"
        href="/experiences"
        minHeight="min-h-[520px] md:min-h-[600px]"
      />

      {/* SECTION 7 — WHY THIS JOURNEY IS DIFFERENT */}
      <section className="section-pad bg-ivory">
        <div className="container-lux">
          <Reveal className="max-w-3xl mx-auto text-center">
            <p className="eyebrow">The Difference</p>
            <h2 className="mt-5 font-display text-[36px] md:text-[50px]">Designed Around <em className="italic">Discovery, Detail and Enjoyment</em></h2>
            <div className="gold-rule mx-auto my-7" />
          </Reveal>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {DIFFERENCES.map((d, i) => (
              <Reveal key={d.title} delay={i * 80}>
                <div className="bg-white p-8 md:p-10 border border-sandstone/50 shadow-card h-full flex gap-6">
                  <div className="shrink-0 w-14 h-14 border border-gold/60 flex items-center justify-center text-forest">
                    <d.icon className="w-6 h-6 text-gold" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-[24px] md:text-[26px] text-forest">{d.title}</h3>
                    <p className="mt-3 text-[16px] leading-[1.8] text-charcoal/80">{d.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-3 font-sans text-[13px] uppercase tracking-[0.14em] text-forest/75">
            {["Personally explored destinations", "Thoughtfully varied itinerary", "Clear, comfortable pacing", "Adelaide departure & return"].map((t) => (
              <span key={t} className="inline-flex items-center gap-2"><Check className="w-4 h-4 text-gold" aria-hidden="true" /> {t}</span>
            ))}
          </Reveal>
        </div>
      </section>

      {/* SECTION 8 — CINEMATIC JOURNEY VIDEO */}
      <VideoFeature
        video={VIDEOS.stories}
        alt="Cinematic montage of historic towns, murals, industry and landscapes of South Australia"
        eyebrow="Every Destination Has a Story"
        heading="Your Next Great Journey Begins Here"
        content="Historic landmarks, country roads, agricultural landscapes, regional art, industrial heritage and scenic lookouts — five days of discovery across the remarkable heart of South Australia."
        cta="Explore the Five-Day Tour"
        href="/itinerary"
        align="center"
        minHeight="min-h-[560px] md:min-h-[640px]"
      />

      {/* SECTION 9 — ENQUIRY CTA */}
      <CtaBanner
        eyebrow="Enquire Today"
        heading="Ready to Discover South Australia?"
        content="Have questions about the journey? Interested in learning more about the destinations and experiences? Get in touch and discover whether this boutique touring experience is right for you."
        cta="Make an Enquiry"
        href="/contact"
      />
    </>
  );
}
