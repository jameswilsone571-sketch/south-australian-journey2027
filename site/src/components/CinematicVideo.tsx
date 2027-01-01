"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Pause, Play, VolumeX } from "lucide-react";

interface Props {
  src: string;
  poster: string;
  alt: string;
  className?: string;
  scrim?: "hero" | "video" | "none";
  children?: ReactNode;
  showControl?: boolean;
}

export default function CinematicVideo({
  src,
  poster,
  alt,
  className = "",
  scrim = "hero",
  children,
  showControl = true,
}: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [reduced, setReduced] = useState(false);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      setReduced(mq.matches);
      if (mq.matches) videoRef.current?.pause();
    };
    apply();
    mq.addEventListener?.("change", apply);
    return () => mq.removeEventListener?.("change", apply);
  }, []);

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  return (
    <div className={`relative overflow-hidden bg-forest-deep ${className}`}>
      {/* Reduced-motion / poster fallback */}
      <img
        src={poster}
        alt={alt}
        className={`absolute inset-0 h-full w-full object-cover ${reduced ? "" : "opacity-0"}`}
        aria-hidden={!reduced}
      />
      {!reduced && (
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={poster}
          aria-label={alt}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        >
          <source src={src} type="video/mp4" />
        </video>
      )}
      {scrim !== "none" && <div className={`absolute inset-0 pointer-events-none ${scrim === "hero" ? "hero-scrim" : "video-scrim"}`} />}
      {children && <div className="relative z-10 h-full w-full">{children}</div>}
      {showControl && !reduced && (
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "Pause background video" : "Play background video"}
          title={playing ? "Pause background video" : "Play background video"}
          className="absolute bottom-4 right-4 z-20 inline-flex items-center gap-2 bg-forest-deep/70 hover:bg-forest text-ivory border border-gold/45 px-3 py-2 min-h-[44px] text-[11px] font-sans uppercase tracking-[0.14em] backdrop-blur-sm transition-colors"
        >
          {playing ? <Pause className="w-3.5 h-3.5" aria-hidden="true" /> : <Play className="w-3.5 h-3.5" aria-hidden="true" />}
          <VolumeX className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
          <span className="hidden sm:inline">{playing ? "Pause" : "Play"}</span>
        </button>
      )}
    </div>
  );
}
