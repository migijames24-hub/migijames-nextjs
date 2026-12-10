'use client'

import { useState } from 'react'
import { buildAstroMatchResult } from '@/lib/astro'
import type { AstroMatchClientResult, DestinyFocus } from '@/types'
import {
  Coins,
  Heart,
  Leaf,
  Crown,
  TrendingUp,
  Wind,
  Sun,
  MessageCircle,
  Sparkles,
  Calendar,
  Clock,
  User,
  Gem,
  CheckCircle,
  Compass,
} from 'lucide-react'

// ── 9 Energy Alignment Focus Options ────────────────────────────────
const FOCUS_OPTIONS: { value: DestinyFocus; label: string; sub: string; icon: any }[] = [
  { value: 'money', label: 'Abundance & Flow', sub: 'ความมั่งคั่งและการไหลเวียนของโอกาส', icon: Coins },
  { value: 'love', label: 'Relational Harmony', sub: 'ความสัมพันธ์ที่มั่นคงและลึกซึ้ง', icon: Heart },
  { value: 'health', label: 'Vitality & Balance', sub: 'การฟื้นฟูสมดุลกายและใจ', icon: Leaf },
  { value: 'career', label: 'Executive Growth', sub: 'ความก้าวหน้าและวิสัยทัศน์การทำงาน', icon: TrendingUp },
  { value: 'power', label: 'Sovereign Presence', sub: 'ภาวะผู้นำ ความสง่างาม และบารมี', icon: Crown },
  { value: 'inner-peace', label: 'Inner Stillness', sub: 'ความสงบนิ่งท่ามกลางการตัดสินใจ', icon: Wind },
  { value: 'confidence', label: 'Self-Alignment', sub: 'ความมั่นใจและความชัดเจนในตัวตน', icon: Sun },
  { value: 'communication', label: 'Articulate Influence', sub: 'การสื่อสารและการเจรจาที่ทรงพลัง', icon: MessageCircle },
  { value: 'spiritual', label: 'Intuitive Clarity', sub: 'สัญชาตญาณและปัญญาหยั่งรู้ภายใน', icon: Sparkles },
]

// ── Birth Time Options ──────────────────────────────────────────────
const TIME_OPTIONS = [
  { value: 'unknown', label: 'ไม่ระบุ / ไม่แน่ใจ', desc: 'วิเคราะห์ตามเกณฑ์พลังงานพื้นฐาน' },
  { value: 'morning', label: 'รุ่งอรุณ - เช้า (06:00 - 12:00)', desc: 'พลังงานแห่งการริเริ่มและความชัดเจน' },
  { value: 'afternoon', label: 'กลางวัน - บ่าย (12:00 - 18:00)', desc: 'พลังงานขับเคลื่อนและการลงมือทำ' },
  { value: 'evening', label: 'เย็น - พลบค่ำ (18:00 - 24:00)', desc: 'พลังงานแห่งการเจรจาและการไตร่ตรอง' },
  { value: 'night', label: 'ดึก - ก่อนรุ่งสาง (00:00 - 06:00)', desc: 'พลังงานหยิน ความลึกซึ้ง และความสงบ' },
]

// ── Gender Options ──────────────────────────────────────────────────
const GENDER_OPTIONS = [
  { value: 'female', label: 'หญิง' },
  { value: 'male', label: 'ชาย' },
  { value: 'lgbtq', label: 'LGBTQ+' },
  { value: 'unspecified', label: 'ไม่ระบุ' },
]

export default function AstroMatchSection() {
  const [birthdate, setBirthdate] = useState('')
  const [birthtime, setBirthtime] = useState('unknown')
  const [gender, setGender] = useState('unspecified')
  const [focus, setFocus] = useState<DestinyFocus>('money')

  const [result, setResult] = useState<AstroMatchClientResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [showReport, setShowReport] = useState(false)

  // States for saving report to database
  const [saveName, setSaveName] = useState('')
  const [savePhone, setSavePhone] = useState('')
  const [saveLoading, setSaveLoading] = useState(false)
  const [saveSuccess, setSaveSuccess] = useState(false)
  const [saveError, setSaveError] = useState('')

  const handleAnalyze = () => {
    if (!birthdate) return
    setLoading(true)
    setShowReport(false)
    setSaveSuccess(false)
    setSaveError('')

    setTimeout(() => {
      const date = new Date(birthdate)
      const res = buildAstroMatchResult(date, focus, birthtime, gender)
      setResult(res)
      setLoading(false)
      setShowReport(true)

      // Smooth scroll to the result
      setTimeout(() => {
        const element = document.getElementById('destiny-report-root')
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      }, 100)
    }, 1500)
  }

  const handleSaveReport = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!saveName || !savePhone || !birthdate) return
    setSaveLoading(true)
    setSaveError('')
    setSaveSuccess(false)
    try {
      const res = await fetch('/api/astro-match', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          birthdate,
          goal: focus,
          name: saveName,
          phone: savePhone,
        }),
      })
      const data = await res.json()
      if (data.success) {
        setSaveSuccess(true)
      } else {
        setSaveError(data.error || 'เกิดข้อผิดพลาดในการบันทึกข้อมูลการวิเคราะห์')
      }
    } catch (err: any) {
      setSaveError(err.message || 'เกิดข้อผิดพลาดในการเชื่อมต่อเซิร์ฟเวอร์')
    } finally {
      setSaveLoading(false)
    }
  }

  return (
    <section id="astro-match" className="bg-canvas border-t border-hairline py-24 md:py-32 px-6 relative">
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Main Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <div className="font-ui-atelier text-[11px] text-ink-muted flex items-center justify-center gap-4 mb-5">
            <span className="w-8 h-px bg-hairline" />
            Discover Your Energy
            <span className="w-8 h-px bg-hairline" />
          </div>
          <h2 className="font-display-atelier text-display-md text-ink mb-6">
            Personal Energy <span className="font-serif-italic">Diagnostic</span>
          </h2>
          <p className="font-ui text-sm font-light text-ink-muted leading-relaxed max-w-xl mx-auto">
            ถอดรหัสโครงสร้างพลังงานส่วนบุคคลจากวันเกิดและเจตจำนงของคุณ เพื่อค้นหาอัญมณีและคู่คลื่นพลังที่สอดคล้องกับตัวตนและเป้าหมายชีวิตในระดับที่ลึกซึ้งยิ่งขึ้น
          </p>
        </div>

        {/* Dynamic Interactive Input Container */}
        <div className="max-w-4xl mx-auto border border-hairline bg-surface-1 rounded-none shadow-none p-8 md:p-12 lg:p-16 mb-20">
          <div className="text-center mb-12 pb-8 border-b border-ink-subtle">
            <span className="font-display-atelier text-lg text-ink block mb-2">
              Initial Energy Parameters
            </span>
            <p className="font-ui text-xs font-light text-ink-muted">
              ข้อมูลเบื้องต้นใช้เพื่อการประมวลผลคลื่นพลังงานเฉพาะบุคคลเท่านั้น
            </p>
          </div>

          <div className="space-y-10">
            {/* Input Grid 1: Basic Info */}
            <div className="grid md:grid-cols-3 gap-6">
              {/* Birthdate */}
              <div className="space-y-2.5">
                <label className="flex items-center gap-2 font-ui-atelier text-[11px] text-ink">
                  <Calendar className="w-3.5 h-3.5 text-ink-muted" strokeWidth={1.5} />
                  วันเดือนปีเกิดของคุณ
                </label>
                <input
                  type="date"
                  value={birthdate}
                  onChange={e => setBirthdate(e.target.value)}
                  className="input rounded-none bg-canvas border border-hairline text-ink focus:border-ink"
                  suppressHydrationWarning={true}
                />
              </div>

              {/* Birthtime */}
              <div className="space-y-2.5">
                <label className="flex items-center gap-2 font-ui-atelier text-[11px] text-ink">
                  <Clock className="w-3.5 h-3.5 text-ink-muted" strokeWidth={1.5} />
                  ช่วงเวลาที่ถือกำเนิด
                </label>
                <select
                  value={birthtime}
                  onChange={e => setBirthtime(e.target.value)}
                  className="input rounded-none bg-canvas border border-hairline text-ink focus:border-ink appearance-none"
                  suppressHydrationWarning={true}
                >
                  {TIME_OPTIONS.map(opt => (
                    <option key={opt.value} value={opt.value} className="bg-surface-1 text-ink">
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Gender */}
              <div className="space-y-2.5">
                <label className="flex items-center gap-2 font-ui-atelier text-[11px] text-ink">
                  <User className="w-3.5 h-3.5 text-ink-muted" strokeWidth={1.5} />
                  อัตลักษณ์ (ไม่บังคับ)
                </label>
                <div className="grid grid-cols-4 gap-1.5">
                  {GENDER_OPTIONS.map(opt => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setGender(opt.value)}
                      className={`
                        font-ui-atelier text-[10px] py-3.5 rounded-none border text-center transition-colors duration-200
                        ${gender === opt.value
                          ? 'border-ink bg-ink text-canvas'
                          : 'border-hairline bg-canvas text-ink-muted hover:border-ink/50 hover:text-ink'
                        }
                      `}
                      suppressHydrationWarning={true}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Input Grid 2: 9 Focus Energies Selection */}
            <div className="space-y-5 pt-4 border-t border-ink-subtle">
              <label className="block font-ui-atelier text-[11px] text-ink text-center mb-6">
                เลือกมิติพลังงานที่คุณต้องการจัดสมดุลและยกระดับในขณะนี้
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {FOCUS_OPTIONS.map(opt => {
                  const IconComponent = opt.icon
                  const isSelected = focus === opt.value
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setFocus(opt.value)}
                      className={`
                        p-5 rounded-none border text-left transition-colors duration-200 flex flex-col gap-3 relative
                        ${isSelected
                          ? 'border-ink bg-canvas text-ink'
                          : 'border-hairline bg-canvas/40 text-ink-muted hover:border-ink/50 hover:text-ink'
                        }
                      `}
                      suppressHydrationWarning={true}
                    >
                      <div className="flex items-center justify-between w-full">
                        <div
                          className={`w-8 h-8 rounded-none border flex items-center justify-center transition-colors duration-200
                          ${isSelected ? 'border-ink text-ink' : 'border-hairline text-ink-muted'}`}
                        >
                          <IconComponent className="w-4 h-4" strokeWidth={1.5} />
                        </div>
                        {isSelected && <span className="w-2 h-2 bg-ink rounded-none" />}
                      </div>
                      <div>
                        <div className="font-display-atelier text-sm text-ink">{opt.label}</div>
                        <div className="font-ui text-xs font-light text-ink-muted mt-1 leading-snug">
                          {opt.sub}
                        </div>
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Submit Action */}
            <div className="text-center pt-6 flex justify-center">
              <button
                type="button"
                onClick={handleAnalyze}
                disabled={!birthdate || loading}
                className={`
                  inline-flex items-center justify-center gap-2.5 w-full max-w-[360px] sm:w-auto sm:min-w-[320px]
                  py-4 px-8 rounded-[99px] bg-transparent border border-ink text-ink
                  font-ui-atelier text-xs transition-colors duration-300
                  hover:bg-ink hover:text-canvas
                  focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface-1
                  disabled:opacity-40 disabled:cursor-not-allowed
                  ${loading ? 'animate-pulse' : ''}
                `}
                suppressHydrationWarning={true}
              >
                {loading ? (
                  <>
                    <Sparkles className="w-4 h-4 animate-spin" strokeWidth={1.5} />
                    Calculating Energy Profile...
                  </>
                ) : (
                  <>
                    <Compass className="w-4 h-4" strokeWidth={1.5} />
                    Discover Your Energy Profile
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* ── Personalized Energy & Gemstone Alignment Report ──────────────── */}
        {showReport && result && (
          <div id="destiny-report-root" className="max-w-4xl mx-auto space-y-12 animate-fade-in scroll-mt-10">
            {/* Stage 1: Energy Analysis Grid */}
            <div className="border border-hairline bg-surface-1 rounded-none shadow-none p-8 md:p-12">
              <div className="text-center mb-10 pb-6 border-b border-ink-subtle">
                <span className="font-ui-atelier text-[11px] text-ink-muted block mb-2">
                  Part I · Energy Profile Matrix
                </span>
                <h3 className="font-display-atelier text-2xl text-ink">
                  โครงสร้างพลังงานเฉพาะบุคคล
                </h3>
              </div>

              {/* Grid Contents */}
              <div className="grid md:grid-cols-2 gap-8 items-start">
                {/* Left: Star signs & elements */}
                <div className="space-y-6">
                  <div className="flex gap-4 p-5 bg-canvas border border-hairline rounded-none">
                    <div className="w-12 h-12 rounded-none border border-hairline bg-surface-1 flex items-center justify-center text-ink flex-shrink-0 font-display-atelier text-xl">
                      {result.zodiac.sign.charAt(4)}
                    </div>
                    <div>
                      <div className="font-ui-atelier text-[10px] text-ink-muted">
                        Zodiac Signature
                      </div>
                      <div className="font-display-atelier text-xl text-ink mt-1">
                        {result.zodiac.sign}
                      </div>
                      <div className="font-ui text-xs font-light text-ink-muted mt-1.5 flex flex-wrap items-center gap-2">
                        <span>
                          ธาตุ: <strong className="text-ink font-normal">{result.zodiac.element}</strong>
                        </span>
                        <span className="text-ink-subtle">·</span>
                        <span>
                          ดาวครองเรือน:{' '}
                          <strong className="text-ink font-normal">{result.zodiac.ruling_planet}</strong>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Yin / Yang Balance Card */}
                  <div className="p-5 bg-canvas border border-hairline rounded-none space-y-3">
                    <div className="flex items-center gap-2 font-ui-atelier text-[11px] text-ink">
                      <span className="w-1.5 h-1.5 bg-ink rounded-none" />
                      Energy Flow: {result.yin_yang.type}
                    </div>
                    <p className="font-ui text-xs font-light text-ink-muted leading-relaxed p-4 bg-surface-1 border border-ink-subtle rounded-none">
                      {result.yin_yang.description}
                    </p>
                  </div>
                </div>

                {/* Right: Simulated 5-Dimension Life Energy Levels */}
                <div className="space-y-5 p-5 bg-canvas border border-hairline rounded-none">
                  <div className="font-ui-atelier text-[11px] text-ink mb-2">
                    5-Dimension Energy Alignment
                  </div>

                  <div className="space-y-4">
                    {result.life_energy_levels.map((level, i) => (
                      <div key={i} className="space-y-1.5">
                        <div className="flex justify-between font-ui text-xs font-light text-ink-muted">
                          <span>{level.label}</span>
                          <span className="font-ui-atelier text-ink">{level.value}%</span>
                        </div>
                        <div className="h-1.5 w-full bg-ink-subtle rounded-none overflow-hidden">
                          <div
                            className="h-full bg-ink rounded-none transition-all duration-1000 ease-out"
                            style={{ width: `${level.value}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Stage 2: Editorial-style 5-Step Alignment Report */}
            <div className="border border-hairline bg-surface-1 rounded-none shadow-none p-8 md:p-12 lg:p-16 space-y-16">
              {/* Report Cover / Header */}
              <div className="text-center border-b border-hairline pb-12">
                <span className="font-ui-atelier text-[10px] text-ink-muted block mb-4">
                  Personalized Energy Design Dossier
                </span>
                <h2 className="font-display-atelier text-3xl md:text-4xl text-ink leading-normal">
                  รายงานการออกแบบพลังงานและอัญมณี
                  <br className="hidden md:block" />
                  <span className="font-serif-italic">Living in Alignment</span>
                </h2>
                <div className="font-ui text-xs font-light text-ink-muted mt-5 flex flex-wrap items-center justify-center gap-3">
                  <span>สำหรับ: ผู้รับคำปรึกษาเฉพาะบุคคล</span>
                  <span className="text-ink-subtle">·</span>
                  <span>
                    มิติพลังงานหลัก: {FOCUS_OPTIONS.find(o => o.value === focus)?.label}
                  </span>
                </div>
              </div>

              {/* Step 1: Inner Reflection */}
              <div className="space-y-4 max-w-2xl mx-auto">
                <div className="flex items-baseline gap-4">
                  <span className="font-display-atelier text-2xl text-ink-muted">01.</span>
                  <h4 className="font-display-atelier text-lg text-ink">
                    Inner Reflection — ความสมดุลภายในของตัวตน
                  </h4>
                </div>
                <div className="pl-10 space-y-4">
                  <div className="p-5 bg-canvas border-l border-ink rounded-none font-serif-italic text-base text-ink leading-relaxed">
                    &ldquo;Because true luxury is living in alignment with who you are — เมื่อพลังงานภายในนิ่งและชัดเจน โอกาสภายนอกจะตอบรับอย่างเป็นธรรมชาติ&rdquo;
                  </div>
                  <p className="font-ui text-xs font-light text-ink-muted leading-relaxed">
                    แกนพลังงานที่สำคัญที่สุดของคุณในห้วงเวลานี้คือ
                    <strong className="text-ink font-normal block mt-2 mb-1 text-sm">
                      {result.soul_resonance.deep_need}
                    </strong>
                    {result.soul_resonance.description}
                  </p>
                </div>
              </div>

              {/* Step 2: Energy Insight */}
              <div className="space-y-4 max-w-2xl mx-auto">
                <div className="flex items-baseline gap-4">
                  <span className="font-display-atelier text-2xl text-ink-muted">02.</span>
                  <h4 className="font-display-atelier text-lg text-ink">
                    Energy Insight — ลักษณะคลื่นพลังงานประจำตัว
                  </h4>
                </div>
                <div className="pl-10 space-y-3 font-ui text-xs font-light text-ink-muted leading-relaxed">
                  <p className="font-serif-italic text-sm text-ink mb-3">
                    &ldquo;{result.zodiac.personality}&rdquo;
                  </p>
                  <p>{result.personal_message}</p>
                  <p>
                    โครงสร้างพลังงานตามธรรมชาติของคุณพร้อมสำหรับการยกระดับสู่ Flow ที่มั่นคง เมื่อได้รับการออกแบบให้สอดรับกับเจตจำนงและจังหวะชีวิตในปัจจุบัน
                  </p>
                </div>
              </div>

              {/* Step 3: Gemstone Selection & Placement */}
              <div className="space-y-8 max-w-2xl mx-auto border-t border-b border-hairline py-10">
                <div className="space-y-4">
                  <div className="flex items-baseline gap-4">
                    <span className="font-display-atelier text-2xl text-ink-muted">03.</span>
                    <h4 className="font-display-atelier text-lg text-ink">
                      Gemstone &amp; Placement — อัญมณีและการจัดวางพลังงาน
                    </h4>
                  </div>

                  <div className="pl-10 space-y-6">
                    <p className="font-ui text-xs font-light text-ink-muted leading-relaxed">
                      จากโครงสร้างพลังงานของคุณ แนะนำให้ใช้ความบริสุทธิ์ของ{' '}
                      <span className="text-ink">Natural Diamond</span> เป็นแกนกลางแห่งความชัดเจน ร่วมกับอัญมณีที่สอดประสานกับคลื่นพลังของคุณดังนี้:
                    </p>

                    {/* Recommended Stones Cards */}
                    <div className="grid sm:grid-cols-3 gap-4">
                      {result.recommended_stones.map((stone) => {
                        const IconElement = stone.emoji || Gem
                        return (
                          <div
                            key={stone.name}
                            className="p-5 border border-hairline bg-canvas rounded-none shadow-none hover:border-ink/50 transition-colors duration-300"
                          >
                            <div className="w-8 h-8 rounded-none border border-hairline bg-surface-1 flex items-center justify-center text-ink mb-4">
                              <IconElement className="w-4 h-4" strokeWidth={1.5} />
                            </div>
                            <div className="font-display-atelier text-sm text-ink mb-1.5">
                              {stone.name}
                            </div>
                            <div className="font-ui text-[11px] font-light text-ink-muted leading-relaxed mb-4 min-h-[36px]">
                              {stone.benefit}
                            </div>

                            <div className="flex items-center justify-between pt-3 border-t border-ink-subtle font-ui-atelier text-[9px] text-ink-muted">
                              <span>Resonance</span>
                              <div className="flex gap-1">
                                {Array.from({ length: 3 }).map((_, idx) => (
                                  <span
                                    key={idx}
                                    className={`w-1.5 h-1.5 rounded-none ${
                                      idx < stone.power_level ? 'bg-ink' : 'bg-ink-subtle'
                                    }`}
                                  />
                                ))}
                              </div>
                            </div>
                          </div>
                        )
                      })}
                    </div>

                    {/* Finger Energy Placement */}
                    <div className="p-5 border border-hairline bg-canvas rounded-none shadow-none flex gap-4 items-start">
                      <div className="w-10 h-10 rounded-none border border-hairline bg-surface-1 flex items-center justify-center text-ink flex-shrink-0">
                        <Gem className="w-5 h-5" strokeWidth={1.5} />
                      </div>
                      <div className="space-y-2">
                        <div className="font-display-atelier text-sm text-ink">
                          ตำแหน่งสวมใส่แนะนำ: {result.finger_guidance.finger} {result.finger_guidance.hand}
                        </div>
                        <div className="font-ui-atelier text-[10px] text-ink-muted">
                          Alignment Focus: {result.finger_guidance.energy}
                        </div>
                        <p className="font-ui text-xs font-light text-ink-muted leading-relaxed">
                          {result.finger_guidance.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Step 4: Daily Alignment Practice */}
              <div className="space-y-4 max-w-2xl mx-auto">
                <div className="flex items-baseline gap-4">
                  <span className="font-display-atelier text-2xl text-ink-muted">04.</span>
                  <h4 className="font-display-atelier text-lg text-ink">
                    Daily Alignment — แนวทางปฏิบัติเพื่อความสอดคล้อง
                  </h4>
                </div>
                <div className="pl-10 space-y-6">
                  <p className="font-ui text-xs font-light text-ink-muted leading-relaxed">
                    เครื่องประดับจาก MIGI &amp; JAMES ถูกออกแบบให้เป็นจุดยึดเหนี่ยวสติและพลังงานประจำวัน ซึ่งจะทำงานร่วมกับความคิด คำพูด และการกระทำของคุณอย่างสมบูรณ์:
                  </p>

                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="p-4 border border-hairline rounded-none bg-canvas space-y-2">
                      <div className="font-ui-atelier text-[11px] text-ink">
                        Mind Resonance
                      </div>
                      <p className="font-ui text-xs font-light text-ink-muted leading-relaxed">
                        {result.sacred_practice.thought}
                      </p>
                    </div>

                    <div className="p-4 border border-hairline rounded-none bg-canvas space-y-2">
                      <div className="font-ui-atelier text-[11px] text-ink">
                        Vocal Frequency
                      </div>
                      <p className="font-ui text-xs font-light text-ink-muted leading-relaxed">
                        {result.sacred_practice.speech}
                      </p>
                    </div>

                    <div className="p-4 border border-hairline rounded-none bg-canvas space-y-2">
                      <div className="font-ui-atelier text-[11px] text-ink">
                        Action Wave
                      </div>
                      <p className="font-ui text-xs font-light text-ink-muted leading-relaxed">
                        {result.sacred_practice.action}
                      </p>
                    </div>
                  </div>

                  {/* Energy Cleansing */}
                  <div className="p-5 bg-canvas border border-hairline rounded-none space-y-2 font-ui text-xs font-light text-ink-muted leading-relaxed">
                    <span className="font-ui-atelier text-[11px] text-ink block">
                      Mindful Reset Ritual
                    </span>
                    {result.sacred_practice.ritual} การสงบนิ่ง กำหนดลมหายใจ และทบทวนความตั้งใจในทุกค่ำคืน จะช่วยรักษาความชัดเจนของพลังงานและความสง่างามภายในอยู่เสมอ
                  </div>
                </div>
              </div>

              {/* Save Aligned Report Form */}
              <div className="max-w-2xl mx-auto border border-hairline bg-canvas rounded-none shadow-none p-6 md:p-8">
                <div className="text-center mb-6">
                  <div className="font-ui-atelier text-[10px] text-ink-muted mb-2">
                    Archive Your Profile
                  </div>
                  <h4 className="font-display-atelier text-lg text-ink">
                    บันทึกแผนผังพลังงานส่วนบุคคล
                  </h4>
                  <p className="font-ui text-xs font-light text-ink-muted mt-1.5 max-w-md mx-auto">
                    บันทึกรายงานการวิเคราะห์นี้เพื่อให้ Personal Energy Designers ของ MIGI &amp; JAMES ใช้เป็นข้อมูลอ้างอิงในการออกแบบชิ้นงานเฉพาะคุณ
                  </p>
                </div>

                {saveSuccess ? (
                  <div className="p-6 border border-ink bg-surface-1 rounded-none text-center space-y-3 animate-fade-in">
                    <div className="w-10 h-10 rounded-none border border-hairline bg-canvas flex items-center justify-center text-ink mx-auto">
                      <CheckCircle className="w-5 h-5" strokeWidth={1.5} />
                    </div>
                    <div className="font-display-atelier text-base text-ink">
                      บันทึกข้อมูลพลังงานเรียบร้อยแล้ว
                    </div>
                    <p className="font-ui text-xs font-light text-ink-muted leading-relaxed max-w-sm mx-auto">
                      โปรไฟล์พลังงานของ <strong className="text-ink font-normal">{saveName}</strong> ได้รับการบันทึกเข้าสู่ระบบของ MIGI &amp; JAMES เรียบร้อยแล้ว ทีมดีไซเนอร์พร้อมดูแลคุณในขั้นตอนถัดไปค่ะ
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSaveReport} className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      {/* Name input */}
                      <div className="space-y-2">
                        <label className="block font-ui-atelier text-[11px] text-ink">
                          ชื่อของคุณ
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="เช่น คุณณิชา"
                          value={saveName}
                          onChange={e => setSaveName(e.target.value)}
                          className="input rounded-none bg-surface-1 border border-hairline text-ink placeholder:text-ink-muted focus:border-ink h-11"
                        />
                      </div>

                      {/* Phone input */}
                      <div className="space-y-2">
                        <label className="block font-ui-atelier text-[11px] text-ink">
                          เบอร์โทรศัพท์ของคุณ
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="เช่น 0891234567"
                          value={savePhone}
                          onChange={e => setSavePhone(e.target.value)}
                          className="input rounded-none bg-surface-1 border border-hairline text-ink placeholder:text-ink-muted focus:border-ink h-11"
                        />
                      </div>
                    </div>

                    {saveError && (
                      <p className="font-ui text-xs font-light text-ink text-center bg-surface-1 border border-hairline rounded-none py-2.5 px-3">
                        {saveError}
                      </p>
                    )}

                    <div className="text-center pt-3 flex justify-center">
                      <button
                        type="submit"
                        disabled={saveLoading || !saveName || !savePhone}
                        className="inline-flex items-center justify-center gap-2 w-full max-w-[300px] sm:w-auto sm:min-w-[260px] py-3.5 px-7 rounded-[99px] bg-transparent border border-ink text-ink font-ui-atelier text-xs transition-colors duration-300 hover:bg-ink hover:text-canvas focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        {saveLoading ? (
                          <>
                            <Sparkles className="w-3.5 h-3.5 animate-spin" strokeWidth={1.5} />
                            Saving Energy Profile...
                          </>
                        ) : (
                          <>
                            <Gem className="w-3.5 h-3.5" strokeWidth={1.5} />
                            Save Energy Profile
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>

              {/* Step 5: Private Atelier Invitation */}
              <div className="space-y-5 max-w-2xl mx-auto border-t border-hairline pt-12 text-center">
                <div className="flex items-baseline justify-center gap-3 mb-2">
                  <span className="font-display-atelier text-2xl text-ink-muted">05.</span>
                  <h4 className="font-display-atelier text-lg text-ink">
                    Private Atelier Invitation
                  </h4>
                </div>

                <p className="font-ui text-xs font-light text-ink-muted leading-relaxed max-w-md mx-auto mb-8">
                  &ldquo;อัญมณีจะสะท้อนคุณค่าสูงสุดเมื่อได้รับการออกแบบและเจียระไนให้สอดคล้องกับพลังงานและบุคลิกภาพเฉพาะตัวของคุณอย่างแท้จริง&rdquo;
                </p>

                {/* Atelier Consultation Card */}
                <div className="max-w-md mx-auto p-8 border border-hairline bg-canvas rounded-none shadow-none">
                  <span className="font-ui-atelier text-[10px] text-ink-muted block mb-3">
                    1:1 Personal Energy Design
                  </span>
                  <h5 className="font-display-atelier text-xl text-ink mb-4">
                    Bespoke Creation Session
                  </h5>
                  <p className="font-ui text-xs font-light text-ink-muted leading-relaxed mb-8">
                    เชิญนัดหมายพบ Personal Energy Designers ของ MIGI &amp; JAMES แบบส่วนตัว เพื่อถอดรหัสโครงสร้างพลังงานเชิงลึกและคัดสรรอัญมณีที่สร้างสรรค์ขึ้นเพื่อคุณเพียงผู้เดียว
                  </p>

                  <div className="flex justify-center w-full">
                    <a
                      href="#booking"
                      className="inline-flex items-center justify-center w-full max-w-[280px] sm:w-auto sm:min-w-[240px] py-3.5 px-7 rounded-[99px] bg-transparent border border-ink text-ink font-ui-atelier text-xs transition-colors duration-300 hover:bg-ink hover:text-canvas focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink"
                    >
                      Book a Private Consultation
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
