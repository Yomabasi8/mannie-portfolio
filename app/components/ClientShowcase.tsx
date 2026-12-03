import Image from "next/image";
import Link from "next/link";
import { clientOrder, getPodcast, type Platform } from "../data/podcasts";

// Same podcasts as the homepage covers (data/podcasts.ts), in the order the client listed them.
const clients = clientOrder.map((slug) => {
  const podcast = getPodcast(slug);
  if (!podcast) throw new Error(`Unknown podcast: ${slug}`);
  return podcast;
});

const platformNames: Record<Platform, string> = {
  spotify: "Spotify",
  apple: "Apple Podcasts",
  youtube: "YouTube",
  instagram: "Instagram",
};

export default function ClientShowcase() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hint so visitors know the list is interactive before they scroll through it */}
        <p className="flex items-center justify-center gap-3 font-jetbrains text-xs sm:text-sm font-bold uppercase tracking-widest text-brand-black-light mb-14 sm:mb-16">
          <span className="h-px w-8 sm:w-12 bg-brand-black-dark/30" />
          Tap any show to step inside
          <span aria-hidden className="inline-block text-brand-button motion-safe:animate-nudge-down">↓</span>
          <span className="h-px w-8 sm:w-12 bg-brand-black-dark/30" />
        </p>

        <div className="space-y-14 sm:space-y-16">
          {clients.map((client, i) => {
            const platforms = (Object.keys(client.links) as Platform[])
              .filter((p) => p !== "instagram")
              .map((p) => platformNames[p]);
            return (
              <Link
                key={client.slug}
                href={`/podcasts/${client.slug}`}
                aria-label={`View ${client.name}`}
                className="group block rounded-2xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-button focus-visible:ring-offset-4"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="shrink-0 font-jetbrains text-xs font-bold text-brand-black-dark bg-[#E8F1FD] border-2 border-brand-black-dark rounded-full px-2.5 py-1 transition-colors duration-300 group-hover:bg-brand-button group-hover:text-white">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2 className="font-bricolage text-2xl sm:text-3xl font-extrabold text-brand-black-dark transition-colors duration-300 group-hover:text-brand-secondary">
                    {client.name}
                  </h2>
                </div>

                <div className="rounded-2xl border-2 border-brand-black-dark bg-white shadow-[4px_4px_0px_0px_#060606] transition-all duration-300 ease-out group-hover:-translate-x-1 group-hover:-translate-y-1 group-hover:shadow-[10px_10px_0px_0px_#0A3774] group-active:translate-x-0.5 group-active:translate-y-0.5 group-active:shadow-[2px_2px_0px_0px_#060606]">
                  <div className="flex flex-col sm:flex-row">
                    {/* Cover art */}
                    <div className="w-full sm:w-[340px] shrink-0 border-b-2 sm:border-b-0 sm:border-r-2 border-brand-black-dark flex items-center justify-center p-6 sm:p-8">
                      <div className="relative w-full max-w-[260px] aspect-square">
                        <div className="absolute inset-0 rounded-xl overflow-hidden border-2 border-brand-black-dark">
                          <Image
                            src={client.cover}
                            alt={`${client.name} cover art`}
                            fill
                            sizes="(max-width: 640px) 80vw, 260px"
                            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Description and call to action */}
                    <div className="flex-1 p-6 sm:p-8 flex flex-col justify-center gap-4">
                      {(client.description ?? []).map((paragraph) => (
                        <p key={paragraph} className="font-poppins text-sm sm:text-base text-brand-black-light leading-relaxed">
                          {paragraph}
                        </p>
                      ))}

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-3 pt-2">
                        <span className="inline-flex items-center gap-2 bg-brand-button text-white font-jetbrains text-sm font-bold px-5 py-3 rounded-lg border-2 border-brand-black-dark shadow-[3px_3px_0px_0px_#060606] transition-all duration-150 group-hover:bg-brand-secondary group-active:translate-x-[3px] group-active:translate-y-[3px] group-active:shadow-none">
                          Listen &amp; explore
                          <span aria-hidden className="inline-block transition-transform duration-300 group-hover:translate-x-1.5">
                            →
                          </span>
                        </span>
                        {platforms.length > 0 && (
                          <span className="font-jetbrains text-xs text-brand-black-light/70">
                            on {platforms.join(" · ")}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
