import Link from "next/link";

interface JourneyChapter {
  id: string;
  eyebrow: string;
  title: string;
  caption: string;
  image: string;
  alt: string;
  href: string;
}

const JOURNEY_CHAPTERS: JourneyChapter[] = [
  {
    id: "touch",
    eyebrow: "01 · TOUCH",
    title: "TOUCH COLLECTION",
    caption: "Fluid balance and inner clarity crafted in 18K white gold.",
    image: "/images/migi_collection.jpg",
    alt: "TOUCH Collection bespoke energy ring",
    href: "/collections/touch",
  },
  {
    id: "heart",
    eyebrow: "02 · HEART",
    title: "HEART COLLECTION",
    caption: "Infinite emotional resonance and sovereign presence.",
    image: "/images/masterpiece-heart.jpg",
    alt: "HEART Collection bespoke masterpiece",
    href: "/collections/heart",
  },
  {
    id: "bespoke",
    eyebrow: "03 · ATELIER",
    title: "BESPOKE COMMISSION",
    caption: "One-of-one personal energy design tailored to your blueprint.",
    image: "/images/migi_collection1.jpg",
    alt: "Bespoke personal energy jewelry commission",
    href: "/bespoke",
  },
];

export default function CollectionEditorialGrid() {
  return (
    <section
      id="explore"
      aria-labelledby="explore-heading"
      className="bg-[#FFFFFF] text-[#0A0A0A] py-24 md:py-32 px-6 border-t border-black/15"
    >
      <div className="max-w-7xl mx-auto">
        {/* Minimal Editorial Header */}
        <div className="mb-14 md:mb-16 max-w-2xl">
          <p className="font-ui-atelier text-[11px] text-[#666666] tracking-[2.5px] mb-3">
            CONTINUE YOUR JOURNEY
          </p>
          <h2
            id="explore-heading"
            className="font-display-atelier text-display-lg text-[#0A0A0A] mb-4"
          >
            EXPLORE FURTHER
          </h2>
          <p className="font-ui font-light text-[15px] text-[#666666] leading-relaxed">
            Three distinct expressions of personal energy architecture and sovereign craft.
          </p>
        </div>

        {/* 3-Column Visual Gallery (0px Sharp Containers) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {JOURNEY_CHAPTERS.map((chapter) => (
            <Link
              key={chapter.id}
              href={chapter.href}
              className="group block bg-[#FAF8F5] border border-black/15 rounded-none shadow-none transition-colors duration-300 hover:border-black/50 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#0A0A0A]"
            >
              {/* Clean Photography Frame */}
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-none bg-[#F5F5F5] border-b border-black/15">
                <img
                  src={chapter.image}
                  alt={chapter.alt}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />
              </div>

              {/* Short Title + 1-Line Caption */}
              <div className="p-6">
                <p className="font-ui-atelier text-[10px] text-[#666666] tracking-[2px] mb-2">
                  {chapter.eyebrow}
                </p>
                <h3 className="font-display-atelier text-xl text-[#0A0A0A] tracking-[2.5px] mb-2">
                  {chapter.title}
                </h3>
                <p className="font-ui font-light text-[13px] text-[#666666] leading-relaxed">
                  {chapter.caption}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
