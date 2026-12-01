"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import SectionHeading from "./SectionHeading";

type Audiogram = { title: string; show: string; src: string; objectFit: "cover" | "contain" };

// "contain" letterboxes non-vertical videos over a blurred copy of themselves.
const audiograms: Audiogram[] = [
  { title: "GOATs Only", show: "Audiogram", src: "/videos/2 GOATS ONLY Audiogram.mp4", objectFit: "cover" },
  { title: "Jamie Dykstra", show: "Million Dollar Relationships · Ep. 391", src: "/videos/MDR 391 - Jamie Dykstra Audiogram.mp4", objectFit: "cover" },
  { title: "Emily Ransone", show: "The Unity Rock Podcast · S2 E8", src: "/videos/TURP S2 E8 - Emily Ransone Audiogram.mp4", objectFit: "contain" },
  { title: "Podcast Introduction", show: "IITY Podcast", src: "/videos/IITY Podcast Audiogram Introduction.mp4", objectFit: "contain" },
  { title: "Wave Productions Teaser", show: "Instagram", src: "/videos/Instagram Wave Productions Teaser.mp4", objectFit: "cover" },
  { title: "Episode Snippet", show: "S2 E6", src: "/videos/S2 E6 Snippet.mp4", objectFit: "cover" },
];

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5 ml-0.5">
      <polygon points="6,4 20,12 6,20" />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5">
      <rect x="6" y="4" width="4" height="16" rx="1" />
      <rect x="14" y="4" width="4" height="16" rx="1" />
    </svg>
  );
}

function PhoneFrame({
  videoSrc,
  objectFit = "cover",
  objectPosition = "center",
  isPlaying,
  onToggle,
  videoRef,
  onPause,
}: {
  videoSrc: string;
  objectFit?: string;
  objectPosition?: string;
  isPlaying: boolean;
  onToggle: () => void;
  videoRef: (el: HTMLVideoElement | null) => void;
  onPause?: () => void;
}) {
  const bgVideoRef = useRef<HTMLVideoElement | null>(null);
  const showBlurBg = objectFit === "contain";

  useEffect(() => {
    const bg = bgVideoRef.current;
    if (!bg) return;
    if (isPlaying) bg.play().catch(() => {});
    else bg.pause();
  }, [isPlaying]);

  return (
    <div className="relative w-full aspect-[693/1337]">
      <Image
        src="/images/Audiograms.png"
        alt="Phone mockup displaying an audiogram video"
        fill
        sizes="(max-width: 768px) 22vw, 220px"
        className="object-contain pointer-events-none select-none"
      />

      <div
        className="absolute left-[8.3%] right-[8.5%] top-[3.2%] bottom-[3.3%] overflow-hidden"
        style={{ borderRadius: "10%" }}
      >
        {showBlurBg && (
          <video
            ref={bgVideoRef}
            src={videoSrc}
            loop
            playsInline
            muted
            preload="metadata"
            className="absolute inset-0 w-full h-full object-cover scale-110 blur-lg"
          />
        )}
        <video
          ref={videoRef}
          src={videoSrc}
          loop
          playsInline
          preload="metadata"
          onPause={onPause}
          className="absolute inset-0 w-full h-full"
          style={{ objectFit: objectFit as "cover" | "contain", objectPosition }}
        />
        <button
          type="button"
          onClick={onToggle}
          aria-label={isPlaying ? "Pause video" : "Play video"}
          className="absolute inset-0 flex items-center justify-center bg-black/10 hover:bg-black/20 transition-colors cursor-pointer"
        >
          <span className="w-10 h-10 rounded-full bg-black/60 flex items-center justify-center">
            {isPlaying ? <PauseIcon /> : <PlayIcon />}
          </span>
        </button>
      </div>
    </div>
  );
}

function Arrow({ dir, onClick }: { dir: "prev" | "next"; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === "prev" ? "Previous audiogram" : "Next audiogram"}
      className="w-11 h-11 shrink-0 rounded-full bg-white text-brand-navy border-2 border-brand-black-dark shadow-[3px_3px_0px_0px_#060606] flex items-center justify-center cursor-pointer hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_0px_#060606] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none transition-all duration-150"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <polyline points={dir === "prev" ? "15 18 9 12 15 6" : "9 18 15 12 9 6"} />
      </svg>
    </button>
  );
}

export default function FeaturedAudiograms({ index }: { index: number }) {
  const count = audiograms.length;
  const [active, setActive] = useState(0);
  const [playingIndex, setPlayingIndex] = useState<number | null>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const stageRef = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const select = (i: number) => {
    const next = (i + count) % count;
    if (playingIndex !== null && playingIndex !== next) {
      videoRefs.current[playingIndex]?.pause();
      setPlayingIndex(null);
    }
    setActive(next);
  };

  const togglePlay = (i: number) => {
    const video = videoRefs.current[i];
    if (!video) return;
    if (playingIndex === i) {
      video.pause();
      setPlayingIndex(null);
      return;
    }
    if (playingIndex !== null) videoRefs.current[playingIndex]?.pause();
    video.play().catch(() => {});
    setPlayingIndex(i);
  };

  // Shortest circular distance from the active phone, e.g. -2..3 for six items.
  const offsetOf = (i: number) => {
    let d = i - active;
    if (d > count / 2) d -= count;
    if (d < -count / 2) d += count;
    return d;
  };

  const current = audiograms[active];

  return (
    <section id="audiograms" className="scroll-mt-36 bg-brand-bg py-20 sm:py-28 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index={index}
          label="Audiograms"
          title="Featured Audiograms"
          description="Explore how we bring diverse audio identities to life through high-impact visual storytelling."
        />

        {/* Coverflow stage: every phone shares one grid cell and is moved by its offset from the active one. */}
        <div
          ref={stageRef}
          role="region"
          aria-roledescription="carousel"
          aria-label="Featured audiograms"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") select(active - 1);
            if (e.key === "ArrowRight") select(active + 1);
          }}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 40) select(active + (dx < 0 ? 1 : -1));
            touchX.current = null;
          }}
          className={`relative grid place-items-center py-6 outline-none transition-[opacity,transform] duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"
          }`}
        >
          {/* Spinning "record" behind the active phone */}
          <div className="[grid-area:1/1] pointer-events-none w-[88vw] max-w-[520px] aspect-square rounded-full bg-brand-button/15" aria-hidden>
            <div className="w-full h-full rounded-full border-2 border-dashed border-brand-button/50 motion-safe:animate-[spin_30s_linear_infinite]" />
          </div>

          {audiograms.map((item, i) => {
            const off = offsetOf(i);
            const abs = Math.abs(off);
            const isActive = off === 0;
            const hidden = abs > 2;
            return (
              <div
                key={item.src}
                className={`[grid-area:1/1] w-[54vw] max-w-[250px] sm:w-[250px] transition-[transform,opacity,filter] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  abs === 2 ? "max-sm:opacity-0" : ""
                }`}
                style={{
                  transform: `perspective(1400px) translateX(${off * 68}%) rotateY(${-off * 22}deg) scale(${1 - abs * 0.14})`,
                  zIndex: 10 - abs,
                  opacity: hidden ? 0 : 1 - abs * 0.2,
                  filter: isActive ? "none" : "saturate(0.6) brightness(0.92)",
                  pointerEvents: hidden ? "none" : "auto",
                }}
                aria-hidden={!isActive}
              >
                <div className="relative">
                  <PhoneFrame
                    videoSrc={item.src}
                    objectFit={item.objectFit}
                    isPlaying={playingIndex === i}
                    onToggle={() => togglePlay(i)}
                    onPause={() => setPlayingIndex((p) => (p === i ? null : p))}
                    videoRef={(el) => {
                      videoRefs.current[i] = el;
                    }}
                  />
                  {!isActive && (
                    <button
                      type="button"
                      tabIndex={-1}
                      onClick={() => select(i)}
                      aria-label={`Show ${item.title}`}
                      className="absolute inset-0 cursor-pointer"
                    />
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Caption + controls */}
        <div className="mt-8 sm:mt-10 flex items-center justify-center gap-5 sm:gap-8">
          <Arrow dir="prev" onClick={() => select(active - 1)} />
          <div key={active} className="min-w-0 w-[220px] sm:w-[320px] text-center motion-safe:animate-fade-up" aria-live="polite">
            <p className="font-jetbrains text-[11px] sm:text-xs tracking-widest uppercase text-brand-black-light/60">
              {String(active + 1).padStart(2, "0")} / {String(count).padStart(2, "0")} · {current.show}
            </p>
            <p className="font-bricolage text-xl sm:text-2xl font-extrabold text-brand-black-dark mt-1 truncate">{current.title}</p>
          </div>
          <Arrow dir="next" onClick={() => select(active + 1)} />
        </div>

        <div className="flex justify-center gap-2 mt-5">
          {audiograms.map((item, i) => (
            <button
              key={item.src}
              type="button"
              onClick={() => select(i)}
              aria-label={`Go to ${item.title}`}
              className={`h-2 rounded-full cursor-pointer transition-all duration-300 ${
                i === active ? "w-8 bg-brand-button" : "w-2 bg-brand-black-dark/20 hover:bg-brand-black-dark/40"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
