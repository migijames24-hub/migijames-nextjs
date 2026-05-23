'use client'
import { useEffect, useState } from 'react'

// Floating gem particles - stardust
const PARTICLES = Array.from({ length: 28 }, (_, i) => ({
  left: `${3 + (i * 9) % 94}%`,
  delay: `${i * 0.3}s`,
  duration: `${12 + (i % 5) * 3}s`,
  size: i % 4 === 0 ? 'w-1.5 h-1.5' : 'w-1 h-1',
  opacity: i % 3 === 0 ? 'opacity-40' : 'opacity-20',
}))

export default function HeroSection() {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100)
    return () => clearTimeout(t)
  }, [])

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-cream-50"
    >
      {/* ── Editorial Image Background ── */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero-luxury.png"
          alt="MigiJames Luxury Custom Jewelry"
          className="w-full h-full object-cover object-center opacity-70 scale-105 animate-[shimmer_20s_infinite_alternate] pointer-events-none transition-transform duration-[2000ms]"
          style={{ filter: "contrast(93%) brightness(103%)" }}
        />
        {/* Soft elegant warm overlays for readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-cream-100/95 via-cream-50/60 to-cream-100/40" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(253,252,249,0.5),rgba(248,244,238,0.85))]" />
      </div>

      {/* ── Atmospheric particles & wireframe (Subtle) ── */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        {/* Subtle linen/grain overlay */}
        <div className="absolute inset-0 opacity-[0.015] pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 250 250' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")` }} />

        {/* Dynamic Orbital Rings and Diamond wireframe */}
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.05]">
          <div className="relative w-[750px] h-[750px] flex items-center justify-center">
            {/* Rotating Sacred Diamond Wireframe */}
            <svg viewBox="0 0 500 500" className="w-full h-full animate-ring-rotate">
              <polygon points="250,30 470,180 400,470 100,470 30,180"
                fill="none" stroke="#C9A884" strokeWidth="0.8" />
              <polygon points="250,30 470,180 250,250"
                fill="none" stroke="#C9A884" strokeWidth="0.4" />
              <polygon points="250,30 30,180 250,250"
                fill="none" stroke="#C9A884" strokeWidth="0.4" />
              <line x1="250" y1="30" x2="250" y2="470"
                stroke="#C9A884" strokeWidth="0.3" />
              <circle cx="250" cy="250" r="160"
                fill="none" stroke="#C9A884" strokeWidth="0.4" />
            </svg>
            {/* Counter-rotating Orbitals */}
            <div className="absolute inset-10 border border-dashed border-[#C9A884]/20 rounded-full animate-ring-rotate-rev" />
            <div className="absolute inset-28 border border-[#C9A884]/15 rounded-full animate-ring-rotate" />
          </div>
        </div>
      </div>

      {/* ── Floating stardust particles ── */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        {PARTICLES.map((p, i) => (
          <div
            key={i}
            className={`absolute rounded-full bg-champagne-400/65 ${p.size} ${p.opacity} blur-[0.5px]`}
            style={{
              left: p.left,
              bottom: '-20px',
              animation: `floatUp ${p.duration} linear infinite`,
              animationDelay: p.delay,
            }}
          />
        ))}
      </div>

      {/* ── Hero Content (Magazine Cover Style) ── */}
      <div
        className={`
          relative z-20 text-center px-6 max-w-4xl mx-auto
          transition-all duration-[1600ms] ease-out
          ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}
        `}
      >
        {/* Animated Sacred Central Gem */}
        <div className="flex justify-center mb-8">
          <div className="relative w-36 h-36 flex items-center justify-center">
            {/* Decorative orbit line */}
            <div className="absolute inset-0 border border-dashed border-champagne-300/30 rounded-full animate-ring-rotate" />
            <div className="absolute -inset-3 border border-champagne-400/10 rounded-full animate-ring-rotate-rev" />
            
            {/* Visual Gem */}
            <svg viewBox="0 0 100 100" className="w-20 h-20 text-champagne-600 animate-glow relative z-10">
              <polygon points="50,15 75,35 50,85 25,35" fill="rgba(248, 244, 238, 0.15)" stroke="currentColor" strokeWidth="0.8" />
              <polygon points="50,15 62,35 50,85" fill="none" stroke="currentColor" strokeWidth="0.4" />
              <polygon points="50,15 38,35 50,85" fill="none" stroke="currentColor" strokeWidth="0.4" />
              <line x1="25" y1="35" x2="75" y2="35" stroke="currentColor" strokeWidth="0.6" />
              <line x1="50" y1="15" x2="50" y2="85" stroke="currentColor" strokeWidth="0.3" />
              {/* Soft light refraction */}
              <polygon points="50,15 62,35 75,35" fill="rgba(201, 168, 132, 0.08)" />
              <polygon points="50,15 38,35 25,35" fill="rgba(201, 168, 132, 0.08)" />
            </svg>
          </div>
        </div>

        {/* Premium Brand Tag */}
        <div className="text-[10px] font-bold tracking-[0.4em] uppercase text-champagne-700 flex items-center justify-center gap-4 mb-6">
          <span className="w-12 h-px bg-champagne-300/60" />
          THE SACRED ALCHEMY OF LIGHT
          <span className="w-12 h-px bg-champagne-300/60" />
        </div>

        {/* Main Brand Title */}
        <h1 className="font-prompt text-[clamp(3.5rem,8vw,7.5rem)] font-light text-ink-900 tracking-[0.08em] leading-none mb-6">
          <span className="font-semibold text-champagne-700">Migi</span>James
        </h1>

        {/* Poetic Subheadline */}
        <p className="font-serif italic text-xl md:text-2xl text-ink-800 font-medium mb-8 tracking-wider">
          “เพชรที่เลือกคุณ — ไม่ใช่คุณเลือกเพชร”
        </p>

        {/* Quiet Luxury Short Descriptor */}
        <p className="font-sans text-[15px] md:text-[14px] text-ink-700 max-w-lg mx-auto mb-12 leading-relaxed tracking-wide font-medium">
          เราไม่ได้รังสรรค์เพียงเครื่องประดับ แต่เราออกแบบช่องพลังงานเฉพาะบุคคล<br />
          ผ่านศาสตร์อัญมณีล้ำค่าและแผนผังพลังดวงดาวของจิตวิญญาณคุณอย่างแท้จริง
        </p>

        {/* Elegant Minimalist CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <a
            href="#astro-match"
            className="inline-flex items-center justify-center px-8 py-3.5 bg-ink-800 text-cream-50 text-[10px] tracking-[0.25em] uppercase font-bold rounded-sm
                     hover:bg-champagne-600 hover:text-white transition-all duration-500 shadow-warm-md hover:shadow-champagne-md w-full max-w-[240px] sm:w-auto sm:min-w-[200px]"
          >
            Explore the Journey
          </a>
          <a
            href="#collections"
            className="inline-flex items-center justify-center px-8 py-3.5 border border-ink-800/30 text-ink-800 text-[10px] tracking-[0.25em] uppercase font-bold rounded-sm
                     hover:border-ink-800 hover:bg-ink-800 hover:text-cream-50 transition-all duration-500 w-full max-w-[240px] sm:w-auto sm:min-w-[200px]"
          >
            View Collections
          </a>
        </div>

        {/* Subtle Trust Signals / Brand Pillars */}
        <div className="flex items-center justify-center gap-16 mt-20">
          {[
            { value: '500+', label: 'Bespoke Masterpieces' },
            { value: '7+',   label: 'Years of Alchemy' },
            { value: '100%', label: 'Aligned Resonance' },
          ].map((item, i) => (
            <div key={item.label} className="text-center">
              <div className="font-serif text-xl text-champagne-700 font-semibold tracking-widest">{item.value}</div>
              <div className="font-sans text-[8px] tracking-[0.3em] uppercase text-ink-600 font-bold mt-1">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Scroll Indicator (Subtle Line) ── */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 opacity-60 z-20">
        <span className="font-sans text-[8px] tracking-[0.4em] text-ink-600 uppercase font-bold">Scroll</span>
        <div className="w-px h-16 bg-gradient-to-b from-champagne-400 to-transparent animate-[shimmer_2s_infinite]" />
      </div>
    </section>
  )
}
