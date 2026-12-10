'use client'

import { useState, useEffect } from 'react'
import { X, ArrowLeft } from 'lucide-react'

type FocusId = 'executive-presence' | 'inner-clarity' | 'creative-flow' | 'new-chapter'
type MetalId = '18k-gold-wave' | 'platinum-bypass' | 'brushed-constellation' | 'twisted-organic'
type ConsultFormat = 'Online Zoom' | 'Private Gallery'

interface FocusOption {
  id: FocusId
  title: string
  subtitleTh: string
  essence: string
  goalKey: 'power' | 'inner-peace' | 'communication' | 'career'
}

interface MetalOption {
  id: MetalId
  title: string
  subtitleTh: string
  pieceName: string
  image: string
  symbolism: string
}

const FOCUS_OPTIONS: FocusOption[] = [
  {
    id: 'executive-presence',
    title: 'Executive Presence',
    subtitleTh: 'ภาวะผู้นำ ความสง่างาม และอำนาจแห่งความนิ่ง',
    essence: 'โครงสร้างพลังงานที่มั่นคงและสง่างาม เพื่อการสื่อสารและตัดสินใจในบทบาทผู้นำระดับสูง',
    goalKey: 'power',
  },
  {
    id: 'inner-clarity',
    title: 'Inner Clarity',
    subtitleTh: 'ความกระจ่างชัดภายในและสมดุลแห่งความคิด',
    essence: 'ความนิ่งลึกท่ามกลางความเปลี่ยนแปลง ช่วยกลั่นกรองสิ่งสำคัญและรักษาความคมชัดของวิสัยทัศน์',
    goalKey: 'inner-peace',
  },
  {
    id: 'creative-flow',
    title: 'Creative Flow',
    subtitleTh: 'จังหวะแห่งการสร้างสรรค์และแรงบันดาลใจที่ลื่นไหล',
    essence: 'การเปิดรับคลื่นความคิดสร้างสรรค์อย่างเป็นธรรมชาติ เชื่อมโยงสัญชาตญาณเข้ากับการลงมือทำ',
    goalKey: 'communication',
  },
  {
    id: 'new-chapter',
    title: 'New Chapter',
    subtitleTh: 'การเริ่มต้นบทใหม่ของชีวิตที่สอดคล้องกับตัวตน',
    essence: 'การวางรากฐานพลังงานใหม่สำหรับก้าวสำคัญ เพื่อต้อนรับโอกาสและการเติบโตอย่างเต็มศักยภาพ',
    goalKey: 'career',
  },
]

const BIRTH_TIME_OPTIONS = [
  { value: 'unspecified', label: 'ไม่ระบุช่วงเวลา (Skip Time)' },
  { value: 'morning', label: 'รุ่งอรุณ – เช้า (06:00 – 12:00)' },
  { value: 'afternoon', label: 'กลางวัน – บ่าย (12:00 – 18:00)' },
  { value: 'evening', label: 'เย็น – ค่ำ (18:00 – 24:00)' },
  { value: 'night', label: 'ดึก – ก่อนรุ่งสาง (00:00 – 06:00)' },
]

const METAL_OPTIONS: MetalOption[] = [
  {
    id: '18k-gold-wave',
    title: '18K Yellow Gold Wave',
    subtitleTh: 'เส้นสายทองคำ 18K ที่โอบรับจังหวะการเคลื่อนไหวอย่างนุ่มนวล',
    pieceName: '18K Gold Wave Ring',
    image: '/images/migi_collection1.jpg',
    symbolism: 'จังหวะคลื่นทองคำ 18K สะท้อนการไหลเวียนของพลังชีวิตและโมเมนตัมที่ไม่หยุดนิ่ง เชื่อมโยงความอบอุ่นเข้ากับความเด็ดเดี่ยวอย่างลงตัว',
  },
  {
    id: 'platinum-bypass',
    title: 'Platinum Bypass',
    subtitleTh: 'ความบริสุทธิ์ของแพลทินัมและเส้นโค้งที่โอบประสานสองมิติ',
    pieceName: 'White Gold Bypass Ring',
    image: '/images/migi_collection.jpg',
    symbolism: 'เส้นสายแพลทินัมที่บรรจบกันอย่างอ่อนช้อย เป็นตัวแทนของสมดุลระหว่างเหตุผลและสัญชาตญาณ สงบ นิ่ง และคมชัด',
  },
  {
    id: 'brushed-constellation',
    title: 'Brushed Constellation',
    subtitleTh: 'ผิวสัมผัสซาตินด้านอันสุขุม ประดับด้วยประกายอัญมณีดุจกลุ่มดาว',
    pieceName: 'Brushed Gold Constellation Ring',
    image: '/images/migi_collection2.jpg',
    symbolism: 'พื้นผิวซาตินที่ลดทอนความฉูดฉาดเพื่อเผยความลึกซึ้งภายใน เสมือนแผนที่นำทางส่วนตัวที่เตือนให้คุณอยู่กับแก่นแท้ของตนเอง',
  },
  {
    id: 'twisted-organic',
    title: 'Twisted Organic',
    subtitleTh: 'รูปทรงออร์แกนิกที่บิดเกลียวตามธรรมชาติอย่างเป็นอิสระ',
    pieceName: 'Twisted Organic Gold Ring',
    image: '/images/migi_collection3.jpg',
    symbolism: 'เกลียวออร์แกนิกที่หลอมรวมความแข็งแกร่งและความยืดหยุ่นเข้าด้วยกัน สะท้อนการเติบโตอย่างมั่นคงและเป็นตัวของตัวเอง',
  },
]

export default function EnergyAlignmentRitual() {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1)
  const [isTransitioning, setIsTransitioning] = useState(false)

  const [selectedFocus, setSelectedFocus] = useState<FocusId>('executive-presence')
  const [birthDate, setBirthDate] = useState('')
  const [birthTime, setBirthTime] = useState('unspecified')
  const [selectedMetal, setSelectedMetal] = useState<MetalId>('18k-gold-wave')

  // Consultation Modal State
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [contactName, setContactName] = useState('')
  const [contactHandle, setContactHandle] = useState('')
  const [consultFormat, setConsultFormat] = useState<ConsultFormat>('Online Zoom')
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [submitError, setSubmitError] = useState('')

  const goToStep = (nextStep: 1 | 2 | 3 | 4) => {
    setIsTransitioning(true)
    setTimeout(() => {
      setStep(nextStep)
      setIsTransitioning(false)
    }, 200)
  }

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isModalOpen) {
        setIsModalOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isModalOpen])

  const activeFocus = FOCUS_OPTIONS.find(f => f.id === selectedFocus) ?? FOCUS_OPTIONS[0]
  const activeMetal = METAL_OPTIONS.find(m => m.id === selectedMetal) ?? METAL_OPTIONS[0]

  const handleConsultSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!contactName.trim() || !contactHandle.trim()) return

    setSubmitStatus('sending')
    setSubmitError('')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: contactName.trim(),
          phone: contactHandle.trim(),
          lineId: contactHandle.trim(),
          birthdate: birthDate || undefined,
          goal: activeFocus.goalKey,
          inquiry_type: 'Private Atelier Consultation',
          message: `Format: ${consultFormat} | Focus: ${activeFocus.title} | Metal: ${activeMetal.title} | Piece: ${activeMetal.pieceName}${birthTime !== 'unspecified' ? ` | Birth Time: ${birthTime}` : ''}`,
        }),
      })

      const data = await res.json().catch(() => ({}))
      if (res.ok && data?.success !== false) {
        setSubmitStatus('sent')
      } else {
        setSubmitStatus('error')
        setSubmitError(data?.error || 'ไม่สามารถส่งข้อมูลได้ในขณะนี้ กรุณาลองใหม่อีกครั้ง')
      }
    } catch {
      setSubmitStatus('error')
      setSubmitError('เกิดข้อผิดพลาดในการเชื่อมต่อ กรุณาลองใหม่อีกครั้ง')
    }
  }

  const resetRitual = () => {
    setBirthDate('')
    setBirthTime('unspecified')
    goToStep(1)
  }

  return (
    <section
      id="astro-match"
      className="min-h-screen bg-[#FAF8F5] text-[#0A0A0A] border-t border-black/10 py-24 md:py-32 px-6 flex flex-col justify-center relative"
    >
      {/* Anchor target for #booking links */}
      <div id="booking" className="sr-only" aria-hidden="true" />

      <div className="max-w-4xl mx-auto w-full">
        {/* Section Eyebrow & Step Progress */}
        <div className="mb-12 md:mb-16">
          <div className="flex items-center justify-between border-b border-black/10 pb-5 mb-6">
            <span className="font-ui-atelier text-[11px] text-[#5A626A]">
              Energy Alignment Ritual
            </span>
            <span className="font-ui-atelier text-[11px] text-[#0A0A0A]">
              0{step} / 04
            </span>
          </div>

          {/* Minimal 1px Progress Bar */}
          <div className="w-full h-px bg-black/10 rounded-none overflow-hidden">
            <div
              className="h-full bg-[#0A0A0A] transition-all duration-500 ease-out"
              style={{ width: `${(step / 4) * 100}%` }}
            />
          </div>
        </div>

        {/* Step Content Container with Smooth Fade Transition */}
        <div
          className={`transition-opacity duration-300 ease-out ${
            isTransitioning ? 'opacity-0' : 'opacity-100'
          }`}
        >
          {/* ── STEP 1: Life / Leadership Focus ─────────────────────────── */}
          {step === 1 && (
            <div className="space-y-10">
              <div className="max-w-2xl">
                <p className="font-ui-atelier text-[11px] text-[#5A626A] mb-3">
                  Step 01 · Intention
                </p>
                <h2 className="font-display-atelier text-display-md text-[#0A0A0A] mb-4">
                  Select Your Current Focus
                </h2>
                <p className="font-ui text-sm font-light text-[#5A626A] leading-relaxed">
                  เลือกมิติพลังงานและทิศทางชีวิตที่คุณต้องการจัดสมดุลและให้ความสำคัญมากที่สุดในห้วงเวลานี้
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {FOCUS_OPTIONS.map((opt, idx) => {
                  const isActive = selectedFocus === opt.id
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setSelectedFocus(opt.id)
                        goToStep(2)
                      }}
                      className={`group text-left p-7 rounded-none border transition-colors duration-300 flex flex-col justify-between min-h-[168px] ${
                        isActive
                          ? 'bg-[#0A0A0A] border-[#0A0A0A] text-white'
                          : 'bg-[#F4F6F8] border-black/10 text-[#0A0A0A] hover:border-[#0A0A0A]'
                      }`}
                    >
                      <div className="flex items-center justify-between w-full mb-6">
                        <span
                          className={`font-ui-atelier text-[10px] ${
                            isActive ? 'text-white/80' : 'text-[#5A626A]'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <span
                          className={`w-2 h-2 rounded-none transition-colors duration-300 ${
                            isActive ? 'bg-white' : 'bg-black/15 group-hover:bg-[#0A0A0A]'
                          }`}
                        />
                      </div>
                      <div>
                        <h3
                          className={`font-display-atelier text-xl mb-2 ${
                            isActive ? 'text-white' : 'text-[#0A0A0A]'
                          }`}
                        >
                          {opt.title}
                        </h3>
                        <p
                          className={`font-ui text-xs font-light leading-relaxed ${
                            isActive ? 'text-white/75' : 'text-[#5A626A]'
                          }`}
                        >
                          {opt.subtitleTh}
                        </p>
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          {/* ── STEP 2: Optional Personal Energy Mapping ────────────────── */}
          {step === 2 && (
            <div className="space-y-10">
              <div className="max-w-2xl">
                <button
                  type="button"
                  onClick={() => goToStep(1)}
                  className="inline-flex items-center gap-2 font-ui-atelier text-[11px] text-[#5A626A] hover:text-[#0A0A0A] transition-colors mb-6"
                >
                  <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.5} />
                  Back
                </button>
                <p className="font-ui-atelier text-[11px] text-[#5A626A] mb-3">
                  Step 02 · Personal Energy Mapping (Optional)
                </p>
                <h2 className="font-display-atelier text-display-md text-[#0A0A0A] mb-4">
                  Personal Energy Mapping
                </h2>
                <p className="font-ui text-sm font-light text-[#5A626A] leading-relaxed">
                  ระบุวันและช่วงเวลาเกิดของคุณเพื่อใช้ประกอบการออกแบบสัดส่วนพลังงานเฉพาะบุคคล ขั้นตอนนี้เป็นทางเลือกและสามารถข้ามได้ทันที
                </p>
              </div>

              <div className="bg-[#FFFFFF] border border-black/10 rounded-none p-8 md:p-10 space-y-8">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <label
                      htmlFor="ritual-birthdate"
                      className="block font-ui-atelier text-[11px] text-[#0A0A0A]"
                    >
                      Birth Date (Optional)
                    </label>
                    <input
                      id="ritual-birthdate"
                      type="date"
                      value={birthDate}
                      onChange={e => setBirthDate(e.target.value)}
                      className="w-full bg-[#F4F6F8] border border-black/15 rounded-none px-4 py-3.5 text-[#0A0A0A] font-ui text-sm focus:outline-none focus:border-[#0A0A0A] transition-colors"
                      suppressHydrationWarning={true}
                    />
                  </div>

                  <div className="space-y-3">
                    <label
                      htmlFor="ritual-birthtime"
                      className="block font-ui-atelier text-[11px] text-[#0A0A0A]"
                    >
                      Time of Day (Optional)
                    </label>
                    <select
                      id="ritual-birthtime"
                      value={birthTime}
                      onChange={e => setBirthTime(e.target.value)}
                      className="w-full bg-[#F4F6F8] border border-black/15 rounded-none px-4 py-3.5 text-[#0A0A0A] font-ui text-sm focus:outline-none focus:border-[#0A0A0A] transition-colors appearance-none"
                      suppressHydrationWarning={true}
                    >
                      {BIRTH_TIME_OPTIONS.map(opt => (
                        <option key={opt.value} value={opt.value} className="bg-[#FFFFFF] text-[#0A0A0A]">
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="pt-4 border-t border-black/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => goToStep(3)}
                    className="font-ui-atelier text-[11px] text-[#5A626A] hover:text-[#0A0A0A] transition-colors"
                  >
                    Skip / Continue without mapping
                  </button>

                  <button
                    type="button"
                    onClick={() => goToStep(3)}
                    className="w-full sm:w-auto px-8 py-3.5 rounded-[99px] bg-transparent border border-[#0A0A0A] text-[#0A0A0A] font-ui-atelier text-xs transition-colors duration-300 hover:bg-[#0A0A0A] hover:text-white"
                  >
                    Continue
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ── STEP 3: Metal & Tactile Feel ────────────────────────────── */}
          {step === 3 && (
            <div className="space-y-10">
              <div className="max-w-2xl">
                <button
                  type="button"
                  onClick={() => goToStep(2)}
                  className="inline-flex items-center gap-2 font-ui-atelier text-[11px] text-[#5A626A] hover:text-[#0A0A0A] transition-colors mb-6"
                >
                  <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.5} />
                  Back
                </button>
                <p className="font-ui-atelier text-[11px] text-[#5A626A] mb-3">
                  Step 03 · Material &amp; Tactility
                </p>
                <h2 className="font-display-atelier text-display-md text-[#0A0A0A] mb-4">
                  Select Metal &amp; Tactile Feel
                </h2>
                <p className="font-ui text-sm font-light text-[#5A626A] leading-relaxed">
                  เลือกพื้นผิวโลหะมีค่าและสัมผัสที่สอดคล้องกับบุคลิกภาพและความสบายในการสวมใส่ของคุณ
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {METAL_OPTIONS.map((opt, idx) => {
                  const isActive = selectedMetal === opt.id
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setSelectedMetal(opt.id)
                        goToStep(4)
                      }}
                      className={`group text-left p-7 rounded-none border transition-colors duration-300 flex flex-col justify-between min-h-[168px] ${
                        isActive
                          ? 'bg-[#0A0A0A] border-[#0A0A0A] text-white'
                          : 'bg-[#F4F6F8] border-black/10 text-[#0A0A0A] hover:border-[#0A0A0A]'
                      }`}
                    >
                      <div className="flex items-center justify-between w-full mb-6">
                        <span
                          className={`font-ui-atelier text-[10px] ${
                            isActive ? 'text-white/80' : 'text-[#5A626A]'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <span
                          className={`w-2 h-2 rounded-none transition-colors duration-300 ${
                            isActive ? 'bg-white' : 'bg-black/15 group-hover:bg-[#0A0A0A]'
                          }`}
                        />
                      </div>
                      <div>
                        <h3
                          className={`font-display-atelier text-xl mb-2 ${
                            isActive ? 'text-white' : 'text-[#0A0A0A]'
                          }`}
                        >
                          {opt.title}
                        </h3>
                        <p
                          className={`font-ui text-xs font-light leading-relaxed ${
                            isActive ? 'text-white/75' : 'text-[#5A626A]'
                          }`}
                        >
                          {opt.subtitleTh}
                        </p>
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          {/* ── STEP 4: Bespoke Personal Energy Profile Card ────────────── */}
          {step === 4 && (
            <div className="space-y-8">
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => goToStep(3)}
                  className="inline-flex items-center gap-2 font-ui-atelier text-[11px] text-[#5A626A] hover:text-[#0A0A0A] transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.5} />
                  Adjust Selection
                </button>
                <button
                  type="button"
                  onClick={resetRitual}
                  className="font-ui-atelier text-[11px] text-[#5A626A] hover:text-[#0A0A0A] transition-colors"
                >
                  Reset Ritual
                </button>
              </div>

              {/* Personal Energy Profile Card */}
              <div className="bg-[#FFFFFF] border border-black/10 rounded-none shadow-none overflow-hidden">
                <div className="grid md:grid-cols-12">
                  {/* Left: Curated Creation Image */}
                  <div className="md:col-span-5 relative aspect-[4/5] md:aspect-auto md:min-h-[460px] bg-[#F4F6F8] border-b md:border-b-0 md:border-r border-black/10 overflow-hidden rounded-none">
                    <img
                      src={activeMetal.image}
                      alt={activeMetal.pieceName}
                      className="w-full h-full object-cover object-center"
                    />
                  </div>

                  {/* Right: Profile Details */}
                  <div className="md:col-span-7 p-8 md:p-12 flex flex-col justify-between space-y-8">
                    <div className="space-y-6">
                      <div>
                        <span className="font-ui-atelier text-[10px] text-[#5A626A] block mb-2">
                          Personal Energy Profile Card
                        </span>
                        <h2 className="font-display-atelier text-2xl md:text-3xl text-[#0A0A0A]">
                          {activeMetal.pieceName}
                        </h2>
                      </div>

                      {/* Selected Parameters Summary */}
                      <div className="grid grid-cols-2 gap-4 py-4 border-y border-black/10">
                        <div>
                          <span className="font-ui-atelier text-[10px] text-[#5A626A] block mb-1">
                            Focus
                          </span>
                          <span className="font-ui text-xs text-[#0A0A0A]">
                            {activeFocus.title}
                          </span>
                        </div>
                        <div>
                          <span className="font-ui-atelier text-[10px] text-[#5A626A] block mb-1">
                            Material
                          </span>
                          <span className="font-ui text-xs text-[#0A0A0A]">
                            {activeMetal.title}
                          </span>
                        </div>
                      </div>

                      {/* Symbolic Meaning */}
                      <div className="space-y-3">
                        <span className="font-ui-atelier text-[10px] text-[#5A626A] block">
                          Symbolic Resonance
                        </span>
                        <p className="font-ui text-sm font-light text-[#0A0A0A] leading-relaxed">
                          {activeFocus.essence}
                        </p>
                        <p className="font-ui text-xs font-light text-[#5A626A] leading-relaxed">
                          {activeMetal.symbolism}
                        </p>
                      </div>
                    </div>

                    {/* Single Ghost Pill CTA */}
                    <div className="pt-4">
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitStatus('idle')
                          setSubmitError('')
                          setIsModalOpen(true)
                        }}
                        className="w-full sm:w-auto px-8 py-4 rounded-[99px] bg-transparent border border-[#0A0A0A] text-[#0A0A0A] font-ui-atelier text-xs transition-colors duration-300 hover:bg-[#0A0A0A] hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#0A0A0A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFFFF]"
                      >
                        Book Private Atelier Consultation
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ── Private Atelier Consultation Modal ────────────────────────────── */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#FAF8F5]/85 backdrop-blur-md flex items-center justify-center p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="atelier-modal-title"
          onClick={e => {
            if (e.target === e.currentTarget) setIsModalOpen(false)
          }}
        >
          <div className="w-full max-w-lg bg-[#FFFFFF] border border-black/15 rounded-none shadow-none p-8 md:p-10 relative text-[#0A0A0A]">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              aria-label="Close consultation modal"
              className="absolute top-6 right-6 text-[#5A626A] hover:text-[#0A0A0A] transition-colors"
            >
              <X className="w-5 h-5" strokeWidth={1.5} />
            </button>

            {submitStatus === 'sent' ? (
              <div className="py-8 text-center space-y-5">
                <span className="font-ui-atelier text-[10px] text-[#5A626A] block">
                  Consultation Confirmed
                </span>
                <h3
                  id="atelier-modal-title"
                  className="font-display-atelier text-2xl text-[#0A0A0A]"
                >
                  Private Request Received
                </h3>
                <p className="font-ui text-sm font-light text-[#5A626A] leading-relaxed max-w-sm mx-auto">
                  ทีม Personal Energy Designers ของ MIGI &amp; JAMES ได้รับข้อมูลโปรไฟล์ของ{' '}
                  <span className="text-[#0A0A0A]">{contactName}</span> เรียบร้อยแล้ว และจะติดต่อกลับเพื่อนัดหมายเวลาสำหรับ{' '}
                  <span className="text-[#0A0A0A]">{consultFormat}</span> ภายใน 24 ชั่วโมงค่ะ
                </p>
                <div className="pt-4">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-8 py-3.5 rounded-[99px] bg-transparent border border-[#0A0A0A] text-[#0A0A0A] font-ui-atelier text-xs transition-colors duration-300 hover:bg-[#0A0A0A] hover:text-white"
                  >
                    Return to Atelier
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleConsultSubmit} className="space-y-6">
                <div className="pr-8">
                  <span className="font-ui-atelier text-[10px] text-[#5A626A] block mb-2">
                    MIGI &amp; JAMES · Private Atelier
                  </span>
                  <h3
                    id="atelier-modal-title"
                    className="font-display-atelier text-2xl text-[#0A0A0A] mb-2"
                  >
                    Private Consultation
                  </h3>
                  <p className="font-ui text-xs font-light text-[#5A626A] leading-relaxed">
                    {activeFocus.title} · {activeMetal.pieceName}
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <label
                      htmlFor="consult-name"
                      className="block font-ui-atelier text-[11px] text-[#0A0A0A]"
                    >
                      Name *
                    </label>
                    <input
                      id="consult-name"
                      type="text"
                      required
                      value={contactName}
                      onChange={e => setContactName(e.target.value)}
                      placeholder="ชื่อ-นามสกุลของคุณ"
                      className="w-full bg-[#F4F6F8] border border-black/15 rounded-none px-4 py-3 text-[#0A0A0A] font-ui text-sm placeholder:text-[#5A626A]/70 focus:outline-none focus:border-[#0A0A0A] transition-colors"
                    />
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="consult-handle"
                      className="block font-ui-atelier text-[11px] text-[#0A0A0A]"
                    >
                      LINE ID / Phone *
                    </label>
                    <input
                      id="consult-handle"
                      type="text"
                      required
                      value={contactHandle}
                      onChange={e => setContactHandle(e.target.value)}
                      placeholder="LINE ID หรือ เบอร์โทรศัพท์ติดต่อ"
                      className="w-full bg-[#F4F6F8] border border-black/15 rounded-none px-4 py-3 text-[#0A0A0A] font-ui text-sm placeholder:text-[#5A626A]/70 focus:outline-none focus:border-[#0A0A0A] transition-colors"
                    />
                  </div>

                  <div className="space-y-2">
                    <span className="block font-ui-atelier text-[11px] text-[#0A0A0A]">
                      Preferred Format
                    </span>
                    <div className="grid grid-cols-2 gap-3">
                      {(['Online Zoom', 'Private Gallery'] as ConsultFormat[]).map(format => (
                        <button
                          key={format}
                          type="button"
                          onClick={() => setConsultFormat(format)}
                          className={`py-3 px-4 rounded-none border font-ui-atelier text-[11px] transition-colors duration-200 ${
                            consultFormat === format
                              ? 'border-[#0A0A0A] bg-[#0A0A0A] text-white'
                              : 'border-black/10 bg-[#F4F6F8] text-[#5A626A] hover:border-[#0A0A0A] hover:text-[#0A0A0A]'
                          }`}
                        >
                          {format}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {submitStatus === 'error' && (
                  <p className="font-ui text-xs font-light text-[#0A0A0A] border border-black/15 bg-[#F4F6F8] rounded-none px-4 py-2.5 text-center">
                    {submitError}
                  </p>
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitStatus === 'sending' || !contactName.trim() || !contactHandle.trim()}
                    className="w-full py-4 rounded-[99px] bg-transparent border border-[#0A0A0A] text-[#0A0A0A] font-ui-atelier text-xs transition-colors duration-300 hover:bg-[#0A0A0A] hover:text-white disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    {submitStatus === 'sending' ? 'Submitting...' : 'Confirm Private Request'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  )
}
