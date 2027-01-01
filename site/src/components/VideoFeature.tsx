"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import CinematicVideo from "./CinematicVideo";
import Reveal from "./Reveal";
import type { VIDEOS } from "@/data/site";

interface Props {
  video: { src: string; poster: string };
  alt: string;
  eyebrow: string;
  heading: string;
  content: string;
  cta?: string;
  href?: string;
  align?: "center" | "left";
  minHeight?: string;
}

export default function VideoFeature({
  video,
  alt,
  eyebrow,
  heading,
  content,
  cta,
  href,
  align = "left",
  minHeight = "min-h-[560px] md:min-h-[640px]",
}: Props) {
  return (
    <CinematicVideo src={video.src} poster={video.poster} alt={alt} scrim="video" className={minHeight}>
      <div className={`container-lux flex flex-col justify-center h-full py-20 ${align === "center" ? "items-center text-center" : "items-start"}`}>
        <Reveal className={`max-w-2xl ${align === "center" ? "mx-auto" : ""}`}>
          <p className="eyebrow text-gold-light">{eyebrow}</p>
          <h2 className="mt-5 font-display text-[36px] md:text-[52px] lg:text-[58px] text-ivory leading-[1.12]">{heading}</h2>
          <div className={`gold-rule my-7 ${align === "center" ? "mx-auto" : ""}`} />
          <p className="text-[17px] md:text-[19px] leading-[1.85] text-ivory/90">{content}</p>
          {cta && href && (
            <div className={`mt-9 flex ${align === "center" ? "justify-center" : ""}`}>
              <Link href={href} className="btn-gold">
                {cta} <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          )}
        </Reveal>
      </div>
    </CinematicVideo>
  );
}
