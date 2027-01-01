"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Play, X, Film, Image as ImageIcon } from "lucide-react";
import { GALLERY, GALLERY_CATEGORIES, VIDEOS } from "@/data/site";

const VIDEO_CARDS = [
  { title: "The Journey Begins", poster: VIDEOS.hero.poster, src: VIDEOS.hero.src },
  { title: "South Australia Is Waiting", poster: VIDEOS.destinations.poster, src: VIDEOS.destinations.src },
  { title: "The Flavours of South Australia", poster: VIDEOS.flavours.poster, src: VIDEOS.flavours.src },
  { title: "Every Destination Has a Story", poster: VIDEOS.stories.poster, src: VIDEOS.stories.src },
];

export default function GalleryExplorer() {
  const [category, setCategory] = useState("All");
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [video, setVideo] = useState<(typeof VIDEO_CARDS)[number] | null>(null);
  const filtered = category === "All" ? GALLERY : GALLERY.filter((g) => g.category === category || g.day === category);

  useEffect(() => {
    if (lightbox === null && !video) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setLightbox(null); setVideo(null); }
      if (lightbox !== null) {
        if (e.key === "ArrowRight") setLightbox((v) => (v === null ? null : (v + 1) % filtered.length));
        if (e.key === "ArrowLeft") setLightbox((v) => (v === null ? null : (v - 1 + filtered.length) % filtered.length));
      }
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [lightbox, video, filtered.length]);

  const current = lightbox !== null ? filtered[lightbox] : null;

  return (
    <>
      <div className="flex flex-wrap items-center gap-2 mb-10" role="group" aria-label="Filter gallery by category">
        {GALLERY_CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => { setCategory(c); setLightbox(null); }}
            aria-pressed={category === c}
            className={`min-h-[48px] px-5 font-sans text-[12px] uppercase tracking-[0.14em] border transition-colors ${
              category === c ? "bg-forest text-ivory border-forest" : "bg-white text-forest border-sandstone hover:border-forest"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 auto-rows-[240px] md:auto-rows-[270px]">
        {filtered.map((item, i) => (
          <button
            key={item.src}
            type="button"
            onClick={() => setLightbox(i)}
            aria-label={`View larger image: ${item.title}`}
            className={`group relative overflow-hidden bg-forest text-left focus-visible:outline-offset-[-4px] ${
              item.wide && category === "All" ? "sm:col-span-2" : ""
            }`}
          >
            <img src={item.src} alt={`${item.title} — ${item.category}, ${item.day}`} loading="lazy"
              className="image-zoom absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/85 via-transparent to-transparent opacity-85" />
            <div className="absolute inset-x-0 bottom-0 p-5">
              <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-gold">{item.category} · {item.day}</p>
              <p className="mt-1 font-display text-[20px] text-ivory">{item.title}</p>
            </div>
          </button>
        ))}
      </div>

      {/* Video thumbnails */}
      <div className="mt-20 md:mt-24">
        <div className="flex items-center gap-3">
          <Film className="w-6 h-6 text-gold" aria-hidden="true" />
          <h2 className="font-display text-[30px] md:text-[38px] text-forest">Cinematic Films</h2>
        </div>
        <p className="mt-3 text-[16px] text-charcoal/80 max-w-2xl">
          Four short visual montages of South Australia&apos;s landscapes, coastlines, food and regional stories. Select a film to play with sound-muted controls.
        </p>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {VIDEO_CARDS.map((v) => (
            <button key={v.src} type="button" onClick={() => setVideo(v)}
              aria-label={`Play video: ${v.title}`}
              className="group relative aspect-video overflow-hidden bg-forest text-left shadow-card">
              <img src={v.poster} alt="" loading="lazy" className="image-zoom absolute inset-0 h-full w-full object-cover opacity-85" />
              <div className="absolute inset-0 bg-forest-deep/35 group-hover:bg-forest-deep/20 transition-colors" />
              <span className="absolute inset-0 m-auto w-16 h-16 rounded-full border-2 border-gold bg-forest/70 flex items-center justify-center text-gold group-hover:scale-110 transition-transform">
                <Play className="w-6 h-6 ml-1" aria-hidden="true" />
              </span>
              <span className="absolute bottom-0 inset-x-0 p-5 bg-gradient-to-t from-forest-deep/85 to-transparent font-display text-[22px] text-ivory">
                {v.title}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Photo lightbox */}
      {current && (
        <div className="fixed inset-0 z-[90] bg-forest-deep/95 flex flex-col" role="dialog" aria-modal="true" aria-label={current.title}>
          <div className="flex items-center justify-between px-5 md:px-8 py-4 border-b border-ivory/15">
            <div>
              <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-gold">{current.category} · {current.day}</p>
              <p className="font-display text-[20px] text-ivory">{current.title}</p>
            </div>
            <button type="button" onClick={() => setLightbox(null)} aria-label="Close image viewer"
              className="w-12 h-12 border border-gold/50 text-ivory flex items-center justify-center hover:bg-gold/20">
              <X className="w-6 h-6" />
            </button>
          </div>
          <div className="relative flex-1 flex items-center justify-center p-4 md:p-8 min-h-0">
            <img src={current.src} alt={`${current.title} — ${current.category}`} className="max-h-full max-w-full object-contain shadow-lift" />
            <button type="button" onClick={() => setLightbox((lightbox! - 1 + filtered.length) % filtered.length)}
              aria-label="Previous image" className="absolute left-3 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 bg-forest/105 border border-gold/50 text-ivory flex items-center justify-center hover:bg-gold hover:text-forest">
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button type="button" onClick={() => setLightbox((lightbox! + 1) % filtered.length)}
              aria-label="Next image" className="absolute right-3 md:right-8 top-1/2 -translate-y-1/2 w-12 h-12 bg-forest/105 border border-gold/50 text-ivory flex items-center justify-center hover:bg-gold hover:text-forest">
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
          <div className="text-center pb-4 font-sans text-[12px] tracking-[0.14em] text-ivory/60">
            <ImageIcon className="w-3.5 h-3.5 inline mr-2" aria-hidden="true" />
            {lightbox! + 1} of {filtered.length} · Use arrow keys or Escape
          </div>
        </div>
      )}

      {/* Video modal */}
      {video && (
        <div className="fixed inset-0 z-[90] bg-forest-deep/95 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label={video.title}>
          <div className="w-full max-w-5xl">
            <div className="flex items-center justify-between mb-4">
              <p className="font-display text-[24px] text-ivory">{video.title}</p>
              <button type="button" onClick={() => setVideo(null)} aria-label="Close video"
                className="w-12 h-12 border border-gold/50 text-ivory flex items-center justify-center hover:bg-gold/20">
                <X className="w-6 h-6" />
              </button>
            </div>
            <video src={video.src} poster={video.poster} controls playsInline autoPlay muted className="w-full aspect-video bg-black" />
            <p className="mt-3 text-[13px] text-ivory/60 font-sans">Muted cinematic montage · Press Escape to close.</p>
          </div>
        </div>
      )}
    </>
  );
}
