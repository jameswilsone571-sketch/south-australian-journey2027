import { BRAND } from "@/data/site";

type Tone = "dark" | "light" | "mono";
type Layout = "horizontal" | "stacked" | "emblem";

interface Props {
  tone?: Tone;
  layout?: Layout;
  className?: string;
  showTagline?: boolean;
}

export default function BrandLogo({ className = "", layout = "horizontal" }: Props) {
  const sizing = layout === "emblem" ? "aspect-square" : "";
  return (
    <img
      src="/logo/eyes-wide-open-touring.svg"
      alt={BRAND.name}
      className={`block object-contain object-center ${sizing} ${className}`}
      draggable={false}
    />
  );
}
