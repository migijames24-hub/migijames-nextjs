import type { Metadata } from 'next'
import Link from 'next/link'
import TopNav from '@/components/layout/TopNav'
import FooterSection from '@/components/layout/FooterSection'

export const metadata: Metadata = {
  title: 'Bespoke — The Private Commissioning Journey',
  description:
    'Experience the four-stage MIGI & JAMES bespoke commissioning journey: Discovery, Energy Blueprint, Master Craftsmanship, and Sacred Delivery.',
}

const COMMISSION_STEPS = [
  {
    step: '01',
    title: 'Discovery',
    thaiTitle: 'การสนทนาและค้นหาตัวตนเชิงลึก',
    duration: 'Stage I — Private Consultation',
    image: '/images/migi_collection.jpg',
    alt: 'MIGI & JAMES signature bespoke fine jewelry collection',
    description:
      'Your journey begins in an unhurried private dialogue—in our Bangkok atelier or digitally. We listen to your intentions, leadership rhythm, aesthetic preferences, and the chapter of life you are stepping into.',
    thaiDescription:
      'เริ่มต้นด้วยการพูดคุยอย่างเป็นส่วนตัวและไม่เร่งรีบ ทั้งที่อาเตอลิเยร์หรือผ่านระบบออนไลน์ เพื่อรับฟังเป้าหมาย บทบาท และสุนทรียภาพที่คุณต้องการสะท้อนผ่านชิ้นงาน',
  },
  {
    step: '02',
    title: 'Energy Blueprint',
    thaiTitle: 'การออกแบบพิมพ์เขียวพลังงานเฉพาะบุคคล',
    duration: 'Stage II — Curated Gemstones & Sketch',
    image: '/images/migi_collection1.jpg',
    alt: 'Curated natural gemstones and bespoke jewelry design study',
    description:
      'Our Personal Energy Designers translate your profile into a bespoke Energy Blueprint—pairing unheated natural gemstones, 18K gold or platinum proportions, and architectural silhouettes tailored solely to you.',
    thaiDescription:
      'ทีมนักออกแบบพลังงานส่วนบุคคลจะสร้างพิมพ์เขียวเฉพาะคุณ พร้อมคัดสรรอัญมณีแท้และร่างแบบโครงสร้างตัวเรือนที่มีเพียงชิ้นเดียวในโลก',
  },
  {
    step: '03',
    title: 'Master Craftsmanship',
    thaiTitle: 'การรังสรรค์โดยช่างทองผู้เชี่ยวชาญ',
    duration: 'Stage III — 4 to 6 Weeks in Atelier',
    image: '/images/migi_collection2.jpg',
    alt: 'Bespoke fine jewelry handcrafting and stone setting detail',
    description:
      'Master goldsmiths forge and hand-set every stone under strict daylight tolerances. Each prong, bevel, and surface finish is refined to achieve weightless comfort and enduring architectural clarity.',
    thaiDescription:
      'ช่างทองชั้นสูงบรรจงขึ้นรูปและฝังอัญมณีทีละเม็ดด้วยความแม่นยำ ตรวจสอบทุกมุมมองและความสมดุลเพื่อให้สวมใส่ได้อย่างเบาสบายและสง่างามในทุกวัน',
  },
  {
    step: '04',
    title: 'Sacred Delivery',
    thaiTitle: 'การส่งมอบและพิธีปรับสมดุลเฉพาะบุคคล',
    duration: 'Stage IV — Private Unveiling',
    image: '/images/migi_collection3.jpg',
    alt: 'Finished MIGI & JAMES bespoke jewelry ready for private unveiling',
    description:
      'Your finished creation is presented in a private unveiling—accompanied by its Energy Blueprint dossier, care provenance, and a quiet alignment ritual before it becomes part of your daily life.',
    thaiDescription:
      'ส่งมอบผลงานในบรรยากาศที่เป็นส่วนตัว พร้อมเอกสาร Energy Blueprint เฉพาะบุคคล และการปรับคลื่นความถี่ขั้นสุดท้ายก่อนเริ่มต้นการสวมใส่',
  },
]

const ATELIER_STANDARDS = [
  {
    label: 'Edition',
    value: 'One-of-One Commission',
    detail: 'Each bespoke blueprint is retired upon completion and never reproduced.',
  },
  {
    label: 'Materials',
    value: 'Unheated Natural Gemstones & 18K Gold / Platinum',
    detail: 'Individually selected for clarity, natural frequency, and structural permanence.',
  },
  {
    label: 'Timeline',
    value: '4 – 6 Weeks',
    detail: 'Unhurried handcrafting with milestone updates via your private tracker.',
  },
]

export default function BespokePage() {
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <TopNav />

      <main className="pt-[65px]">
        {/* Hero Split Editorial Header */}
        <section className="border-b border-black/15">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-12">
            <div className="lg:col-span-6 px-6 md:px-12 py-20 md:py-28 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-black/15">
              <p className="eyebrow mb-5">Private Commissioning</p>
              <h1 className="font-display text-display-lg font-light uppercase tracking-[2.5px] text-[#0A0A0A] leading-tight mb-6">
                The Bespoke Journey
              </h1>
              <p className="font-ui text-base md:text-[17px] font-light text-[#666666] leading-[1.8] mb-4">
                A bespoke MIGI &amp; JAMES piece is not chosen from a display case—it is composed
                around your energy, your proportions, and your next horizon.
              </p>
              <p className="font-thai text-[15px] font-light text-[#666666] leading-[1.85] mb-10">
                ชิ้นงาน Bespoke ของ MIGI &amp; JAMES ไม่ได้ถูกเลือกจากตู้โชว์ แต่ถูกออกแบบขึ้นใหม่ทั้งหมดเพื่อสอดคล้องกับพลังงาน สรีระ
                และบทบาทชีวิตของคุณโดยเฉพาะ
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Link href="/#astro-match" className="btn-cta">
                  Private Atelier Consultation
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 bg-surface-1">
              <div className="h-full min-h-[380px] lg:min-h-[560px] w-full overflow-hidden rounded-none">
                <img
                  src="/images/masterpiece-heart.jpg"
                  alt="MIGI & JAMES Heart Masterpiece bespoke fine jewelry"
                  className="w-full h-full object-cover rounded-none transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Atelier Standards Strip */}
        <section className="border-b border-black/15 bg-surface-1">
          <div className="max-w-7xl mx-auto grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-black/15">
            {ATELIER_STANDARDS.map((item) => (
              <div key={item.label} className="px-6 md:px-10 py-10">
                <p className="eyebrow mb-2">{item.label}</p>
                <p className="font-display text-xl font-light uppercase tracking-[2px] text-[#0A0A0A] mb-2">
                  {item.value}
                </p>
                <p className="font-ui text-[13px] font-light text-[#666666] leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Four-Stage Commissioning Journey */}
        <section className="py-20 md:py-28 px-6 md:px-12 border-b border-black/15">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-black/15 mb-14">
              <div>
                <p className="eyebrow mb-3">Four Stages</p>
                <h2 className="section-title">From Resonance To Form</h2>
              </div>
              <p className="font-thai text-[14px] font-light text-[#666666] max-w-md leading-relaxed">
                สี่ขั้นตอนแห่งการรังสรรค์อย่างพิถีพิถัน จากการค้นพบคลื่นพลังงานสู่ชิ้นงานอันเป็นนิรันดร์
              </p>
            </div>

            <div className="space-y-10">
              {COMMISSION_STEPS.map((item, idx) => {
                const isReversed = idx % 2 === 1
                return (
                  <article
                    key={item.step}
                    className="bg-surface-1 border border-black/15 rounded-none shadow-none grid lg:grid-cols-12 overflow-hidden transition-colors duration-300 hover:border-black/45"
                  >
                    <div
                      className={`lg:col-span-6 aspect-[16/11] lg:aspect-auto lg:min-h-[380px] overflow-hidden rounded-none bg-white ${
                        isReversed ? 'lg:order-2 lg:border-l border-b lg:border-b-0' : 'lg:border-r border-b lg:border-b-0'
                      } border-black/15`}
                    >
                      <img
                        src={item.image}
                        alt={item.alt}
                        className="w-full h-full object-cover rounded-none transition-transform duration-700 hover:scale-[1.02]"
                      />
                    </div>

                    <div
                      className={`lg:col-span-6 p-8 md:p-12 lg:p-14 flex flex-col justify-between ${
                        isReversed ? 'lg:order-1' : ''
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between pb-5 mb-6 border-b border-black/15">
                          <span className="font-ui text-[11px] font-light uppercase tracking-[2px] text-[#666666]">
                            Step {item.step}
                          </span>
                          <span className="font-ui text-[11px] font-light uppercase tracking-[2px] text-[#666666]">
                            {item.duration}
                          </span>
                        </div>

                        <h3 className="font-display text-display-md font-light uppercase tracking-[2.5px] text-[#0A0A0A] mb-2">
                          {item.title}
                        </h3>
                        <p className="font-thai text-base font-normal text-[#0A0A0A] mb-6">
                          {item.thaiTitle}
                        </p>
                        <p className="font-ui text-[15px] font-light text-[#666666] leading-[1.8] mb-5">
                          {item.description}
                        </p>
                      </div>

                      <p className="font-thai text-[14px] font-light text-[#666666] leading-[1.85] pt-5 border-t border-[#E5E5E5]">
                        {item.thaiDescription}
                      </p>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        {/* Closing Private Atelier Consultation CTA */}
        <section className="py-24 md:py-32 px-6 md:px-12 bg-surface-1">
          <div className="max-w-3xl mx-auto text-center">
            <p className="eyebrow mb-4">Begin Your Commission</p>
            <h2 className="section-title mb-6">Private Atelier Consultation</h2>
            <p className="font-ui text-[15px] font-light text-[#666666] leading-[1.8] mb-3">
              Start with your Personal Energy Design assessment, or reserve a private one-on-one
              appointment with our Bangkok atelier directors.
            </p>
            <p className="font-thai text-[14px] font-light text-[#666666] leading-[1.85] mb-10">
              เริ่มต้นจากการวิเคราะห์คลื่นพลังงานเฉพาะบุคคล หรือนัดหมายเพื่อเข้าพบนักออกแบบที่อาเตอลิเยร์ส่วนตัว
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/#astro-match" className="btn-cta">
                Private Atelier Consultation
              </Link>
              <Link href="/#booking" className="btn-cta">
                Reserve Private Appointment
              </Link>
            </div>
          </div>
        </section>
      </main>

      <FooterSection />
    </div>
  )
}
