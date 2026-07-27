'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'

const NAV_ITEMS = [
  { label: 'Collections', href: '/#collections' },
  { label: 'Bespoke',     href: '/#bespoke' },
  { label: 'Astro Match', href: '/#astro-match' },
  { label: 'Reviews',     href: '/reviews' },
  { label: 'Story',       href: '/#story' },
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
          ? 'bg-cream-100/90 backdrop-blur-md border-b border-champagne-200/50 py-3 shadow-warm-sm'
          : 'bg-transparent py-5'
        }
      `}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <img
            src="/images/logo.png"
            alt="MigiJames Logo"
            className="h-10 w-auto object-contain mix-blend-multiply opacity-95 transition-transform duration-500 group-hover:scale-105"
          />
          <div className="flex flex-col leading-none">
            <span className="font-serif text-2xl tracking-[0.05em] text-ink-800 font-bold
                             group-hover:text-champagne-600 transition-colors duration-300">
              <em className="text-champagne-600 not-italic">Migi</em>James
            </span>
            <span className="font-sans text-[8px] tracking-[0.4em] text-ink-400 uppercase mt-0.5 font-semibold">
              Sacred Alchemical Jewelry
            </span>
          </div>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map(item => (
            <li key={item.label}>
              <Link
                href={item.href}
                className="font-sans text-[10px] tracking-[0.25em] uppercase font-bold
                           text-ink-500 hover:text-champagne-600 transition-colors duration-500"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-6">
          <Link
            href="/#astro-match"
            className="font-sans text-[10px] tracking-[0.2em] uppercase font-bold
                       text-champagne-600 hover:text-champagne-700 transition-colors duration-500 font-thai"
          >
            วิเคราะห์พลังดวงดาว
          </Link>
          <Link
            href="/#booking"
            className="px-5 py-2.5 bg-ink-800 text-cream-50 text-[9px] tracking-[0.2em] uppercase font-bold rounded-sm
                       hover:bg-champagne-600 hover:text-white transition-all duration-500 shadow-warm-sm"
          >
            Request Call
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-ink-600 hover:text-ink-800 transition-colors p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="เปิดเมนู"
          suppressHydrationWarning={true}
        >
          <div className="space-y-1.5">
            <span className={`block w-6 h-px bg-current transition-all duration-300 origin-center
                             ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-4 h-px bg-current transition-all duration-300
                             ${menuOpen ? 'opacity-0 w-0' : ''}`} />
            <span className={`block w-6 h-px bg-current transition-all duration-300 origin-center
                             ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </div>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-cream-100/95 border-t border-champagne-200 px-6 py-6 space-y-4 shadow-warm-md">
          {NAV_ITEMS.map(item => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="block font-sans text-sm tracking-[0.2em] uppercase font-bold text-ink-700
                         hover:text-champagne-600 transition-colors duration-500"
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-2 flex flex-col gap-3">
            <Link
              href="/#astro-match"
              onClick={() => setMenuOpen(false)}
              className="text-center font-sans text-sm tracking-[0.15em] uppercase font-bold text-champagne-600 py-2 font-thai"
            >
              วิเคราะห์พลังดวงดาว
            </Link>
            <Link
              href="/#booking"
              onClick={() => setMenuOpen(false)}
              className="block px-4 py-3.5 bg-ink-800 text-cream-50 text-center text-sm tracking-[0.15em] uppercase font-bold rounded-sm
                         hover:bg-champagne-600 hover:text-white transition-all duration-500"
            >
              Request Call
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}

