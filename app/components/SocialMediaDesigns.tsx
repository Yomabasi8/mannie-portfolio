"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import SectionHeading from "./SectionHeading";

type Design = { src: string; alt: string; portrait?: boolean };

const designs: Design[] = [
  { src: "/images/1 orwm design 1.jpg", alt: "On Record with Mannie featuring DJ Whybee" },
  { src: "/images/2 Cover Art.png", alt: "GOATs Only episode 13 graphic" },
  { src: "/images/4 episode out now!.png", alt: "New GOATs Only episode out now announcement", portrait: true },
  { src: "/images/blnk.png", alt: "The Blank Page podcast cover" },
  { src: "/images/Dark Academia Social.jpeg", alt: "Dark Academia: The Podcast cover" },
  { src: "/images/t1ur.png", alt: "The Unity Rock Podcast episode 10 cover" },
  { src: "/images/5 orwm design 2.jpg", alt: "On Record with Mannie music review of The Chorus Leader by Timi Dakolo" },
  { src: "/images/uns.png", alt: "The Unserious Podcast 500 plays thank you graphic" },
  { src: "/images/6 Quote 2.png", alt: "GOATs Only quote card", portrait: true },
  { src: "/images/Fortune.png", alt: "Fortune, co-host of The Blank Page" },
  { src: "/images/quote.png", alt: "The Unserious Podcast inspirational quote graphic" },
  { src: "/images/waq.png", alt: "Glory, co-host of The Blank Page" },
  { src: "/images/christmas.png", alt: "The Unserious Podcast Merry Christmas graphic" },
];

// Pinboard feel: each card sits at a slight tilt and straightens on hover.
const tilts = ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2", "rotate-0", "-rotate-1", "rotate-1"];

const pad = (n: number) => String(n).padStart(2, "0");

function Arrow({ dir }: { dir: -1 | 1 }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <polyline points={dir === -1 ? "15 18 9 12 15 6" : "9 18 15 12 9 6"} />
    </svg>
  );
}

const roundButton =
  "w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white text-brand-navy border-2 border-brand-black-dark shadow-[3px_3px_0px_0px_#3986EA] flex items-center justify-center cursor-pointer hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_0px_#3986EA] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none transition-all duration-150";

function Lightbox({ index, onClose, onStep }: { index: number; onClose: () => void; onStep: (dir: -1 | 1) => void }) {
  const design = designs[index];
  const touchX = useRef<number | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onStep(-1);
      if (e.key === "ArrowRight") onStep(1);
    };
    window.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [onClose, onStep]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={design.alt}
      onClick={onClose}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) onStep(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
      className="fixed inset-0 z-[60] bg-brand-navy/95 backdrop-blur-sm flex flex-col items-center justify-center px-4 py-6 animate-fade-up"
    >
      {/* Top bar: counter and close */}
      <div className="absolute top-4 inset-x-4 sm:top-6 sm:inset-x-8 flex items-center justify-between">
        <span className="font-jetbrains text-sm font-bold text-white tracking-widest">
          {pad(index + 1)} <span className="text-white/50">/ {pad(designs.length)}</span>
        </span>
        <button type="button" onClick={onClose} aria-label="Close" className={roundButton}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="w-5 h-5">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>

      {/* The design itself */}
      <figure onClick={(e) => e.stopPropagation()} className="flex flex-col items-center w-full">
        <div
          key={design.src}
          className={`relative w-full rounded-2xl overflow-hidden border-2 border-white shadow-[8px_8px_0px_0px_#3986EA] animate-fade-up ${
            design.portrait ? "max-w-[min(80vw,calc(68vh*0.8))] aspect-[4/5]" : "max-w-[min(85vw,68vh)] aspect-square"
          }`}
        >
          <Image src={design.src} alt={design.alt} fill sizes="(max-width: 640px) 90vw, 700px" className="object-cover" priority />
        </div>
        <figcaption className="mt-5 max-w-md text-center font-poppins text-sm sm:text-base text-white/85">{design.alt}</figcaption>
      </figure>

      {/* Prev / next */}
      <div className="mt-6 flex gap-4 sm:mt-0 sm:absolute sm:inset-x-8 sm:top-1/2 sm:-translate-y-1/2 sm:justify-between sm:pointer-events-none">
        {([-1, 1] as const).map((dir) => (
          <button
            key={dir}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onStep(dir);
            }}
            aria-label={dir === -1 ? "Previous design" : "Next design"}
            className={`${roundButton} sm:pointer-events-auto`}
          >
            <Arrow dir={dir} />
          </button>
        ))}
      </div>
    </div>
  );
}

export default function SocialMediaDesigns({ index }: { index: number }) {
  const [open, setOpen] = useState<number | null>(null);

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (dir: -1 | 1) => setOpen((i) => (i === null ? i : (i + dir + designs.length) % designs.length)),
    []
  );

  return (
    <section id="designs" className="scroll-mt-36 bg-white py-20 sm:py-28">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index={index}
          label="Design"
          title="Design Samples"
          description="Episode announcements, quote cards, guest promos and carousels that make your show instantly recognisable."
        />

        {/* Pinboard bento grid: the first design is featured at 2x2, so 13 designs fill 4 even rows.
            Portrait designs are cropped square here; the viewer shows them in full. */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {designs.map((design, i) => (
            <button
              key={design.src}
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`View ${design.alt}`}
              className={`group relative block w-full cursor-pointer ${i === 0 ? "col-span-2 row-span-2" : ""} rounded-2xl bg-white p-2 sm:p-2.5 border-2 border-brand-black-dark shadow-[4px_4px_0px_0px_#060606] transition-all duration-300 ease-out ${tilts[i % tilts.length]} hover:rotate-0 hover:-translate-y-1.5 hover:shadow-[8px_8px_0px_0px_#3986EA] hover:z-10 focus-visible:rotate-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-button`}
            >
              <span className="relative block w-full rounded-xl overflow-hidden aspect-square">
                <Image
                  src={design.src}
                  alt={design.alt}
                  fill
                  sizes={i === 0 ? "(max-width: 1024px) 90vw, 580px" : "(max-width: 1024px) 45vw, 280px"}
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                {/* Hover: darken + zoom pill */}
                <span className="absolute inset-0 bg-brand-navy/0 group-hover:bg-brand-navy/40 transition-colors duration-300" />
                <span className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="inline-flex items-center gap-2 bg-white text-brand-black-dark font-jetbrains text-xs font-bold px-3.5 py-2 rounded-full border-2 border-brand-black-dark shadow-[2px_2px_0px_0px_#060606] translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="w-3.5 h-3.5">
                      <circle cx="11" cy="11" r="7" />
                      <path d="M21 21l-4.3-4.3M11 8v6M8 11h6" />
                    </svg>
                    View
                  </span>
                </span>
              </span>
              {/* Little index tag, like a print number on a proof */}
              <span className="absolute -top-2.5 -left-2.5 font-jetbrains text-[10px] font-bold bg-brand-button text-white border-2 border-brand-black-dark rounded-full px-2 py-0.5">
                {pad(i + 1)}
              </span>
            </button>
          ))}
        </div>
      </div>

      {open !== null && <Lightbox index={open} onClose={close} onStep={step} />}
    </section>
  );
}
