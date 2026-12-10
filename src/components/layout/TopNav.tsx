'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'

const CENTER_LINKS = [
  { label: 'Collections', href: '#collections' },
  { label: 'Bespoke', href: '#bespoke' },
  { label: 'Energy Design', href: '#astro-match' },
  { label: 'Philosophy', href: '#philosophy' },
]

export default function TopNav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const isElevated = scrolled || menuOpen

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 h-[65px] transition-all duration-500 ${
        isElevated
          ? 'bg-black/85 backdrop-blur-md text-white border-b border-white/15'
          : 'bg-transparent text-white border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto h-full px-6 md:px-12 flex items-center justify-between">
        {/* Left: Brand Logo & Wordmark */}
        <Link
          href="/"
          className="group inline-flex items-center gap-3 font-display text-sm sm:text-base font-light uppercase tracking-[3.5px] text-white transition-opacity duration-300 hover:opacity-85 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
        >
          <img
            src="/images/logo.png"
            alt="MIGI & JAMES Logo"
            className="h-8 w-auto object-contain rounded-none opacity-95 transition-opacity duration-300 group-hover:opacity-100"
          />
          <span>MIGI &amp; JAMES</span>
        </Link>

        {/* Center: Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-8">
          {CENTER_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="font-ui text-[12px] font-light uppercase tracking-[2px] text-white/80 hover:text-white transition-colors duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Private Atelier Trigger + Mobile Toggle */}
        <div className="flex items-center gap-4">
          <a
            href="#booking"
            className="hidden md:inline-flex items-center justify-center px-5 py-2 rounded-[99px] bg-transparent border border-white/75 text-white font-ui text-[11px] font-normal uppercase tracking-[2px] transition-colors duration-300 hover:bg-white hover:text-[#0A0A0A] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            Private Atelier
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            suppressHydrationWarning
            className="md:hidden p-2 rounded-none text-white hover:text-white/70 transition-colors duration-300 focus:outline-none focus-visible:ring-1 focus-visible:ring-white"
          >
            <div className="w-6 flex flex-col gap-1.5">
              <span
                className={`block h-px w-full bg-current transition-transform duration-300 origin-center ${
                  menuOpen ? 'translate-y-[7px] rotate-45' : ''
                }`}
              />
              <span
                className={`block h-px w-full bg-current transition-opacity duration-300 ${
                  menuOpen ? 'opacity-0' : 'opacity-100'
                }`}
              />
              <span
                className={`block h-px w-full bg-current transition-transform duration-300 origin-center ${
                  menuOpen ? '-translate-y-[7px] -rotate-45' : ''
                }`}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Full-Screen Menu (0px border-radius, zero drop shadow) */}
      {menuOpen && (
        <div className="md:hidden fixed inset-x-0 top-[65px] bottom-0 bg-black/95 backdrop-blur-md text-white border-t border-white/15 rounded-none px-6 py-10 flex flex-col justify-between z-40 shadow-none">
          <nav
            aria-label="Mobile Navigation"
            className="flex flex-col divide-y divide-white/15 border-y border-white/15"
          >
            {CENTER_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="py-5 font-ui text-[12px] font-light uppercase tracking-[2px] text-white/85 hover:text-white transition-colors duration-300"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="pt-8">
            <a
              href="#booking"
              onClick={() => setMenuOpen(false)}
              className="w-full inline-flex items-center justify-center px-6 py-3.5 rounded-[99px] bg-transparent border border-white text-white font-ui text-[12px] font-normal uppercase tracking-[2px] transition-colors duration-300 hover:bg-white hover:text-[#0A0A0A]"
            >
              Private Atelier
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
