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
      {/* ── Atmospheric backgrounds ── */}
      <div className="absolute inset-0">
        {/* Subtle linen/grain overlay */}
        <div className="absolute inset-0 bg-[url('/images/texture.png')] opacity-[0.02] pointer-events-none" />
        
        {/* Deep warm radial gradients */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-5%,rgba(201,168,132,0.15),transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_60%_at_20%_80%,rgba(232,217,197,0.25),transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_40%_50%_at_80%_70%,rgba(201,168,132,0.12),transparent)]" />

        {/* Diamond wireframe - subtle background graphic */}
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.06]">
          <svg viewBox="0 0 500 500" className="w-[700px] h-[700px]">
            <polygon points="250,30 470,180 400,470 100,470 30,180"
              fill="none" stroke="#C9A884" strokeWidth="0.8" />
            <polygon points="250,30 470,180 250,250"
              fill="none" stroke="#C9A884" strokeWidth="0.4" />
            <polygon points="250,30 30,180 250,250"
              fill="none" stroke="#C9A884" strokeWidth="0.4" />
            <polygon points="250,250 470,180 400,470"
              fill="none" stroke="#C9A884" strokeWidth="0.4" />
            <polygon points="250,250 30,180 100,470"
              fill="none" stroke="#C9A884" strokeWidth="0.4" />
            <polygon points="250,250 400,470 100,470"
              fill="none" stroke="#C9A884" strokeWidth="0.4" />
            <line x1="250" y1="30" x2="250" y2="470"
              stroke="#C9A884" strokeWidth="0.3" />
            <line x1="30" y1="180" x2="470" y2="180"
              stroke="#C9A884" strokeWidth="0.3" />
            <circle cx="250" cy="250" r="160"
              fill="none" stroke="#C9A884" strokeWidth="0.4" />
            <circle cx="250" cy="250" r="80"
              fill="none" stroke="#C9A884" strokeWidth="0.3" />
          </svg>
        </div>

        {/* Diagonal pattern */}
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: 'repeating-linear-gradient(45deg, #C9A884 0, #C9A884 1px, transparent 0, transparent 50%)',
            backgroundSize: '28px 28px',
          }}
        />
      </div>

      {/* ── Floating gem particles ── */}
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

      {/* ── Hero Content ── */}
      <div
        className={`
          relative z-10 text-center px-6 max-w-4xl mx-auto
          transition-all duration-[1400ms] ease-out
          ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
        `}
      >
        {/* Eyebrow */}
        <div className="text-xs font-semibold tracking-widest uppercase text-champagne-600 flex items-center justify-center gap-4 mb-8">
          <span className="w-10 h-px bg-champagne-300" />
          Jewelry Story Telling · Since 2018
          <span className="w-10 h-px bg-champagne-300" />
        </div>

        {/* Main headline */}
        <h1 className="font-serif text-display-xl font-bold text-ink-800 mb-6">
          <em className="text-champagne-600 not-italic">Migi</em>James
        </h1>

        {/* Subheadline */}
        <p className="font-serif-italic text-2xl md:text-3xl text-ink-600 italic font-light mb-6 tracking-wide">
          "เพชรที่เลือกคุณ — ไม่ใช่คุณเลือกเพชร"
        </p>

        {/* Descriptor */}
        <p className="font-sans text-sm md:text-base text-ink-500 max-w-md mx-auto mb-10 leading-relaxed font-thai">
          เราไม่ได้ขายเครื่องประดับ แต่เราออกแบบพลังงานเฉพาะบุคคล<br />
          ผ่านศาสตร์อัญมณีและพื้นดวงชะตาของคุณอย่างแท้จริง
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#astro" className="btn-primary min-w-[180px] shadow-champagne-md">
            🔮 วิเคราะห์ดวงฟรี
          </a>
          <a href="#collections" className="btn-outline min-w-[180px]">
            ชม Collection
          </a>
        </div>

        {/* Trust signals */}
        <div className="flex items-center justify-center gap-12 mt-20">
          {[
            { value: '500+', label: 'ชิ้นงาน Bespoke' },
            { value: '7+',   label: 'ปีประสบการณ์' },
            { value: '100%', label: 'เฉพาะบุคคล' },
          ].map((item, i) => (
            <div key={item.label} className="text-center">
              <div className="font-serif text-2xl text-champagne-600 font-bold tracking-wider">{item.value}</div>
              <div className="font-sans text-[9px] tracking-[0.25em] uppercase text-ink-400 font-semibold mt-2">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Scroll indicator ── */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 opacity-40">
        <span className="font-sans text-[8px] tracking-[0.4em] text-ink-400 uppercase font-semibold">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-champagne-400 to-transparent" />
      </div>
    </section>
  )
}

