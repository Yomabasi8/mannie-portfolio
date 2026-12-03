import Image from "next/image";
import Link from "next/link";
import { podcasts } from "../data/podcasts";

export default function Clients() {
  return (
    <section id="clients" className="bg-white py-20 sm:py-28">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14 sm:mb-16">
          <p className="font-jetbrains text-sm tracking-widest text-brand-black-light/70 uppercase mb-3">
            Clients
          </p>
          <div className="relative inline-block mb-6">
            <div className="absolute -left-6 sm:-left-8 -top-3 sm:-top-4 w-16 h-16 sm:w-20 sm:h-20 -z-10">
              <Image src="/images/Ellipse 1.png" alt="" fill sizes="80px" className="object-contain" />
            </div>
            <h2 className="font-bricolage text-3xl sm:text-4xl font-extrabold text-brand-black-dark tracking-tight">
              Podcasters Who Trust Us
            </h2>
          </div>
          <p className="font-poppins text-base sm:text-lg text-brand-black-light max-w-2xl mx-auto leading-relaxed">
            Wave productions is the easiest way to get your podcast online and distributed to your listeners
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
          {podcasts.filter((p) => p.onHomepage !== false).map((podcast) => (
            <Link
              key={podcast.slug}
              href={`/podcasts/${podcast.slug}`}
              aria-label={`View ${podcast.name}`}
              className="group relative aspect-square rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_#0A3774] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-button"
            >
              <Image
                src={podcast.cover}
                alt={`${podcast.name} cover art`}
                fill
                sizes="(max-width: 640px) 45vw, 260px"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-brand-navy/90 text-white px-3 py-2.5 sm:px-4 sm:py-3 translate-y-full group-hover:translate-y-0 group-focus-visible:translate-y-0 transition-transform duration-300 ease-out">
                <span className="font-bricolage font-bold text-xs sm:text-sm leading-tight line-clamp-1">{podcast.name}</span>
                <span className="font-jetbrains text-xs shrink-0" aria-hidden>→</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
