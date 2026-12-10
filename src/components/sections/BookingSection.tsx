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
    <section id="booking" className="bg-canvas border-t border-hairline py-24 md:py-32 px-6 relative">
      <div className="max-w-2xl mx-auto relative z-10">
        {/* Title Area */}
        <div className="text-center mb-16 animate-fade-up">
          <div className="font-ui-atelier text-[11px] text-ink-muted flex items-center justify-center gap-4 mb-5">
            <span className="w-8 h-px bg-hairline" />
            Private Consultation
            <span className="w-8 h-px bg-hairline" />
          </div>
          <h2 className="font-display-atelier text-display-md text-ink mb-5">
            Book a Private <span className="font-serif-italic">Consultation</span>
          </h2>
          <p className="font-ui text-sm font-light text-ink-muted leading-relaxed max-w-lg mx-auto">
            นัดหมายเพื่อรับคำปรึกษาการออกแบบพลังงานส่วนบุคคลและจิวเวลรีเฉพาะคุณแบบ 1:1 กับดีไซเนอร์ของ MIGI &amp; JAMES โดยทีมงานจะติดต่อกลับเพื่อยืนยันตารางเวลาภายใน 24 ชั่วโมง
          </p>
        </div>

        {status === 'sent' ? (
          <div className="bg-surface-1 border border-hairline rounded-none shadow-none p-12 text-center animate-fade-in">
            <div className="font-ui-atelier text-[11px] text-ink-muted mb-4">
              Reservation Received
            </div>
            <h3 className="font-display-atelier text-2xl text-ink mb-4">
              ได้รับข้อมูลการนัดหมายเรียบร้อยแล้ว
            </h3>
            <p className="font-ui text-sm font-light text-ink-muted leading-relaxed max-w-sm mx-auto mb-8">
              ทีม Personal Energy Designers ของ MIGI &amp; JAMES จะดำเนินการตรวจสอบข้อมูลเบื้องต้น และติดต่อกลับท่านโดยเร็วที่สุดเพื่อยืนยันวันและเวลาสำหรับ Private Consultation ค่ะ
            </p>
            <div className="font-ui-atelier text-[11px] text-ink">
              Thank you for trusting MIGI &amp; JAMES
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-surface-1 border border-hairline rounded-none shadow-none p-8 md:p-12 space-y-6 animate-fade-up"
          >
            {/* Input Row: Name & Phone */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2.5">
                <label className="block font-ui-atelier text-[11px] text-ink">
                  ชื่อ-นามสกุลของคุณ *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  className="input rounded-none bg-canvas border border-hairline text-ink placeholder:text-ink-muted focus:border-ink"
                  placeholder="กรุณาระบุชื่อ นามสกุล"
                  suppressHydrationWarning={true}
                />
              </div>
              <div className="space-y-2.5">
                <label className="block font-ui-atelier text-[11px] text-ink">
                  เบอร์โทรศัพท์ติดต่อ *
                </label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                  className="input rounded-none bg-canvas border border-hairline text-ink placeholder:text-ink-muted focus:border-ink"
                  placeholder="08x-xxx-xxxx"
                  suppressHydrationWarning={true}
                />
              </div>
            </div>

            {/* Input Row: Email, LINE ID & Birthday */}
            <div className="grid md:grid-cols-3 gap-6">
              <div className="space-y-2.5">
                <label className="block font-ui-atelier text-[11px] text-ink">
                  อีเมล (ไม่บังคับ)
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  className="input rounded-none bg-canvas border border-hairline text-ink placeholder:text-ink-muted focus:border-ink"
                  placeholder="email@example.com"
                  suppressHydrationWarning={true}
                />
              </div>
              <div className="space-y-2.5">
                <label className="block font-ui-atelier text-[11px] text-ink">
                  LINE ID (ถ้ามี)
                </label>
                <input
                  type="text"
                  value={form.lineId}
                  onChange={e => setForm(f => ({ ...f, lineId: e.target.value }))}
                  className="input rounded-none bg-canvas border border-hairline text-ink placeholder:text-ink-muted focus:border-ink"
                  placeholder="Line ID"
                  suppressHydrationWarning={true}
                />
              </div>
              <div className="space-y-2.5">
                <label className="block font-ui-atelier text-[11px] text-ink">
                  วัน/เดือน/ปี เกิด (ไม่บังคับ)
                </label>
                <input
                  type="date"
                  value={form.birthday}
                  onChange={e => setForm(f => ({ ...f, birthday: e.target.value }))}
                  className="input rounded-none bg-canvas border border-hairline text-ink placeholder:text-ink-muted focus:border-ink"
                  suppressHydrationWarning={true}
                />
              </div>
            </div>

            {/* Channel selection */}
            <div className="space-y-3">
              <label className="block font-ui-atelier text-[11px] text-ink">
                รูปแบบการรับคำปรึกษาที่สะดวก
              </label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { value: 'online', label: 'Online (Zoom)' },
                  { value: 'onsite', label: 'Private Atelier' },
                  { value: 'workshop', label: 'Bespoke Session' },
                ].map(opt => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setForm(f => ({ ...f, type: opt.value as typeof form.type }))}
                    className={`
                      font-ui-atelier text-[11px] py-3.5 px-2 rounded-none border text-center transition-colors duration-200
                      ${form.type === opt.value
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

            {/* Inquiry textarea */}
            <div className="space-y-2.5">
              <label className="block font-ui-atelier text-[11px] text-ink">
                รายละเอียดหรือความตั้งใจในการออกแบบชิ้นงาน
              </label>
              <textarea
                rows={4}
                value={form.topic}
                onChange={e => setForm(f => ({ ...f, topic: e.target.value }))}
                className="input rounded-none bg-canvas border border-hairline text-ink placeholder:text-ink-muted focus:border-ink resize-none"
                placeholder="เช่น สนใจออกแบบแหวนสำหรับเสริมความนิ่งและการตัดสินใจในบทบาทผู้บริหาร"
                suppressHydrationWarning={true}
              />
            </div>

            {/* Submit button & errors */}
            <div className="pt-4 flex flex-col items-center">
              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full py-4 rounded-[99px] bg-transparent border border-ink text-ink font-ui-atelier text-xs transition-colors duration-300 hover:bg-ink hover:text-canvas focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface-1 disabled:opacity-40 disabled:cursor-not-allowed"
                suppressHydrationWarning={true}
              >
                {status === 'sending' ? 'Submitting Request...' : 'Book a Private Consultation'}
              </button>

              {status === 'error' && (
                <p className="font-ui text-xs font-light text-ink border border-hairline bg-canvas rounded-none px-4 py-2.5 text-center mt-4 w-full">
                  เกิดข้อผิดพลาดชั่วคราว กรุณาตรวจสอบข้อมูลหรือลองใหม่อีกครั้ง
                </p>
              )}
            </div>
          </form>
        )}
      </div>
    </section>
  )
}
