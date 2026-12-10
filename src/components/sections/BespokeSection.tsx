const STEPS = [
  {
    n: 'I',
    title: 'วิเคราะห์แผนผังพลังงานเฉพาะบุคคล',
    desc: 'นัดหมายปรึกษาส่วนตัวเพื่อศึกษาโครงสร้างพลังงานเฉพาะตัว สภาวะภายใน และจัดระเบียบคลื่นความถี่ที่คุณต้องการปลดล็อกและเสริมส่งอย่างละเอียด',
  },
  {
    n: 'II',
    title: 'คัดสรรอัญมณีคู่พลังงาน',
    desc: 'คัดเลือกและแนะนำอัญมณีแท้หายากระดับโลกที่มีคลื่นความถี่ทางธรรมชาติสอดประสานกับอัตลักษณ์และจังหวะชีวิตของคุณอย่างเหมาะสมที่สุด',
  },
  {
    n: 'III',
    title: 'ศิลปะการร่างแบบชิ้นงาน',
    desc: 'รังสรรค์และออกแบบจิวเวลรี่ชิ้นเอกร่วมกับ Personal Energy Designers และช่างฝีมือชั้นสูง เพื่อให้สอดคล้องกับทั้งสุนทรียภาพและการสวมใส่ในชีวิตประจำวัน',
  },
  {
    n: 'IV',
    title: 'ส่งมอบผลงานระดับมาสเตอร์พีซ',
    desc: 'ส่งมอบผลงานศิลปะอัญมณีล้ำค่าพร้อมใบรับรองมาตรฐานสากล (GIA) และคำแนะนำการเชื่อมต่อพลังงานเพื่อการใช้ชีวิตใน Flow อย่างสมบูรณ์',
  },
];

export default function BespokeSection() {
  return (
    <section id="bespoke" className="bg-canvas text-ink py-28 md:py-36 px-6 relative overflow-hidden border-t border-hairline">
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Title Block */}
        <div className="grid lg:grid-cols-12 gap-8 items-start mb-20">
          <div className="lg:col-span-7">
            <div className="font-ui-atelier text-[11px] text-ink-muted flex items-center gap-3 mb-5">
              <span className="w-8 h-px bg-hairline" />
              THE BESPOKE JOURNEY
            </div>
            <h2 className="font-display-atelier text-display-md text-ink leading-tight">
              THE ART OF BESPOKE <br className="hidden sm:inline" />
              <span className="font-serif-italic lowercase tracking-normal text-ink-muted">personal energy design</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pt-8">
            <p className="font-ui font-light text-[15px] text-ink-muted leading-relaxed">
              ทุกชิ้นงานสั่งทำของ MIGI &amp; JAMES เริ่มต้นจากการทำความเข้าใจสภาวะภายในของคุณอย่างลึกซึ้ง ผ่านกระบวนการออกแบบพลังงานส่วนบุคคลที่ประณีตและเคารพต่อจังหวะธรรมชาติของคุณสูงสุด
            </p>
          </div>
        </div>

        {/* 4 Steps Grid (0px Architectural Cards) */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STEPS.map((step) => (
            <div key={step.n} className="group">
              <div className="h-full p-8 border border-hairline bg-surface-1 rounded-none shadow-none group-hover:border-ink/50 transition-colors duration-300">
                <div className="flex justify-between items-center mb-10">
                  <div className="font-display text-4xl text-ink-muted font-light group-hover:text-ink transition-colors duration-300 tracking-[2.5px]">
                    {step.n}
                  </div>
                  <span className="w-6 h-px bg-hairline group-hover:bg-ink/50 transition-colors duration-300" />
                </div>

                <h3 className="font-display-atelier text-lg text-ink mb-4 leading-snug">
                  {step.title}
                </h3>

                <p className="font-ui font-light text-[14px] text-ink-muted leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Ghost Pill CTA */}
        <div className="text-center mt-20 flex justify-center">
          <a
            href="#booking"
            className="btn-cta w-full max-w-[340px] sm:w-auto sm:min-w-[280px]"
          >
            BOOK A PRIVATE CONSULTATION
          </a>
        </div>
      </div>
    </section>
  );
}
