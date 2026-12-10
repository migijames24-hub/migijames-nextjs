import Link from "next/link";

export default function BrandPhilosophySection() {
  return (
    <section
      id="philosophy"
      aria-labelledby="philosophy-heading"
      className="relative min-h-[85vh] md:min-h-screen w-full overflow-hidden bg-[#FAF8F5] text-[#0A0A0A] flex flex-col justify-end border-t border-black/15"
    >
      {/* Full-Bleed Editorial Photography */}
      <img
        src="/images/hero-luxury1.jpg"
        alt="MIGI & JAMES — The Four Pillars of Personal Energy Design"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Luminous Warm Ivory Veil */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#FAF8F5]/95 via-[#FAF8F5]/65 to-[#FAF8F5]/30 pointer-events-none"
      />

      {/* Minimal Bottom-Third Editorial Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 pb-16 md:pb-24">
        <div className="max-w-2xl">
          <p className="font-ui text-[11px] font-light uppercase tracking-[2.5px] text-[#666666] mb-4">
            BRAND PHILOSOPHY
          </p>

          <h2
            id="philosophy-heading"
            className="font-display-atelier text-[36px] md:text-[56px] font-light uppercase leading-[1.1] tracking-[2.5px] text-[#0A0A0A] mb-4"
          >
            THE FOUR PILLARS
          </h2>

          <p className="font-ui text-[15px] md:text-[17px] font-light text-[#0A0A0A]/80 leading-relaxed mb-8">
            Discover, Unlock, Align, and Flow — true luxury is living in alignment with who you are.
          </p>

          <Link
            href="/philosophy"
            className="inline-flex items-center justify-center px-9 py-3.5 rounded-[99px] bg-transparent border border-[#0A0A0A] text-[#0A0A0A] font-ui text-[12px] font-normal uppercase tracking-[2px] transition-colors duration-300 hover:bg-[#0A0A0A] hover:text-white focus:outline-none focus-visible:ring-1 focus-visible:ring-[#0A0A0A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F5]"
          >
            DISCOVER NOW
          </Link>
        </div>
      </div>
    </section>
  );
}
