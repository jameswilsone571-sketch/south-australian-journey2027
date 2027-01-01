"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import BrandLogo from "./BrandLogo";
import { NAV, PRIMARY_NAV } from "@/data/site";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [open]);

  const isHome = pathname === "/";
  const solid = scrolled || !isHome || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-lux ${
        solid ? "bg-forest/95 backdrop-blur-md shadow-[0_10px_40px_rgba(10,28,24,0.22)] border-b border-gold/20" : "bg-gradient-to-b from-forest/75 to-transparent"
      }`}
    >
      <div className="container-lux flex items-center justify-between gap-4 h-[82px] lg:h-[94px]">
        <Link href="/" aria-label="Eyes Wide Open Touring — Home" className="shrink-0 focus-visible:outline-offset-8">
          <BrandLogo tone="light" layout="horizontal" showTagline={false} className="h-[62px] w-[108px] sm:h-[68px] sm:w-[120px] lg:h-[76px] lg:w-[132px] 2xl:h-[80px] 2xl:w-[140px]" />
        </Link>

        <nav aria-label="Primary navigation" className="hidden xl:flex items-center gap-3.5 2xl:gap-6">
          {PRIMARY_NAV.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative whitespace-nowrap font-sans text-[12px] 2xl:text-[13px] font-medium uppercase tracking-[0.11em] py-2 transition-colors duration-300 ${
                  active ? "text-gold" : "text-ivory/90 hover:text-gold"
                }`}
              >
                {item.label}
                {active && <span className="absolute left-0 right-0 -bottom-0.5 h-[1px] bg-gold" />}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden sm:inline-flex items-center gap-2 whitespace-nowrap bg-gold text-forest font-sans text-[12px] lg:text-[13px] font-semibold uppercase tracking-[0.14em] px-5 lg:px-6 py-3 min-h-[48px] hover:bg-gold-light transition-colors duration-300"
          >
            Enquire Now <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            className="xl:hidden inline-flex items-center justify-center w-12 h-12 border border-gold/50 text-ivory hover:bg-gold/15 transition-colors"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile navigation" className="xl:hidden bg-forest border-t border-gold/25 max-h-[calc(100vh-82px)] overflow-y-auto">
          <div className="container-lux py-8 flex flex-col">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`block py-3.5 border-b border-ivory/10 font-sans text-[15px] uppercase tracking-[0.13em] ${
                  pathname === item.href ? "text-gold" : "text-ivory"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link href="/contact" className="btn-gold mt-7 w-full text-center">
              Enquire Now <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
