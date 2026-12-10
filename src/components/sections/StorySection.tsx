import Link from "next/link";

export default function StorySection() {
  return (
    <section
      id="story"
      aria-labelledby="story-heading"
      className="bg-[#FFFFFF] text-[#0A0A0A] py-24 md:py-32 px-6 border-t border-black/15"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: 0px Architectural Photography */}
          <div className="lg:col-span-7 group">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-none border border-black/15 bg-[#F5F5F5] shadow-none">
              <img
                src="/images/story-craft1.jpg"
                alt="MIGI & JAMES — Personal Energy Designers Bespoke Craftsmanship"
                loading="lazy"
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              />
            </div>
          </div>

          {/* Right: Minimal Editorial Statement */}
          <div className="lg:col-span-5 space-y-6">
            <p className="font-ui-atelier text-[11px] text-[#666666] tracking-[2.5px]">
              THE ATELIER STORY
            </p>

            <h2
              id="story-heading"
              className="font-display-atelier text-display-lg text-[#0A0A0A] leading-[1.12]"
            >
              PERSONAL ENERGY DESIGNERS
            </h2>

            <p className="font-ui font-light text-[15px] text-[#666666] leading-relaxed">
              More than fine jewelry — seven years of bespoke gemstone architecture crafted for inner alignment and flow.
            </p>

            <div className="pt-2">
              <Link
                href="/philosophy"
                className="btn-cta rounded-[99px]"
              >
                EXPLORE FURTHER
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
