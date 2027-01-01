import type { ReactNode } from "react";
import Reveal from "./Reveal";

interface Props {
  eyebrow: string;
  title: string;
  subtitle?: string;
  image?: string;
  children?: ReactNode;
}

export default function PageIntro({ eyebrow, title, subtitle, image, children }: Props) {
  return (
    <section className="page-intro">
      {image && (
        <>
          <img src={image} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-[0.18] scale-105" />
          <div className="absolute inset-0 bg-gradient-to-b from-forest/85 via-forest/80 to-forest" />
        </>
      )}
      <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: "radial-gradient(#C5A46D 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
      <div className="container-lux relative z-10">
        <Reveal>
          <p className="eyebrow">{eyebrow}</p>
          <div className="gold-rule mt-5 mb-7" />
          <h1 className="font-display text-[40px] sm:text-[54px] lg:text-[68px] text-ivory max-w-4xl">{title}</h1>
          {subtitle && <p className="mt-7 text-[18px] md:text-[20px] leading-[1.8] text-ivory/80 max-w-2xl">{subtitle}</p>}
          {children}
        </Reveal>
      </div>
    </section>
  );
}
