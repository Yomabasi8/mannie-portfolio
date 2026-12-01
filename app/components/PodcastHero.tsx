import Image from "next/image";
import Link from "next/link";
import type { Platform, Podcast } from "../data/podcasts";

const platformMeta: Record<Platform, { label: string; chip: string; icon: React.ReactNode }> = {
  apple: {
    label: "Listen on Apple Podcasts",
    chip: "bg-[#9933CC]",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="w-4 h-4">
        <circle cx="12" cy="9" r="2.5" fill="currentColor" stroke="none" />
        <path d="M11 13.5h2l-.4 7h-1.2z" fill="currentColor" />
        <path d="M7.5 14.5a6 6 0 1 1 9 0" />
      </svg>
    ),
  },
  spotify: {
    label: "Listen on Spotify",
    chip: "bg-[#1DB954]",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" className="w-4 h-4">
        <path d="M5 9c4.5-1.5 9.5-1 14 1.5" />
        <path d="M6 12.8c3.8-1.1 7.8-.7 11.2 1.2" />
        <path d="M7 16.3c3-.8 6-.5 8.6.9" />
      </svg>
    ),
  },
  youtube: {
    label: "Watch on YouTube",
    chip: "bg-[#FF0000]",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M9 7.5v9l7.5-4.5z" />
      </svg>
    ),
  },
  instagram: {
    label: "Follow on Instagram",
    chip: "bg-gradient-to-br from-[#F58529] via-[#DD2A7B] to-[#8134AF]",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
        <rect x="4" y="4" width="16" height="16" rx="4.5" />
        <circle cx="12" cy="12" r="3.5" />
      </svg>
    ),
  },
};

const platformOrder: Platform[] = ["apple", "spotify", "youtube", "instagram"];

export default function PodcastHero({ podcast }: { podcast: Podcast }) {
  const links = platformOrder.filter((p) => podcast.links[p]);

  return (
    <section className="relative bg-brand-bg overflow-hidden pt-8 sm:pt-12 pb-16 sm:pb-24">
      {/* Decorative waves behind the cover */}
      <div className="absolute -left-24 top-24 w-[420px] h-[420px] rounded-full bg-brand-button/10 blur-3xl pointer-events-none" />

      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/#clients"
          className="inline-flex items-center gap-2 font-jetbrains text-sm font-medium text-brand-black-light hover:text-brand-secondary transition-colors mb-10 sm:mb-12"
        >
          <span aria-hidden>←</span> All podcasts
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-10 md:gap-16 items-center">
          {/* Cover */}
          <div className="relative mx-auto w-full max-w-[420px] motion-safe:animate-fade-up">
            <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-3xl bg-brand-button border-2 border-brand-black-dark" />
            <div className="relative aspect-square rounded-3xl overflow-hidden border-2 border-brand-black-dark bg-white -rotate-2 transition-transform duration-500 ease-out hover:rotate-0">
              <Image
                src={podcast.cover}
                alt={`${podcast.name} cover art`}
                fill
                sizes="(max-width: 768px) 90vw, 420px"
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* Details */}
          <div className="motion-safe:animate-fade-up" style={{ animationDelay: "120ms" }}>
            <p className="font-jetbrains text-sm tracking-widest text-brand-black-light/70 uppercase mb-3">
              Client Podcast
            </p>
            <h1 className="font-bricolage text-4xl sm:text-5xl lg:text-6xl font-extrabold text-brand-black-dark leading-[1.1] tracking-tight">
              {podcast.name}
            </h1>

            {podcast.hosts && (
              <dl className="mt-6 flex flex-wrap gap-3">
                <div className="flex items-center gap-2 rounded-full bg-[#CFEEE0] px-4 py-2 border-2 border-brand-black-dark shadow-[2px_2px_0px_0px_#060606] font-jetbrains text-xs sm:text-sm">
                  <dt className="font-bold">Hosted by</dt>
                  <dd>{podcast.hosts}</dd>
                </div>
              </dl>
            )}

            {podcast.description && (
              <div className="mt-6 space-y-4">
                {podcast.description.map((paragraph) => (
                  <p key={paragraph} className="font-poppins text-base sm:text-lg text-brand-black-light leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            )}

            {links.length > 0 && (
              <div className="flex flex-wrap gap-3 sm:gap-4 mt-8">
                {links.map((platform) => {
                  const meta = platformMeta[platform];
                  return (
                    <a
                      key={platform}
                      href={podcast.links[platform]}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-3 bg-white text-brand-black-dark font-jetbrains text-sm font-bold pl-2 pr-5 py-2 rounded-lg border-2 border-brand-black-dark shadow-[3px_3px_0px_0px_#060606] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_0px_#060606] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none transition-all duration-150"
                    >
                      <span className={`w-8 h-8 rounded-md flex items-center justify-center text-white ${meta.chip}`}>
                        {meta.icon}
                      </span>
                      {meta.label}
                    </a>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
