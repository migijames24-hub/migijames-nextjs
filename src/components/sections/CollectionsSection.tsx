'use client'
import { useState, useEffect } from "react";
import { HERO_PRODUCT } from "@/lib/collections";

const LUXURY_COLLECTIONS = [
  {
    id: 'touch',
    name: 'TOUCH',
    nameTh: 'สัมผัส',
    eyebrow: 'TOUCH COLLECTION',
    tagline: 'The First Touch That Changes Everything',
    description: 'สัมผัสแรกที่นำกระแสความถี่และพลังงานใหม่เข้าสู่ชีวิต ออกแบบมาเป็นพิเศษสำหรับผู้ที่พร้อมก้าวข้ามขีดจำกัดเดิม ดึงดูดพลังความรุ่งเรืองและการเปลี่ยนแปลงชีวิตอย่างราบรื่น',
    setting: 'Custom Sparkle Diamond · 18K White Gold Setting',
    price: 'เริ่มต้น ฿ 38,900',
    accentColor: '#C9A884', // Warm champagne/peach gold
    glowColor: 'rgba(201, 168, 132, 0.25)',
    bgGradient: 'from-cream-100 via-cream-50 to-cream-100',
    gemSvg: (color: string) => (
      <svg viewBox="0 0 100 100" className="w-24 h-24 transition-all duration-700 animate-glow" style={{ color }}>
        <polygon points="50,12 65,30 50,90 35,30" fill="rgba(201, 168, 132, 0.08)" stroke="currentColor" strokeWidth="0.8" />
        <polygon points="50,12 57,30 50,90" fill="none" stroke="currentColor" strokeWidth="0.4" />
        <polygon points="50,12 43,30 50,90" fill="none" stroke="currentColor" strokeWidth="0.4" />
        <line x1="35" y1="30" x2="65" y2="30" stroke="currentColor" strokeWidth="0.6" />
        <line x1="50" y1="12" x2="50" y2="90" stroke="currentColor" strokeWidth="0.3" />
        <circle cx="50" cy="50" r="1.5" fill="currentColor" className="animate-pulse" />
        <circle cx="42" cy="25" r="0.8" fill="currentColor" />
        <circle cx="58" cy="25" r="0.8" fill="currentColor" />
      </svg>
    )
  },
  {
    id: 'me',
    name: 'ME',
    nameTh: 'ตัวตน',
    eyebrow: 'ME COLLECTION',
    tagline: 'The Truest Version of You',
    description: 'ชิ้นงานที่สะท้อนตัวตนที่แท้จริงของคุณผ่านแผนผังพลังงานและตำแหน่งดาวดาวเฉพาะตัว รังสรรค์อย่างประณีตด้วยเป้าหมายเพื่อเชิดชูเอกลักษณ์เฉพาะตัวดวงวิญญาณของคุณเพียงชิ้นเดียวในโลก',
    setting: 'Custom Identity Signature Gem · 18K Rose Gold Setting',
    price: 'เริ่มต้น ฿ 42,900',
    accentColor: '#c39b82', // Rich Rose Gold
    glowColor: 'rgba(195, 155, 130, 0.25)',
    bgGradient: 'from-cream-100 via-cream-50 to-cream-100',
    gemSvg: (color: string) => (
      <svg viewBox="0 0 100 100" className="w-24 h-24 transition-all duration-700 animate-glow" style={{ color }}>
        <polygon points="50,15 78,35 50,85 22,35" fill="rgba(195, 155, 130, 0.08)" stroke="currentColor" strokeWidth="0.8" />
        <polygon points="50,15 64,35 50,85" fill="none" stroke="currentColor" strokeWidth="0.4" />
        <polygon points="50,15 36,35 50,85" fill="none" stroke="currentColor" strokeWidth="0.4" />
        <line x1="22" y1="35" x2="78" y2="35" stroke="currentColor" strokeWidth="0.6" />
        <circle cx="50" cy="50" r="15" fill="none" stroke="currentColor" strokeWidth="0.25" strokeDasharray="3,3" />
      </svg>
    )
  },
  {
    id: 'heart',
    name: 'HEART',
    nameTh: 'หัวใจ',
    eyebrow: 'HEART COLLECTION',
    tagline: 'A Heart Full of Infinite Energy',
    description: 'หัวใจที่เต็มเปี่ยมด้วยแรงดึงดูดพลังงานความรัก ความเมตตา และกระแสเงินตราความมั่งคั่งไม่สิ้นสุด รังสรรค์ความสำเร็จผ่านประสบการณ์และแผนที่การจัดวางกระแสดวงดาวรายบุคคล',
    setting: 'Heart Infinity Wealth Premium Design · Platinum/18K Gold',
    price: 'เริ่มต้น ฿ 38,900',
    accentColor: '#d98a8a', // Soft ruby rose
    glowColor: 'rgba(217, 138, 138, 0.25)',
    bgGradient: 'from-cream-100 via-cream-50 to-cream-100',
    gemSvg: (color: string) => (
      <svg viewBox="0 0 100 100" className="w-24 h-24 transition-all duration-700 animate-glow" style={{ color }}>
        <path d="M50,25 C55,10 75,10 75,30 C75,55 50,85 50,85 C50,85 25,55 25,30 C25,10 45,10 50,25 Z" fill="rgba(217, 138, 138, 0.08)" stroke="currentColor" strokeWidth="0.8" />
        <line x1="50" y1="25" x2="50" y2="85" stroke="currentColor" strokeWidth="0.4" />
        <line x1="25" y1="30" x2="75" y2="30" stroke="currentColor" strokeWidth="0.4" />
        <line x1="50" y1="25" x2="33" y2="40" stroke="currentColor" strokeWidth="0.3" />
        <line x1="50" y1="25" x2="67" y2="40" stroke="currentColor" strokeWidth="0.3" />
      </svg>
    )
  },
  {
    id: 'open-your-soul',
    name: 'OPEN YOUR SOUL',
    nameTh: 'เปิดวิญญาณ',
    eyebrow: 'OPEN YOUR SOUL COLLECTION',
    tagline: 'Open to Every Possibility',
    description: 'เมื่อจิตวิญญาณได้รับการเปิดออกเพื่อสอดประสานกับคลื่นพลังวิเศษของธรรมชาติ จักรวาลพร้อมรังสรรค์และเหนี่ยวนำทุกกระแสพลังบวก โอกาส และสิ่งที่คุณต้องการเข้ามาสู่ชีวิต',
    setting: 'Soul Astral Waves Luxury Craftsmanship',
    price: 'เริ่มต้น ฿ 48,900',
    accentColor: '#8fa89b', // Soft sage green
    glowColor: 'rgba(143, 168, 155, 0.25)',
    bgGradient: 'from-cream-100 via-cream-50 to-cream-100',
    gemSvg: (color: string) => (
      <svg viewBox="0 0 100 100" className="w-24 h-24 transition-all duration-700 animate-glow" style={{ color }}>
        <polygon points="50,15 80,32 80,68 50,85 20,68 20,32" fill="rgba(143, 168, 155, 0.08)" stroke="currentColor" strokeWidth="0.8" />
        <circle cx="50" cy="50" r="22" fill="none" stroke="currentColor" strokeWidth="0.4" />
        <circle cx="50" cy="50" r="12" fill="none" stroke="currentColor" strokeWidth="0.25" strokeDasharray="2,2" />
        <line x1="50" y1="15" x2="50" y2="85" stroke="currentColor" strokeWidth="0.3" />
      </svg>
    )
  },
  {
    id: 'connect-your-wise',
    name: 'CONNECT YOUR WISE',
    nameTh: 'เชื่อมปัญญา',
    eyebrow: 'CONNECT YOUR WISE COLLECTION',
    tagline: 'Connect to Your Inner Wisdom',
    description: 'อัญมณีพลังงานลึกที่ช่วยเปิดช่องการสื่อสารระหว่างจิตใจเบื้องลึกและปัญญาญาณจากจักรวาล เสริมสร้างสมาธิ ความสงบนิ่ง ความคิดสร้างสรรค์ และความแจ่มชัดในการกำหนดทิศทางชีวิต',
    setting: 'Inner Wisdom Blue Sapphire Premium Craft',
    price: 'เริ่มต้น ฿ 45,900',
    accentColor: '#8ca0ba', // Soft cosmic blue
    glowColor: 'rgba(140, 160, 186, 0.25)',
    bgGradient: 'from-cream-100 via-cream-50 to-cream-100',
    gemSvg: (color: string) => (
      <svg viewBox="0 0 100 100" className="w-24 h-24 transition-all duration-700 animate-glow" style={{ color }}>
        <polygon points="50,12 85,35 50,88 15,35" fill="rgba(140, 160, 186, 0.08)" stroke="currentColor" strokeWidth="0.8" />
        <polygon points="50,12 68,35 50,88" fill="none" stroke="currentColor" strokeWidth="0.4" />
        <polygon points="50,12 32,35 50,88" fill="none" stroke="currentColor" strokeWidth="0.4" />
        <line x1="15" y1="35" x2="85" y2="35" stroke="currentColor" strokeWidth="0.6" />
        <path d="M47,40 A8,8 0 0,0 53,56 A10,10 0 0,1 47,40 Z" fill="currentColor" opacity="0.3" />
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
  const [activeTab, setActiveTab] = useState("touch");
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
          <h2 className="font-prompt text-[clamp(2.2rem,4.5vw,3.8rem)] font-light text-ink-800 tracking-wide mb-6">
            5 คอลเลคชั่นพลังงาน <em className="font-serif italic text-champagne-600 not-italic">อัญมณีลิขิตชะตา</em>
          </h2>
          <p className="font-sans text-[15px] md:text-[14px] text-ink-600 max-w-xl mx-auto leading-relaxed tracking-wide font-medium">
            คัดสรรความถี่ของคลื่นพลังธรรมชาติที่ตรงกับดวงชะตาและตัวตนของคุณอย่างลุ่มลึก เพื่อเหนี่ยวนำพลังงานสมดุล ความมั่งคั่ง และกระแสชีวิตที่รุ่งโรจน์เข้ามาอย่างสมบูรณ์แบบ
          </p>
        </div>

        {/* ── IMMERSIVE SACRED GALLERY (Light Warm Luxury Sanctuary) ── */}
        <div className="bg-[#FAF8F5] border border-champagne-300/40 rounded-sm overflow-hidden shadow-warm-md hover:shadow-champagne-md transition-shadow duration-500 mb-32">
          
          {/* Tab Navigation (Responsive: Gorgeous Tactile 5-Orb Grid for Mobile, Classic Tab Bar for Desktop) */}
          <div className="border-b border-champagne-200/50 bg-[#FAF8F5]">
            
            {/* Desktop Navigation View */}
            <div className="hidden md:flex items-center justify-center gap-6 py-6 px-12">
              {LUXURY_COLLECTIONS.map((tab) => {
                const isActive = tab.id === activeTab;
                return (
                  <button
                    key={tab.id}
                    onClick={() => handleTabChange(tab.id)}
                    className={`px-6 py-3 text-[12px] font-bold tracking-[0.25em] uppercase rounded-sm transition-all duration-500 relative flex-shrink-0 cursor-pointer
                      ${isActive 
                        ? "text-ink-900 font-semibold" 
                        : "text-ink-400 hover:text-ink-700"
                      }`}
                    style={{
                      color: isActive ? tab.accentColor : undefined
                    }}
                  >
                    {tab.nameTh}
                    {isActive && (
                      <span 
                        className="absolute bottom-0 left-0 right-0 h-[3px] rounded-full transition-all duration-500"
                        style={{ 
                          backgroundColor: tab.accentColor,
                          boxShadow: `0 0 10px ${tab.accentColor}, 0 0 20px ${tab.accentColor}`
                        }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Mobile & Tablet Interactive Aura Navigation (All 5 visible, zero scroll, maximum tactile resonance) */}
            <div className="md:hidden grid grid-cols-5 gap-1 px-2 py-5 bg-gradient-to-b from-[#FCFAF7] to-[#FAF8F5] relative select-none">
              {LUXURY_COLLECTIONS.map((tab) => {
                const isActive = tab.id === activeTab;
                return (
                  <button
                    key={tab.id}
                    onClick={() => handleTabChange(tab.id)}
                    className="flex flex-col items-center justify-center focus:outline-none relative group touch-manipulation cursor-pointer"
                  >
                    {/* Sensory Feedback Orb Wrapper */}
                    <div className="relative flex items-center justify-center mb-2.5">
                      
                      {/* Active Outer Pulsing Halo */}
                      {isActive && (
                        <>
                          <div 
                            className="absolute -inset-2 rounded-full opacity-[0.22] animate-ping duration-[1800ms] pointer-events-none"
                            style={{ 
                              border: `2px solid ${tab.accentColor}`,
                              boxShadow: `0 0 15px ${tab.accentColor}`
                            }}
                          />
                          <div 
                            className="absolute -inset-1 rounded-full opacity-[0.35] animate-pulse duration-[3000ms] pointer-events-none"
                            style={{ 
                              border: `1.5px solid ${tab.accentColor}50`,
                              boxShadow: `0 0 10px ${tab.accentColor}`
                            }}
                          />
                        </>
                      )}

                      {/* Central Luxury Sphere */}
                      <div 
                        className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-500 relative z-10
                          ${isActive 
                            ? "scale-110 shadow-lg shadow-champagne-300/30" 
                            : "scale-100 hover:scale-105 border border-champagne-300/20"
                          }
                          active:scale-90 active:duration-100 active:ease-out
                        `}
                        style={{
                          backgroundColor: isActive ? 'white' : 'rgba(250, 248, 245, 0.5)',
                          borderColor: isActive ? tab.accentColor : 'rgba(201, 168, 132, 0.15)',
                          borderWidth: isActive ? '2px' : '1px',
                          boxShadow: isActive 
                            ? `0 10px 25px ${tab.glowColor}, inset 0 0 12px ${tab.accentColor}18` 
                            : 'none'
                        }}
                      >
                        {/* Micro Gem SVG Icon */}
                        <div 
                          className={`transition-all duration-700 flex items-center justify-center
                            ${isActive ? 'rotate-180 scale-105' : 'scale-90 opacity-60'}
                          `}
                          style={{ color: isActive ? tab.accentColor : '#6E6259' }}
                        >
                          <div className="scale-[0.26] origin-center w-6 h-6 flex items-center justify-center">
                            {tab.gemSvg(isActive ? tab.accentColor : '#6E6259')}
                          </div>
                        </div>

                        {/* Interactive Sparkles / Floating Dots inside Orb when active */}
                        {isActive && (
                          <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-full">
                            <span className="absolute w-[3px] h-[3px] rounded-full bg-white opacity-85 top-3 left-4 animate-ping" />
                            <span className="absolute w-1 h-1 rounded-full opacity-60 bottom-3 right-4" style={{ backgroundColor: tab.accentColor }} />
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Highly Legible Category Label */}
                    <span 
                      className={`text-[10px] font-prompt tracking-wider transition-all duration-500 font-medium
                        ${isActive 
                          ? "opacity-100 scale-105 font-bold" 
                          : "text-ink-400 opacity-75 font-light"
                        }`}
                      style={{
                        color: isActive ? tab.accentColor : undefined,
                        textShadow: isActive ? `0 0 10px ${tab.accentColor}25` : 'none'
                      }}
                    >
                      {tab.nameTh}
                    </span>

                    {/* Active Accent Dot */}
                    <span 
                      className={`w-1 h-1 rounded-full mt-1.5 transition-all duration-500 ease-out
                        ${isActive ? "scale-100 opacity-100" : "scale-0 opacity-0"}`}
                      style={{ 
                        backgroundColor: tab.accentColor,
                        boxShadow: `0 0 6px ${tab.accentColor}`
                      }}
                    />
                  </button>
                );
              })}
            </div>
            
          </div>

          {/* Interactive Collection Showcase Panel */}
          <div className={`grid lg:grid-cols-12 gap-0 items-stretch transition-all duration-500 bg-gradient-to-br ${current.bgGradient} ${animating ? "opacity-0 blur-[2px]" : "opacity-100 blur-0"}`}>
            
            {/* Left Column: Rotating Sacred Gem Showcase */}
            <div className="lg:col-span-5 flex items-center justify-center p-12 sm:p-16 lg:p-20 relative overflow-hidden border-b lg:border-b-0 lg:border-r border-champagne-200/50 min-h-[380px] bg-[#FAF8F5]">
              
              {/* Dynamic Particle Field */}
              <div className="absolute inset-0 z-0 pointer-events-none">
                {LOCAL_PARTICLES.map((pt, i) => (
                  <div
                    key={`${activeTab}-p-${i}`}
                    className="absolute rounded-full opacity-0"
                    style={{
                      left: pt.left,
                      bottom: "5%",
                      width: pt.size === 'w-1.5 h-1.5' ? '4.5px' : '2.5px',
                      height: pt.size === 'w-1.5 h-1.5' ? '4.5px' : '2.5px',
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
                className="absolute w-72 h-72 rounded-full border border-dashed opacity-25 animate-ring-rotate pointer-events-none"
                style={{ borderColor: current.accentColor }}
              />
              <div 
                className="absolute w-80 h-80 rounded-full border opacity-15 animate-ring-rotate-rev pointer-events-none"
                style={{ borderColor: current.accentColor }}
              />

              {/* Central Geometric Circular Showcase Card */}
              <div 
                className="relative z-10 w-64 h-64 rounded-full flex items-center justify-center bg-white border transition-all duration-[800ms]"
                style={{ 
                  borderColor: `${current.accentColor}35`,
                  boxShadow: `inset 0 0 25px rgba(201,168,132,0.06), 0 12px 40px ${current.glowColor}`
                }}
              >
                {/* SVG Diamond Wireframe Overlay inside Card */}
                <div className="absolute inset-6 opacity-[0.25]">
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
            <div className="lg:col-span-7 flex flex-col justify-center p-6 xs:p-8 sm:p-12 lg:p-16 text-ink-800 min-h-[460px]">
              
              {/* Category Subhead */}
              <div className="mb-4">
                <span 
                  className="text-[9.5px] font-bold tracking-[0.3em] uppercase px-3 py-1.5 rounded-sm bg-white border border-champagne-200/50 transition-colors duration-500 font-sans"
                  style={{ color: current.accentColor }}
                >
                  {current.eyebrow}
                </span>
              </div>

              {/* Serif Title */}
              <h3 className="font-prompt text-3xl sm:text-4xl lg:text-5xl font-light tracking-wide mb-2 leading-none text-ink-900">
                {current.name}
              </h3>

              {/* Thai Subhead */}
              <p 
                className="font-sans text-xs font-bold tracking-[0.2em] uppercase mb-6 transition-all duration-500"
                style={{ color: current.accentColor }}
              >
                {current.nameTh}
              </p>

              {/* Tagline */}
              <div className="font-serif text-lg italic text-champagne-650 font-medium mb-4 tracking-wide">
                "{current.tagline}"
              </div>

              {/* Description */}
              <p className="font-sans text-[14px] leading-relaxed text-ink-700 mb-8 max-w-xl font-medium tracking-wide">
                {current.description}
              </p>

              {/* Craft Setting details */}
              <div className="border-t border-champagne-200 pt-6 mb-8">
                <div className="text-[9px] font-bold tracking-[0.2em] uppercase text-ink-400 mb-2 font-sans">
                  Materials & Craftsmanship
                </div>
                <div className="font-sans text-[13px] text-ink-800 font-semibold">
                  {current.setting}
                </div>
              </div>

              {/* Price Tag */}
              <div className="mb-8">
                <div className="text-[9px] font-bold tracking-[0.2em] uppercase text-ink-400 mb-1 font-sans">
                  Investment Value
                </div>
                <div className="font-serif text-2xl font-light tracking-widest text-ink-900">
                  {current.price}
                </div>
              </div>

              {/* Dynamic CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 max-w-xl select-none w-full">
                <a
                  href="#astro-match"
                  className="inline-flex items-center justify-center px-6 py-4 text-[10px] tracking-[0.25em] uppercase font-bold text-center rounded-sm transition-all duration-500 text-cream-50 font-sans flex-1 bg-ink-800 active:scale-[0.98] active:duration-75 active:opacity-90"
                  style={{ 
                    boxShadow: `0 4px 15px rgba(44,36,32,0.15)`
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = current.accentColor;
                    e.currentTarget.style.color = "#000";
                    e.currentTarget.style.boxShadow = `0 6px 20px ${current.glowColor}`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "#2C2420";
                    e.currentTarget.style.color = "#FAF8F5";
                    e.currentTarget.style.boxShadow = `0 4px 15px rgba(44,36,32,0.15)`;
                  }}
                >
                  วิเคราะห์ดวงคู่ธาตุ
                </a>
                <a
                  href={`/collections/${current.id}`}
                  className="inline-flex items-center justify-center px-6 py-4 border text-[10px] tracking-[0.25em] uppercase font-bold text-center rounded-sm transition-all duration-500 text-ink-800 hover:text-white hover:bg-ink-800 font-sans flex-1 active:scale-[0.98] active:duration-75 active:opacity-90"
                  style={{ borderColor: `${current.accentColor}60` }}
                >
                  ชมรายละเอียดผลงาน
                </a>
                <a
                  href="https://line.me/ti/p/migijames"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-6 py-4 border text-[10px] tracking-[0.25em] uppercase font-bold text-center rounded-sm transition-all duration-500 text-ink-550 hover:text-ink-800 hover:bg-cream-100 font-sans flex-1 border-champagne-300/60 active:scale-[0.98] active:duration-75 active:opacity-90"
                >
                  สอบถามแอดมิน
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

              <h3 className="font-prompt text-2xl sm:text-3xl lg:text-4xl text-ink-800 font-light tracking-wide mb-6 leading-tight">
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
                  className="inline-flex items-center justify-center px-6 py-4 bg-ink-800 text-cream-50 text-[10px] tracking-[0.25em] uppercase font-bold text-center rounded-sm
                           hover:bg-champagne-600 hover:text-white transition-all duration-500 shadow-warm-sm flex-1 font-sans"
                >
                  Bespoke Order
                </a>
                <a
                  href="#astro-match"
                  className="inline-flex items-center justify-center px-6 py-4 border border-ink-800/20 text-ink-800 text-[10px] tracking-[0.25em] uppercase font-bold text-center rounded-sm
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
