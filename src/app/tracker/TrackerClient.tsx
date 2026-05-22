'use client'

import { useState } from 'react'
import {
  Search,
  Gem,
  CheckCircle,
  Clock,
  Compass,
  PenTool,
  Truck,
  Sparkles,
  ShieldCheck,
  ChevronRight,
  TrendingUp,
  Coins,
  Heart,
  Leaf,
  Crown
} from 'lucide-react'

// Map of zodiac signs in Thai
const ZODIAC_TH: Record<string, string> = {
  aries: "เมษ", taurus: "พฤษภ", gemini: "เมถุน", cancer: "กรกฎ",
  leo: "สิงห์", virgo: "กันย์", libra: "ตุลย์", scorpio: "พิจิก",
  sagittarius: "ธนู", capricorn: "มกร", aquarius: "กุมภ์", pisces: "มีน"
};

// Map of elements in Thai
const ELEMENT_TH: Record<string, string> = {
  fire: "ไฟ (Fire)",
  earth: "ดิน (Earth)",
  air: "ลม (Air)",
  water: "น้ำ (Water)"
};

// Map of client tiers for premium styling
const TIER_CONFIG: Record<string, { label: string; style: string; textStyle: string }> = {
  regular: { label: "Regular Member", style: "border-champagne-200 bg-cream-50", textStyle: "text-ink-600" },
  vip: { label: "VIP Prestige Member", style: "border-amber-300 bg-amber-50/30", textStyle: "text-amber-700 font-semibold" },
  vvip: { label: "VVIP Sacred Sovereign", style: "border-yellow-400 bg-gradient-to-r from-yellow-50 to-amber-50 shadow-warm-xs", textStyle: "text-amber-800 font-bold uppercase tracking-wider animate-pulse" }
};

export default function TrackerClient() {
  const [searchQuery, setSearchQuery] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [orderData, setOrderData] = useState<any>(null)
  const [searchSuccess, setSearchSuccess] = useState(false)

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!searchQuery.trim()) return

    setLoading(true)
    setError('')
    setSearchSuccess(false)

    try {
      const res = await fetch(`/api/tracker?q=${encodeURIComponent(searchQuery.trim())}`)
      const data = await res.json()

      if (data.success) {
        setOrderData(data.data)
        setSearchSuccess(true)
        if (data.message) {
          console.log(data.message) // "ไม่พบข้อมูลออเดอร์ในระบบจริง กำลังสาธิตด้วยข้อมูลตัวอย่าง"
        }
      } else {
        setError(data.error || 'ไม่พบประวัติการทำของท่านในระบบจริง')
      }
    } catch (err: any) {
      setError('เกิดข้อผิดพลาดในการดึงข้อมูล โปรดลองใหม่อีกครั้ง')
    } finally {
      setLoading(false)
    }
  }

  // Determine active step index from status
  // Statuses: 'inquiry' -> Step 1 active (0), 'in-progress' -> Step 3 active (2) [Steps 1 & 2 completed], 'delivered' -> All completed (3)
  const getTimelineStatus = (status: string) => {
    switch (status) {
      case 'inquiry':
        return { activeStep: 0, stepsCompleted: [false, false, false, false] };
      case 'in-progress':
        return { activeStep: 2, stepsCompleted: [true, true, false, false] };
      case 'delivered':
        return { activeStep: 3, stepsCompleted: [true, true, true, true] };
      case 'cancelled':
        return { activeStep: -1, stepsCompleted: [false, false, false, false], isCancelled: true };
      default:
        return { activeStep: 0, stepsCompleted: [false, false, false, false] };
    }
  }

  const timelineState = orderData ? getTimelineStatus(orderData.consultation.status) : { activeStep: 0, stepsCompleted: [] };

  const TIMELINE_STEPS = [
    {
      num: "I",
      icon: Compass,
      title: "วิเคราะห์แผนผังพลังดาว",
      sub: "Star Chart Analysis",
      desc: "ถอดรหัสความถี่พลังงานและรอยพับดวงชะตา เพื่อดึงความหมายตามเป้าหมายของดวงและหาความสอดคล้องเบื้องต้น",
      statusTh: {
        active: "กำลังประเมินและอ่านดวงดาวของท่านเชิงลึก",
        completed: "ถอดรหัสพลังดาวและวางแผนผังธาตุสำเร็จแล้ว",
        pending: "รอเข้าสู่กระบวนการวิเคราะห์"
      }
    },
    {
      num: "II",
      icon: Gem,
      title: "คัดอัญมณีลิขิตคู่บารมี",
      sub: "Gemstone Selection",
      desc: "คัดสรรหินมงคลหายากและเพชรแท้เม็ดงาม ที่ผ่านการปรับความถี่พลังคลื่นธรรมชาติ (Cosmic Alignment) ให้สอดรับโครงสร้างดวงชะตา",
      statusTh: {
        active: "กำลังคัดหินและอัญมณีเม็ดเอกร่วมกับแบรนด์พันธมิตร",
        completed: "คัดเลือกอัญมณีสอดประสานกระแสพลังงานของคุณเรียบร้อยแล้ว",
        pending: "รอเข้าสู่การเชื่อมโยงอัญมณีดวงดาว"
      }
    },
    {
      num: "III",
      icon: PenTool,
      title: "ศิลปะการร่างแบบชิ้นงาน",
      sub: "Jewelry Design Sketch",
      desc: "ทีมดีไซเนอร์ชั้นสูงร่วมรังสรรค์และร่างแบบสามมิติ เกลาเส้นสายอักษรมงคล ลวดลายเฉพาะตัวที่มีเพียงชิ้นเดียวในสากลจักรวาล",
      statusTh: {
        active: "กำลังปรับแก้ลายเส้นและเกลารูปทรงร่วมกับดีไซเนอร์",
        completed: "สร้างสรรค์แม่พิมพ์และประกอบชิ้นงานเครื่องประดับเสร็จสมบูรณ์",
        pending: "รอคิวเข้าสู่แผนกสเก็ตช์ภาพชิ้นงาน"
      }
    },
    {
      num: "IV",
      icon: Truck,
      title: "ส่งมอบเครื่องประกอบพลังงาน",
      sub: "Sacred Alchemical Delivery",
      desc: "ประทับพลังงานบริสุทธิ์ในพิธีชำระชิ้นงาน บรรจุกล่อง Premium Velvet และจัดส่งพร้อมใบเซอร์สากลการรันตีระดับโลก",
      statusTh: {
        active: "ชิ้นงานชำระพลังงานบริสุทธิ์แล้ว กำลังดำเนินการจัดส่งด่วนพิเศษ",
        completed: "ส่งมอบชิ้นงานสำเร็จลุล่วงด้วยพลังงานมงคลสูงสุดเรียบร้อยแล้ว",
        pending: "รอเตรียมการจัดทำพิธีชำระและบรรจุส่งมอบ"
      }
    }
  ];

  return (
    <div className="w-full max-w-5xl mx-auto py-12 px-4 md:px-6">
      
      {/* ── Outer card with aura blur ── */}
      <div className="relative border border-champagne-300/60 bg-white/95 backdrop-blur-md rounded-2xl p-8 md:p-12 shadow-champagne-md overflow-hidden">
        
        {/* Sacred light effects */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-champagne-100/20 rounded-full blur-[90px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-champagne-200/10 rounded-full blur-[100px] pointer-events-none" />

        {/* ── Search Form ── */}
        <div className="max-w-2xl mx-auto text-center mb-12 relative z-10">
          <div className="text-[10px] tracking-[0.4em] font-bold text-champagne-600 uppercase mb-3 flex items-center justify-center gap-2">
            ✦ Tracking Alchemical Creations ✦
          </div>
          <h2 className="font-prompt text-3xl font-light text-ink-800 leading-tight mb-4">
            Bespoke Order Tracker
          </h2>
          <p className="font-sans text-xs text-ink-500 leading-relaxed max-w-md mx-auto mb-8">
            ระบุเบอร์โทรศัพท์ของคุณ หรือ รหัสออเดอร์ (UUID) เพื่อเข้าสู่ออร่าแห่งการรังสรรค์ ตรวจสอบความถี่สถานะของจิวเวลรี่เฉพาะบุคคลในวิหารพลังงาน MigiJames
          </p>

          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3 items-stretch max-w-md mx-auto">
            <div className="relative flex-grow">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <Search className="w-4 h-4 text-champagne-500" />
              </div>
              <input
                type="text"
                required
                placeholder="กรอกเบอร์โทร (เช่น 0899999999)"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3.5 rounded-full border border-champagne-300 bg-white focus:border-champagne-500 focus:outline-none font-sans text-sm h-12 shadow-warm-xs"
              />
            </div>
            
            <button
              type="submit"
              disabled={loading || !searchQuery.trim()}
              className="btn-primary py-3.5 px-8 rounded-full text-xs uppercase tracking-wider font-semibold shadow-warm-sm h-12 flex items-center justify-center min-w-[140px] transition-all hover:scale-102 active:scale-98 disabled:opacity-50 disabled:cursor-not-allowed group relative overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-1.5">
                {loading ? (
                  <>
                    <Sparkles className="w-3.5 h-3.5 animate-spin text-white" />
                    กำลังดึงแผนผัง...
                  </>
                ) : (
                  <>
                    ค้นหาออเดอร์ ✦
                  </>
                )}
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-shine pointer-events-none" />
            </button>
          </form>

          {error && (
            <p className="font-sans text-xs text-red-500 mt-4 bg-red-50 border border-red-100 rounded-lg py-2.5 px-4 inline-block animate-shake">
              ⚠️ {error}
            </p>
          )}
        </div>

        {/* ── Order Status Details & Timeline ── */}
        {searchSuccess && orderData && (
          <div className="space-y-12 animate-fade-in relative z-10">
            
            {/* Header: client details & status summary */}
            <div className="border border-champagne-200/50 bg-[#FCFAF7] rounded-xl p-6 md:p-8 flex flex-col md:flex-row justify-between gap-6">
              
              {/* Left Column: Client metadata */}
              <div className="space-y-3.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className={`px-3 py-1 border text-[10px] uppercase font-bold tracking-widest rounded-full ${TIER_CONFIG[orderData.client.tier]?.style || TIER_CONFIG.regular.style} ${TIER_CONFIG[orderData.client.tier]?.textStyle || TIER_CONFIG.regular.textStyle}`}>
                    {TIER_CONFIG[orderData.client.tier]?.label || TIER_CONFIG.regular.label}
                  </span>
                  
                  {orderData.consultation.status === 'delivered' && (
                    <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-3 py-1 rounded-full flex items-center gap-1">
                      <CheckCircle className="w-3 h-3" /> ส่งมอบแล้ว (Delivered)
                    </span>
                  )}
                  {orderData.consultation.status === 'in-progress' && (
                    <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-3 py-1 rounded-full flex items-center gap-1">
                      <Clock className="w-3 h-3 animate-pulse" /> กำลังรังสรรค์ (In-Design)
                    </span>
                  )}
                  {orderData.consultation.status === 'inquiry' && (
                    <span className="bg-blue-100 text-blue-800 text-[10px] font-bold px-3 py-1 rounded-full flex items-center gap-1">
                      <Clock className="w-3 h-3" /> วิเคราะห์พื้นฐานดาว (Inquiry)
                    </span>
                  )}
                </div>

                <div className="space-y-1">
                  <h3 className="font-serif text-2xl font-bold text-ink-800">{orderData.client.name}</h3>
                  <p className="font-sans text-[11px] text-ink-500">รหัสอ้างอิง: {orderData.consultation.id}</p>
                </div>

                {orderData.client.zodiac_sign && (
                  <div className="font-sans text-xs text-ink-600 flex items-center flex-wrap gap-2 pt-1">
                    <span>ราศี: <strong className="text-champagne-700">{ZODIAC_TH[orderData.client.zodiac_sign.toLowerCase()] || orderData.client.zodiac_sign}</strong></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-champagne-300" />
                    <span>ธาตุเสริม: <strong className="text-champagne-700">{ELEMENT_TH[orderData.client.element.toLowerCase()] || orderData.client.element}</strong></span>
                  </div>
                )}
              </div>

              {/* Right Column: Order details & Gems */}
              <div className="md:text-right flex flex-col justify-between items-start md:items-end gap-4 border-t md:border-t-0 md:border-l border-champagne-200/40 pt-4 md:pt-0 md:pl-6">
                <div>
                  <span className="font-sans text-[10px] tracking-widest text-ink-400 uppercase font-semibold block">Bespoke Jewel Description</span>
                  <p className="font-serif text-base font-bold text-ink-800 mt-0.5 leading-snug">{orderData.consultation.summary}</p>
                  
                  {orderData.consultation.products && orderData.consultation.products.length > 0 && (
                    <p className="font-sans text-xs text-ink-500 mt-1">
                      ส่วนประกอบหลัก: {orderData.consultation.products.join(', ')}
                    </p>
                  )}
                </div>

                <div className="flex flex-col items-start md:items-end">
                  <span className="font-sans text-[10px] tracking-widest text-ink-400 uppercase block">ความสำคัญและการลงทุนพลังงาน</span>
                  <span className="font-sans text-lg font-bold text-ink-900 tracking-wider">
                    ฿{Number(orderData.consultation.amount).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            {/* ── Timeline Display ── */}
            <div className="space-y-8">
              <h3 className="font-serif text-xl font-bold text-ink-800 text-center tracking-wide">
                เส้นทางการรังสรรค์อัญมณีมงคล ── <span className="font-serif-italic text-champagne-600 not-italic">The Bespoke Journey</span>
              </h3>

              {timelineState.isCancelled ? (
                <div className="p-8 border border-red-200 bg-red-50/40 rounded-xl text-center space-y-3">
                  <p className="font-serif text-sm font-bold text-red-800">คำสั่งซื้อถูกปรับแก้สถานะชั่วคราว</p>
                  <p className="font-sans text-xs text-red-700 max-w-md mx-auto leading-relaxed">
                    อัญมณีและแผนผังดวงดาวนี้ ได้ถูกบันทึกเพื่อการเปลี่ยนรูปพลังงานดวงชะตาเป็นรูปแบบอื่นแล้ว กรุณาติดต่อคุณมิจิเจมส์หรือดีไซเนอร์ส่วนตัวของท่านเพื่อประสานความถี่ที่ลงตัวยิ่งขึ้นค่ะ
                  </p>
                </div>
              ) : (
                <div className="grid gap-6 md:gap-8 max-w-3xl mx-auto relative pt-4">
                  
                  {/* Vertical connecting line in background */}
                  <div className="absolute left-[23px] md:left-[31px] top-6 bottom-6 w-0.5 bg-champagne-200/50 -z-10" />

                  {TIMELINE_STEPS.map((step, idx) => {
                    const StepIcon = step.icon
                    const isCompleted = timelineState.stepsCompleted[idx] || (timelineState.activeStep > idx)
                    const isActive = timelineState.activeStep === idx
                    const isPending = !isCompleted && !isActive

                    return (
                      <div
                        key={step.num}
                        className={`flex gap-4 md:gap-6 items-start transition-all duration-500
                          ${isCompleted ? 'opacity-100' : ''}
                          ${isActive ? 'scale-101' : ''}
                          ${isPending ? 'opacity-50' : ''}
                        `}
                      >
                        {/* Step Circle Indicator */}
                        <div className={`
                          w-12 h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center border-2 flex-shrink-0 transition-all duration-500 relative
                          ${isCompleted
                            ? 'bg-champagne-100 border-champagne-400 text-champagne-700 shadow-warm-xs'
                            : isActive
                              ? 'bg-[#FCFAF7] border-champagne-500 text-champagne-600 shadow-warm-sm animate-pulse scale-105'
                              : 'bg-white border-champagne-200 text-ink-300'
                          }
                        `}>
                          <StepIcon className="w-5 h-5 md:w-6 md:h-6" strokeWidth={isCompleted || isActive ? 2 : 1.5} />
                          
                          {/* Inner tiny indicator */}
                          <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-bold border-2
                            ${isCompleted
                              ? 'bg-emerald-500 border-white text-white'
                              : isActive
                                ? 'bg-champagne-500 border-white text-white'
                                : 'bg-gray-200 border-white text-ink-400'
                            }
                          `}>
                            {isCompleted ? "✓" : step.num}
                          </div>
                        </div>

                        {/* Step content */}
                        <div className="flex-grow space-y-1.5 pt-1.5 md:pt-3">
                          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                            <h4 className="font-prompt text-base font-semibold text-ink-800 flex items-center gap-2">
                              {step.title}
                              <span className="font-serif-italic text-xs text-champagne-600 not-italic">({step.sub})</span>
                            </h4>
                            
                            <span className={`text-[10px] font-semibold tracking-wider font-sans uppercase px-2 py-0.5 rounded-sm
                              ${isCompleted ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' : ''}
                              ${isActive ? 'bg-champagne-100 text-champagne-700 border border-champagne-200' : ''}
                              ${isPending ? 'bg-gray-50 text-ink-400 border border-gray-100' : ''}
                            `}>
                              {isCompleted ? 'Completed' : isActive ? 'Active Step' : 'Pending'}
                            </span>
                          </div>

                          <p className="font-sans text-xs text-ink-500 leading-relaxed max-w-xl">
                            {step.desc}
                          </p>

                          {/* Dynamic detailed status indicator */}
                          <div className={`text-[11px] py-1.5 px-3 rounded-md font-sans inline-block mt-1
                            ${isCompleted ? 'bg-emerald-50/30 text-emerald-800' : ''}
                            ${isActive ? 'bg-champagne-100/20 text-champagne-800 font-semibold border-l-2 border-champagne-400' : ''}
                            ${isPending ? 'bg-gray-50/20 text-ink-400' : ''}
                          `}>
                            ✦ {isActive ? step.statusTh.active : isCompleted ? step.statusTh.completed : step.statusTh.pending}
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>

            {/* ── Recommended Gems Section ── */}
            {orderData.client.lucky_gems && orderData.client.lucky_gems.length > 0 && (
              <div className="border border-champagne-300/40 bg-gradient-to-r from-[#FCFAF7] to-[#FAF8F5] rounded-xl p-6 md:p-8 max-w-2xl mx-auto shadow-warm-xs space-y-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-champagne-100 flex items-center justify-center text-champagne-700">
                    <Gem className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-sans text-[10px] tracking-widest text-ink-400 uppercase font-semibold">Recommended Frequencies</span>
                    <h4 className="font-serif text-base font-bold text-ink-800">กลุ่มอัญมณีคู่บารมีที่ได้รับคัดเลือก</h4>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {orderData.client.lucky_gems.map((stone: string, idx: number) => (
                    <span key={idx} className="bg-white border border-champagne-200 px-3.5 py-1.5 rounded-lg font-sans text-xs text-ink-700 font-medium shadow-warm-xxs">
                      ✦ {stone}
                    </span>
                  ))}
                </div>

                <p className="font-sans text-[11px] text-ink-500 leading-relaxed pt-1.5 border-t border-champagne-200/40">
                  อัญมณีทุกชิ้นได้รับการคัดเม็ดดิบธรรมชาติ (Rough Stone) ที่ไม่มีรอยตำหนิที่เป็นโทษ และปรับกระแสให้ตรงตามโครงสร้างดวงดาวเจ้าเรือนของท่านเรียบร้อยแล้ว
                </p>
              </div>
            )}

            {/* ── Bottom reassurance badge ── */}
            <div className="text-center pt-6 border-t border-champagne-200/40 max-w-lg mx-auto">
              <div className="inline-flex items-center gap-2 text-[10px] tracking-[0.1em] font-semibold text-champagne-700 uppercase bg-cream-50 border border-champagne-200 px-4 py-2 rounded-full shadow-warm-xxs">
                <ShieldCheck className="w-4 h-4 text-champagne-600" /> Secure Alchemical Design & GIA Certified ✦
              </div>
              <p className="font-sans text-[10px] text-ink-400 mt-2.5">
                หากท่านพบความสงสัยในผลหรือต้องการรายละเอียดการร่างแบบเพิ่มเติม กรุณานัดพบคิวดีไซเนอร์ส่วนตัวโดยด่วน
              </p>
            </div>

          </div>
        )}
      </div>
      
    </div>
  )
}
