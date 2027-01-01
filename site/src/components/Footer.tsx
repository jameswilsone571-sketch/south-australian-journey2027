import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import BrandLogo from "./BrandLogo";
import { BRAND, NAV } from "@/data/site";

export default function Footer() {
  return (
    <footer className="bg-forest-deep text-ivory relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-gold/70 to-transparent" />
      <div className="container-lux pt-16 md:pt-20 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 pb-14 border-b border-ivory/10">
          <div className="lg:col-span-5">
            <BrandLogo tone="light" layout="stacked" showTagline={false} className="w-[230px] h-auto" />
            <p className="mt-6 font-display text-[18px] italic text-gold-light max-w-sm">
              {BRAND.tagline}
            </p>
            <p className="mt-5 flex items-center gap-2 font-sans text-[13px] uppercase tracking-[0.18em] text-ivory/65">
              <MapPin className="w-4 h-4 text-gold" aria-hidden="true" /> South Australia, Australia
            </p>
            <p className="mt-7 max-w-md text-[14px] leading-relaxed text-ivory/55">
              A boutique five-day touring experience through South Australia&apos;s Clare Valley,
              Eyre Peninsula and beyond.
            </p>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-sans text-[12px] uppercase tracking-[0.24em] text-gold mb-6">Explore</h2>
            <ul className="space-y-3">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-[15px] text-ivory/80 hover:text-gold transition-colors inline-flex items-center gap-2">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h2 className="font-sans text-[12px] uppercase tracking-[0.24em] text-gold mb-6">Begin the Conversation</h2>
            <p className="text-[15px] leading-relaxed text-ivory/75">
              Departures, availability and final tour inclusions are confirmed directly with the operator.
            </p>
            <Link href="/contact" className="btn-gold mt-7">
              Make an Enquiry <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <div className="mt-8 pt-6 border-t border-ivory/10 text-[13px] text-ivory/55 leading-relaxed">
              <p>{BRAND.contactPlaceholder}</p>
              <p className="mt-1">{BRAND.emailPlaceholder}</p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-5 text-[13px] text-ivory/55">
          <p>© {new Date().getFullYear()} {BRAND.shortName}. Provisional brand identity for demonstration.</p>
          <p className="font-display italic text-gold-light text-[15px]">{BRAND.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
