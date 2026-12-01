import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPodcast, podcasts } from "../../data/podcasts";
import PodcastHero from "../../components/PodcastHero";
import PodcastPlayer from "../../components/PodcastPlayer";
import MorePodcasts from "../../components/MorePodcasts";
import CTA from "../../components/CTA";

// Only the podcasts listed in data/podcasts.ts get a page; anything else 404s.
export const dynamicParams = false;

export function generateStaticParams() {
  return podcasts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/podcasts/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const podcast = getPodcast(slug);
  if (!podcast) return {};
  return {
    title: `${podcast.name} | Wave Productions`,
    description: podcast.description?.[0] ?? `${podcast.name}, a podcast produced by Wave Productions.`,
  };
}

export default async function PodcastPage({ params }: PageProps<"/podcasts/[slug]">) {
  const { slug } = await params;
  const podcast = getPodcast(slug);
  if (!podcast) notFound();

  return (
    <>
      <PodcastHero podcast={podcast} />
      {podcast.embed && <PodcastPlayer embed={podcast.embed} />}
      <MorePodcasts currentSlug={podcast.slug} />
      <CTA />
    </>
  );
}
