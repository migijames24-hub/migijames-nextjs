const PILLARS = [
  {
    index: '01',
    title: 'DISCOVER',
    thaiTitle: 'ค้นพบตัวตน',
    copy: 'Uncover the quiet architecture of your personal energy and inner rhythm — beyond surface trends.',
    thaiCopy: 'ค้นพบโครงสร้างพลังงานเฉพาะตัวและจังหวะชีวิตที่แท้จริงของคุณอย่างลุ่มลึก',
  },
  {
    index: '02',
    title: 'UNLOCK',
    thaiTitle: 'เปิดศักยภาพ',
    copy: 'Release silent mental friction and awaken the clarity required for decisive, effortless leadership.',
    thaiCopy: 'ปลดล็อกข้อจำกัดภายใน เพื่อเปิดรับความชัดเจนและศักยภาพระดับถัดไป',
  },
  {
    index: '03',
    title: 'ALIGN',
    thaiTitle: 'ออกแบบให้สอดคล้อง',
    copy: 'Each gemstone is selected and proportioned as a bespoke instrument calibrated to your blueprint.',
    thaiCopy: 'ออกแบบอัญมณีแท้เฉพาะบุคคลให้สอดคล้องกับคลื่นพลังงานและตัวตนของคุณ',
  },
  {
    index: '04',
    title: 'FLOW',
    thaiTitle: 'ใช้ชีวิตในจังหวะที่เป็นคุณ',
    copy: 'Move through work, presence, and stillness in unhurried alignment with who you are.',
    thaiCopy: 'ก้าวเดินและตัดสินใจในทุกวันด้วยความนิ่ง สง่างาม และ Flow ที่เป็นคุณอย่างแท้จริง',
  },
] as const

export default function BrandPhilosophySection() {
  return (
    <section
      id="philosophy"
      aria-labelledby="philosophy-heading"
      className="bg-[#FFFFFF] py-[64px] md:py-[80px] px-6 border-b border-black/15"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Asymmetric Editorial Intro */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div className="font-ui-atelier text-[11px] tracking-[2px] text-[#666666] flex items-center gap-3">
              <span className="w-8 h-px bg-black/15" />
              Brand Philosophy
            </div>

            <h2
              id="philosophy-heading"
              className="font-display-atelier text-[clamp(1.85rem,3.4vw,3rem)] text-[#0A0A0A] leading-[1.15] tracking-[2.5px]"
            >
              The Four Pillars
              <br />
              of Energy Design
            </h2>

            <p className="font-ui text-[14px] font-light text-[#666666] leading-relaxed max-w-md">
              Because true luxury is living in alignment with who you are.
            </p>
            <p className="font-thai text-[14px] font-light text-[#666666] leading-relaxed max-w-md">
              สถาปัตยกรรมความงามและพลังงาน 4 มิติ สำหรับผู้หญิงที่เลือกความสอดคล้องจากภายใน
            </p>
          </div>

          {/* Right Column: 4-Row Minimalist Index */}
          <div className="lg:col-span-7 border-t border-black/15">
            {PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="py-8 md:py-10 border-b border-black/15 grid grid-cols-12 gap-4 md:gap-8 items-start rounded-none shadow-none"
              >
                <div className="col-span-2 sm:col-span-2">
                  <span className="font-ui-atelier text-[11px] tracking-[2px] text-[#666666]">
                    {pillar.index}
                  </span>
                </div>

                <div className="col-span-10 sm:col-span-4">
                  <h3 className="font-display-atelier text-2xl md:text-[28px] text-[#0A0A0A] tracking-[2.5px] leading-none">
                    {pillar.title}
                  </h3>
                  <p className="font-thai text-[13px] font-light text-[#666666] mt-2">
                    {pillar.thaiTitle}
                  </p>
                </div>

                <div className="col-span-12 sm:col-span-6 space-y-2 pt-2 sm:pt-0">
                  <p className="font-ui text-[13px] font-light text-[#0A0A0A] leading-relaxed">
                    {pillar.copy}
                  </p>
                  <p className="font-thai text-[13px] font-light text-[#666666] leading-relaxed">
                    {pillar.thaiCopy}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
