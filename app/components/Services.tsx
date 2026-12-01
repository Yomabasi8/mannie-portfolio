"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

function Icon({ children }: { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-full h-full"
    >
      {children}
    </svg>
  );
}

const icons = {
  chat: (
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
  ),
  waveform: (
    <>
      <line x1="4" y1="10" x2="4" y2="14" />
      <line x1="8" y1="6" x2="8" y2="18" />
      <line x1="12" y1="3" x2="12" y2="21" />
      <line x1="16" y1="7" x2="16" y2="17" />
      <line x1="20" y1="9" x2="20" y2="15" />
    </>
  ),
  video: (
    <>
      <rect x="2" y="6" width="14" height="12" rx="2" />
      <path d="M16 10.5l6-3.5v10l-6-3.5z" />
    </>
  ),
  document: (
    <>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
      <line x1="8" y1="13" x2="16" y2="13" />
      <line x1="8" y1="17" x2="16" y2="17" />
    </>
  ),
  podcast: (
    <>
      <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
      <path d="M8.5 8.5a5 5 0 0 0 0 7" />
      <path d="M15.5 8.5a5 5 0 0 1 0 7" />
      <path d="M5.5 5.5a9 9 0 0 0 0 13" />
      <path d="M18.5 5.5a9 9 0 0 1 0 13" />
    </>
  ),
  youtube: (
    <>
      <rect x="2" y="5" width="20" height="14" rx="4" />
      <path d="M10 9l5 3-5 3z" fill="currentColor" />
    </>
  ),
  brush: (
    <>
      <path d="M9.06 11.9l8.07-8.06a2.85 2.85 0 1 1 4.03 4.03l-8.06 8.08" />
      <path d="M7.07 14.94c-1.66 0-3 1.35-3 3.02 0 1.33-2.5 1.52-2 2.02 1.08 1.1 2.49 2.02 4 2.02 2.2 0 4-1.8 4-4.04a3.01 3.01 0 0 0-3-3.02z" />
    </>
  ),
  grid: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </>
  ),
  scissors: (
    <>
      <circle cx="6" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <line x1="20" y1="4" x2="8.12" y2="15.88" />
      <line x1="14.47" y1="14.48" x2="20" y2="20" />
      <line x1="8.12" y1="8.12" x2="12" y2="12" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </>
  ),
};

type Phase = "Plan" | "Produce" | "Publish" | "Promote";

const phaseStyles: Record<Phase, string> = {
  Plan: "bg-[#FBD7CF]",
  Produce: "bg-[#CFEEE0]",
  Publish: "bg-[#FBF6E9]",
  Promote: "bg-[#D2E6FF]",
};

const phases = Object.keys(phaseStyles) as Phase[];

const services: { title: string; phase: Phase; icon: keyof typeof icons; description: string }[] = [
  {
    title: "Podcast Consultation",
    phase: "Plan",
    icon: "chat",
    description:
      "Not sure where to start? We help you find your frequency, shape your concept, and build a clear roadmap for your show, from format and episode structure to equipment and launch plans, before you hit record.",
  },
  {
    title: "Audio Podcast Editing",
    phase: "Produce",
    icon: "waveform",
    description:
      "We clean up your raw audio, remove distractions, and shape every episode into a smooth, professional listen. Background noise, awkward pauses, filler words and uneven levels are handled, so your voice comes through clear and confident.",
  },
  {
    title: "Video Podcast Editing",
    phase: "Produce",
    icon: "video",
    description:
      "Your audience wants to see you, not just hear you. We sync your audio and video, cut between camera angles, add captions and clean transitions, and shape every recording into a polished episode that holds attention from start to finish.",
  },
  {
    title: "Show Notes Writing",
    phase: "Produce",
    icon: "document",
    description:
      "We write clear, engaging show notes that capture your episode highlights, make your content searchable, and give new listeners a reason to press play.",
  },
  {
    title: "Podcast Distribution",
    phase: "Publish",
    icon: "podcast",
    description:
      "We handle your uploads to Spotify, Apple Podcasts, and other streaming platforms so your episodes go live on time, every time, with the right titles, descriptions and artwork in place.",
  },
  {
    title: "YouTube Uploads",
    phase: "Publish",
    icon: "youtube",
    description:
      "We upload your episodes to YouTube with optimised titles, descriptions, tags, thumbnails and chapters, so your show is easy to find, easy to watch and ready to grow on the world's biggest video platform.",
  },
  {
    title: "Cover Art & Thumbnail Design",
    phase: "Promote",
    icon: "brush",
    description:
      "Your podcast cover and thumbnails are the first things your audience sees. We design bold, on-brand artwork for your show and click-worthy thumbnails for every YouTube episode, so you stand out on every platform and in every feed.",
  },
  {
    title: "Social Media Designs",
    phase: "Promote",
    icon: "grid",
    description:
      "Every post is a chance to make a splash. We design eye-catching, on-brand graphics like episode announcements, quote cards, guest promos and carousels that make your podcast instantly recognisable in a crowded feed.",
  },
  {
    title: "Reels & Short-Form Clips",
    phase: "Promote",
    icon: "scissors",
    description:
      "Your best moments shouldn't stay buried in a long episode. We pull out the sharpest quotes and highlights and edit them into captioned reels for Instagram, TikTok and YouTube Shorts that pull new listeners back to the full show.",
  },
  {
    title: "Social Media Post Scheduling",
    phase: "Promote",
    icon: "calendar",
    description:
      "Consistency keeps the wave rolling. We plan and schedule your posts across your social media platforms so your audience keeps hearing from you between episodes, even when you're busy recording the next one.",
  },
];

// Deterministic bar heights so server and client render identically.
const waveBars = Array.from({ length: 36 }, (_, i) =>
  Math.round(25 + 75 * Math.abs(Math.sin(i * 1.3) * Math.cos(i * 0.45)))
);

const pad = (n: number) => String(n).padStart(2, "0");

function Equalizer({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-end gap-[3px] h-4 ${className}`} aria-hidden>
      {[60, 100, 40, 80].map((h, i) => (
        <span
          key={i}
          className="w-[3px] rounded-full bg-current origin-bottom motion-safe:animate-wave-bar"
          style={{ height: `${h}%`, animationDelay: `${i * 120}ms` }}
        />
      ))}
    </span>
  );
}

function ArrowButton({ dir, onClick }: { dir: "prev" | "next"; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === "prev" ? "Previous service" : "Next service"}
      className="w-10 h-10 rounded-full bg-white text-brand-navy border-2 border-brand-black-dark shadow-[2px_2px_0px_0px_#060606] flex items-center justify-center cursor-pointer hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_0px_#060606] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all duration-150"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <polyline points={dir === "prev" ? "15 18 9 12 15 6" : "9 18 15 12 9 6"} />
      </svg>
    </button>
  );
}

export default function Services() {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [inView, setInView] = useState(false);
  const consoleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = consoleRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.35,
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const go = (i: number) => setActive((i + services.length) % services.length);
  const current = services[active];
  const autoplay = inView && !hovered;

  return (
    <section id="services" className="bg-brand-bg pt-12 sm:pt-16 pb-20 sm:pb-28">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-10 sm:mb-12">
          <p className="font-jetbrains text-sm tracking-widest text-brand-black-light/70 mb-3 uppercase">
            Our Services
          </p>
          <div className="relative inline-block">
            <div className="absolute top-7 sm:top-9 lg:top-12 left-[16%] w-14 h-14 sm:w-16 sm:h-16 -z-10">
              <Image src="/images/Ellipse 1.png" alt="" fill sizes="64px" className="object-contain" />
            </div>
            <h2 className="font-bricolage text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-brand-black-dark leading-[1.25] tracking-tight">
              Everything Your Podcast Needs, Handled with Care and Crafted to Make Waves
            </h2>
          </div>
          <p className="font-poppins text-base sm:text-lg text-brand-black-light max-w-2xl mx-auto mt-5 leading-relaxed">
            From the first recording to the last reel, we handle the audio, video, uploads, and social media, so you can focus on showing up and hitting record.
          </p>
        </div>

        {/* Phase chips */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-8 sm:mb-10 font-jetbrains text-xs sm:text-sm font-bold">
          {phases.map((phase, i) => {
            const isActive = current.phase === phase;
            return (
              <div key={phase} className="flex items-center gap-2 sm:gap-3">
                <button
                  type="button"
                  onClick={() => go(services.findIndex((s) => s.phase === phase))}
                  className={`px-4 py-2 rounded-full border-2 border-brand-black-dark cursor-pointer transition-all duration-300 ${phaseStyles[phase]} ${
                    isActive
                      ? "shadow-[3px_3px_0px_0px_#060606] -translate-y-0.5"
                      : "opacity-60 hover:opacity-100"
                  }`}
                >
                  {phase}
                </button>
                {i < phases.length - 1 && (
                  <span className="text-brand-black-light/40" aria-hidden>
                    →
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {/* Console */}
        <div
          ref={consoleRef}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] bg-white rounded-2xl border-2 border-brand-black-dark shadow-[6px_6px_0px_0px_#0A3774] overflow-hidden"
        >
          {/* Tracklist */}
          <ol className="lg:border-r-2 border-brand-black-dark">
            {services.map((service, i) => {
              const isActive = i === active;
              return (
                <li key={service.title} className="border-b-2 last:border-b-0 border-brand-black-dark/10">
                  <button
                    type="button"
                    onClick={() => go(i)}
                    aria-expanded={isActive}
                    className={`group w-full flex items-center gap-4 px-5 sm:px-6 py-4 text-left cursor-pointer transition-colors duration-300 ${
                      isActive ? "bg-brand-button text-white" : "hover:bg-[#E8F1FD] text-brand-black-dark"
                    }`}
                  >
                    <span className={`font-jetbrains text-xs w-6 shrink-0 ${isActive ? "text-white/80" : "text-brand-black-light/50"}`}>
                      {pad(i + 1)}
                    </span>
                    <span className="flex-1 font-bricolage font-bold text-base sm:text-lg leading-snug transition-transform duration-300 group-hover:translate-x-1">
                      {service.title}
                    </span>
                    {isActive ? (
                      <Equalizer />
                    ) : (
                      <span
                        className={`hidden sm:inline font-jetbrains text-[10px] font-bold text-brand-black-dark px-2 py-0.5 rounded-full ${phaseStyles[service.phase]}`}
                      >
                        {service.phase}
                      </span>
                    )}
                  </button>

                  {/* Mobile accordion body */}
                  <div
                    className={`lg:hidden grid transition-[grid-template-rows] duration-500 ease-out ${
                      isActive ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="flex gap-4 px-5 sm:px-6 py-5 bg-brand-navy text-white">
                        <span className="w-10 h-10 p-2 shrink-0 rounded-lg bg-white text-brand-navy border-2 border-brand-black-dark">
                          <Icon>{icons[service.icon]}</Icon>
                        </span>
                        <p className="font-poppins text-sm leading-relaxed text-white/90">{service.description}</p>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>

          {/* Now playing panel (desktop) */}
          <div className="hidden lg:flex relative flex-col bg-brand-navy text-white p-10 overflow-hidden">
            <span
              key={`num-${active}`}
              aria-hidden
              className="absolute -right-4 -top-10 font-bricolage font-extrabold text-[220px] leading-none text-white/[0.06] select-none motion-safe:animate-fade-up"
            >
              {pad(active + 1)}
            </span>

            <div className="flex items-center justify-between font-jetbrains text-xs tracking-widest uppercase text-white/70">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#FF5A5F] motion-safe:animate-blink" />
                Now Playing
              </span>
              <span>
                Track {pad(active + 1)} / {pad(services.length)}
              </span>
            </div>

            <div key={active} className="relative flex-1 flex flex-col justify-center py-10">
              <div className="flex items-center gap-4 mb-6 motion-safe:animate-fade-up">
                <span className="w-16 h-16 p-4 rounded-2xl bg-white text-brand-navy border-2 border-brand-black-dark shadow-[4px_4px_0px_0px_#3986EA]">
                  <Icon>{icons[current.icon]}</Icon>
                </span>
                <span
                  className={`font-jetbrains text-xs font-bold text-brand-black-dark px-3 py-1 rounded-full shadow-[2px_2px_0px_0px_#060606] ${phaseStyles[current.phase]}`}
                >
                  {current.phase}
                </span>
              </div>
              <h3
                className="font-bricolage text-4xl font-extrabold leading-tight mb-5 motion-safe:animate-fade-up"
                style={{ animationDelay: "80ms" }}
              >
                {current.title}
              </h3>
              <p
                className="font-poppins text-base leading-relaxed text-white/85 max-w-lg motion-safe:animate-fade-up"
                style={{ animationDelay: "160ms" }}
              >
                {current.description}
              </p>
            </div>

            {/* Waveform */}
            <div className="flex items-center gap-[3px] h-14 mb-5" aria-hidden>
              {waveBars.map((h, i) => (
                <span
                  key={i}
                  className={`flex-1 rounded-full origin-center transition-colors duration-500 motion-safe:animate-wave-bar ${
                    i / waveBars.length <= (active + 1) / services.length ? "bg-brand-button" : "bg-white/20"
                  }`}
                  style={{
                    height: `${h}%`,
                    animationDelay: `${(i % 9) * 90}ms`,
                    animationPlayState: autoplay ? "running" : "paused",
                  }}
                />
              ))}
            </div>

            {/* Progress + controls */}
            <div className="flex items-center gap-4">
              <ArrowButton dir="prev" onClick={() => go(active - 1)} />
              <div className="flex-1 h-1.5 rounded-full bg-white/15 overflow-hidden">
                <div
                  key={active}
                  onAnimationEnd={() => go(active + 1)}
                  className="h-full bg-white origin-left motion-safe:animate-progress motion-reduce:hidden"
                  style={{ animationPlayState: autoplay ? "running" : "paused" }}
                />
              </div>
              <ArrowButton dir="next" onClick={() => go(active + 1)} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
