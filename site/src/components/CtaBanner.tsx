import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";

interface Props {
  eyebrow?: string;
  heading: string;
  content: string;
  cta?: string;
  href?: string;
  tone?: "forest" | "ivory";
}

export default function CtaBanner({
  eyebrow = "Begin Your Journey",
  heading,
  content,
  cta = "Make an Enquiry",
  href = "/contact",
  tone = "forest",
}: Props) {
  const dark = tone === "forest";
  return (
    <section className={`relative overflow-hidden py-20 md:py-24 ${dark ? "bg-forest text-ivory" : "bg-sandstone/25 text-forest"}`}>
      <div className="absolute -right-20 -top-24 w-96 h-96 rounded-full border border-gold/20 pointer-events-none" />
      <div className="absolute -left-32 -bottom-32 w-[420px] h-[420px] rounded-full border border-gold/15 pointer-events-none" />
      <div className="container-lux relative z-10">
        <Reveal className="max-w-3xl mx-auto text-center">
          <p className="eyebrow">{eyebrow}</p>
          <h2 className={`mt-5 font-display text-[34px] md:text-[48px] ${dark ? "text-ivory" : "text-forest"}`}>{heading}</h2>
          <div className="gold-rule mx-auto my-7" />
          <p className={`text-[17px] md:text-[18px] leading-[1.85] ${dark ? "text-ivory/80" : "text-charcoal/80"}`}>{content}</p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link href={href} className={dark ? "btn-gold" : "btn-forest"}>
              {cta} <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
