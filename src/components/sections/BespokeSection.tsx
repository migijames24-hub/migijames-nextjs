import Link from "next/link";

export default function BespokeSection() {
  return (
    <section
      id="bespoke"
      aria-labelledby="bespoke-heading"
      className="relative min-h-[85vh] w-full overflow-hidden bg-[#FAF8F5] text-[#0A0A0A] flex flex-col items-center justify-center text-center border-t border-black/10"
    >
      {/* Full-Bleed Atelier Craft Photography */}
      <img
        src="/images/story-craft2.jpg"
        alt="MIGI & JAMES — The Art of Bespoke Personal Energy Design"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Luminous Cool-Warm Pure-Energy Veil */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#F4F6F8]/70 via-[#FAF8F5]/45 to-[#FAF8F5]/80 pointer-events-none"
      />

      {/* Left-Side Subtle Vertical Chapter Dots */}
      <div
        aria-hidden="true"
        className="hidden md:flex flex-col items-center gap-3 absolute left-8 top-1/2 -translate-y-1/2 z-10"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#0A0A0A]/35" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#0A0A0A]/35" />
        <span className="h-3 w-3 rounded-full border border-[#0A0A0A] flex items-center justify-center">
          <span className="h-1 w-1 rounded-full bg-[#0A0A0A]" />
        </span>
      </div>

      {/* Centered Editorial Stack */}
      <div className="relative z-10 w-full max-w-3xl mx-auto px-6 md:px-12 py-20">
        <p className="font-ui text-[11px] font-light uppercase tracking-[3px] text-[#5A626A] mb-4">
          MIGI &amp; JAMES PRESENTS
        </p>

        <h2
          id="bespoke-heading"
          className="font-display-atelier text-[38px] md:text-[58px] font-light uppercase leading-[1.08] tracking-[3px] text-[#0A0A0A] mb-5"
        >
          THE ART OF BESPOKE
        </h2>

        <p className="font-ui text-[15px] md:text-[17px] font-light text-[#0A0A0A]/80 leading-relaxed max-w-xl mx-auto mb-9">
          From personal energy blueprint to GIA-certified masterpiece — crafted exclusively for you.
        </p>

        <Link
          href="/bespoke"
          className="inline-flex items-center justify-center px-10 py-3.5 rounded-[99px] bg-transparent border border-[#0A0A0A] text-[#0A0A0A] font-ui text-[12px] font-normal uppercase tracking-[2px] transition-colors duration-300 hover:bg-[#0A0A0A] hover:text-white focus:outline-none focus-visible:ring-1 focus-visible:ring-[#0A0A0A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F5]"
        >
          EXPLORE BESPOKE
        </Link>
      </div>
    </section>
  );
}
