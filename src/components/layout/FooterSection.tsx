import Link from 'next/link'

export default function FooterSection() {
  return (
    <footer className="bg-cream-200 border-t border-champagne-300/30 py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <img
                src="/images/logo.png"
                alt="MigiJames Logo"
                className="h-12 w-auto object-contain mix-blend-multiply opacity-95"
              />
              <div>
                <div className="font-serif text-xl text-ink-800 font-bold">
                  <em className="text-champagne-600 not-italic">Migi</em>James
                </div>
                <p className="font-sans text-[10px] tracking-[0.25em] text-ink-500 uppercase font-semibold">
                  Sacred Alchemical Jewelry
                </p>
              </div>
            </div>
            <p className="font-sans text-[13px] text-ink-600 leading-relaxed font-thai">
              ไม่ใช่แค่ขายเครื่องประดับ<br />
              เราออกแบบพลังงานเฉพาะบุคคล
            </p>
          </div>

          <div>
            <div className="font-sans text-[10px] tracking-[0.25em] uppercase text-champagne-600 font-bold mb-5">
              Navigation
            </div>
            <ul className="space-y-3">
              {[
                { label: 'Collections', href: '/#collections' },
                { label: 'Bespoke',     href: '/#bespoke' },
                { label: 'Astro Match', href: '/#astro-match' },
                { label: 'Reviews',     href: '/reviews' },
                { label: 'Our Story',   href: '/#story' },
                { label: 'Booking',     href: '/#booking' },
                { label: 'Track Order', href: '/tracker' },
              ].map(item => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="font-sans text-[14px] tracking-[0.1em] text-ink-600
                               hover:text-champagne-600 transition-colors duration-300 font-semibold"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="font-sans text-[10px] tracking-[0.25em] uppercase text-champagne-600 font-bold mb-5">
              ติดต่อ
            </div>
            <div className="space-y-3 font-sans text-[13px] text-ink-600 font-thai">
              <p>Line: <strong className="text-ink-800">@migijames</strong></p>
              <p>Instagram: <strong className="text-ink-800">@migijames</strong></p>
              <p>Website: <strong className="text-ink-800">migijames.com</strong></p>
            </div>
          </div>
        </div>

        <div className="border-t border-champagne-200/50 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-sans text-[13px] text-ink-500 font-thai">
            © 2026 MigiJames. All rights reserved.
          </p>
          <p className="font-sans text-[12px] text-ink-400 italic font-thai">
            Designed with love — Sacred Alchemical Jewelry Since 2018
          </p>
        </div>
      </div>
    </footer>
  )
}

