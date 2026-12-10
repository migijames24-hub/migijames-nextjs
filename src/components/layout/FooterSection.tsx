import Link from 'next/link'

const FOOTER_LINKS = [
  { label: 'Collections', href: '/#collections' },
  { label: 'Bespoke', href: '/#bespoke' },
  { label: 'Astro Match', href: '/#astro-match' },
  { label: 'Reviews', href: '/reviews' },
  { label: 'Our Story', href: '/#story' },
  { label: 'Booking', href: '/#booking' },
  { label: 'Track Order', href: '/tracker' },
]

export default function FooterSection() {
  return (
    <footer className="bg-canvas border-t border-hairline py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 pb-16 border-b border-hairline">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-3.5 mb-5">
              <img
                src="/images/logo.png"
                alt="MIGI & JAMES Logo"
                className="h-10 w-auto object-contain opacity-95"
              />
              <div>
                <div className="font-display-atelier text-xl text-ink tracking-[2.5px]">
                  MIGI &amp; JAMES
                </div>
                <p className="font-ui-atelier text-[10px] tracking-[2px] text-ink-muted mt-1">
                  Personal Energy Designers
                </p>
              </div>
            </div>
            <p className="font-ui text-[13px] font-light text-ink-muted leading-relaxed max-w-xs">
              Because true luxury is living in alignment with who you are.
            </p>
            <p className="font-thai text-[13px] font-light text-ink-muted leading-relaxed mt-3 max-w-xs">
              ออกแบบพลังงานเฉพาะบุคคล เพื่อผู้หญิงที่ก้าวสู่ความสมดุลและ Flow แห่งความเป็นตัวเองอย่างแท้จริง
            </p>
          </div>

          {/* Navigation Column */}
          <div>
            <div className="font-ui-atelier text-[11px] tracking-[2px] text-ink-muted mb-6">
              Navigation
            </div>
            <ul className="space-y-3.5">
              {FOOTER_LINKS.map((item) => (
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
          </div>

          {/* Atelier Contact Column */}
          <div>
            <div className="font-ui-atelier text-[11px] tracking-[2px] text-ink-muted mb-6">
              Private Atelier
            </div>
            <div className="space-y-3.5 font-ui text-[13px] font-light text-ink-muted">
              <p>
                Line Official:{' '}
                <span className="text-ink tracking-wide">@migijames</span>
              </p>
              <p>
                Instagram:{' '}
                <span className="text-ink tracking-wide">@migijames</span>
              </p>
              <p>
                Digital Atelier:{' '}
                <span className="text-ink tracking-wide">migijames.com</span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-ui-atelier text-[10px] tracking-[2px] text-ink-muted">
            © 2026 MIGI &amp; JAMES. All rights reserved.
          </p>
          <p className="font-ui-atelier text-[10px] tracking-[2px] text-ink-muted">
            Personal Energy Designers — Since 2018
          </p>
        </div>
      </div>
    </footer>
  )
}
