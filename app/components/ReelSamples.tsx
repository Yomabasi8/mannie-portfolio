"use client";

import { useRef, useState } from "react";
import SectionHeading from "./SectionHeading";
import { reelSamples } from "../data/work";

function SoundIcon({ on }: { on: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
      <path d="M11 5L6 9H2v6h4l5 4z" fill="currentColor" />
      {on ? (
        <>
          <path d="M15.5 8.5a5 5 0 0 1 0 7" />
          <path d="M18.5 5.5a9 9 0 0 1 0 13" />
        </>
      ) : (
        <>
          <line x1="22" y1="9" x2="16" y2="15" />
          <line x1="16" y1="9" x2="22" y2="15" />
        </>
      )}
    </svg>
  );
}

export default function ReelSamples({ index }: { index: number }) {
  // Index of the reel playing with sound; others only play a muted preview on hover.
  const [soundOn, setSoundOn] = useState<number | null>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const stripRef = useRef<HTMLDivElement>(null);

  if (reelSamples.length === 0) return null;

  const preview = (i: number, play: boolean) => {
    const v = videoRefs.current[i];
    if (!v || soundOn === i) return;
    if (play) {
      v.muted = true;
      v.play().catch(() => {});
    } else {
      v.pause();
      v.currentTime = 0;
    }
  };

  const toggleSound = (i: number) => {
    const v = videoRefs.current[i];
    if (!v) return;
    if (soundOn === i) {
      v.pause();
      setSoundOn(null);
      return;
    }
    videoRefs.current.forEach((other, j) => {
      if (other && j !== i) {
        other.pause();
        other.currentTime = 0;
      }
    });
    v.muted = false;
    v.play().catch(() => {});
    setSoundOn(i);
  };

  const scrollBy = (dir: 1 | -1) => {
    const strip = stripRef.current;
    if (strip) strip.scrollBy({ left: dir * strip.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <section id="reels" className="scroll-mt-36 bg-brand-navy py-20 sm:py-28 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index={index}
          label="Reels"
          title="Reels & Short-Form Clips"
          description="Your sharpest moments, cut into captioned reels for Instagram, TikTok and YouTube Shorts."
          dark
        />

        <div className="flex justify-end gap-3 mb-6">
          {([-1, 1] as const).map((dir) => (
            <button
              key={dir}
              type="button"
              onClick={() => scrollBy(dir)}
              aria-label={dir === -1 ? "Scroll reels left" : "Scroll reels right"}
              className="w-10 h-10 rounded-full bg-white text-brand-navy border-2 border-brand-black-dark shadow-[2px_2px_0px_0px_#3986EA] flex items-center justify-center cursor-pointer hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_0px_#3986EA] transition-all duration-150"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                <polyline points={dir === -1 ? "15 18 9 12 15 6" : "9 18 15 12 9 6"} />
              </svg>
            </button>
          ))}
        </div>

        <div
          ref={stripRef}
          className="flex gap-5 sm:gap-6 overflow-x-auto snap-x snap-mandatory pb-4 -mx-4 px-4 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {reelSamples.map((reel, i) => {
            const isOn = soundOn === i;
            return (
              <figure key={reel.src} className="snap-start shrink-0 w-[62vw] max-w-[240px] sm:w-[240px]">
                <button
                  type="button"
                  onClick={() => toggleSound(i)}
                  onMouseEnter={() => preview(i, true)}
                  onMouseLeave={() => preview(i, false)}
                  aria-label={`${isOn ? "Pause" : "Play"} ${reel.title}`}
                  className={`group relative block w-full aspect-[9/16] rounded-[28px] overflow-hidden border-2 cursor-pointer transition-all duration-300 ${
                    isOn
                      ? "border-brand-button shadow-[6px_6px_0px_0px_#3986EA] -translate-y-1"
                      : "border-white/20 hover:border-white/60 hover:-translate-y-1"
                  }`}
                >
                  <video
                    ref={(el) => {
                      videoRefs.current[i] = el;
                    }}
                    src={reel.src}
                    poster={reel.poster}
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    onPause={() => setSoundOn((s) => (s === i ? null : s))}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <span className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/70 to-transparent pointer-events-none" />
                  {/* Always-visible play button; swaps to a pause button (shown on hover) while the reel plays */}
                  <span
                    aria-hidden
                    className={`absolute inset-0 flex items-center justify-center pointer-events-none transition-opacity duration-300 ${
                      isOn ? "opacity-0 group-hover:opacity-100" : "opacity-100"
                    }`}
                  >
                    <span className="w-16 h-16 rounded-full bg-white border-2 border-brand-black-dark shadow-[3px_3px_0px_0px_#3986EA] flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                      <svg viewBox="0 0 24 24" className="w-7 h-7 fill-brand-navy">
                        {isOn ? <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /> : <path d="M8 5v14l11-7z" className="translate-x-[1px]" />}
                      </svg>
                    </span>
                  </span>
                  <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/60 text-white flex items-center justify-center">
                    <SoundIcon on={isOn} />
                  </span>
                </button>
                <figcaption className="mt-3">
                  <span className="block font-bricolage text-sm sm:text-base font-bold text-white leading-snug">{reel.title}</span>
                  <span className="block font-jetbrains text-[11px] tracking-wider uppercase text-white/60 mt-0.5">{reel.show}</span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
