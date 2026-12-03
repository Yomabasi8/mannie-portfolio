import Image from "next/image";
import Link from "next/link";
import SectionHeading from "./SectionHeading";
import { podcasts } from "../data/podcasts";

// Same covers as the homepage grid; podcasts marked onHomepage: false (e.g. Unity Rock) are left out.
const covers = podcasts.filter((p) => p.onHomepage !== false);

export default function CoverArtSamples({ index }: { index: number }) {
  return (
    <section id="cover-art" className="scroll-mt-36 bg-white py-20 sm:py-28">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index={index}
          label="Cover Art"
          title="Cover Art"
          description="Bold, on-brand artwork built to stand out on every platform and in every feed."
        />

        {/* Bento grid: first cover is featured large; a call-to-action tile fills the last slot. */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5">
          {covers.map((podcast, i) => {
            const featured = i === 0;
            return (
              <Link
                key={podcast.slug}
                href={`/podcasts/${podcast.slug}`}
                className={`group relative aspect-square rounded-2xl overflow-hidden border-2 border-brand-black-dark transition-all duration-300 hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_#0A3774] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-button ${
                  featured ? "col-span-2 row-span-2" : ""
                }`}
              >
                <Image
                  src={podcast.cover}
                  alt={`${podcast.name} cover art`}
                  fill
                  sizes={featured ? "(max-width: 768px) 92vw, 590px" : "(max-width: 768px) 45vw, 285px"}
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-brand-navy/90 text-white px-3 py-2.5 sm:px-4 sm:py-3 translate-y-full group-hover:translate-y-0 group-focus-visible:translate-y-0 transition-transform duration-300 ease-out">
                  <span className={`font-bricolage font-bold leading-tight line-clamp-1 ${featured ? "text-sm sm:text-lg" : "text-xs sm:text-sm"}`}>
                    {podcast.name}
                  </span>
                  <span className="font-jetbrains text-xs shrink-0" aria-hidden>
                    →
                  </span>
                </span>
              </Link>
            );
          })}

          <Link
            href="/#contact"
            className="group relative aspect-square rounded-2xl border-2 border-dashed border-brand-black-dark bg-brand-bg flex flex-col items-center justify-center text-center p-4 transition-all duration-300 hover:bg-brand-button hover:text-white hover:border-solid hover:shadow-[6px_6px_0px_0px_#0A3774] hover:-translate-y-1"
          >
            <span className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border-2 border-current flex items-center justify-center font-bricolage text-2xl sm:text-3xl font-bold mb-3 transition-transform duration-300 group-hover:rotate-90">
              +
            </span>
            <span className="font-bricolage font-extrabold text-sm sm:text-lg leading-tight">Your show could be next</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
