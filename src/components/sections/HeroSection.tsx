'use client'
import { useEffect, useState } from 'react'

// Floating gem particles
const PARTICLES = Array.from({ length: 24 }, (_, i) => ({
  left: `${5 + (i * 7) % 90}%`,
  delay: `${i * 0.5}s`,
  duration: `${15 + (i % 6) * 4}s`,
  size: i % 5 === 0 ? 'w-2 h-2' : 'w-1 h-1',
  opacity: i % 4 === 0 ? 'opacity-30' : 'opacity-15',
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
          className="w-full h-full object-cover object-center opacity-85 scale-105 animate-[shimmer_20s_infinite_alternate] pointer-events-none transition-transform duration-[2000ms]"
          style={{ filter: "contrast(95%) brightness(102%)" }}
        />
        {/* Soft elegant warm overlays for readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-cream-100/90 via-cream-50/40 to-cream-100/20" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(253,252,249,0.2),rgba(248,244,238,0.7))]" />
      </div>

      {/* ── Atmospheric particles & wireframe (Subtle) ── */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        {/* Subtle linen/grain overlay */}
        <div className="absolute inset-0 bg-[url('/images/texture.png')] opacity-[0.02]" />

        {/* Diamond wireframe - luxury brand signature graphic */}
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.04]">
          <svg viewBox="0 0 500 500" className="w-[700px] h-[700px]">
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
        </div>
      </div>

      {/* ── Floating gem particles ── */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        {PARTICLES.map((p, i) => (
          <div
            key={i}
            className={`absolute w-1 h-1 bg-champagne-400 rounded-full ${p.opacity}`}
            style={{
              left: p.left,
              bottom: '-20px',
              animation: `fadeUp ${p.duration} linear infinite`,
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
        {/* Premium Brand Tag */}
        <div className="text-[10px] font-bold tracking-[0.4em] uppercase text-champagne-600 flex items-center justify-center gap-4 mb-6">
          <span className="w-12 h-px bg-champagne-300/60" />
          THE SACRED ALCHEMY OF LIGHT
          <span className="w-12 h-px bg-champagne-300/60" />
        </div>

        {/* Main Brand Title */}
        <h1 className="font-prompt text-[clamp(3.5rem,8vw,7rem)] font-light text-ink-800 tracking-[0.08em] leading-none mb-6">
          <span className="font-semibold text-champagne-500">Migi</span>James
        </h1>

        {/* Poetic Subheadline */}
        <p className="font-serif italic text-xl md:text-2xl text-ink-600 font-light mb-8 tracking-wider">
          “เพชรที่เลือกคุณ — ไม่ใช่คุณเลือกเพชร”
        </p>

        {/* Quiet Luxury Short Descriptor */}
        <p className="font-sans text-xs md:text-[13px] text-ink-500 max-w-lg mx-auto mb-12 leading-relaxed tracking-widest font-thai opacity-90">
          เราไม่ได้รังสรรค์เพียงเครื่องประดับ แต่เราออกแบบช่องพลังงานเฉพาะบุคคล<br />
          ผ่านศาสตร์อัญมณีล้ำค่าและแผนผังพลังดวงดาวของจิตวิญญาณคุณอย่างแท้จริง
        </p>

        {/* Elegant Minimalist CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <a
            href="#astro-match"
            className="px-8 py-3.5 bg-ink-800 text-cream-50 text-[10px] tracking-[0.25em] uppercase font-bold rounded-sm
                     hover:bg-champagne-600 hover:text-white transition-all duration-500 shadow-warm-md hover:shadow-champagne-md min-w-[200px]"
          >
            Explore the Journey
          </a>
          <a
            href="#collections"
            className="px-8 py-3.5 border border-ink-800/20 text-ink-800 text-[10px] tracking-[0.25em] uppercase font-bold rounded-sm
                     hover:border-ink-800 hover:bg-ink-800 hover:text-cream-50 transition-all duration-500 min-w-[200px]"
          >
            View Collections
          </a>
        </div>

        {/* Subtle Trust Signals / Brand Pillars */}
        <div className="flex items-center justify-center gap-16 mt-20 opacity-80">
          {[
            { value: '500+', label: 'Bespoke Masterpieces' },
            { value: '7+',   label: 'Years of Alchemy' },
            { value: '100%', label: 'Aligned Resonance' },
          ].map((item, i) => (
            <div key={item.label} className="text-center">
              <div className="font-serif text-xl text-champagne-600 font-light tracking-widest">{item.value}</div>
              <div className="font-sans text-[8px] tracking-[0.3em] uppercase text-ink-400 font-bold mt-1">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Scroll Indicator (Subtle Line) ── */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 opacity-60 z-20">
        <span className="font-sans text-[8px] tracking-[0.4em] text-ink-400 uppercase font-bold">Scroll</span>
        <div className="w-px h-16 bg-gradient-to-b from-champagne-400 to-transparent animate-[shimmer_2s_infinite]" />
      </div>
    </section>
  )
}

