'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const DESKTOP_LINKS = [
  { label: 'Philosophy', href: '/philosophy' },
  { label: 'Bespoke', href: '/bespoke' },
  { label: 'Collections', href: '/#collections' },
  { label: 'Energy Design', href: '/#astro-match' },
]

const OVERLAY_LINKS = [
  { index: '01', label: 'Philosophy', subtitle: 'The Four Pillars & Atelier Story', href: '/philosophy' },
  { index: '02', label: 'Bespoke', subtitle: 'The Commissioning Journey', href: '/bespoke' },
  { index: '03', label: 'Collections', subtitle: 'Signature Curated Pieces', href: '/#collections' },
  { index: '04', label: 'Energy Design', subtitle: 'Personal Resonance Assessment', href: '/#astro-match' },
  { index: '05', label: 'Reviews', subtitle: 'Client Reflections', href: '/reviews' },
  { index: '06', label: 'Track Order', subtitle: 'Commission Progress', href: '/tracker' },
]

export default function TopNav() {
  const pathname = usePathname()
  const isHome = pathname === '/'
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  const useDarkHeader = menuOpen || !isHome ? menuOpen : scrolled
  const isLightSurface = !isHome && !menuOpen

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 h-[65px] transition-all duration-500 ${
          menuOpen
            ? 'bg-[#0A0A0A] text-white border-b border-white/15'
            : isLightSurface
              ? 'bg-[#FFFFFF]/95 backdrop-blur-md text-[#0A0A0A] border-b border-black/15'
              : useDarkHeader
                ? 'bg-black/85 backdrop-blur-md text-white border-b border-white/15'
                : 'bg-transparent text-white border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto h-full px-6 md:px-12 flex items-center justify-between">
          {/* Left: MENU Trigger + Brand Logo & Wordmark */}
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              suppressHydrationWarning
              className={`group inline-flex items-center gap-3 py-2 rounded-none transition-colors duration-300 focus:outline-none focus-visible:ring-1 ${
                isLightSurface
                  ? 'text-[#0A0A0A] hover:text-[#666666] focus-visible:ring-[#0A0A0A]'
                  : 'text-white hover:text-white/70 focus-visible:ring-white'
              }`}
            >
              <div className="w-5 flex flex-col gap-[5px]">
                <span
                  className={`block h-px w-full bg-current transition-transform duration-300 origin-center ${
                    menuOpen ? 'translate-y-[3px] rotate-45' : ''
                  }`}
                />
                <span
                  className={`block h-px w-full bg-current transition-transform duration-300 origin-center ${
                    menuOpen ? '-translate-y-[3px] -rotate-45' : ''
                  }`}
                />
              </div>
              <span className="font-ui text-[11px] font-light uppercase tracking-[2px]">
                {menuOpen ? 'Close' : 'Menu'}
              </span>
            </button>

            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className={`group inline-flex items-center gap-3 font-display text-sm sm:text-base font-light uppercase tracking-[3.5px] transition-opacity duration-300 hover:opacity-80 focus-visible:outline-none focus-visible:ring-1 ${
                isLightSurface
                  ? 'text-[#0A0A0A] focus-visible:ring-[#0A0A0A]'
                  : 'text-white focus-visible:ring-white'
              }`}
            >
              <img
                src="/images/logo.png"
                alt="MIGI & JAMES Logo"
                className="h-7 w-auto object-contain rounded-none opacity-95 transition-opacity duration-300 group-hover:opacity-100"
              />
              <span>MIGI &amp; JAMES</span>
            </Link>
          </div>

          {/* Center: Clean Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-8">
            {DESKTOP_LINKS.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`font-ui text-[11px] font-light uppercase tracking-[2px] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-1 ${
                    isLightSurface
                      ? isActive
                        ? 'text-[#0A0A0A] border-b border-[#0A0A0A] pb-0.5'
                        : 'text-[#666666] hover:text-[#0A0A0A] focus-visible:ring-[#0A0A0A]'
                      : isActive
                        ? 'text-white border-b border-white pb-0.5'
                        : 'text-white/80 hover:text-white focus-visible:ring-white'
                  }`}
                >
                  {item.label}
                </Link>
              )
            })}
          </nav>

          {/* Right: Private Atelier Ghost Pill CTA */}
          <div className="flex items-center">
            <Link
              href="/#booking"
              onClick={() => setMenuOpen(false)}
              className={`hidden sm:inline-flex items-center justify-center px-5 py-2 rounded-[99px] bg-transparent border font-ui text-[11px] font-normal uppercase tracking-[2px] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-1 ${
                isLightSurface
                  ? 'border-[#0A0A0A] text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white focus-visible:ring-[#0A0A0A]'
                  : 'border-white/75 text-white hover:bg-white hover:text-[#0A0A0A] focus-visible:ring-white'
              }`}
            >
              Private Atelier
            </Link>
          </div>
        </div>
      </header>

      {/* Rolls-Royce-Inspired Full-Screen Minimal Overlay Menu */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Atelier Navigation Menu"
          className="fixed inset-x-0 top-[65px] bottom-0 z-40 bg-[#0A0A0A] text-white border-t border-white/15 rounded-none shadow-none overflow-y-auto animate-fade-in"
        >
          <div className="max-w-7xl mx-auto min-h-full px-6 md:px-12 py-12 md:py-16 flex flex-col justify-between gap-12">
            <div className="grid lg:grid-cols-12 gap-12 items-start">
              {/* Primary Navigation List */}
              <nav
                aria-label="Full Screen Navigation"
                className="lg:col-span-8 flex flex-col divide-y divide-white/15 border-y border-white/15"
              >
                {OVERLAY_LINKS.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="group py-6 flex items-baseline justify-between gap-6 transition-colors duration-300"
                  >
                    <div className="flex items-baseline gap-6 md:gap-10">
                      <span className="font-ui text-[11px] font-light tracking-[2px] text-white/45 group-hover:text-white transition-colors duration-300">
                        {item.index}
                      </span>
                      <span className="font-display text-2xl sm:text-3xl md:text-4xl font-light uppercase tracking-[2.5px] text-white/90 group-hover:text-white transition-colors duration-300">
                        {item.label}
                      </span>
                    </div>
                    <span className="hidden sm:inline-block font-ui text-[11px] font-light uppercase tracking-[2px] text-white/45 group-hover:text-white/85 transition-colors duration-300">
                      {item.subtitle}
                    </span>
                  </Link>
                ))}
              </nav>

              {/* Editorial Atelier Summary & Private Consultation CTA */}
              <div className="lg:col-span-4 flex flex-col justify-between gap-8 lg:pl-8 lg:border-l lg:border-white/15">
                <div>
                  <p className="font-ui text-[11px] font-light uppercase tracking-[2px] text-white/50 mb-4">
                    Personal Energy Designers
                  </p>
                  <p className="font-display text-2xl font-light uppercase tracking-[2px] text-white leading-snug mb-4">
                    True luxury is living in alignment with who you are.
                  </p>
                  <p className="font-thai text-sm font-light text-white/65 leading-relaxed">
                    ออกแบบพลังงานเฉพาะบุคคล เพื่อผู้หญิงที่ก้าวสู่ความสมดุลและ Flow แห่งความเป็นตัวเองอย่างแท้จริง
                  </p>
                </div>

                <div className="pt-4 border-t border-white/15 flex flex-col gap-4">
                  <Link
                    href="/#booking"
                    onClick={() => setMenuOpen(false)}
                    className="w-full inline-flex items-center justify-center px-6 py-3.5 rounded-[99px] bg-transparent border border-white text-white font-ui text-[11px] font-normal uppercase tracking-[2px] transition-colors duration-300 hover:bg-white hover:text-[#0A0A0A]"
                  >
                    Private Atelier
                  </Link>
                  <Link
                    href="/#astro-match"
                    onClick={() => setMenuOpen(false)}
                    className="w-full inline-flex items-center justify-center px-6 py-3.5 rounded-[99px] bg-transparent border border-white/35 text-white/85 font-ui text-[11px] font-light uppercase tracking-[2px] transition-colors duration-300 hover:border-white hover:text-white"
                  >
                    Discover Your Energy
                  </Link>
                </div>
              </div>
            </div>

            {/* Bottom Metadata Strip */}
            <div className="pt-6 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <p className="font-ui text-[11px] font-light uppercase tracking-[2px] text-white/45">
                MIGI &amp; JAMES — Bangkok Private Atelier
              </p>
              <p className="font-ui text-[11px] font-light uppercase tracking-[2px] text-white/45">
                Line Official: @migijames
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
