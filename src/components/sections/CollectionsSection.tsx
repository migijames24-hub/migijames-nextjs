'use client'
import { useState } from "react";
import { HERO_PRODUCT } from "@/lib/collections";

const LUXURY_COLLECTIONS = [
  {
    id: 'touch',
    name: 'TOUCH',
    nameTh: 'สัมผัสแห่งสมดุล',
    eyebrow: 'TOUCH COLLECTION',
    tagline: 'The First Touch That Changes Everything',
    description: 'จุดเริ่มต้นของการปรับจูนคลื่นความถี่ส่วนบุคคล ออกแบบมาเพื่อผู้หญิงยุคใหม่ที่พร้อมก้าวข้ามขีดจำกัดเดิม สู่สภาวะ Flow ความสงบนิ่ง และความมั่นใจที่เปล่งประกายจากภายใน',
    setting: 'Custom Sparkle Diamond · 18K White Gold Setting',
    price: 'เริ่มต้น ฿ 38,900',
    gemSvg: () => (
      <svg viewBox="0 0 100 100" className="w-24 h-24 text-ink transition-transform duration-700">
        <polygon points="50,12 65,30 50,90 35,30" fill="none" stroke="currentColor" strokeWidth="0.8" />
        <polygon points="50,12 57,30 50,90" fill="none" stroke="currentColor" strokeWidth="0.4" />
        <polygon points="50,12 43,30 50,90" fill="none" stroke="currentColor" strokeWidth="0.4" />
        <line x1="35" y1="30" x2="65" y2="30" stroke="currentColor" strokeWidth="0.6" />
        <line x1="50" y1="12" x2="50" y2="90" stroke="currentColor" strokeWidth="0.3" />
        <circle cx="50" cy="50" r="1.5" fill="currentColor" />
        <circle cx="42" cy="25" r="0.8" fill="currentColor" />
        <circle cx="58" cy="25" r="0.8" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: 'me',
    name: 'ME',
    nameTh: 'อัตลักษณ์เฉพาะตน',
    eyebrow: 'ME COLLECTION',
    tagline: 'The Truest Version of You',
    description: 'ชิ้นงานที่สะท้อนตัวตนและแก่นแท้ของคุณผ่านการออกแบบพลังงานเฉพาะบุคคล รังสรรค์อย่างประณีตเพื่อเชิดชูเอกลักษณ์และศักยภาพสูงสุดในแบบของคุณเพียงชิ้นเดียวในโลก',
    setting: 'Custom Identity Signature Gem · 18K Rose Gold Setting',
    price: 'เริ่มต้น ฿ 42,900',
    gemSvg: () => (
      <svg viewBox="0 0 100 100" className="w-24 h-24 text-ink transition-transform duration-700">
        <polygon points="50,15 78,35 50,85 22,35" fill="none" stroke="currentColor" strokeWidth="0.8" />
        <polygon points="50,15 64,35 50,85" fill="none" stroke="currentColor" strokeWidth="0.4" />
        <polygon points="50,15 36,35 50,85" fill="none" stroke="currentColor" strokeWidth="0.4" />
        <line x1="22" y1="35" x2="78" y2="35" stroke="currentColor" strokeWidth="0.6" />
        <rect x="35" y="35" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="0.25" strokeDasharray="3,3" />
      </svg>
    ),
  },
  {
    id: 'heart',
    name: 'HEART',
    nameTh: 'ศูนย์กลางแห่งพลัง',
    eyebrow: 'HEART COLLECTION',
    tagline: 'A Heart Full of Infinite Energy',
    description: 'หัวใจที่เปี่ยมด้วยความสมดุลทางอารมณ์ ความสง่างาม และพลังสร้างสรรค์อันไร้ขีดจำกัด ออกแบบผ่านการวิเคราะห์โครงสร้างพลังงานส่วนบุคคลเพื่อการเติบโตอย่างยั่งยืน',
    setting: 'Heart Infinity Signature Design · Platinum / 18K Gold',
    price: 'เริ่มต้น ฿ 38,900',
    gemSvg: () => (
      <svg viewBox="0 0 100 100" className="w-24 h-24 text-ink transition-transform duration-700">
        <path d="M50,25 C55,10 75,10 75,30 C75,55 50,85 50,85 C50,85 25,55 25,30 C25,10 45,10 50,25 Z" fill="none" stroke="currentColor" strokeWidth="0.8" />
        <line x1="50" y1="25" x2="50" y2="85" stroke="currentColor" strokeWidth="0.4" />
        <line x1="25" y1="30" x2="75" y2="30" stroke="currentColor" strokeWidth="0.4" />
        <line x1="50" y1="25" x2="33" y2="40" stroke="currentColor" strokeWidth="0.3" />
        <line x1="50" y1="25" x2="67" y2="40" stroke="currentColor" strokeWidth="0.3" />
      </svg>
    ),
  },
  {
    id: 'open-your-soul',
    name: 'OPEN YOUR SOUL',
    nameTh: 'เปิดรับศักยภาพ',
    eyebrow: 'OPEN YOUR SOUL COLLECTION',
    tagline: 'Open to Every Possibility',
    description: 'เมื่อสภาวะภายในเปิดกว้างและสอดประสานกับจังหวะชีวิตอย่างลงตัว ทุกโอกาสและความเป็นไปได้ใหม่ๆ ย่อมหลั่งไหลเข้ามาอย่างเป็นธรรมชาติและไร้แรงต้าน',
    setting: 'Soul Astral Waves Luxury Craftsmanship',
    price: 'เริ่มต้น ฿ 48,900',
    gemSvg: () => (
      <svg viewBox="0 0 100 100" className="w-24 h-24 text-ink transition-transform duration-700">
        <polygon points="50,15 80,32 80,68 50,85 20,68 20,32" fill="none" stroke="currentColor" strokeWidth="0.8" />
        <polygon points="50,26 70,38 70,62 50,74 30,62 30,38" fill="none" stroke="currentColor" strokeWidth="0.4" />
        <line x1="50" y1="15" x2="50" y2="85" stroke="currentColor" strokeWidth="0.3" />
      </svg>
    ),
  },
  {
    id: 'connect-your-wise',
    name: 'CONNECT YOUR WISE',
    nameTh: 'เชื่อมปัญญาญาณ',
    eyebrow: 'CONNECT YOUR WISE COLLECTION',
    tagline: 'Connect to Your Inner Wisdom',
    description: 'งานออกแบบพลังงานที่ช่วยเชื่อมโยงสมาธิ ความนิ่ง และปัญญาญาณจากภายใน สำหรับผู้นำหญิงที่ต้องการความชัดเจนในการตัดสินใจและวิสัยทัศน์ที่เฉียบคม',
    setting: 'Inner Wisdom Blue Sapphire Premium Craft',
    price: 'เริ่มต้น ฿ 45,900',
    gemSvg: () => (
      <svg viewBox="0 0 100 100" className="w-24 h-24 text-ink transition-transform duration-700">
        <polygon points="50,12 85,35 50,88 15,35" fill="none" stroke="currentColor" strokeWidth="0.8" />
        <polygon points="50,12 68,35 50,88" fill="none" stroke="currentColor" strokeWidth="0.4" />
        <polygon points="50,12 32,35 50,88" fill="none" stroke="currentColor" strokeWidth="0.4" />
        <line x1="15" y1="35" x2="85" y2="35" stroke="currentColor" strokeWidth="0.6" />
        <path d="M47,40 A8,8 0 0,0 53,56 A10,10 0 0,1 47,40 Z" fill="currentColor" opacity="0.25" />
      </svg>
    ),
  },
];

export default function CollectionsSection() {
  const [activeTab, setActiveTab] = useState("touch");
  const [animating, setAnimating] = useState(false);

  const current = LUXURY_COLLECTIONS.find((c) => c.id === activeTab) || LUXURY_COLLECTIONS[0];

  const handleTabChange = (tabId: string) => {
    if (tabId === activeTab || animating) return;
    setAnimating(true);
    setTimeout(() => {
      setActiveTab(tabId);
      setAnimating(false);
    }, 250);
  };

  return (
    <section id="collections" className="bg-canvas text-ink py-28 md:py-36 px-6 border-t border-hairline">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="font-ui-atelier text-[11px] text-ink-muted flex items-center justify-center gap-4 mb-5">
            <span className="w-10 h-px bg-hairline" />
            PERSONAL ENERGY COLLECTIONS
            <span className="w-10 h-px bg-hairline" />
          </div>
          <h2 className="font-display-atelier text-display-lg text-ink mb-6">
            5 ENERGY COLLECTIONS <span className="font-serif-italic lowercase tracking-normal text-ink-muted">for</span> INNER FLOW
          </h2>
          <p className="font-ui font-light text-[15px] text-ink-muted max-w-2xl mx-auto leading-relaxed">
            คัดสรรและออกแบบคลื่นความถี่ของอัญมณีแท้ให้สอดคล้องกับพลังงานเฉพาะบุคคล เพื่อเสริมสร้างความสมดุลภายใน ความชัดเจนทางความคิด และการใช้ชีวิตใน Flow ที่เป็นตัวคุณอย่างแท้จริง
          </p>
        </div>

        {/* ── ARCHITECTURAL ATELIER GALLERY ── */}
        <div className="bg-surface-1 border border-hairline rounded-none shadow-none overflow-hidden mb-24">
          {/* Tab Navigation */}
          <div className="border-b border-hairline bg-canvas">
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center justify-center gap-2 py-5 px-8">
              {LUXURY_COLLECTIONS.map((tab) => {
                const isActive = tab.id === activeTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleTabChange(tab.id)}
                    className={`px-6 py-3 font-ui-atelier text-[11px] rounded-none transition-colors duration-300 relative flex-shrink-0 cursor-pointer border
                      ${isActive
                        ? "text-ink border-ink bg-surface-1"
                        : "text-ink-muted border-transparent hover:text-ink hover:border-hairline"
                      }`}
                  >
                    {tab.name}
                  </button>
                );
              })}
            </div>

            {/* Mobile & Tablet Architectural Grid Navigation */}
            <div className="md:hidden grid grid-cols-5 gap-0 divide-x divide-hairline">
              {LUXURY_COLLECTIONS.map((tab) => {
                const isActive = tab.id === activeTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleTabChange(tab.id)}
                    className={`flex flex-col items-center justify-center py-4 px-1 rounded-none transition-colors duration-300 cursor-pointer focus:outline-none
                      ${isActive ? "bg-surface-1 text-ink border-b-2 border-b-ink" : "bg-canvas text-ink-muted hover:text-ink"}`}
                  >
                    <span className="font-ui-atelier text-[9px] tracking-[1.5px] text-center leading-tight">
                      {tab.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Collection Showcase Panel */}
          <div className={`grid lg:grid-cols-12 gap-0 items-stretch transition-opacity duration-300 ${animating ? "opacity-0" : "opacity-100"}`}>
            {/* Left Column: Architectural Wireframe Showcase (0px radius) */}
            <div className="lg:col-span-5 flex items-center justify-center p-12 sm:p-16 lg:p-20 relative overflow-hidden border-b lg:border-b-0 lg:border-r border-hairline min-h-[380px] bg-canvas">
              <div className="relative z-10 w-64 h-64 rounded-none flex items-center justify-center bg-surface-1 border border-hairline shadow-none">
                <div className="absolute inset-5 opacity-20 pointer-events-none">
                  <svg viewBox="0 0 100 100" className="w-full h-full text-ink">
                    <polygon points="50,5 95,38 80,95 20,95 5,38" fill="none" stroke="currentColor" strokeWidth="0.4" />
                    <line x1="50" y1="5" x2="50" y2="95" stroke="currentColor" strokeWidth="0.2" />
                    <rect x="12" y="12" width="76" height="76" fill="none" stroke="currentColor" strokeWidth="0.2" />
                  </svg>
                </div>
                <div className="relative z-10 transition-transform duration-500 hover:scale-105">
                  {current.gemSvg()}
                </div>
              </div>
            </div>

            {/* Right Column: Editorial Copy Spread */}
            <div className="lg:col-span-7 flex flex-col justify-center p-8 sm:p-12 lg:p-16 text-ink min-h-[460px] bg-surface-1">
              {/* Category Eyebrow */}
              <div className="mb-4">
                <span className="inline-block font-ui-atelier text-[10px] text-ink-muted px-3 py-1.5 rounded-none bg-canvas border border-hairline">
                  {current.eyebrow}
                </span>
              </div>

              {/* Display Title */}
              <h3 className="font-display-atelier text-3xl sm:text-4xl lg:text-5xl text-ink mb-2 leading-none">
                {current.name}
              </h3>

              {/* Thai Subhead */}
              <p className="font-ui-atelier text-xs text-ink-muted mb-6">
                {current.nameTh}
              </p>

              {/* Tagline */}
              <div className="font-serif-italic text-lg text-ink mb-4 tracking-wide">
                &ldquo;{current.tagline}&rdquo;
              </div>

              {/* Description */}
              <p className="font-ui font-light text-[15px] leading-relaxed text-ink-muted mb-8 max-w-xl">
                {current.description}
              </p>

              {/* Craft Setting details */}
              <div className="border-t border-hairline pt-6 mb-8">
                <div className="font-ui-atelier text-[10px] text-ink-muted mb-2">
                  Materials &amp; Craftsmanship
                </div>
                <div className="font-ui font-light text-[14px] text-ink">
                  {current.setting}
                </div>
              </div>

              {/* Investment Value */}
              <div className="mb-10">
                <div className="font-ui-atelier text-[10px] text-ink-muted mb-1">
                  Investment Value
                </div>
                <div className="font-display text-2xl font-light tracking-[2px] text-ink">
                  {current.price}
                </div>
              </div>

              {/* Ghost Pill CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 max-w-xl w-full">
                <a
                  href="#astro-match"
                  className="btn-cta flex-1 text-center"
                >
                  DISCOVER YOUR ENERGY
                </a>
                <a
                  href={`/collections/${current.id}`}
                  className="btn-cta flex-1 text-center"
                >
                  VIEW CREATION
                </a>
                <a
                  href="https://lin.ee/vvWYFY2"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-cta flex-1 text-center"
                >
                  PRIVATE INQUIRY
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* ── Featured Masterpiece (Architectural Double-page Spread) ── */}
        <div className="border border-hairline bg-surface-1 rounded-none shadow-none overflow-hidden">
          <div className="grid lg:grid-cols-12 gap-0 items-stretch">
            {/* Left Page: Editorial Portrait Image (0px radius) */}
            <div className="lg:col-span-5 relative min-h-[380px] lg:min-h-full overflow-hidden rounded-none border-b lg:border-b-0 lg:border-r border-hairline group bg-canvas">
              <img
                src="/images/masterpiece-heart.jpg"
                alt="Heart Infinity Masterpiece"
                className="w-full h-full object-cover object-center absolute inset-0 transition-transform duration-[2000ms] ease-out group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-canvas/70 via-transparent to-transparent pointer-events-none" />

              {/* Image signature tag */}
              <div className="absolute bottom-6 left-6 z-10">
                <span className="px-3 py-1.5 bg-canvas/90 border border-hairline font-ui-atelier text-[9px] text-ink rounded-none">
                  Heart Collection · Limited
                </span>
              </div>
            </div>

            {/* Right Page: Architectural Details Spread */}
            <div className="lg:col-span-7 flex flex-col justify-center p-8 sm:p-12 lg:p-16 bg-surface-1">
              <div className="mb-4">
                <span className="inline-block font-ui-atelier text-[10px] text-ink-muted bg-canvas border border-hairline px-3 py-1.5 rounded-none">
                  MASTERPIECE FEATURED
                </span>
              </div>

              <h3 className="font-display-atelier text-2xl sm:text-3xl lg:text-4xl text-ink mb-6 leading-tight">
                {HERO_PRODUCT.name}
              </h3>

              <p className="font-ui font-light text-[15px] text-ink-muted leading-relaxed mb-8">
                {HERO_PRODUCT.description} การคัดสรรแร่อัญมณีพิเศษเพื่อสอดประสานกับจังหวะพลังงานธรรมชาติ รังสรรค์ด้วยประณีตศิลป์ชั้นสูงเพื่อให้ตัวตนและสภาวะแวดล้อมของคุณเคลื่อนไหวไปในทิศทางเดียวกันอย่างสมบูรณ์แบบ
              </p>

              <div className="flex items-baseline gap-4 mb-8">
                <span className="text-3xl font-display font-light text-ink tracking-[2px]">
                  ฿{HERO_PRODUCT.price.toLocaleString()}
                </span>
              </div>

              <div className="border-t border-hairline pt-8 mb-10">
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-3.5 gap-x-6 text-[13px] font-ui font-light text-ink-muted leading-relaxed">
                  <li className="flex items-center gap-3">
                    <span className="w-3 h-px bg-hairline flex-shrink-0" />
                    ออกแบบเพื่อเสริมความสมดุลและพลังชีวิตอย่างยั่งยืน
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-3 h-px bg-hairline flex-shrink-0" />
                    สร้างสรรค์ตามแผนผังพลังงานเฉพาะบุคคล
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-3 h-px bg-hairline flex-shrink-0" />
                    คัดสรรอัญมณีแท้พร้อมใบรับรองมาตรฐานสากล
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-3 h-px bg-hairline flex-shrink-0" />
                    ลิมิเต็ดซีรีส์ รังสรรค์จำนวนจำกัดในแต่ละปี
                  </li>
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="#booking"
                  className="btn-cta flex-1 text-center"
                >
                  BOOK A PRIVATE CONSULTATION
                </a>
                <a
                  href="#astro-match"
                  className="btn-cta flex-1 text-center"
                >
                  DISCOVER YOUR ENERGY
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
