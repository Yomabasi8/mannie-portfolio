import Image from "next/image";
import SectionHeading from "./SectionHeading";

type Design = { src: string; alt: string; portrait?: boolean };

// Each row scrolls on its own; new designs are spread across both rows.
const row1: Design[] = [
  { src: "/images/1 orwm design 1.jpg", alt: "On Record with Mannie featuring DJ Whybee" },
  { src: "/images/blnk.png", alt: "The Blank Page podcast cover" },
  { src: "/images/4 episode out now!.png", alt: "New GOATs Only episode out now announcement", portrait: true },
  { src: "/images/t1ur.png", alt: "The Unity Rock Podcast episode 10 cover" },
  { src: "/images/uns.png", alt: "The Unserious Podcast 500 plays thank you graphic" },
  { src: "/images/6 Quote 2.png", alt: "GOATs Only quote card", portrait: true },
  { src: "/images/waq.png", alt: "Glory, co-host of The Blank Page" },
];

const row2: Design[] = [
  { src: "/images/2 Cover Art.png", alt: "GOATs Only episode 13 graphic" },
  { src: "/images/Dark Academia Social.jpeg", alt: "Dark Academia: The Podcast cover" },
  { src: "/images/5 orwm design 2.jpg", alt: "On Record with Mannie music review of The Chorus Leader by Timi Dakolo" },
  { src: "/images/Fortune.png", alt: "Fortune, co-host of The Blank Page" },
  { src: "/images/quote.png", alt: "The Unserious Podcast inspirational quote graphic" },
  { src: "/images/christmas.png", alt: "The Unserious Podcast Merry Christmas graphic" },
];

function Tile({ design }: { design: Design }) {
  return (
    <div
      className={`relative h-[200px] sm:h-[280px] rounded-2xl overflow-hidden shrink-0 transition-transform duration-300 hover:-translate-y-1.5 ${
        design.portrait ? "aspect-[4/5]" : "aspect-square"
      }`}
    >
      <Image src={design.src} alt={design.alt} fill sizes="280px" className="object-cover" />
    </div>
  );
}

function MarqueeRow({ items, reverse }: { items: Design[]; reverse?: boolean }) {
  return (
    <div className="overflow-hidden">
      <div
        className={`flex animate-scroll-x-triple transform-gpu hover:[animation-play-state:paused] ${reverse ? "[animation-direction:reverse]" : ""}`}
        style={{ width: "max-content", animationDuration: `${items.length * 5.5}s` }}
      >
        <div className="flex gap-6 mr-6">
          {items.map((design) => (
            <Tile key={design.src} design={design} />
          ))}
        </div>
        <div className="flex gap-6 mr-6">
          {items.map((design) => (
            <Tile key={`${design.src}-dup`} design={design} />
          ))}
        </div>
        <div className="flex gap-6 mr-6">
          {items.map((design) => (
            <Tile key={`${design.src}-dup2`} design={design} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function SocialMediaDesigns({ index }: { index: number }) {
  return (
    <section id="designs" className="scroll-mt-36 bg-white py-20 sm:py-28 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index={index}
          label="Design"
          title="Design Samples"
          description="Episode announcements, quote cards, guest promos and carousels that make your show instantly recognisable."
        />
      </div>

      <div className="w-screen space-y-6">
        <MarqueeRow items={row1} reverse />
        <MarqueeRow items={row2} />
      </div>
    </section>
  );
}
