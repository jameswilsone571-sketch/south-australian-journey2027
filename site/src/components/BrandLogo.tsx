"use client";

import { useId } from "react";
import { BRAND } from "@/data/site";

type Tone = "dark" | "light" | "mono";
type Layout = "horizontal" | "stacked" | "emblem";

interface Props {
  tone?: Tone;
  layout?: Layout;
  className?: string;
  showTagline?: boolean;
}

const PALETTES = {
  dark: { land: "#173D35", sun: "#C5A46D", line: "#C5A46D", road: "#C5A46D", ring: "#C5A46D", ink: "#173D35", sub: "#8C7448" },
  light: { land: "#F8F6F0", sun: "#C5A46D", line: "#C5A46D", road: "#C5A46D", ring: "#C5A46D", ink: "#F8F6F0", sub: "#C5A46D" },
  mono: { land: "#173D35", sun: "#173D35", line: "#173D35", road: "#F8F6F0", ring: "#173D35", ink: "#173D35", sub: "#173D35" },
};

export default function BrandLogo({ tone = "dark", layout = "horizontal", className = "", showTagline = true }: Props) {
  const uid = useId().replace(/:/g, "");
  const c = PALETTES[tone];
  const clip = `logo-clip-${uid}`;

  const emblem = (x: number, y: number, size: number) => (
    <g transform={`translate(${x},${y}) scale(${size / 120})`}>
      <defs>
        <clipPath id={clip}>
          <circle cx="60" cy="60" r="50" />
        </clipPath>
      </defs>
      <circle cx="60" cy="60" r="56" fill="none" stroke={c.ring} strokeWidth="1.4" />
      <circle cx="60" cy="60" r="51" fill="none" stroke={c.ring} strokeWidth="0.5" opacity="0.55" />
      <g clipPath={`url(#${clip})`}>
        <circle cx="60" cy="45" r="14" fill={c.sun} />
        <path d="M 8 66 C 22 66, 30 53, 45 53 C 56 53, 64 63, 76 65 C 88 67, 98 61, 112 64 L 112 114 L 8 114 Z" fill={c.land} />
        <path d="M 8 66 C 22 66, 30 53, 45 53 C 56 53, 64 63, 76 65 C 88 67, 98 61, 112 64" fill="none" stroke={c.line} strokeWidth="1.1" opacity="0.9" />
        <path d="M 42 112 C 48 96, 56 90, 57 76 C 58 66, 59 60, 59.5 54 L 62 54 C 61 61, 61 67, 60 76 C 58 91, 52 98, 49 112 Z" fill={c.road} />
        <path d="M 72 80 C 82 78, 92 82, 104 79" fill="none" stroke={c.line} strokeWidth="0.7" opacity="0.5" />
        <path d="M 74 87 C 84 85, 94 89, 106 86" fill="none" stroke={c.line} strokeWidth="0.7" opacity="0.32" />
      </g>
    </g>
  );

  if (layout === "emblem") {
    return (
      <svg viewBox="0 0 120 120" className={className} role="img" aria-label={BRAND.shortName + " emblem"}>
        {emblem(0, 0, 120)}
      </svg>
    );
  }

  if (layout === "stacked") {
    return (
      <svg viewBox="0 0 460 268" className={className} role="img" aria-label={BRAND.name}>
        {emblem(170, 4, 120)}
        <text x="230" y="158" textAnchor="middle" fontFamily="'Playfair Display', Georgia, serif" fontSize="15" letterSpacing="4" fill={c.sub}>
          THE SOUTH AUSTRALIAN
        </text>
        <text x="230" y="206" textAnchor="middle" fontFamily="'Playfair Display', Georgia, serif" fontSize="46" letterSpacing="5" fill={c.ink}>
          JOURNEY
        </text>
        <line x1="120" y1="220" x2="340" y2="220" stroke={c.ring} strokeWidth="0.8" opacity="0.65" />
        {showTagline && (
          <text x="230" y="242" textAnchor="middle" fontFamily="'Inter', Arial, sans-serif" fontSize="9.6" letterSpacing="1.4" fill={c.sub}>
            DISCOVER MORE · TRAVEL DEEPER · EXPERIENCE SOUTH AUSTRALIA
          </text>
        )}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 660 132" className={className} role="img" aria-label={BRAND.name}>
      {emblem(6, 6, 120)}
      <line x1="146" y1="22" x2="146" y2="110" stroke={c.ring} strokeWidth="1" opacity="0.65" />
      <text x="170" y="42" fontFamily="'Playfair Display', Georgia, serif" fontSize="16" letterSpacing="4.4" fill={c.sub}>
        THE SOUTH AUSTRALIAN
      </text>
      <text x="168" y="88" fontFamily="'Playfair Display', Georgia, serif" fontSize="48" letterSpacing="5" fill={c.ink}>
        JOURNEY
      </text>
      <line x1="170" y1="101" x2="636" y2="101" stroke={c.ring} strokeWidth="0.7" opacity="0.6" />
      {showTagline && (
        <text x="170" y="119" fontFamily="'Inter', Arial, sans-serif" fontSize="9.8" letterSpacing="1.7" fill={c.sub}>
          DISCOVER MORE · TRAVEL DEEPER · EXPERIENCE SOUTH AUSTRALIA
        </text>
      )}
    </svg>
  );
}
