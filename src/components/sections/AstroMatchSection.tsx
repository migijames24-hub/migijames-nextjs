'use client'
import { useState } from 'react'
import { buildAstroMatchResult } from '@/lib/astro'
import type { AstroMatchClientResult } from '@/types'

type Purpose = 'money' | 'love' | 'health' | 'power'

import { Coins, Heart, Leaf, Crown } from 'lucide-react'

const PURPOSES: { value: Purpose; label: string; icon: any }[] = [
  { value: 'money',  label: 'เสริมการเงิน',  icon: Coins },
  { value: 'love',   label: 'เสริมความรัก',  icon: Heart },
  { value: 'health', label: 'เสริมสุขภาพ',   icon: Leaf },
  { value: 'power',  label: 'เสริมอำนาจ',    icon: Crown },
]

export default function AstroMatchSection() {
  const [birthdate, setBirthdate] = useState('')
  const [purpose, setPurpose] = useState<Purpose>('money')
  const [result, setResult] = useState<AstroMatchClientResult | null>(null)
  const [loading, setLoading] = useState(false)

  const handleAnalyze = () => {
    if (!birthdate) return
    setLoading(true)
    setTimeout(() => {
      const date = new Date(birthdate)
      const res: AstroMatchClientResult = buildAstroMatchResult(date, purpose)
      setResult(res)
      setLoading(false)
    }, 800)
  }

  return (
    <section id="astro-match" className="bg-cream-100 py-24 md:py-32 px-6 relative overflow-hidden">
      {/* Background radial soft light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-champagne-200/25 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header Grid */}
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center mb-16 md:mb-20">
          <div className="animate-fade-up">
            <div className="text-xs font-semibold tracking-widest uppercase text-champagne-600 flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-champagne-300" />
              Special Feature · Astro Matching
            </div>
            <h2 className="font-prompt text-display-md text-ink-800 font-bold leading-tight mb-6">
              ค้นพบอัญมณีที่ <em className="font-serif-italic text-champagne-600 not-italic">ถูกโฉลกดวงชะตา</em> ของคุณ
            </h2>
            <p className="font-sans text-sm text-ink-600 leading-relaxed max-w-lg">
              ทุกชิ้นงานของ MigiJames เริ่มต้นจากการทำความเข้าใจในพลังงานดวงชะตาเฉพาะบุคคล 
              ระบบจะประเมินราศี ธาตุเจ้าเรือน และดาวครองเรือน เพื่อแนะนำอัญมณีนำทางชีวิตที่ช่วยฟื้นฟูและหนุนนำพลังในด้านที่คุณต้องการมากที่สุด
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4 animate-fade-up">
            {[
              { n: '12', label: 'ราศีดวงชะตา', sub: 'ครบถ้วนแม่นยำตามโหราศาสตร์' },
              { n: '4',  label: 'ธาตุพลังงาน', sub: 'ดิน น้ำ ลม ไฟ บรรจบกัน' },
              { n: '30+', label: 'ชนิดอัญมณีเลอค่า', sub: 'คัดเกรดหายากและบริสุทธิ์สูง' },
              { n: '1:1',  label: 'Bespoke Design', sub: 'ออกแบบขึ้นชิ้นงานเดี่ยวในโลก' },
            ].map(s => (
              <div key={s.label} className="p-6 border border-champagne-200/50 bg-white/70 backdrop-blur-sm rounded-xl text-center shadow-warm-sm hover:border-champagne-400 transition-all duration-300">
                <div className="font-serif text-3xl text-champagne-600 font-bold mb-1">{s.n}</div>
                <div className="font-sans text-[10px] tracking-[0.2em] text-ink-800 uppercase font-semibold mt-1">
                  {s.label}
                </div>
                <div className="font-sans text-[9.5px] text-ink-400 mt-2 leading-relaxed">{s.sub}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Analyzer Card */}
        <div className="border border-champagne-200/80 bg-white/95 rounded-2xl shadow-champagne-sm overflow-hidden animate-fade-up">
          <div className="p-8 md:p-12 lg:p-16 relative">
            <div className="text-center mb-10">
              <span className="font-serif-italic text-lg text-champagne-600 block mb-2">✦ Discover Your Celestial Resonance ✦</span>
              <p className="font-sans text-xs text-ink-400 tracking-wider">ใส่ข้อมูลวันเกิดของคุณเพื่อเปิดตารางวิเคราะห์ดวงชะตาเฉพาะบุคคล</p>
            </div>

            {/* Form Fields */}
            <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto mb-10">
              {/* Date Input */}
              <div className="space-y-3">
                <label className="block font-sans text-xs font-semibold tracking-wider text-ink-800">
                  วันเดือนปีเกิดของคุณ
                </label>
                <input
                  type="date"
                  value={birthdate}
                  onChange={e => setBirthdate(e.target.value)}
                  className="input"
                  suppressHydrationWarning={true}
                />
              </div>

              {/* Purpose Selection */}
              <div className="space-y-3">
                <label className="block font-sans text-xs font-semibold tracking-wider text-ink-800">
                  พลังงานที่ต้องการเน้นเสริมส่ง
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {PURPOSES.map(p => (
                    <button
                      key={p.value}
                      onClick={() => setPurpose(p.value)}
                      className={`
                        font-sans text-xs tracking-wide py-3 px-3 rounded-lg border font-medium flex items-center justify-center gap-2 transition-all duration-300
                        ${purpose === p.value
                          ? 'border-champagne-400 bg-champagne-100/50 text-champagne-700 shadow-sm'
                          : 'border-champagne-200 bg-white text-ink-600 hover:border-champagne-300 hover:bg-cream-50'
                        }
                      `}
                      suppressHydrationWarning={true}
                    >
                      <p.icon className="w-4 h-4" strokeWidth={2} />
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Analyze Button */}
            <div className="text-center mb-12">
              <button
                onClick={handleAnalyze}
                disabled={!birthdate || loading}
                className={`
                  btn-primary min-w-[280px] py-3.5 shadow-warm-sm
                  disabled:opacity-40 disabled:cursor-not-allowed
                  ${loading ? 'animate-pulse' : ''}
                `}
                suppressHydrationWarning={true}
              >
                {loading ? 'กำลังวิเคราะห์ดวงดาวชะตา...' : '🔮 ตรวจสอบอัญมณีคู่ชีวิตของคุณ'}
              </button>
            </div>

            {/* Analysis Results Display */}
            {result && (
              <div className="border-t border-champagne-200/60 pt-12 mt-12 animate-fade-in">
                {/* Zodiac header */}
                <div className="text-center mb-10">
                  <div className="font-serif text-4xl text-ink-800 font-bold mb-3 tracking-wide">
                    ราศี{result.zodiac.sign}
                  </div>
                  <div className="flex items-center justify-center gap-4 mb-4">
                    <span className="badge-collection">
                      ธาตุ{result.zodiac.element}
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-champagne-400" />
                    <span className="font-sans text-xs text-ink-600 font-medium">
                      ดาวประคองหลัก: {result.zodiac.ruling_planet}
                    </span>
                  </div>
                  <p className="font-serif-italic text-lg text-champagne-600 leading-relaxed max-w-md mx-auto">
                    "{result.zodiac.personality}"
                  </p>
                </div>

                {/* Recommended Stones Grid */}
                <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto mb-10">
                  {result.recommended_stones.map((stone, i) => (
                    <div
                      key={stone.name}
                      className="p-6 border border-champagne-200/50 bg-cream-50/70 rounded-xl text-center shadow-warm-sm hover:bg-cream-50 transition-colors"
                    >
                      <div className="mb-4 flex justify-center text-champagne-600 filter drop-shadow-sm">
                        <stone.emoji className="w-10 h-10" strokeWidth={1.5} />
                      </div>
                      <div className="font-serif text-lg text-ink-800 font-bold mb-2">
                        {stone.name}
                      </div>
                      <p className="font-sans text-xs text-ink-600 leading-relaxed mb-4 min-h-[3rem]">
                        {stone.benefit}
                      </p>
                      <div className="flex justify-center gap-1.5 pt-2 border-t border-champagne-200/40">
                        <span className="text-[10px] uppercase font-bold tracking-wider text-ink-400 mr-1">Power Level</span>
                        <div className="flex items-center gap-1">
                          {Array.from({ length: 3 }).map((_, j) => (
                            <span
                              key={j}
                              className={`w-2 h-2 rounded-full
                                ${j < stone.power_level ? 'bg-champagne-500' : 'bg-champagne-200'}`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Master Personalized Message Box */}
                <div className="text-center max-w-2xl mx-auto py-8 px-6 bg-cream-50 border border-champagne-300 rounded-xl shadow-warm-sm">
                  <p className="font-serif-italic text-lg text-ink-800 leading-relaxed mb-6">
                    "{result.personal_message}"
                  </p>
                  <a href="#booking" className="btn-primary min-w-[240px]">
                    นัดหมายออกแบบอัญมณีเฉพาะดวงชะตา 📲
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
