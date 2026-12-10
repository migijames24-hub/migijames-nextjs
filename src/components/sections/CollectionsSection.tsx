"use client";

import Link from "next/link";
import { useState } from "react";

interface CollectionItem {
  id: string;
  name: string;
  eyebrow: string;
  tagline: string;
  price: string;
  image: string;
  alt: string;
}

const LUXURY_COLLECTIONS: CollectionItem[] = [
  {
    id: "touch",
    name: "TOUCH",
    eyebrow: "01 · TOUCH COLLECTION",
    tagline: "Fluid balance and inner clarity crafted in 18K white gold.",
    price: "Starting from ฿ 38,900",
    image: "/images/migi_collection.jpg",
    alt: "TOUCH Collection bespoke energy ring",
  },
  {
    id: "me",
    name: "ME",
    eyebrow: "02 · ME COLLECTION",
    tagline: "An architectural signature calibrated to your truest identity.",
    price: "Starting from ฿ 42,900",
    image: "/images/migi_collection1.jpg",
    alt: "ME Collection bespoke energy ring",
  },
  {
    id: "heart",
    name: "HEART",
    eyebrow: "03 · HEART COLLECTION",
    tagline: "Infinite emotional resonance and sovereign presence.",
    price: "Starting from ฿ 38,900",
    image: "/images/masterpiece-heart.jpg",
    alt: "HEART Collection bespoke masterpiece",
  },
  {
    id: "open-your-soul",
    name: "OPEN YOUR SOUL",
    eyebrow: "04 · OPEN YOUR SOUL",
    tagline: "Quiet alignment that opens your path to effortless momentum.",
    price: "Starting from ฿ 48,900",
    image: "/images/migi_collection2.jpg",
    alt: "OPEN YOUR SOUL Collection bespoke ring",
  },
  {
    id: "connect-your-wise",
    name: "CONNECT YOUR WISE",
    eyebrow: "05 · CONNECT YOUR WISE",
    tagline: "Clarity, stillness, and decisive wisdom for modern leadership.",
    price: "Starting from ฿ 45,900",
    image: "/images/migi_collection3.jpg",
    alt: "CONNECT YOUR WISE Collection bespoke ring",
  },
];

export default function CollectionsSection() {
  const [activeTab, setActiveTab] = useState("touch");
  const current =
    LUXURY_COLLECTIONS.find((c) => c.id === activeTab) || LUXURY_COLLECTIONS[0];

  return (
    <section
      id="collections"
      aria-labelledby="collections-heading"
      className="bg-[#F4F6F8] text-[#0A0A0A] py-24 md:py-32 px-6 border-t border-black/10"
    >
      <div className="max-w-7xl mx-auto">
        {/* Minimal Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <div>
            <p className="font-ui-atelier text-[11px] text-[#5A626A] tracking-[2.5px] mb-3">
              THE ATELIER ARCHIVE
            </p>
            <h2
              id="collections-heading"
              className="font-display-atelier text-display-lg text-[#0A0A0A]"
            >
              FIVE ENERGY COLLECTIONS
            </h2>
          </div>
          <p className="font-ui font-light text-[15px] text-[#5A626A] max-w-md leading-relaxed">
            Five distinct frequencies of bespoke fine jewelry designed for inner flow.
          </p>
        </div>

        {/* 0px Architectural Gallery Panel */}
        <div className="bg-[#FAF8F5] border border-black/10 rounded-none shadow-none overflow-hidden">
          {/* Tab Bar */}
          <div className="border-b border-black/10 bg-[#FFFFFF]">
            <div className="flex overflow-x-auto no-scrollbar divide-x divide-black/10">
              {LUXURY_COLLECTIONS.map((tab) => {
                const isActive = tab.id === activeTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex-1 min-w-[140px] px-5 py-4 font-ui-atelier text-[11px] tracking-[2px] rounded-none transition-colors duration-300 cursor-pointer focus:outline-none ${
                      isActive
                        ? "bg-[#FAF8F5] text-[#0A0A0A] border-b-2 border-b-[#0A0A0A]"
                        : "bg-[#FFFFFF] text-[#5A626A] hover:bg-[#FAF8F5] hover:text-[#0A0A0A]"
                    }`}
                  >
                    {tab.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Visual-First Showcase */}
          <div className="grid lg:grid-cols-12 gap-0 items-stretch">
            {/* Left: Full-Bleed 0px Photography */}
            <div className="lg:col-span-7 relative aspect-[4/3] lg:aspect-auto lg:min-h-[520px] overflow-hidden rounded-none border-b lg:border-b-0 lg:border-r border-black/10 bg-[#FAF8F5] group">
              <img
                src={current.image}
                alt={current.alt}
                className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              />
            </div>

            {/* Right: Minimal Editorial Copy */}
            <div className="lg:col-span-5 flex flex-col justify-center p-8 sm:p-12 lg:p-14 bg-[#FAF8F5]">
              <p className="font-ui-atelier text-[10px] text-[#5A626A] tracking-[2px] mb-4">
                {current.eyebrow}
              </p>

              <h3 className="font-display-atelier text-3xl sm:text-4xl text-[#0A0A0A] mb-4 leading-tight">
                {current.name}
              </h3>

              <p className="font-ui font-light text-[15px] text-[#5A626A] leading-relaxed mb-8">
                {current.tagline}
              </p>

              <div className="border-t border-black/10 pt-6 mb-10">
                <p className="font-ui-atelier text-[10px] text-[#5A626A] tracking-[2px] mb-1">
                  BESPOKE COMMISSION
                </p>
                <p className="font-display text-2xl font-light tracking-[2px] text-[#0A0A0A]">
                  {current.price}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href={`/collections/${current.id}`}
                  className="btn-cta rounded-[99px] text-center"
                >
                  DISCOVER NOW
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
