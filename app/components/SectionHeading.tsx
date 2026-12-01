export default function SectionHeading({
  index,
  label,
  title,
  description,
  dark = false,
}: {
  index: number;
  label: string;
  title: string;
  description?: string;
  dark?: boolean;
}) {
  const num = String(index).padStart(2, "0");

  return (
    <div
      className={`flex flex-col md:flex-row md:items-end md:justify-between gap-4 md:gap-10 pb-6 mb-10 sm:mb-14 border-b-2 ${
        dark ? "border-white/20" : "border-brand-black-dark"
      }`}
    >
      <div className="flex items-end gap-4 sm:gap-6">
        <span
          aria-hidden
          className={`font-bricolage font-extrabold text-6xl sm:text-8xl leading-[0.8] text-transparent select-none ${
            dark ? "[-webkit-text-stroke:2px_rgba(255,255,255,0.6)]" : "[-webkit-text-stroke:2px_#060606]"
          }`}
        >
          {num}
        </span>
        <div>
          <p className="font-jetbrains text-xs sm:text-sm tracking-widest uppercase text-brand-button mb-1.5">
            {label}
          </p>
          <h2
            className={`font-bricolage text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-none ${
              dark ? "text-white" : "text-brand-black-dark"
            }`}
          >
            {title}
          </h2>
        </div>
      </div>
      {description && (
        <p
          className={`font-poppins text-sm sm:text-base leading-relaxed md:max-w-sm md:text-right ${
            dark ? "text-white/75" : "text-brand-black-light"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
