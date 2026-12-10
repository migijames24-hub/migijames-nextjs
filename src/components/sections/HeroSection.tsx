'use client'
import { useEffect, useState } from 'react'

export default function HeroSection() {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100)
    return () => clearTimeout(t)
  }, [])

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-canvas border-b border-hairline"
    >
      {/* ── Editorial Image Background ── */}
      <div className="absolute inset-0 z-0 rounded-none">
        <img
          src="/images/hero-luxury1.jpg"
          alt="MIGI & JAMES — Personal Energy Designers Digital Atelier"
          className="w-full h-full object-cover object-center opacity-45 pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-canvas/80 via-canvas/60 to-canvas" />
      </div>

      {/* ── Hero Content (Digital Atelier Editorial Frame) ── */}
      <div
        className={`
          relative z-20 text-center px-6 pt-28 pb-24 max-w-5xl mx-auto
          transition-all duration-[1400ms] ease-out
          ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}
        `}
      >
        {/* Brand Eyebrow */}
        <div className="font-ui-atelier text-[11px] tracking-[2px] text-ink-muted flex items-center justify-center gap-4 mb-8">
          <span className="w-10 h-px bg-hairline" />
          MIGI &amp; JAMES — PERSONAL ENERGY DESIGNERS
          <span className="w-10 h-px bg-hairline" />
        </div>

        {/* Core Tagline (Display H1) */}
        <h1 className="font-display-atelier text-[clamp(2.25rem,5.2vw,4.5rem)] text-ink leading-[1.12] tracking-[2.5px] mb-8">
          Discover Your Energy.
          <br />
          Unlock Your Potential.
          <br />
          Live in Your Flow.
        </h1>

        {/* Philosophy Statement */}
        <p className="font-display text-lg sm:text-xl md:text-2xl italic font-light text-ink/90 tracking-[1.5px] mb-6">
          “Because true luxury is living in alignment with who you are.”
        </p>

        {/* Audience & Positioning Descriptor */}
        <p className="font-thai text-[14px] md:text-[15px] font-light text-ink-muted max-w-xl mx-auto mb-12 leading-relaxed tracking-wide">
          สำหรับผู้หญิงที่ประสบความสำเร็จและผู้นำหญิงที่ต้องการความสมดุลภายใน
          เราออกแบบคลื่นพลังงานอัญมณีเฉพาะบุคคลเพื่อยกระดับศักยภาพและ Flow แห่งชีวิตอย่างสง่างาม
        </p>

        {/* Ghost Pill CTAs (Exclusive Pill Shape) */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
          <a
            href="#astro-match"
            className="btn-cta w-full max-w-[260px] sm:w-auto sm:min-w-[220px] hover:bg-ink hover:text-canvas"
          >
            Discover Your Energy
          </a>
          <a
            href="#collections"
            className="btn-cta w-full max-w-[260px] sm:w-auto sm:min-w-[220px] border-hairline hover:border-ink hover:bg-white/10"
          >
            Explore Collections
          </a>
        </div>

        {/* Architectural Pillars */}
        <div className="grid grid-cols-3 gap-6 max-w-2xl mx-auto mt-20 pt-10 border-t border-hairline">
          {[
            { value: '500+', label: 'Bespoke Creations' },
            { value: '7+', label: 'Years of Mastery' },
            { value: '100%', label: 'Aligned Resonance' },
          ].map((item) => (
            <div key={item.label} className="text-center">
              <div className="font-display-atelier text-2xl md:text-3xl text-ink tracking-[2.5px]">
                {item.value}
              </div>
              <div className="font-ui-atelier text-[10px] tracking-[2px] text-ink-muted mt-2">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Subtle Scroll Hairline ── */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-20">
        <span className="font-ui-atelier text-[9px] tracking-[2px] text-ink-muted">
          Scroll
        </span>
        <div className="w-px h-12 bg-gradient-to-b from-white/40 to-transparent" />
      </div>
    </section>
  )
}
