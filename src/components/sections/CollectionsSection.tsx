'use client'
import { useState, useEffect } from "react";
import { HERO_PRODUCT } from "@/lib/collections";

const LUXURY_COLLECTIONS = [
  {
    id: 'eclipse',
    name: 'ECLIPSE',
    nameTh: 'คอลเลคชั่นเพชรดำ',
    eyebrow: 'BLACK DIAMOND COLLECTION',
    tagline: 'ความมืดที่มีพลัง',
    description: 'เพชรดำหายากจากแหล่งลึกที่สุดของโลก ออกแบบสำหรับผู้ที่มีพลังงานเงียบขรึมแต่ทรงพลังลึกซึ้ง เหมาะสำหรับผู้ที่ต้องการความมั่นคง จิตใจที่สงบนิ่ง และการปกป้องพลังงานในระดับสูง เสริมราศีมังกร พิจิก และกุมภ์',
    setting: 'Black Diamond · 18K White Gold · Platinum Setting',
    price: 'เริ่มต้น ฿ 285,000',
    accentColor: '#a78bfa', // violet-400
    glowColor: 'rgba(167, 139, 250, 0.4)',
    bgGradient: 'from-violet-950/20 via-stone-900/10 to-stone-950',
    gemSvg: (color: string) => (
      <svg viewBox="0 0 100 100" className="w-24 h-24 transition-all duration-700 animate-glow" style={{ color }}>
        <polygon points="50,15 75,35 50,85 25,35" fill="rgba(167, 139, 250, 0.12)" stroke="currentColor" strokeWidth="0.8" />
        <polygon points="50,15 62,35 50,85" fill="none" stroke="currentColor" strokeWidth="0.4" />
        <polygon points="50,15 38,35 50,85" fill="none" stroke="currentColor" strokeWidth="0.4" />
        <line x1="25" y1="35" x2="75" y2="35" stroke="currentColor" strokeWidth="0.6" />
        <line x1="50" y1="15" x2="50" y2="85" stroke="currentColor" strokeWidth="0.3" />
        <polygon points="50,15 62,35 75,35" fill="rgba(167, 139, 250, 0.2)" />
        <polygon points="50,15 38,35 25,35" fill="rgba(167, 139, 250, 0.2)" />
      </svg>
    )
  },
  {
    id: 'aurora',
    name: 'AURORA',
    nameTh: 'คอลเลคชั่นโอปอลแสงเหนือ',
    eyebrow: 'OPAL & RAINBOW COLLECTION',
    tagline: 'มนตราแห่งแสงเหนือ',
    description: 'โอปอลแท้ระดับพรีเมียม เหลื่อมพรายเรืองแสงธรรมชาติสีพาสเทลสะกดสายตา ช่วยปรับระเบียบจิตใจและอารมณ์ คืนความเบิกบานชีวา ขยายพลังงานจินตนาการ และดึงดูดโชคลาภโอกาสใหม่ๆ เข้ามาอย่างไม่ขาดสาย',
    setting: 'Ethiopian Noble Opal · 18K Yellow Gold · Vintage Setting',
    price: 'เริ่มต้น ฿ 185,000',
    accentColor: '#2dd4bf', // teal-400
    glowColor: 'rgba(45, 212, 191, 0.4)',
    bgGradient: 'from-teal-950/20 via-stone-900/10 to-stone-950',
    gemSvg: (color: string) => (
      <svg viewBox="0 0 100 100" className="w-24 h-24 transition-all duration-700 animate-glow" style={{ color }}>
        <polygon points="50,10 80,35 50,90 20,35" fill="rgba(45, 212, 191, 0.12)" stroke="currentColor" strokeWidth="0.8" />
        <polygon points="50,10 65,35 50,90" fill="none" stroke="currentColor" strokeWidth="0.4" />
        <polygon points="50,10 35,35 50,90" fill="none" stroke="currentColor" strokeWidth="0.4" />
        <line x1="20" y1="35" x2="80" y2="35" stroke="currentColor" strokeWidth="0.6" />
        <polygon points="50,10 65,35 80,35" fill="rgba(45, 212, 191, 0.2)" />
        <polygon points="50,10 35,35 20,35" fill="rgba(45, 212, 191, 0.2)" />
      </svg>
    )
  },
  {
    id: 'soleil',
    name: 'SOLEIL',
    nameTh: 'คอลเลคชั่นเพชรสีเหลือง',
    eyebrow: 'YELLOW DIAMOND COLLECTION',
    tagline: 'แสงอาทิตย์อันทรงพลัง',
    description: 'เพชรสีเหลืองแฟนซีเจิดจรัส เปี่ยมด้วยแรงสั่นสะเทือนความอบอุ่น มั่งคั่ง ปลุกไฟพลังชีวิต ความมั่นใจ ความคิดสร้างสรรค์ และสัญชาตญาณความสำเร็จอันทรงเกียรติเฉกเช่นดวงตะวัน',
    setting: 'Fancy Intense Yellow Diamond · 18K Gold Setting',
    price: 'เริ่มต้น ฿ 225,000',
    accentColor: '#fbbf24', // amber-400
    glowColor: 'rgba(251, 191, 36, 0.4)',
    bgGradient: 'from-amber-950/20 via-stone-900/10 to-stone-950',
    gemSvg: (color: string) => (
      <svg viewBox="0 0 100 100" className="w-24 h-24 transition-all duration-700 animate-glow" style={{ color }}>
        <polygon points="50,20 80,38 70,75 30,75 20,38" fill="rgba(251, 191, 36, 0.12)" stroke="currentColor" strokeWidth="0.8" />
        <polygon points="50,20 70,38 50,75" fill="none" stroke="currentColor" strokeWidth="0.4" />
        <polygon points="50,20 30,38 50,75" fill="none" stroke="currentColor" strokeWidth="0.4" />
        <line x1="20" y1="38" x2="80" y2="38" stroke="currentColor" strokeWidth="0.6" />
        <polygon points="50,20 70,38 80,38" fill="rgba(251, 191, 36, 0.2)" />
        <polygon points="50,20 30,38 20,38" fill="rgba(251, 191, 36, 0.2)" />
      </svg>
    )
  },
  {
    id: 'vert',
    name: 'VERT',
    nameTh: 'คอลเลคชั่นมรกตเลอค่า',
    eyebrow: 'EMERALD COLLECTION',
    tagline: 'ความอุดมสมบูรณ์ที่สงบนิ่ง',
    description: 'มรกตแท้สีเขียวลึกบริสุทธิ์ ตัวแทนแห่งการเยียวยาจิตวิญญาณ ปรับสมดุลธาตุ และเป็นแรงดึงดูดพลังงานความเจริญรุ่งเรือง ความอุดมสมบูรณ์ในชีวิตอย่างมั่นคง แข็งแกร่ง ยืนยง',
    setting: 'Natural Colombian Emerald · Platinum & 18K Yellow Gold',
    price: 'เริ่มต้น ฿ 195,000',
    accentColor: '#34d399', // emerald-400
    glowColor: 'rgba(52, 211, 153, 0.4)',
    bgGradient: 'from-emerald-950/20 via-stone-900/10 to-stone-950',
    gemSvg: (color: string) => (
      <svg viewBox="0 0 100 100" className="w-24 h-24 transition-all duration-700 animate-glow" style={{ color }}>
        <polygon points="50,15 80,30 80,70 50,85 20,70 20,30" fill="rgba(52, 211, 153, 0.12)" stroke="currentColor" strokeWidth="0.8" />
        <line x1="20" y1="30" x2="80" y2="30" stroke="currentColor" strokeWidth="0.5" />
        <line x1="20" y1="70" x2="80" y2="70" stroke="currentColor" strokeWidth="0.5" />
        <line x1="50" y1="15" x2="50" y2="85" stroke="currentColor" strokeWidth="0.4" />
        <polygon points="50,15 80,30 50,85" fill="none" stroke="currentColor" strokeWidth="0.4" />
        <polygon points="50,15 20,30 50,85" fill="none" stroke="currentColor" strokeWidth="0.4" />
      </svg>
    )
  },
  {
    id: 'celeste',
    name: 'CELESTE',
    nameTh: 'คอลเลคชั่นไพลินแห่งจักรวาล',
    eyebrow: 'BLUE SAPPHIRE COLLECTION',
    tagline: 'ปัญญาแห่งดวงดาวและจักรวาล',
    description: 'ไพลินสีน้ำเงินรอยัลบลูเจิดจรัส ช่วยยกระดับความถี่คลื่นสมองและการรับรู้ เชื่อมปัญญาญาณภายใน นำพาความสุขสงบ ความแจ่มชัดในทิศทางชีวิต และเชื่อมต่อพลังจักรวาลอย่างไร้รอยต่อ',
    setting: 'Royal Blue Sapphire · 18K White Gold · Diamond Setting',
    price: 'เริ่มต้น ฿ 225,000',
    accentColor: '#60a5fa', // blue-400
    glowColor: 'rgba(96, 165, 250, 0.4)',
    bgGradient: 'from-blue-950/20 via-stone-900/10 to-stone-950',
    gemSvg: (color: string) => (
      <svg viewBox="0 0 100 100" className="w-24 h-24 transition-all duration-700 animate-glow" style={{ color }}>
        <polygon points="50,12 85,35 50,88 15,35" fill="rgba(96, 165, 250, 0.12)" stroke="currentColor" strokeWidth="0.8" />
        <polygon points="50,12 68,35 50,88" fill="none" stroke="currentColor" strokeWidth="0.4" />
        <polygon points="50,12 32,35 50,88" fill="none" stroke="currentColor" strokeWidth="0.4" />
        <line x1="15" y1="35" x2="85" y2="35" stroke="currentColor" strokeWidth="0.6" />
        <polygon points="50,12 68,35 85,35" fill="rgba(96, 165, 250, 0.2)" />
        <polygon points="50,12 32,35 15,35" fill="rgba(96, 165, 250, 0.2)" />
      </svg>
    )
  }
];

const LOCAL_PARTICLES = Array.from({ length: 16 }, (_, i) => ({
  left: `${10 + (i * 13) % 80}%`,
  delay: `${i * 0.4}s`,
  duration: `${8 + (i % 4) * 3}s`,
  size: i % 3 === 0 ? 'w-1.5 h-1.5' : 'w-1 h-1',
}));

export default function CollectionsSection() {
  const [activeTab, setActiveTab] = useState("eclipse");
  const [animating, setAnimating] = useState(false);

  const current = LUXURY_COLLECTIONS.find((c) => c.id === activeTab) || LUXURY_COLLECTIONS[0];

  const handleTabChange = (tabId: string) => {
    if (tabId === activeTab || animating) return;
    setAnimating(true);
    setTimeout(() => {
      setActiveTab(tabId);
      setAnimating(false);
    }, 300);
  };

  return (
    <section id="collections" className="bg-white py-28 md:py-36 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="text-[10px] font-bold tracking-[0.3em] uppercase text-champagne-600 flex items-center justify-center gap-4 mb-4">
            <span className="w-10 h-px bg-champagne-300" />
            ENERGY-ALIGNED COLLECTIONS
            <span className="w-10 h-px bg-champagne-300" />
          </div>
          <h2 className="font-serif text-[clamp(2rem,4.5vw,3.5rem)] font-light text-ink-800 tracking-wide mb-6">
            ผลงาน<em className="font-serif italic text-champagne-600 not-italic">สั่งทำพิเศษ</em>
          </h2>
          <p className="font-sans text-[15px] md:text-[14px] text-ink-600 max-w-xl mx-auto leading-relaxed tracking-wide font-medium">
            คัดสรรความถี่ของคลื่นพลังธรรมชาติที่ตรงกับดวงชะตาและตัวตนของคุณอย่างลุ่มลึก เพื่อเหนี่ยวนำพลังงานสมดุล ความมั่งคั่ง และกระแสชีวิตที่รุ่งโรจน์เข้ามาอย่างสมบูรณ์แบบ
          </p>
        </div>

        {/* ── IMMERSIVE SACRED GALLERY (Dark Mode Sanctuary Spread) ── */}
        <div className="bg-[#131110] border border-stone-800 rounded-sm overflow-hidden shadow-[0_24px_50px_-12px_rgba(0,0,0,0.7)] mb-32 transition-all duration-500">
          
          {/* Tab Navigation */}
          <div className="border-b border-stone-800/80 px-6 sm:px-12 flex overflow-x-auto scrollbar-none items-center justify-center gap-2 sm:gap-6 py-5 bg-[#0e0d0c]">
            {LUXURY_COLLECTIONS.map((tab) => {
              const isActive = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabChange(tab.id)}
                  className={`px-5 py-2.5 text-[11px] font-bold tracking-[0.25em] uppercase rounded-sm transition-all duration-500 relative flex-shrink-0
                    ${isActive 
                      ? "text-white" 
                      : "text-stone-500 hover:text-stone-300"
                    }`}
                  style={{
                    color: isActive ? tab.accentColor : undefined
                  }}
                >
                  {tab.name}
                  {isActive && (
                    <span 
                      className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full transition-all duration-500"
                      style={{ 
                        backgroundColor: tab.accentColor,
                        boxShadow: `0 0 10px ${tab.accentColor}`
                      }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Interactive Collection Showcase Panel */}
          <div className={`grid lg:grid-cols-12 gap-0 items-stretch transition-opacity duration-300 bg-gradient-to-br ${current.bgGradient}`}>
            
            {/* Left Column: Rotating Sacred Gem Showcase */}
            <div className="lg:col-span-5 flex items-center justify-center p-12 sm:p-16 lg:p-20 relative overflow-hidden border-b lg:border-b-0 lg:border-r border-stone-850 min-h-[380px] bg-[#0c0a0a]">
              
              {/* Dynamic Particle Field */}
              <div className="absolute inset-0 z-0 pointer-events-none">
                {LOCAL_PARTICLES.map((pt, i) => (
                  <div
                    key={`${activeTab}-p-${i}`}
                    className="absolute rounded-full opacity-0"
                    style={{
                      left: pt.left,
                      bottom: "5%",
                      width: pt.size === 'w-1.5 h-1.5' ? '4px' : '2px',
                      height: pt.size === 'w-1.5 h-1.5' ? '4px' : '2px',
                      backgroundColor: current.accentColor,
                      boxShadow: `0 0 8px ${current.accentColor}`,
                      animation: `floatUp ${pt.duration} linear infinite`,
                      animationDelay: pt.delay,
                    }}
                  />
                ))}
              </div>

              {/* Decorative Luxury Starry Ring */}
              <div 
                className="absolute w-72 h-72 rounded-full border border-dashed opacity-10 animate-ring-rotate pointer-events-none"
                style={{ borderColor: current.accentColor }}
              />
              <div 
                className="absolute w-80 h-80 rounded-full border opacity-5 animate-ring-rotate-rev pointer-events-none"
                style={{ borderColor: current.accentColor }}
              />

              {/* Central Geometric Circular Showcase Card */}
              <div 
                className="relative z-10 w-64 h-64 rounded-full flex items-center justify-center bg-[#131110] border transition-all duration-[800ms]"
                style={{ 
                  borderColor: `${current.accentColor}25`,
                  boxShadow: `inset 0 0 25px rgba(0,0,0,0.8), 0 0 35px ${current.glowColor}`
                }}
              >
                {/* SVG Diamond Wireframe Overlay inside Card */}
                <div className="absolute inset-6 opacity-[0.15]">
                  <svg viewBox="0 0 100 100" className="w-full h-full animate-ring-rotate" style={{ color: current.accentColor }}>
                    <polygon points="50,5 95,38 80,95 20,95 5,38" fill="none" stroke="currentColor" strokeWidth="0.4" />
                    <line x1="50" y1="5" x2="50" y2="95" stroke="currentColor" strokeWidth="0.2" />
                    <circle cx="50" cy="50" r="38" fill="none" stroke="currentColor" strokeWidth="0.2" />
                  </svg>
                </div>

                {/* Animated Gem Component */}
                <div className="relative z-10 transition-transform duration-700 hover:scale-110 cursor-pointer">
                  {current.gemSvg(current.accentColor)}
                </div>
              </div>
            </div>

            {/* Right Column: Editorial Copy Spread */}
            <div className="lg:col-span-7 flex flex-col justify-center p-8 sm:p-12 lg:p-16 text-stone-100 min-h-[460px]">
              
              {/* Category Subhead */}
              <div className="mb-4">
                <span 
                  className="text-[9px] font-bold tracking-[0.3em] uppercase px-3 py-1.5 rounded-sm bg-stone-900 border border-stone-800 transition-colors duration-500"
                  style={{ color: current.accentColor }}
                >
                  {current.eyebrow}
                </span>
              </div>

              {/* Serif Title */}
              <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light tracking-wide mb-2 leading-none">
                {current.name}
              </h3>

              {/* Thai Subhead */}
              <p 
                className="font-sans text-xs font-bold tracking-[0.2em] uppercase mb-6 transition-all duration-500"
                style={{ color: current.accentColor }}
              >
                {current.tagline}
              </p>

              {/* Description */}
              <p className="font-sans text-[14px] leading-relaxed text-stone-400 mb-8 max-w-xl font-medium tracking-wide">
                {current.description}
              </p>

              {/* Craft Setting details */}
              <div className="border-t border-stone-850 pt-6 mb-8">
                <div className="text-[9px] font-bold tracking-[0.2em] uppercase text-stone-500 mb-2">
                  Materials & Craftsmanship
                </div>
                <div className="font-sans text-[13px] text-stone-300 font-medium">
                  {current.setting}
                </div>
              </div>

              {/* Price Tag */}
              <div className="mb-8">
                <div className="text-[9px] font-bold tracking-[0.2em] uppercase text-stone-500 mb-1">
                  Investment Value
                </div>
                <div className="font-serif text-2xl font-light tracking-widest text-stone-100">
                  {current.price}
                </div>
              </div>

              {/* Dynamic CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 max-w-lg">
                <a
                  href="#astro-match"
                  className="px-6 py-4 text-[10px] tracking-[0.2em] uppercase font-bold text-center rounded-sm transition-all duration-500 text-black font-sans"
                  style={{ 
                    backgroundColor: current.accentColor,
                    boxShadow: `0 4px 15px ${current.glowColor}`
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.filter = "brightness(1.1)";
                    e.currentTarget.style.boxShadow = `0 6px 20px ${current.glowColor}`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.filter = "none";
                    e.currentTarget.style.boxShadow = `0 4px 15px ${current.glowColor}`;
                  }}
                >
                  วิเคราะห์ราศีดวงชะตา
                </a>
                <a
                  href="https://line.me/ti/p/migijames"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-4 border text-[10px] tracking-[0.25em] uppercase font-bold text-center rounded-sm transition-all duration-500 text-stone-300 hover:text-white hover:bg-stone-900/60 font-sans"
                  style={{ borderColor: `${current.accentColor}35` }}
                >
                  สอบถามเพิ่มเติม
                </a>
              </div>

            </div>

          </div>
        </div>

        {/* ── Featured Masterpiece (Double-page Spread Style) ── */}
        <div className="border border-champagne-200 bg-cream-50/50 rounded-sm overflow-hidden shadow-warm-md">
          <div className="grid lg:grid-cols-12 gap-0 items-stretch">
            
            {/* Left Page: Large Editorial Portrait Image */}
            <div className="lg:col-span-5 relative min-h-[380px] lg:min-h-full overflow-hidden group">
              <img
                src="/images/masterpiece-heart.png"
                alt="Heart Infinity Wealth Masterpiece"
                className="w-full h-full object-cover object-center absolute inset-0 transition-transform duration-[4000ms] ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-900/30 via-transparent to-transparent" />
              
              {/* Image signature tag */}
              <div className="absolute bottom-6 left-6 z-10">
                <span className="px-3 py-1 bg-white/90 backdrop-blur-sm border border-champagne-300 text-[8px] tracking-[0.3em] text-ink-800 font-bold uppercase rounded-sm">
                  Heart Collection · Limited
                </span>
              </div>
            </div>

            {/* Right Page: Elegant Details Spread */}
            <div className="lg:col-span-7 flex flex-col justify-center p-8 sm:p-12 lg:p-16 bg-cream-50/30">
              <div className="mb-4">
                <span className="text-[9px] font-bold tracking-[0.3em] text-champagne-600 uppercase bg-champagne-100 px-3 py-1.5 rounded-sm">
                  ✦ MASTERPIECE FEATURED
                </span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-ink-800 font-light tracking-wide mb-6 leading-tight">
                {HERO_PRODUCT.name}
              </h3>

              <p className="font-sans text-[15px] sm:text-[14px] text-ink-700 leading-relaxed mb-8 tracking-wide font-medium">
                {HERO_PRODUCT.description} การคัดสรรแร่อัญมณีพิเศษเพื่อสอดประสานกับแรงดึงดูดธรรมชาติ รังสรรค์ด้วยประณีตศิลป์ชั้นสูงเพื่อให้ตัวคุณและพลังงานแวดล้อมสอดประสานกันอย่างสมบูรณ์แบบสูงสุด
              </p>

              <div className="flex items-baseline gap-4 mb-8">
                <span className="text-3xl font-serif font-light text-ink-800 tracking-wider">
                  ฿{HERO_PRODUCT.price.toLocaleString()}
                </span>
                <span className="text-sm text-ink-300 line-through">
                  ฿{HERO_PRODUCT.original_price.toLocaleString()}
                </span>
                <span className="text-[10px] font-bold tracking-widest text-success bg-success/10 px-2 py-1 rounded-sm uppercase font-sans">
                  Save ฿{(HERO_PRODUCT.original_price - HERO_PRODUCT.price).toLocaleString()}
                </span>
              </div>

              <div className="border-t border-champagne-200 pt-8 mb-8">
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-3.5 gap-x-6 text-[13px] text-ink-600 tracking-wide leading-relaxed font-medium">
                  <li className="flex items-center gap-2">
                    <span className="text-champagne-500 text-sm">✦</span> พลังงานดึงดูดความอุดมสมบูรณ์ไม่สิ้นสุด
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-champagne-500 text-sm">✦</span> ออกแบบร่วมกับแผนผังพลังดาวรายบุคคล
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-champagne-500 text-sm">✦</span> คัดสรรอัญมณีแท้พร้อมใบเซอร์สากล
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-champagne-500 text-sm">✦</span> ลิมิเต็ดซีรีส์ จำกัดเพียงไม่กี่ชิ้นต่อปี
                  </li>
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="#booking"
                  className="px-6 py-4 bg-ink-800 text-cream-50 text-[10px] tracking-[0.25em] uppercase font-bold text-center rounded-sm
                           hover:bg-champagne-600 hover:text-white transition-all duration-500 shadow-warm-sm flex-1 font-sans"
                >
                  Bespoke Order
                </a>
                <a
                  href="#astro-match"
                  className="px-6 py-4 border border-ink-800/20 text-ink-800 text-[10px] tracking-[0.25em] uppercase font-bold text-center rounded-sm
                           hover:border-ink-800 hover:bg-ink-800 hover:text-cream-50 transition-all duration-500 flex-1 font-sans"
                >
                  Analyze Compatibility
                </a>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
