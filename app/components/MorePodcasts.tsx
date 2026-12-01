import Image from "next/image";
import Link from "next/link";
import { podcasts } from "../data/podcasts";

export default function MorePodcasts({ currentSlug }: { currentSlug: string }) {
  const others = podcasts.filter((p) => p.slug !== currentSlug);

  return (
    <section className="bg-brand-bg py-16 sm:py-24">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-bricolage text-3xl sm:text-4xl font-extrabold text-brand-black-dark tracking-tight mb-8 sm:mb-10">
          More Podcasts
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4 sm:gap-5">
          {others.map((podcast) => (
            <Link key={podcast.slug} href={`/podcasts/${podcast.slug}`} className="group">
              <div className="relative aspect-square rounded-2xl overflow-hidden border-2 border-brand-black-dark transition-all duration-200 group-hover:-translate-y-1 group-hover:shadow-[4px_4px_0px_0px_#060606]">
                <Image
                  src={podcast.cover}
                  alt={`${podcast.name} cover art`}
                  fill
                  sizes="(max-width: 640px) 45vw, (max-width: 1024px) 22vw, 160px"
                  className="object-cover"
                />
              </div>
              <p className="font-jetbrains text-xs font-bold text-brand-black-dark mt-3 leading-snug group-hover:text-brand-secondary transition-colors">
                {podcast.name}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
