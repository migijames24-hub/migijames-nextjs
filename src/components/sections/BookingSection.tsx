'use client'
import { useState } from 'react'

export default function BookingSection() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    lineId: '',
    birthday: '',
    type: 'online' as 'online' | 'onsite' | 'workshop',
    date: '',
    time: '',
    topic: '',
  })
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          phone: form.phone,
          email: form.email || undefined,
          lineId: form.lineId || undefined,
          birthdate: form.birthday || undefined,
          inquiry_type: 'ปรึกษาดวง',
          message: `ประเภท: ${form.type} | วัน: ${form.date} เวลา: ${form.time} | เรื่อง: ${form.topic}`,
        }),
      })
      if (res.ok) {
        setStatus('sent')
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="booking" className="bg-white py-24 md:py-32 px-6 relative">
      <div className="max-w-2xl mx-auto relative z-10">
        {/* Title Area */}
        <div className="text-center mb-16 animate-fade-up">
          <div className="text-xs font-semibold tracking-widest uppercase text-champagne-600 flex items-center justify-center gap-4 mb-4">
            <span className="w-8 h-px bg-champagne-300" />
            Reservation & Consultation
            <span className="w-8 h-px bg-champagne-300" />
          </div>
          <h2 className="font-prompt text-display-md text-ink-800 font-bold mb-4">
            เริ่มต้นการเดินทาง <em className="font-serif-italic text-champagne-600 not-italic">จัดสรรพลังงานชีวิต</em>
          </h2>
          <p className="font-sans text-sm text-ink-500 leading-relaxed">
            ลงทะเบียนจองสิทธิ์นัดปรึกษาออกแบบพลังงานและอัญมณีเฉพาะบุคคลฟรี ไม่มีค่าใช้จ่าย 
            ผู้เชี่ยวชาญส่วนตัวจะติดต่อกลับผ่านช่องทางของคุณเพื่อยืนยันวันนัดหมายภายใน 24 ชั่วโมง
          </p>
        </div>

        {status === 'sent' ? (
          <div className="border border-champagne-300 bg-cream-50 rounded-2xl p-12 text-center shadow-champagne-sm animate-fade-in">
            <div className="text-5xl mb-6">✨</div>
            <h3 className="font-prompt text-2xl text-ink-800 font-bold mb-4">ทางเราได้รับข้อมูลของคุณแล้ว</h3>
            <p className="font-sans text-sm text-ink-600 leading-relaxed max-w-sm mx-auto mb-8">
              ทีมผู้เชี่ยวชาญการถอดรหัสพลังงานดวงชะตาของ MigiJames จะดำเนินการตรวจสอบเบื้องต้น และโทรติดต่อกลับท่านโดยเร็วที่สุดเพื่อยืนยันวันและเวลาทำการปรึกษาค่ะ
            </p>
            <div className="text-xs text-champagne-600 font-semibold uppercase tracking-wider">
              ✦ Thank you for trusting MigiJames ✦
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-cream-50/50 border border-champagne-200/60 rounded-2xl p-8 md:p-12 shadow-warm-sm space-y-6 animate-fade-up">
            {/* Input Row: Name & Phone */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block font-sans text-xs font-semibold tracking-wide text-ink-800">
                  ชื่อ-นามสกุลของคุณ *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  className="input"
                  placeholder="กรุณาระบุชื่อ นามสกุล"
                  suppressHydrationWarning={true}
                />
              </div>
              <div className="space-y-2">
                <label className="block font-sans text-xs font-semibold tracking-wide text-ink-800">
                  เบอร์โทรศัพท์ติดต่อ *
                </label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                  className="input"
                  placeholder="08x-xxx-xxxx"
                  suppressHydrationWarning={true}
                />
              </div>
            </div>

            {/* Input Row: Email, LINE ID & Birthday */}
            <div className="grid md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <label className="block font-sans text-xs font-semibold tracking-wide text-ink-800">
                  ที่อยู่อีเมลของคุณ (ไม่บังคับ)
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  className="input"
                  placeholder="email@example.com"
                  suppressHydrationWarning={true}
                />
              </div>
              <div className="space-y-2">
                <label className="block font-sans text-xs font-semibold tracking-wide text-ink-800">
                  LINE ID สำหรับติดต่อกลับ (ถ้ามี)
                </label>
                <input
                  type="text"
                  value={form.lineId}
                  onChange={e => setForm(f => ({ ...f, lineId: e.target.value }))}
                  className="input"
                  placeholder="Line ID"
                  suppressHydrationWarning={true}
                />
              </div>
              <div className="space-y-2">
                <label className="block font-sans text-xs font-semibold tracking-wide text-ink-800">
                  วัน/เดือน/ปี เกิด (เพื่อถอดรหัสพื้นดวงเบื้องต้น)
                </label>
                <input
                  type="date"
                  value={form.birthday}
                  onChange={e => setForm(f => ({ ...f, birthday: e.target.value }))}
                  className="input"
                  suppressHydrationWarning={true}
                />
              </div>
            </div>

            {/* Channel selection */}
            <div className="space-y-3">
              <label className="block font-sans text-xs font-semibold tracking-wide text-ink-800">
                ช่องทางการพูดคุยปรึกษาที่ท่านสะดวกที่สุด
              </label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { value: 'online', label: 'Online (Zoom)' },
                  { value: 'onsite', label: 'On-site (Gallery)' },
                  { value: 'workshop', label: 'Exclusive Workshop' },
                ].map(opt => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setForm(f => ({ ...f, type: opt.value as typeof form.type }))}
                    className={`
                      font-sans text-[11px] tracking-wide py-3.5 px-2 rounded-lg border font-semibold text-center transition-all duration-300
                      ${form.type === opt.value
                        ? 'border-champagne-400 bg-champagne-100/50 text-champagne-700 shadow-sm'
                        : 'border-champagne-200 bg-white text-ink-600 hover:border-champagne-300 hover:bg-cream-50'
                      }
                    `}
                    suppressHydrationWarning={true}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Inquiry textarea */}
            <div className="space-y-2">
              <label className="block font-sans text-xs font-semibold tracking-wide text-ink-800">
                รายละเอียดเรื่องที่ท่านสนใจ หรือ อัญมณีที่ต้องการเป็นพิเศษ
              </label>
              <textarea
                rows={4}
                value={form.topic}
                onChange={e => setForm(f => ({ ...f, topic: e.target.value }))}
                className="input resize-none"
                placeholder="เช่น สนใจสั่งทำแหวน Heart Infinity เสริมการเงิน, ต้องการวางพื้นดวงหมั้นคู่รัก"
                suppressHydrationWarning={true}
              />
            </div>

            {/* Submit button & errors */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={status === 'sending'}
                className="btn-primary w-full py-4 shadow-warm-sm"
                suppressHydrationWarning={true}
              >
                {status === 'sending' ? 'กำลังส่งข้อมูลนัดหมาย...' : 'จองสิทธิ์ปรึกษาพิเศษส่วนตัวส่วนบุคคล'}
              </button>
              
              {status === 'error' && (
                <p className="font-sans text-xs font-semibold text-error text-center mt-4">
                  ❌ เกิดข้อผิดพลาดชั่วคราว กรุณาตรวจสอบข้อมูลหรือลองใหม่อีกครั้ง หรือติดต่อโดยตรงทาง LINE
                </p>
              )}
            </div>
          </form>
        )}
      </div>
    </section>
  )
}
