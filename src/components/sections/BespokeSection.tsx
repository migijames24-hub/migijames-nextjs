import Link from "next/link";

export default function BespokeSection() {
  return (
    <section
      id="bespoke"
      aria-labelledby="bespoke-heading"
      className="relative min-h-[80vh] md:min-h-[90vh] w-full overflow-hidden bg-black text-white flex flex-col justify-end border-t border-black/15"
    >
      {/* Full-Bleed Atelier Craft Photography */}
      <img
        src="/images/story-craft2.jpg"
        alt="MIGI & JAMES — The Art of Bespoke Personal Energy Design"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Chiaroscuro Gradient Scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/30 pointer-events-none"
      />

      {/* Minimal Bottom-Third Editorial Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 pb-16 md:pb-24">
        <div className="max-w-2xl">
          <p className="font-ui text-[11px] font-light uppercase tracking-[2.5px] text-white/75 mb-4">
            PRIVATE COMMISSION
          </p>

          <h2
            id="bespoke-heading"
            className="font-display-atelier text-[36px] md:text-[54px] font-light uppercase leading-[1.1] tracking-[2.5px] text-white mb-4"
          >
            THE ART OF BESPOKE
          </h2>

          <p className="font-ui text-[15px] md:text-[17px] font-light text-white/85 leading-relaxed mb-8">
            From personal energy blueprint to GIA-certified masterpiece — crafted exclusively for you.
          </p>

          <Link
            href="/bespoke"
            className="inline-flex items-center justify-center px-9 py-3.5 rounded-[99px] bg-transparent border border-white text-white font-ui text-[12px] font-normal uppercase tracking-[2px] transition-colors duration-300 hover:bg-white hover:text-black focus:outline-none focus-visible:ring-1 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            EXPLORE FURTHER
          </Link>
        </div>
      </div>
    </section>
  );
}
