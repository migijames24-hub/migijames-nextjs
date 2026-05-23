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
  HelpCircle,
  CalendarDays,
  Compass,
  Smile
} from 'lucide-react'

// ── 9 Destiny Focus Options ─────────────────────────────────────────
const FOCUS_OPTIONS: { value: DestinyFocus; label: string; sub: string; icon: any }[] = [
  { value: 'money', label: 'เสริมการเงิน', sub: 'ดึงดูดทรัพย์และโชคลาภ', icon: Coins },
  { value: 'love', label: 'เสริมความรัก', sub: 'ความรักที่บริสุทธิ์และมั่นคง', icon: Heart },
  { value: 'health', label: 'เสริมสุขภาพ', sub: 'ฟื้นฟูกายใจให้มีชีวิตชีวา', icon: Leaf },
  { value: 'career', label: 'เสริมการงาน', sub: 'การเติบโตและโอกาสแห่งการงาน', icon: TrendingUp },
  { value: 'power', label: 'เสริมอำนาจบารมี', sub: 'ความเป็นผู้นำและสง่าราศี', icon: Crown },
  { value: 'inner-peace', label: 'ความสงบภายใน', sub: 'ปล่อยวางวิกฤตและความวุ่นวาย', icon: Wind },
  { value: 'confidence', label: 'เสริมความมั่นใจ', sub: 'มองเห็นและเผยออร่าตัวตน', icon: Sun },
  { value: 'communication', label: 'เสริมการสื่อสาร', sub: 'วาจาศักดิ์สิทธิ์และการผูกมิตร', icon: MessageCircle },
  { value: 'spiritual', label: 'Spiritual Connection', sub: 'สัญชาตญาณและปัญญาหยั่งรู้', icon: Sparkles },
]

// ── Birth Time Options ─────────────────────────────────────────────
const TIME_OPTIONS = [
  { value: 'unknown', label: 'ไม่ระบุ / ไม่แน่ใจ', desc: 'วิเคราะห์ตามเกณฑ์ราศีพื้นฐาน' },
  { value: 'morning', label: 'รุ่งอรุณ - เช้า (06:00 - 12:00)', desc: 'กระตุ้นพลังงานการเริ่มต้นสร้างสรรค์' },
  { value: 'afternoon', label: 'กลางวัน - บ่าย (12:00 - 18:00)', desc: 'กระตุ้นพลังงานขับเคลื่อนอันทรงอำนาจ' },
  { value: 'evening', label: 'เย็น - พลบค่ำ (18:00 - 24:00)', desc: 'เสริมพลังการเจรจาและการหยั่งรู้' },
  { value: 'night', label: 'ดึก - ก่อนรุ่งสาง (00:00 - 06:00)', desc: 'เสริมพลังงานหยิน ความลึกซึ้ง และความสงบ' },
]

// ── Gender Options ─────────────────────────────────────────────────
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
    }, 1500) // 1.5s for a more premium, authentic computational feel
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
        setSaveError(data.error || 'เกิดข้อผิดพลาดในการบันทึกข้อมูลดวงชะตา')
      }
    } catch (err: any) {
      setSaveError(err.message || 'เกิดข้อผิดพลาดในการเชื่อมต่อเซิร์ฟเวอร์')
    } finally {
      setSaveLoading(false)
    }
  }

  return (
    <section id="astro-match" className="bg-[#FAF8F5] py-24 md:py-32 px-6 relative overflow-hidden">
      {/* Soft gradient backgrounds for spiritual sanctuary vibe */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-champagne-200/20 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-champagne-100/30 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Main Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <div className="text-xs font-semibold tracking-[0.3em] uppercase text-champagne-600 flex items-center justify-center gap-3 mb-4">
            <span className="w-6 h-px bg-champagne-300" />
            ✦ Discover Your Celestial Resonance ✦
            <span className="w-6 h-px bg-champagne-300" />
          </div>
          <h2 className="font-prompt text-display-md text-ink-800 font-bold leading-tight mb-6">
            <span className="font-serif-italic text-champagne-600 font-normal">Gemstone Destiny Advisor</span>
          </h2>
          <p className="font-sans text-sm text-ink-600 leading-relaxed max-w-xl mx-auto">
            เข้าสู่วิหารแห่งพลังงานดิจิทัล ค้นพบอัญมณีและคู่คลื่นพลังชีวิตเพื่อถักทอดวงชะตาเฉพาะบุคคล 
            วิเคราะห์ลึกซึ้งทั้งราศี ธาตุเจ้าเรือน หยิน-หยาง และแนวทางวิถีปฏิบัติเสริมพลังชีวิตอย่างยั่งยืน
          </p>
        </div>

        {/* Dynamic Interactive Input Container */}
        <div className="max-w-4xl mx-auto border border-champagne-200/60 bg-white/80 backdrop-blur-md rounded-2xl shadow-champagne-sm overflow-hidden p-8 md:p-12 lg:p-16 mb-20">
          <div className="text-center mb-12">
            <span className="font-serif-italic text-lg text-champagne-600 block mb-2">ป้อนข้อมูลพลังงานตั้งต้นของคุณ</span>
            <p className="font-sans text-xs text-ink-400">ระบบจะไม่เก็บข้อมูลส่วนตัวใดๆ ของคุณไว้ เป็นการคำนวณผ่านเกณฑ์พลังงานธรรมชาติขณะนี้</p>
          </div>

          <div className="space-y-10">
            {/* Input Grid 1: Basic Info */}
            <div className="grid md:grid-cols-3 gap-6">
              {/* Birthdate */}
              <div className="space-y-2.5">
                <label className="flex items-center gap-2 font-sans text-xs font-semibold tracking-wider text-ink-800">
                  <Calendar className="w-3.5 h-3.5 text-champagne-500" />
                  วันเดือนปีเกิดของคุณ
                </label>
                <input
                  type="date"
                  value={birthdate}
                  onChange={e => setBirthdate(e.target.value)}
                  className="input w-full px-4 py-3 rounded-lg border border-champagne-200/80 bg-white/50 focus:border-champagne-400 focus:bg-white outline-none transition-all duration-300 font-sans text-sm"
                  suppressHydrationWarning={true}
                />
              </div>

              {/* Birthtime */}
              <div className="space-y-2.5">
                <label className="flex items-center gap-2 font-sans text-xs font-semibold tracking-wider text-ink-800">
                  <Clock className="w-3.5 h-3.5 text-champagne-500" />
                  ช่วงเวลาที่ถือกำเนิด
                </label>
                <select
                  value={birthtime}
                  onChange={e => setBirthtime(e.target.value)}
                  className="input w-full px-4 py-3 rounded-lg border border-champagne-200/80 bg-white/50 focus:border-champagne-400 focus:bg-white outline-none transition-all duration-300 font-sans text-sm appearance-none bg-no-repeat bg-[right_1rem_center]"
                  suppressHydrationWarning={true}
                >
                  {TIME_OPTIONS.map(opt => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Gender */}
              <div className="space-y-2.5">
                <label className="flex items-center gap-2 font-sans text-xs font-semibold tracking-wider text-ink-800">
                  <User className="w-3.5 h-3.5 text-champagne-500" />
                  เพศวิถี (ไม่บังคับ)
                </label>
                <div className="grid grid-cols-4 gap-1.5">
                  {GENDER_OPTIONS.map(opt => (
                    <button
                      key={opt.value}
                      onClick={() => setGender(opt.value)}
                      className={`
                        font-sans text-[11px] py-3.5 rounded-lg border font-medium transition-all duration-300 text-center
                        ${gender === opt.value
                          ? 'border-champagne-400 bg-champagne-100/40 text-champagne-700 font-semibold'
                          : 'border-champagne-200/80 bg-white/50 text-ink-600 hover:border-champagne-300 hover:bg-cream-50'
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
            <div className="space-y-4">
              <label className="block font-sans text-xs font-semibold tracking-wider text-ink-800 text-center mb-6">
                เลือกกระแสพลังงานชีวิตที่คุณต้องการ "น้อมเสริมหนุน" เป็นพิเศษ
              </label>
              
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {FOCUS_OPTIONS.map(opt => {
                  const IconComponent = opt.icon
                  const isSelected = focus === opt.value
                  return (
                    <button
                      key={opt.value}
                      onClick={() => setFocus(opt.value)}
                      className={`
                        p-4 rounded-xl border text-left transition-all duration-300 flex flex-col gap-3 group relative overflow-hidden
                        ${isSelected
                          ? 'border-champagne-400 bg-[#FCFAF7] text-champagne-800 shadow-warm-sm'
                          : 'border-champagne-200/80 bg-white/50 text-ink-600 hover:border-champagne-300 hover:bg-[#FAF8F5]'
                        }
                      `}
                      suppressHydrationWarning={true}
                    >
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors duration-300
                        ${isSelected ? 'bg-champagne-200/50 text-champagne-700' : 'bg-cream-100 text-ink-500 group-hover:text-champagne-600 group-hover:bg-champagne-100/50'}`}>
                        <IconComponent className="w-4 h-4" strokeWidth={1.8} />
                      </div>
                      <div>
                        <div className="font-serif text-sm font-bold tracking-wide">{opt.label}</div>
                        <div className="font-sans text-[10px] text-ink-400 mt-1 leading-snug">{opt.sub}</div>
                      </div>
                      
                      {/* Subtle accent border on active */}
                      {isSelected && (
                        <div className="absolute top-0 right-0 w-8 h-8 bg-champagne-500/10 rounded-bl-full flex items-center justify-center">
                          <div className="w-1.5 h-1.5 rounded-full bg-champagne-500 translate-x-1 -translate-y-1" />
                        </div>
                      )}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Submit Action */}
            <div className="text-center pt-4 flex justify-center">
              <button
                onClick={handleAnalyze}
                disabled={!birthdate || loading}
                className={`
                  btn-primary w-full max-w-[360px] sm:w-auto sm:min-w-[320px] py-4 shadow-warm-sm rounded-full tracking-wider font-semibold font-sans text-sm relative group overflow-hidden
                  disabled:opacity-40 disabled:cursor-not-allowed
                  ${loading ? 'animate-pulse' : ''}
                `}
                suppressHydrationWarning={true}
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  {loading ? (
                    <>
                      <Sparkles className="w-4 h-4 animate-spin text-white" />
                      กำลังคำนวณคลื่น celestial...
                    </>
                  ) : (
                    <>
                      <Compass className="w-4 h-4 text-white" />
                      เปิดกระแสวิเคราะห์ดวงชะตาเฉพาะบุคคล ✦
                    </>
                  )}
                </span>
                
                {/* Subtle shine effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-shine pointer-events-none" />
              </button>
            </div>
          </div>
        </div>

        {/* ── Personalized Destiny & Gemstone Analysis Report ───────────────── */}
        {showReport && result && (
          <div id="destiny-report-root" className="max-w-4xl mx-auto space-y-12 animate-fade-in scroll-mt-10">
            
            {/* Stage 1: Celestial Analysis Grid (ตารางวิเคราะห์ดวงชะตาเฉพาะบุคคล) */}
            <div className="border border-champagne-200/60 bg-white rounded-2xl shadow-champagne-sm p-8 md:p-12 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-32 h-32 bg-champagne-100/20 rounded-br-full blur-2xl pointer-events-none" />
              
              <div className="text-center mb-10">
                <span className="font-serif-italic text-sm text-champagne-600 block mb-2">✦ Part 1: Celestial Analysis Grid ✦</span>
                <h3 className="font-serif text-2xl text-ink-800 font-bold tracking-wide">ตารางประเมินพลังงานดวงชะตา</h3>
              </div>

              {/* Grid Contents */}
              <div className="grid md:grid-cols-2 gap-8 items-center">
                {/* Left: Star signs & elements */}
                <div className="space-y-6">
                  <div className="flex gap-4 p-5 bg-[#FAF8F5] border border-champagne-100/50 rounded-xl">
                    <div className="w-12 h-12 rounded-full bg-champagne-100 flex items-center justify-center text-champagne-700 flex-shrink-0 font-serif text-xl font-bold">
                      {result.zodiac.sign.charAt(4)}
                    </div>
                    <div>
                      <div className="font-sans text-[10px] tracking-widest text-ink-400 uppercase font-semibold">Zodiac Profile</div>
                      <div className="font-serif text-xl text-ink-800 font-bold mt-0.5">{result.zodiac.sign}</div>
                      <div className="font-sans text-xs text-ink-600 mt-1 flex items-center gap-2">
                        <span>ธาตุ: <strong className="text-champagne-700 font-semibold">{result.zodiac.element}</strong></span>
                        <span className="w-1 h-1 rounded-full bg-ink-300" />
                        <span>ดาวครองเรือน: <strong className="text-champagne-700 font-semibold">{result.zodiac.ruling_planet}</strong></span>
                      </div>
                    </div>
                  </div>

                  {/* Yin / Yang Balance Card */}
                  <div className="p-5 border border-champagne-200/40 rounded-xl space-y-3">
                    <div className="flex items-center gap-2 font-sans text-xs font-semibold tracking-wider text-ink-800 uppercase">
                      <div className="w-2 h-2 rounded-full bg-champagne-500" />
                      Celestial Flow: {result.yin_yang.type}
                    </div>
                    <p className="font-sans text-xs text-ink-600 leading-relaxed bg-[#FCFAF7] p-3.5 rounded-lg border border-champagne-100/30">
                      {result.yin_yang.description}
                    </p>
                  </div>
                </div>

                {/* Right: Simulated 5-Dimension Life Energy Levels */}
                <div className="space-y-5">
                  <div className="font-sans text-xs font-semibold tracking-wider text-ink-800 mb-2 uppercase flex items-center gap-2">
                    <Smile className="w-3.5 h-3.5 text-champagne-500" />
                    Life Energy Levels (ระดับพลังงานชีวิต 5 มิติ)
                  </div>
                  
                  <div className="space-y-4">
                    {result.life_energy_levels.map((level, i) => (
                      <div key={i} className="space-y-1.5">
                        <div className="flex justify-between font-sans text-[11px] text-ink-700">
                          <span>{level.label}</span>
                          <span className="font-semibold text-champagne-600">{level.value}%</span>
                        </div>
                        <div className="h-1.5 w-full bg-cream-200/50 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-champagne-400 to-champagne-600 rounded-full transition-all duration-1000 ease-out"
                            style={{ width: `${level.value}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Stage 2: Editorial-style 5 Sacred Steps Report */}
            <div className="border border-champagne-200/60 bg-white rounded-2xl shadow-champagne-sm p-8 md:p-12 lg:p-16 relative space-y-16">
              
              {/* Report Cover / Header */}
              <div className="text-center border-b border-champagne-200/50 pb-12">
                <span className="text-[10px] tracking-[0.4em] text-champagne-600 font-bold uppercase block mb-3">Personalized Sacred Destiny Report</span>
                <h2 className="font-serif-italic text-3xl md:text-4xl text-ink-800 leading-normal">
                  รายงานการวิเคราะห์และประสานอัญมณี <br className="hidden md:block"/>
                  <span className="font-serif font-bold text-champagne-600 not-italic">Celestial Resonance</span>
                </h2>
                <div className="font-sans text-xs text-ink-400 mt-4 flex items-center justify-center gap-3">
                  <span>ผู้รับคำปรึกษา: เฉพาะบุคคล</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-champagne-300" />
                  <span>พลังงานหลัก: เสริมด้าน {FOCUS_OPTIONS.find(o => o.value === focus)?.label}</span>
                </div>
              </div>

              {/* Step 1: Soul Reflection */}
              <div className="space-y-4 max-w-2xl mx-auto">
                <div className="flex items-center gap-3">
                  <span className="font-serif-italic text-2xl text-champagne-400 font-bold">01.</span>
                  <h4 className="font-serif text-lg text-ink-800 font-bold tracking-wide">Soul Reflection — การตระหนักรู้ลึกสุดของดวงจิต</h4>
                </div>
                <div className="pl-9 space-y-4">
                  <div className="p-5 bg-cream-50/70 border-l-2 border-champagne-400 font-serif-italic text-base text-ink-800 leading-relaxed">
                    "บางครั้ง… สิ่งที่เรากำลังตามหาอาจไม่ใช่แค่เรื่องของโอกาสภายนอก
                    แต่คือพลังงานเฉพาะภายในที่จะประคองพาให้หัวใจของเรากลับคืนสู่รากฐานที่แท้จริงและแข็งแกร่งอีกครั้ง"
                  </div>
                  <p className="font-sans text-xs text-ink-600 leading-relaxed">
                    ความต้องการซ่อนเร้นที่ดวงจิตปรารถนาที่สุดในขณะนี้คือ 
                    <strong className="text-champagne-700 font-semibold block mt-1 text-sm">✦ {result.soul_resonance.deep_need} ✦</strong>
                    {result.soul_resonance.description}
                  </p>
                </div>
              </div>

              {/* Step 2: Destiny Insight */}
              <div className="space-y-4 max-w-2xl mx-auto">
                <div className="flex items-center gap-3">
                  <span className="font-serif-italic text-2xl text-champagne-400 font-bold">02.</span>
                  <h4 className="font-serif text-lg text-ink-800 font-bold tracking-wide">Destiny Insight — ดวงดาวและธาตุที่นำทางดวงชะตา</h4>
                </div>
                <div className="pl-9 space-y-3 font-sans text-xs text-ink-600 leading-relaxed">
                  <p className="font-serif text-sm text-ink-700 italic mb-3">
                    "{result.zodiac.personality}"
                  </p>
                  <p>
                    {result.personal_message}
                  </p>
                  <p>
                    ทุกคลื่นพลังงานของวันกำเนิดจะแผ่กระจายตัวสอดประสานกับธาตุและดาวครองเรือนของคุณ โดยอิทธิพลเหล่านี้พร้อมแล้วที่จะกระตุ้นวิถีชีวิตครั้งใหม่ หากได้รับการสอดแทรกด้วยเจตจำนงที่แน่วแน่และการเลือกสื่อสารพลังงานที่ดีต่อกายและจิตวิญญาณ
                  </p>
                </div>
              </div>

              {/* Step 3: Gemstone Recommendation & Finger Energy System */}
              <div className="space-y-8 max-w-2xl mx-auto border-t border-b border-champagne-200/50 py-10">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="font-serif-italic text-2xl text-champagne-400 font-bold">03.</span>
                    <h4 className="font-serif text-lg text-ink-800 font-bold tracking-wide">Gemstone Resonance & Finger System — อัญมณีและการเหนี่ยวนำพลัง</h4>
                  </div>
                  
                  <div className="pl-9 space-y-6">
                    <p className="font-sans text-xs text-ink-600 leading-relaxed">
                      จากการถอดรหัสรอยพับดวงดาว แนะนำให้ใช้พลังงาน **Diamond Consciousness (ระดับจิตสำนึกแห่งเพชร)** เป็นแกนกลางอันบริสุทธิ์ในการปกป้องและเปิดรับ ร่วมกับการสวมใส่อัญมณีตามคู่เสริมสร้างพลังงานดังต่อไปนี้:
                    </p>

                    {/* Recommended Stones Cards */}
                    <div className="grid sm:grid-cols-3 gap-4">
                      {result.recommended_stones.map((stone, i) => {
                        const IconElement = stone.emoji || Gem
                        return (
                          <div key={stone.name} className="p-5 border border-champagne-200/40 bg-cream-50/40 rounded-xl hover:bg-cream-50 transition-all duration-300 shadow-warm-xs">
                            <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-champagne-600 mb-3 shadow-warm-xs">
                              <IconElement className="w-4 h-4" strokeWidth={1.8} />
                            </div>
                            <div className="font-serif text-sm font-bold text-ink-800 mb-1">{stone.name}</div>
                            <div className="font-sans text-[10px] text-ink-500 leading-relaxed mb-3 min-h-[36px]">{stone.benefit}</div>
                            
                            <div className="flex items-center justify-between pt-2.5 border-t border-champagne-200/30 font-sans text-[9px] text-ink-400">
                              <span>Power Frequency</span>
                              <div className="flex gap-0.5">
                                {Array.from({ length: 3 }).map((_, idx) => (
                                  <span key={idx} className={`w-1.5 h-1.5 rounded-full ${idx < stone.power_level ? 'bg-champagne-500' : 'bg-champagne-200'}`} />
                                ))}
                              </div>
                            </div>
                          </div>
                        )
                      })}
                    </div>

                    {/* Finger Energy Placement */}
                    <div className="p-5 border border-champagne-300 bg-[#FCFAF7] rounded-xl flex gap-4 items-start shadow-warm-sm">
                      <div className="w-10 h-10 rounded-full bg-champagne-100 flex items-center justify-center text-champagne-700 flex-shrink-0">
                        <Gem className="w-5 h-5" strokeWidth={1.5} />
                      </div>
                      <div className="space-y-2">
                        <div className="font-serif text-sm font-bold text-ink-800">
                          จุดประดับพลังงานสูงสุด: สวม {result.finger_guidance.finger} {result.finger_guidance.hand}
                        </div>
                        <div className="font-sans text-[11px] text-champagne-700 font-medium">
                          กระแสพลังที่เปิดรับ: {result.finger_guidance.energy}
                        </div>
                        <p className="font-sans text-xs text-ink-600 leading-relaxed">
                          {result.finger_guidance.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Step 4: Sacred Practice Guidance */}
              <div className="space-y-4 max-w-2xl mx-auto">
                <div className="flex items-center gap-3">
                  <span className="font-serif-italic text-2xl text-champagne-400 font-bold">04.</span>
                  <h4 className="font-serif text-lg text-ink-800 font-bold tracking-wide">Sacred Practice — แนวทางปฏิบัติหล่อเลี้ยงพลังงานชีวิต</h4>
                </div>
                <div className="pl-9 space-y-6">
                  <p className="font-sans text-xs text-ink-600 leading-relaxed">
                    อัญมณีทุกชิ้นของ MigiJames เป็นเสมือนภาชนะและแผงวงจรเก็บพลังความถี่ พลังของอัญมณีจะเปล่งประกายและประสานพลังได้ขีดสุดก็ต่อเมื่อผู้สวมใส่ปฏิบัติตนตามวิถีสอดคล้องอย่างลึกซึ้ง:
                  </p>
                  
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="p-4 border border-champagne-200/30 rounded-xl bg-white space-y-2">
                      <div className="font-serif text-xs font-bold text-champagne-600">คิดดี (Mind Resonance)</div>
                      <p className="font-sans text-[11px] text-ink-600 leading-relaxed">{result.sacred_practice.thought}</p>
                    </div>
                    
                    <div className="p-4 border border-champagne-200/30 rounded-xl bg-white space-y-2">
                      <div className="font-serif text-xs font-bold text-champagne-600">พูดดี (Vocal Frequency)</div>
                      <p className="font-sans text-[11px] text-ink-600 leading-relaxed">{result.sacred_practice.speech}</p>
                    </div>
                    
                    <div className="p-4 border border-champagne-200/30 rounded-xl bg-white space-y-2">
                      <div className="font-serif text-xs font-bold text-champagne-600">ทำดี (Action Wave)</div>
                      <p className="font-sans text-[11px] text-ink-600 leading-relaxed">{result.sacred_practice.action}</p>
                    </div>
                  </div>

                  {/* Energy Cleansing */}
                  <div className="p-4.5 bg-cream-100/30 border border-champagne-200/30 rounded-xl space-y-2 font-sans text-xs text-ink-600 leading-relaxed">
                    <span className="font-serif text-xs font-bold text-champagne-600 block">✦ Energy Cleansing Ritual (พิธีชำระล้างพลังงานตกค้าง)</span>
                    {result.sacred_practice.ritual} การทำสมาธิ หายใจลึกๆ และกล่าวขอบคุณชีวิตในทุกค่ำคืน จะช่วยรักษาประกายพลังแห่ง Diamond ให้บริสุทธิ์หมดจดเสมอ
                  </div>
                </div>
              </div>

              {/* Save Aligned Report Form */}
              <div className="max-w-2xl mx-auto border border-champagne-300 bg-gradient-to-br from-white to-[#FAF8F5] rounded-2xl shadow-warm-sm p-6 md:p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-champagne-200/10 rounded-full blur-xl pointer-events-none" />
                <div className="absolute -bottom-10 -left-10 w-28 h-28 bg-champagne-100/20 rounded-full blur-2xl pointer-events-none" />

                <div className="text-center mb-6">
                  <div className="text-[10px] tracking-[0.2em] font-semibold text-champagne-600 uppercase flex items-center justify-center gap-2 mb-1.5">
                    ✦ Secure Your Divine Alignment ✦
                  </div>
                  <h4 className="font-serif text-lg font-bold text-ink-800">บันทึกแผนผังพลังงานดวงชะตานี้</h4>
                  <p className="font-sans text-[11px] text-ink-500 mt-1 max-w-md mx-auto">
                    บันทึกรายงานนี้เก็บไว้ในระบบ CRM ของ MigiJames เพื่อใช้ประดับชิ้นงานดีไซน์ หรือสำหรับใช้ดึงข้อมูลดวงดาวได้ทุกเมื่อผ่านระบบติดตามออเดอร์
                  </p>
                </div>

                {saveSuccess ? (
                  <div className="p-6 border border-emerald-200 bg-emerald-50/40 rounded-xl text-center space-y-3 animate-fade-in">
                    <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 mx-auto">
                      <CheckCircle className="w-5 h-5" />
                    </div>
                    <div className="font-serif text-sm font-bold text-emerald-800">บันทึกวิถีดวงชะตาเข้าสู่ระบบสำเร็จ</div>
                    <p className="font-sans text-xs text-emerald-700 leading-relaxed max-w-sm mx-auto">
                      ข้อมูลดวงชะตาของ <strong>{saveName}</strong> ได้รับการบรรจุเข้าสู่ระบบของแบรนด์เรียบร้อยแล้ว แอดมินและดีไซเนอร์ MigiJames ได้รับสัญญาณแจ้งเตือน และพร้อมให้การดูแลคุณในขั้นตอนต่อไปค่ะ
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSaveReport} className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      {/* Name input */}
                      <div className="space-y-1.5">
                        <label className="block font-sans text-xs font-semibold text-ink-700">ชื่อของคุณ</label>
                        <input
                          type="text"
                          required
                          placeholder="เช่น คุณณิชา"
                          value={saveName}
                          onChange={e => setSaveName(e.target.value)}
                          className="w-full px-4 py-3 rounded-lg border border-champagne-200/80 bg-white/70 focus:border-champagne-400 focus:bg-white outline-none transition-all duration-300 font-sans text-sm h-11"
                        />
                      </div>
                      
                      {/* Phone input */}
                      <div className="space-y-1.5">
                        <label className="block font-sans text-xs font-semibold text-ink-700">เบอร์โทรศัพท์ของคุณ</label>
                        <input
                          type="tel"
                          required
                          placeholder="เช่น 0891234567"
                          value={savePhone}
                          onChange={e => setSavePhone(e.target.value)}
                          className="w-full px-4 py-3 rounded-lg border border-champagne-200/80 bg-white/70 focus:border-champagne-400 focus:bg-white outline-none transition-all duration-300 font-sans text-sm h-11"
                        />
                      </div>
                    </div>

                    {saveError && (
                      <p className="font-sans text-[11px] text-red-500 text-center bg-red-50 border border-red-100 rounded-lg py-2 px-3 animate-pulse">
                        ⚠️ {saveError}
                      </p>
                    )}

                    <div className="text-center pt-2 flex justify-center">
                      <button
                        type="submit"
                        disabled={saveLoading || !saveName || !savePhone}
                        className="btn-primary w-full max-w-[280px] sm:w-auto sm:min-w-[240px] py-3.5 shadow-warm-xs rounded-full font-semibold font-sans text-xs uppercase tracking-wider disabled:opacity-40 disabled:cursor-not-allowed group relative overflow-hidden"
                      >
                        <span className="relative z-10 flex items-center justify-center gap-1.5">
                          {saveLoading ? (
                            <>
                              <Sparkles className="w-3.5 h-3.5 animate-spin text-white" />
                              กำลังเชื่อมต่อวิหารพลังดาว...
                            </>
                          ) : (
                            <>
                              <Gem className="w-3.5 h-3.5 text-white" />
                              บันทึกดวงชะตาร่วมกับ MigiJames ✦
                            </>
                          )}
                        </span>
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-shine pointer-events-none" />
                      </button>
                    </div>
                  </form>
                )}
              </div>

              {/* Step 5: Gentle Invitation */}
              <div className="space-y-4 max-w-2xl mx-auto border-t border-champagne-200/50 pt-10 text-center">
                <div className="flex items-center justify-center gap-3 mb-2">
                  <span className="font-serif-italic text-2xl text-champagne-400 font-bold">05.</span>
                  <h4 className="font-serif text-lg text-ink-800 font-bold tracking-wide">Gentle Invitation — บัตรเรียนเชิญปรึกษาดีไซเนอร์</h4>
                </div>
                
                <p className="font-sans text-xs text-ink-600 leading-relaxed max-w-md mx-auto mb-8">
                  "อัญมณีล้ำค่าจะเปล่งประกายงดงามที่สุด เมื่อได้รับการเจียระไนและดีไซน์ให้เข้ากับพลังงานจิตวิญญาณและความงามส่วนบุคคลของคุณอย่างแท้จริง"
                </p>

                {/* Luxury Booking Card */}
                <div className="max-w-md mx-auto p-8 border border-champagne-300 bg-[#FCFAF7] rounded-2xl shadow-warm-sm relative overflow-hidden">
                  <div className="absolute -top-10 -right-10 w-24 h-24 bg-champagne-200/10 rounded-full blur-xl pointer-events-none" />
                  
                  <span className="font-serif-italic text-sm text-champagne-600 block mb-2">✦ Sacred Design Workshop ✦</span>
                  <h5 className="font-serif text-xl font-bold text-ink-800 mb-4">ออกแบบเครื่องประดับชิ้นเดียวในโลก</h5>
                  <p className="font-sans text-[11px] text-ink-500 leading-relaxed mb-6">
                    เชิญนัดหมายพบนักออกแบบพลังงานและ Migi James ในรูปแบบเวิร์กชอป 1:1 แบบส่วนตัว เพื่อถอดรหัสดวงดาวเชิงลึกและเลือกเม็ดเพชรและอัญมณีที่ดีที่สุดให้สอดรับกับคุณ
                  </p>

                  <div className="flex justify-center w-full">
                    <a 
                      href="#booking" 
                      className="btn-primary inline-flex items-center justify-center w-full max-w-[260px] sm:w-auto sm:min-w-[220px] py-3.5 shadow-warm-sm rounded-full font-semibold font-sans text-xs uppercase tracking-wider"
                    >
                      Begin Your Aligned Design 📲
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
