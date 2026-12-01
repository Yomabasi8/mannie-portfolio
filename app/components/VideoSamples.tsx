"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import SectionHeading from "./SectionHeading";
import { videoSamples } from "../data/work";

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7 sm:w-8 sm:h-8 ml-1">
      <polygon points="6,4 20,12 6,20" />
    </svg>
  );
}

export default function VideoSamples({ index }: { index: number }) {
  const [started, setStarted] = useState<Set<number>>(new Set());
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  const start = (i: number) => {
    const video = videoRefs.current[i];
    if (!video) return;
    setStarted((prev) => new Set(prev).add(i));
    video.play().catch(() => {});
  };

  // Only one video plays at a time.
  const pauseOthers = (i: number) => {
    videoRefs.current.forEach((v, j) => {
      if (v && j !== i) v.pause();
    });
  };

  return (
    <section id="videos" className="scroll-mt-36 bg-brand-bg py-20 sm:py-28">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index={index}
          label="Videos"
          title="Video Podcasts"
          description="Synced audio, clean multi-camera cuts and polished edits that hold attention from start to finish."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
          {videoSamples.map((video, i) => {
            const isStarted = started.has(i);
            return (
              <figure key={video.src} className={i % 2 === 1 ? "lg:mt-20" : ""}>
                <div className="group relative aspect-video rounded-2xl overflow-hidden border-2 border-brand-black-dark bg-brand-black-dark shadow-[6px_6px_0px_0px_#0A3774]">
                  <video
                    ref={(el) => {
                      videoRefs.current[i] = el;
                    }}
                    src={video.src}
                    poster={video.poster}
                    preload="none"
                    playsInline
                    controls={isStarted}
                    onPlay={() => pauseOthers(i)}
                    className="absolute inset-0 w-full h-full object-cover"
                  />

                  {!isStarted && (
                    <button
                      type="button"
                      onClick={() => start(i)}
                      aria-label={`Play ${video.title} ${video.tag}`}
                      className="absolute inset-0 cursor-pointer"
                    >
                      <Image
                        src={video.poster}
                        alt=""
                        fill
                        sizes="(max-width: 1024px) 100vw, 580px"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <span className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

                      <span className="absolute inset-0 flex items-center justify-center">
                        <span className="relative flex items-center justify-center">
                          <span className="absolute w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-white/40 motion-safe:animate-ping" />
                          <span className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white text-brand-navy border-2 border-brand-black-dark shadow-[3px_3px_0px_0px_#060606] flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                            <PlayIcon />
                          </span>
                        </span>
                      </span>

                      <span className="absolute left-4 right-4 bottom-4 sm:left-6 sm:right-6 sm:bottom-5 flex items-end justify-between gap-4 text-left">
                        <span>
                          <span className="block font-jetbrains text-[10px] sm:text-xs tracking-widest uppercase text-white/80">
                            {video.tag}
                          </span>
                          <span className="block font-bricolage text-xl sm:text-2xl font-extrabold text-white leading-tight">
                            {video.title}
                          </span>
                        </span>
                        <span className="shrink-0 font-jetbrains text-xs font-bold text-white bg-black/60 rounded-md px-2 py-1">
                          {video.duration}
                        </span>
                      </span>
                    </button>
                  )}
                </div>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
