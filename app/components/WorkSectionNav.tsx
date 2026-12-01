"use client";

import { useEffect, useRef, useState } from "react";

export type WorkSection = { id: string; label: string };

export default function WorkSectionNav({ sections }: { sections: WorkSection[] }) {
  const [active, setActive] = useState(sections[0]?.id);
  const listRef = useRef<HTMLDivElement>(null);
  const pillRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  // Highlight the section currently in the middle of the viewport.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    for (const { id } of sections) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [sections]);

  // Keep the active pill visible in the horizontally scrolling bar on small screens.
  useEffect(() => {
    const list = listRef.current;
    const pill = active ? pillRefs.current[active] : null;
    if (!list || !pill) return;
    list.scrollTo({ left: pill.offsetLeft - list.clientWidth / 2 + pill.clientWidth / 2, behavior: "smooth" });
  }, [active]);

  const jump = (e: React.MouseEvent, id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    history.replaceState(null, "", `#${id}`);
  };

  return (
    <nav
      aria-label="Work sample sections"
      className="sticky top-20 z-40 bg-brand-bg/85 backdrop-blur-md border-y-2 border-brand-black-dark"
    >
      <div
        ref={listRef}
        className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-3 flex gap-2 sm:gap-3 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {sections.map((section, i) => {
          const isActive = section.id === active;
          return (
            <a
              key={section.id}
              ref={(el) => {
                pillRefs.current[section.id] = el;
              }}
              href={`#${section.id}`}
              onClick={(e) => jump(e, section.id)}
              aria-current={isActive ? "true" : undefined}
              className={`shrink-0 flex items-center gap-2 rounded-full border-2 px-4 py-1.5 font-jetbrains text-xs sm:text-sm font-bold whitespace-nowrap transition-all duration-300 ${
                isActive
                  ? "bg-brand-button text-white border-brand-black-dark shadow-[2px_2px_0px_0px_#060606]"
                  : "border-transparent text-brand-black-light hover:border-brand-black-dark/20 hover:bg-white"
              }`}
            >
              <span className={isActive ? "text-white/70" : "text-brand-black-light/50"}>
                {String(i + 1).padStart(2, "0")}
              </span>
              {section.label}
            </a>
          );
        })}
      </div>
    </nav>
  );
}
