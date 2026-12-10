'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'

const CENTER_LINKS = [
  { label: 'Collections', href: '#collections' },
  { label: 'Bespoke', href: '#bespoke' },
  { label: 'Energy Design', href: '#astro-match' },
  { label: 'Philosophy', href: '#story' },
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

  const isLightBar = scrolled || menuOpen

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 h-[65px] transition-all duration-500 ${
        isLightBar
          ? 'bg-white/90 backdrop-blur-md text-[#0A0A0A] border-b border-black/15'
          : 'bg-transparent text-white border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
        {/* Left: Wordmark */}
        <Link
          href="/"
          className={`font-display text-sm sm:text-base font-light uppercase tracking-[3.5px] transition-opacity duration-300 hover:opacity-75 ${
            isLightBar ? 'text-[#0A0A0A]' : 'text-white'
          }`}
        >
          MIGI &amp; JAMES
        </Link>

        {/* Center: Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-8">
          {CENTER_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`font-ui-atelier text-[12px] tracking-[2px] transition-colors duration-300 ${
                isLightBar
                  ? 'text-[#666666] hover:text-[#0A0A0A]'
                  : 'text-white/85 hover:text-white'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Private Atelier Trigger + Mobile Toggle */}
        <div className="flex items-center gap-4">
          <a
            href="#booking"
            className={`hidden md:inline-flex items-center justify-center px-5 py-2 rounded-[99px] bg-transparent border font-ui-atelier text-[11px] tracking-[2px] transition-colors duration-300 ${
              isLightBar
                ? 'border-[#0A0A0A] text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white'
                : 'border-white/60 text-white hover:bg-white hover:text-[#0A0A0A]'
            }`}
          >
            Private Atelier
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            suppressHydrationWarning
            className={`md:hidden p-2 rounded-none transition-colors duration-300 focus:outline-none ${
              isLightBar
                ? 'text-[#0A0A0A] hover:text-[#666666]'
                : 'text-white hover:text-white/70'
            }`}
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

      {/* Mobile Full-Screen Menu (0px border-radius on #FFFFFF) */}
      {menuOpen && (
        <div className="md:hidden fixed inset-x-0 top-[65px] bottom-0 bg-[#FFFFFF] text-[#0A0A0A] border-t border-black/15 rounded-none px-6 py-10 flex flex-col justify-between z-40 shadow-none">
          <nav
            aria-label="Mobile Navigation"
            className="flex flex-col divide-y divide-black/15 border-y border-black/15"
          >
            {CENTER_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="py-5 font-ui-atelier text-[12px] tracking-[2px] text-[#0A0A0A] hover:text-[#666666] transition-colors duration-300"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="pt-8">
            <a
              href="#booking"
              onClick={() => setMenuOpen(false)}
              className="w-full inline-flex items-center justify-center px-6 py-3.5 rounded-[99px] bg-transparent border border-[#0A0A0A] text-[#0A0A0A] font-ui-atelier text-[12px] tracking-[2px] transition-colors duration-300 hover:bg-[#0A0A0A] hover:text-white"
            >
              Private Atelier
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
