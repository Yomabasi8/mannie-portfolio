import type { Podcast } from "../data/podcasts";

export default function PodcastPlayer({ embed }: { embed: NonNullable<Podcast["embed"]> }) {
  const isVideo = embed.platform === "youtube";

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="max-w-[860px] mx-auto px-4 sm:px-6 lg:px-8">
        <p className="font-jetbrains text-sm tracking-widest text-brand-black-light/70 uppercase mb-3 text-center">
          {isVideo ? "See our work" : "Hear our work"}
        </p>
        <h2 className="font-bricolage text-3xl sm:text-4xl font-extrabold text-brand-black-dark tracking-tight text-center mb-8 sm:mb-10">
          {embed.heading ?? (isVideo ? "Watch an Episode" : "Listen to an Episode")}
        </h2>
        <div className="rounded-2xl border-2 border-brand-black-dark shadow-[6px_6px_0px_0px_#0A3774] bg-brand-bg p-4 sm:p-6">
          {isVideo ? (
            <div className="relative aspect-video rounded-xl overflow-hidden">
              <iframe
                src={embed.url}
                title="YouTube episode player"
                className="absolute inset-0 w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                loading="lazy"
              />
            </div>
          ) : embed.platform === "apple" ? (
            <iframe
              src={embed.url}
              title="Apple Podcasts episode player"
              width="100%"
              height="175"
              style={{ borderRadius: "10px" }}
              allow="autoplay *; encrypted-media *; fullscreen *; clipboard-write"
              sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-storage-access-by-user-activation allow-top-navigation-by-user-activation"
              loading="lazy"
            />
          ) : (
            <iframe
              src={`${embed.url}?utm_source=generator`}
              title="Spotify episode player"
              width="100%"
              height="152"
              style={{ borderRadius: "12px" }}
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
            />
          )}
        </div>
      </div>
    </section>
  );
}
