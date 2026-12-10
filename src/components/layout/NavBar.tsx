'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'

const NAV_ITEMS = [
  { label: 'Collections', href: '/#collections' },
  { label: 'Bespoke', href: '/#bespoke' },
  { label: 'Astro Match', href: '/#astro-match' },
  { label: 'Reviews', href: '/reviews' },
  { label: 'Story', href: '/#story' },
  { label: 'Track Order', href: '/tracker' },
]

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`
        fixed top-0 left-0 right-0 z-50
        transition-all duration-500
        ${scrolled
          ? 'bg-canvas/90 backdrop-blur-md border-b border-hairline py-4'
          : 'bg-transparent py-6'
        }
      `}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Brand Mark */}
        <Link href="/" className="flex items-center gap-3.5 group">
          <img
            src="/images/logo.png"
            alt="MIGI & JAMES Logo"
            className="h-9 w-auto object-contain opacity-95 transition-opacity duration-300 group-hover:opacity-100"
          />
          <div className="flex flex-col leading-none">
            <span className="font-display-atelier text-lg sm:text-xl text-ink tracking-[2.5px]">
              MIGI &amp; JAMES
            </span>
            <span className="font-ui-atelier text-[9px] tracking-[2px] text-ink-muted mt-1">
              Personal Energy Designers
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden lg:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                className="font-ui-atelier text-[11px] tracking-[2px] text-ink-muted hover:text-ink transition-colors duration-300"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-6">
          <Link
            href="/#astro-match"
            className="font-ui-atelier text-[11px] tracking-[2px] text-ink-muted hover:text-ink transition-colors duration-300"
          >
            Energy Blueprint
          </Link>
          <Link
            href="/#booking"
            className="inline-flex items-center justify-center px-6 py-2.5 rounded-[99px] bg-transparent border border-ink text-ink font-ui-atelier text-[11px] tracking-[2px] transition-colors duration-300 hover:bg-ink hover:text-canvas"
          >
            Private Consultation
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden text-ink-muted hover:text-ink transition-colors p-2 rounded-none"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="เปิดเมนู"
          aria-expanded={menuOpen}
          suppressHydrationWarning={true}
        >
          <div className="space-y-1.5">
            <span
              className={`block w-6 h-px bg-current transition-all duration-300 origin-center ${
                menuOpen ? 'rotate-45 translate-y-2' : ''
              }`}
            />
            <span
              className={`block w-4 h-px bg-current transition-all duration-300 ${
                menuOpen ? 'opacity-0 w-0' : ''
              }`}
            />
            <span
              className={`block w-6 h-px bg-current transition-all duration-300 origin-center ${
                menuOpen ? '-rotate-45 -translate-y-2' : ''
              }`}
            />
          </div>
        </button>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="lg:hidden bg-surface-1 border-t border-hairline border-b border-hairline px-6 py-8 space-y-5 rounded-none">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="block font-ui-atelier text-xs tracking-[2px] text-ink-muted hover:text-ink transition-colors duration-300"
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-4 border-t border-hairline flex flex-col gap-4">
            <Link
              href="/#astro-match"
              onClick={() => setMenuOpen(false)}
              className="text-center font-ui-atelier text-xs tracking-[2px] text-ink-muted hover:text-ink py-2 transition-colors duration-300"
            >
              Energy Blueprint
            </Link>
            <Link
              href="/#booking"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center justify-center px-6 py-3 rounded-[99px] bg-transparent border border-ink text-ink font-ui-atelier text-xs tracking-[2px] transition-colors duration-300 hover:bg-ink hover:text-canvas"
            >
              Private Consultation
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
