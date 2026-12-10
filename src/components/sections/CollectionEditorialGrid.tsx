"use client";

import { useEffect, useRef, useState } from "react";

interface SignatureRing {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  pricing: string;
  finishedImage: string;
  sketchImage: string;
  alt: string;
}

const SIGNATURE_RINGS: SignatureRing[] = [
  {
    id: "white-gold-bypass",
    index: "01",
    title: "White Gold Bypass Ring",
    subtitle: "Fluid Balance & Clarity",
    pricing: "Bespoke Commission · Starting from ฿38,900",
    finishedImage: "/images/migi_collection.jpg",
    sketchImage: "/images/story-craft1.jpg",
    alt: "White Gold Bypass Ring finished piece and atelier sketch",
  },
  {
    id: "18k-gold-wave",
    index: "02",
    title: "18K Gold Wave Ring",
    subtitle: "Rhythmic Momentum & Flow",
    pricing: "Bespoke Commission · Starting from ฿38,900",
    finishedImage: "/images/migi_collection1.jpg",
    sketchImage: "/images/story-craft2.jpg",
    alt: "18K Gold Wave Ring finished piece and atelier sketch",
  },
  {
    id: "brushed-gold-constellation",
    index: "03",
    title: "Brushed Gold Constellation Ring",
    subtitle: "Inner Alignment & Presence",
    pricing: "By Private Consultation",
    finishedImage: "/images/migi_collection2.jpg",
    sketchImage: "/images/story-craft3.jpg",
    alt: "Brushed Gold Constellation Ring finished piece and atelier sketch",
  },
  {
    id: "twisted-organic-gold",
    index: "04",
    title: "Twisted Organic Gold Ring",
    subtitle: "Grounded Sovereign Energy",
    pricing: "By Private Consultation",
    finishedImage: "/images/migi_collection3.jpg",
    sketchImage: "/images/story-craft4.jpg",
    alt: "Twisted Organic Gold Ring finished piece and atelier sketch",
  },
];

function EditorialRingCard({ ring }: { ring: SignatureRing }) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.55 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <article
      ref={cardRef}
      className="group bg-[#F5F5F5] border border-black/15 rounded-none shadow-none p-[24px] flex flex-col justify-between transition-colors duration-300 hover:border-[#0A0A0A]/50"
    >
      {/* 80% Visual Frame: Sketch to Reality Cross-Fade */}
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-none bg-white border border-black/15 mb-5">
        {/* Finished Piece */}
        <img
          src={ring.finishedImage}
          alt={ring.alt}
          className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
        />

        {/* Hand-Drawn Atelier Sketch (desktop hover + mobile IntersectionObserver scroll reveal) */}
        <img
          src={ring.sketchImage}
          alt={`${ring.title} atelier sketch`}
          className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ease-out
            ${inView ? "opacity-85 md:opacity-0" : "opacity-0"}
            md:group-hover:opacity-90`}
        />

        {/* Subtle Architectural Index Tag */}
        <div className="absolute top-3 left-3 z-10 pointer-events-none">
          <span className="inline-block bg-white/90 border border-black/15 rounded-none px-2.5 py-1 font-ui-atelier text-[9px] text-[#0A0A0A]">
            {ring.index} · SKETCH TO REALITY
          </span>
        </div>
      </div>

      {/* 20% Editorial Metadata */}
      <div className="pt-1">
        <p className="font-ui-atelier text-[10px] text-[#666666] mb-1.5">
          {ring.subtitle}
        </p>
        <h3 className="font-display-atelier text-xl text-[#0A0A0A] leading-snug mb-2">
          {ring.title}
        </h3>
        <p className="font-ui font-light text-[12px] text-[#666666] tracking-wide">
          {ring.pricing}
        </p>
      </div>
    </article>
  );
}

export default function CollectionEditorialGrid() {
  return (
    <section
      id="collections"
      className="bg-white text-[#0A0A0A] py-[64px] md:py-[80px] px-6 border-t border-black/15"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <div>
            <p className="font-ui-atelier text-[11px] text-[#666666] mb-4">
              SIGNATURE CREATIONS
            </p>
            <h2 className="font-display-atelier text-display-lg text-[#0A0A0A]">
              THE ATELIER ARCHIVE
            </h2>
          </div>
          <p className="font-thai font-light text-[14px] md:text-[15px] text-[#666666] max-w-md leading-relaxed">
            ทุกชิ้นงานเริ่มต้นจากภาพร่างด้วยมือ ก่อนแปรเปลี่ยนเป็นเครื่องประดับพลังงานเฉพาะบุคคลที่สะท้อนตัวตนและจังหวะชีวิตของคุณ
          </p>
        </div>

        {/* 3-Column Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SIGNATURE_RINGS.map((ring) => (
            <EditorialRingCard key={ring.id} ring={ring} />
          ))}
        </div>

        {/* Ghost Pill CTA */}
        <div className="mt-14 flex justify-center">
          <a
            href="#booking"
            className="inline-flex items-center justify-center px-9 py-3.5 rounded-[99px] bg-transparent border border-[#0A0A0A] text-[#0A0A0A] font-ui text-[12px] font-normal uppercase tracking-[2px] transition-colors duration-300 hover:bg-[#0A0A0A] hover:text-white focus:outline-none focus-visible:ring-1 focus-visible:ring-[#0A0A0A] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
          >
            REQUEST PRIVATE VIEWING
          </a>
        </div>
      </div>
    </section>
  );
}
