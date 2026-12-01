import Image from "next/image";

function Highlight({ children }: { children: React.ReactNode }) {
  return <span className="text-brand-button">{children}</span>;
}

function PhotoCard({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <div className={`group relative w-full max-w-[300px] sm:max-w-[440px] aspect-[4/5] ${className}`}>
      <div className="absolute -top-3 -left-3 sm:-top-6 sm:-left-6 w-[92%] h-[92%] -rotate-3 transition-transform duration-500 ease-out group-hover:-translate-x-2 group-hover:-translate-y-2 group-hover:-rotate-6">
        <Image src="/images/blueeeeeey.png" alt="" fill className="object-cover" />
      </div>
      <div className="absolute bottom-0 right-0 w-[84%] h-[90%] rotate-2 rounded-2xl overflow-hidden">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="440px"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
      </div>
    </div>
  );
}

const stats = [
  { value: "6+", label: "Years of Experience" },
  { value: "55+", label: "Unique Clients" },
  { value: "400+", label: "Episodes" },
];

export default function AboutContent() {
  return (
    <section className="bg-brand-bg px-8 sm:px-6 lg:px-8 py-16 sm:py-24">
      <div className="max-w-[1100px] mx-auto">
        <h2 className="font-bricolage text-[clamp(2.75rem,6.5vw,5.5rem)] font-extrabold text-brand-black-dark text-center leading-tight">
          Meet Emmanuel Okonko
        </h2>
        <p className="font-poppins text-base sm:text-lg lg:text-xl text-brand-black-dark text-center max-w-3xl mx-auto mt-4 leading-relaxed">
          <span className="font-bold uppercase">Producer | Audio &amp; Video Editor | Podcast Manager | Podcaster</span>
        </p>

        <Image
          src="/images/arrow1.png"
          alt=""
          width={294}
          height={266}
          className="w-20 sm:w-24 h-auto mx-auto mt-6"
        />

        {/* Row 1: photo left, text right */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mt-8 sm:mt-12">
          <PhotoCard src="/images/mannieeeeeekkkkkk.png" alt="Emmanuel wearing headphones" className="mx-auto lg:mx-0" />

          <div>
            <div className="relative inline-flex items-center">
              <h3 className="font-bricolage text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-black-dark">
                Your Expert Producer
              </h3>
              <span className="absolute -right-6 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-brand-button/20 -z-10" />
            </div>
            <p className="font-poppins text-base sm:text-lg text-brand-black-light leading-relaxed mt-5">
              I started as a podcaster, recording episodes on my phone because I loved telling stories through sound,
              and I never had to show my face to do it. That love of audio storytelling grew into a passion for
              production, and it&apos;s what I bring to every show I work on today.
            </p>
            <p className="font-poppins text-base sm:text-lg text-brand-black-light leading-relaxed mt-5">
              My work has grown with the medium. People don&apos;t just listen to podcasts anymore. They watch them on
              YouTube, and they clip and share them as reels across social media. So I grew too; I went from cleaning up
              audio to editing video episodes, cutting short-form clips and designing the visuals that help a show get
              noticed.
            </p>
          </div>
        </div>

        {/* Row 2: text left, photo right */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mt-16 sm:mt-20">
          <div className="lg:order-1">
            <div className="relative inline-block">
              <span className="absolute -left-4 -top-4 w-9 h-9 rounded-full bg-brand-button/20 -z-10" />
              <h3 className="font-bricolage text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-black-dark">
                Your Podcast Manager
              </h3>
            </div>
            <p className="font-poppins text-base sm:text-lg text-brand-black-light leading-relaxed mt-5">
              Today Emmanuel works as a freelance podcast <Highlight>producer</Highlight> and{" "}
              <Highlight>manager</Highlight>, helping podcasters handle every stage of their show: planning, editing,
              publishing and promotion.
            </p>

            <dl className="grid grid-cols-3 gap-3 sm:gap-4 mt-6">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border-2 border-brand-black-dark bg-white px-3 py-3 sm:px-4 sm:py-4 shadow-[3px_3px_0px_0px_#060606]"
                >
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <span className="block font-bricolage text-2xl sm:text-3xl font-extrabold text-brand-button leading-none">
                      {stat.value}
                    </span>
                    <span className="block font-jetbrains text-[10px] sm:text-xs text-brand-black-light mt-1.5 leading-snug">
                      {stat.label}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>

            <p className="font-poppins text-base sm:text-lg text-brand-black-light leading-relaxed mt-6">
              He&apos;s still a podcaster himself, so he knows what it feels like on both sides of the microphone, as a
              host and as a guest. He hosts <Highlight>The Unserious Podcast</Highlight> and{" "}
              <Highlight>On Record with Mannie</Highlight>. Every editing decision, upload, and social post is made with
              that experience in mind.
            </p>

            <div className="flex items-center gap-4 mt-6">
              {/* LinkedIn */}
              <a
                href="https://linkedin.com/in/emmanuel-okonko-7091aa359"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 flex items-center justify-center rounded-lg border-2 border-brand-black-dark bg-white shadow-[2px_2px_0px_0px_#060606] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_0px_#060606] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all duration-150"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>

              {/* Instagram */}
              <a
                href="https://www.instagram.com/mannie.so/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 flex items-center justify-center rounded-lg border-2 border-brand-black-dark bg-white shadow-[2px_2px_0px_0px_#060606] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_0px_#060606] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all duration-150"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
                </svg>
              </a>

              {/* Email */}
              <a
                href="mailto:emmanuelokonkojr@gmail.com"
                aria-label="Email"
                className="w-10 h-10 flex items-center justify-center rounded-lg border-2 border-brand-black-dark bg-white shadow-[2px_2px_0px_0px_#060606] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_0px_#060606] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all duration-150"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="16" x="2" y="4" rx="2"/>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                </svg>
              </a>
            </div>
          </div>

          <PhotoCard
            src="/images/mannnniekk.png"
            alt="Emmanuel wearing glasses and a white shirt"
            className="mx-auto lg:mx-0 lg:order-2"
          />
        </div>
      </div>
    </section>
  );
}
