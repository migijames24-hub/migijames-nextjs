import Link from "next/link";

export default function StorySection() {
  return (
    <section
      id="story"
      aria-labelledby="story-heading"
      className="bg-[#FAF8F5] text-[#0A0A0A] py-24 md:py-32 px-6 border-t border-black/10"
    >
      <div className="max-w-7xl mx-auto">
        {/* Photo-Led 2-Image Visual Showcase (0px Sharp Containers) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-14 md:mb-16">
          <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-none bg-[#F4F6F8] shadow-none">
            <img
              src="/images/story-craft1.jpg"
              alt="MIGI & JAMES — Master Artisans Crafting Personal Energy Jewelry"
              loading="lazy"
              className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
            />
          </div>

          <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-none bg-[#F4F6F8] shadow-none">
            <img
              src="/images/story-craft3.jpg"
              alt="MIGI & JAMES — Gemstone Architecture and Precision Setting"
              loading="lazy"
              className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
            />
          </div>
        </div>

        {/* Minimal 2-Line Editorial Caption + Ghost Pill CTA */}
        <div className="max-w-2xl mx-auto text-center">
          <p className="font-ui text-[11px] font-light uppercase tracking-[3px] text-[#5A626A] mb-3">
            THE ATELIER STORY
          </p>

          <h2
            id="story-heading"
            className="font-display-atelier text-[32px] md:text-[44px] font-light uppercase leading-[1.12] tracking-[2.5px] text-[#0A0A0A] mb-4"
          >
            PERSONAL ENERGY DESIGNERS
          </h2>

          <p className="font-ui font-light text-[15px] md:text-[16px] text-[#5A626A] leading-relaxed mb-9">
            Seven years of bespoke gemstone architecture, pairing GIA-certified stones with your personal energy blueprint.
            <br className="hidden md:inline" /> Crafted by master artisans for quiet strength, inner alignment, and enduring flow.
          </p>

          <Link
            href="/philosophy"
            className="inline-flex items-center justify-center px-10 py-3.5 rounded-[99px] bg-transparent border border-[#0A0A0A] text-[#0A0A0A] font-ui text-[12px] font-normal uppercase tracking-[2px] transition-colors duration-300 hover:bg-[#0A0A0A] hover:text-white focus:outline-none focus-visible:ring-1 focus-visible:ring-[#0A0A0A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F5]"
          >
            READ THE STORY
          </Link>
        </div>
      </div>
    </section>
  );
}
