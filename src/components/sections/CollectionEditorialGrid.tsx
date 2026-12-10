import Link from "next/link";

interface JourneyChapter {
  id: string;
  title: string;
  caption: string;
  image: string;
  alt: string;
  href: string;
}

const JOURNEY_CHAPTERS: JourneyChapter[] = [
  {
    id: "touch",
    title: "DISCOVER TOUCH",
    caption: "Fluid balance and inner clarity crafted in 18K white gold.",
    image: "/images/migi_collection.jpg",
    alt: "TOUCH Collection bespoke energy ring",
    href: "/collections/touch",
  },
  {
    id: "heart",
    title: "DISCOVER HEART",
    caption: "Infinite emotional resonance and sovereign presence.",
    image: "/images/masterpiece-heart.jpg",
    alt: "HEART Collection bespoke masterpiece",
    href: "/collections/heart",
  },
  {
    id: "bespoke",
    title: "DISCOVER BESPOKE",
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
      className="bg-[#F4F6F8] text-[#0A0A0A] py-24 md:py-32 px-6 border-t border-black/10"
    >
      <div className="max-w-7xl mx-auto">
        {/* Centered Editorial Header */}
        <div className="mb-14 md:mb-16 text-center max-w-2xl mx-auto">
          <p className="font-ui text-[11px] font-light uppercase tracking-[3px] text-[#5A626A] mb-3">
            EXPLORE FURTHER
          </p>
          <h2
            id="explore-heading"
            className="font-display-atelier text-[32px] md:text-[44px] font-light uppercase leading-[1.12] tracking-[2.5px] text-[#0A0A0A]"
          >
            CONTINUE YOUR JOURNEY
          </h2>
        </div>

        {/* 3-Column Edge-to-Edge Visual Gallery (0px Sharp Containers, No Heavy Card Boxes) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {JOURNEY_CHAPTERS.map((chapter) => (
            <Link
              key={chapter.id}
              href={chapter.href}
              className="group block rounded-none shadow-none focus:outline-none focus-visible:ring-1 focus-visible:ring-[#0A0A0A]"
            >
              {/* Raw Luminous Photography Frame */}
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-none bg-[#FFFFFF] mb-5">
                <img
                  src={chapter.image}
                  alt={chapter.alt}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>

              {/* Clean Uppercase Title + Concise 1-Line Subtitle */}
              <div>
                <h3 className="font-display-atelier text-[18px] md:text-[20px] font-light uppercase text-[#0A0A0A] tracking-[2.5px] mb-1.5">
                  {chapter.title}
                </h3>
                <p className="font-ui font-light text-[14px] text-[#5A626A] leading-relaxed">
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
