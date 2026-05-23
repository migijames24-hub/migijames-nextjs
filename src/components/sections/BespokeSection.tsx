const STEPS = [
  {
    n: 'I',
    title: 'วิเคราะห์แผนผังพลังดาว',
    desc: 'นัดหมายปรึกษาส่วนตัวเพื่อศึกษาแผนผังพลังงานพื้นดวงชะตา ธาตุหลักในตัวตน และจัดระเบียบคลื่นความถี่ที่คุณต้องการเสริมส่งอย่างละเอียด',
  },
  {
    n: 'II',
    title: 'คัดอัญมณีลิขิตคู่บารมี',
    desc: 'คัดเลือกและแนะนำอัญมณีแท้ล้ำค่าหายากระดับโลกที่มีคลื่นพลังทางฟิสิกส์และจิตวิญญาณสอดประสานกับระบบดาวเกิดของคุณอย่างเหมาะสมที่สุด',
  },
  {
    n: 'III',
    title: 'ศิลปะการร่างแบบชิ้นงาน',
    desc: 'รังสรรค์และร่างแบบจิวเวลรี่ชิ้นเอกร่วมกับดีไซเนอร์และช่างฝีมือชั้นสูงระดับพรีเมียม เพื่อให้เหมาะสมกับมิติการใช้งานและสุนทรียภาพ',
  },
  {
    n: 'IV',
    title: 'ส่งมอบเครื่องประกอบพลังงาน',
    desc: 'ส่งมอบผลงานศิลปะอัญมณีล้ำค่าพร้อมใบรับรองสากลระดับโลก (GIA) และบันทึกคำแนะนำการเปิดช่องสัญญาณพลังงานของอัญมณีชิ้นนั้น',
  },
]

export default function BespokeSection() {
  return (
    <section id="bespoke" className="bg-white py-28 md:py-36 px-6 relative overflow-hidden">
      {/* Subtle brand signet background grids */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#c9a884 0.6px, transparent 0.6px)', backgroundSize: '40px 40px' }} />
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Title Block */}
        <div className="grid lg:grid-cols-12 gap-8 items-start mb-20">
          <div className="lg:col-span-7 animate-fade-up">
            <div className="text-[10px] font-bold tracking-[0.3em] uppercase text-champagne-600 flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-champagne-300" />
              THE BESPOKE JOURNEY
            </div>
            <h2 className="font-prompt text-[clamp(2rem,4vw,3.2rem)] font-light text-ink-800 tracking-wide leading-tight">
              ศิลปะการรังสรรค์อัญมณี <br className="hidden sm:inline" />
              <em className="font-serif-italic text-champagne-500 not-italic">เฉพาะบุคคล (Bespoke Series)</em>
            </h2>
          </div>
          <div className="lg:col-span-5 animate-fade-up lg:pt-8">
            <p className="font-sans text-[15px] md:text-[14px] text-ink-700 leading-relaxed font-thai tracking-wide">
              ทุกชิ้นงานสั่งทำของ MigiJames เริ่มต้นขึ้นด้วยความอ่อนโยนจากการทำความเข้าใจสภาวะภายในของคุณ ผ่านกระบวนการที่ออกแบบอย่างเป็นระบบและเคารพต่อการสั่นสะเทือนทางธรรมชาติสูงสุด
            </p>
          </div>
        </div>

        {/* 4 Steps Grid (Editorial Roman Numeral Style) */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {STEPS.map((step, i) => (
            <div key={step.n} className="group cursor-pointer">
              <div className="h-full p-8 border border-champagne-200/50 bg-cream-50/40 rounded-sm shadow-warm-sm group-hover:border-champagne-400 group-hover:bg-white transition-all duration-500">
                <div className="flex justify-between items-center mb-10">
                  <div className="font-serif text-4xl text-champagne-300/60 font-light group-hover:text-champagne-500 transition-colors duration-500 tracking-widest">
                    {step.n}
                  </div>
                  {/* Subtle golden star detail */}
                  <div className="text-champagne-400 opacity-40 group-hover:opacity-100 group-hover:rotate-45 transition-all duration-700 text-[10px]">
                    ✦
                  </div>
                </div>
                
                <h3 className="font-prompt text-lg text-ink-800 font-medium mb-4 group-hover:text-champagne-600 transition-colors duration-500 tracking-wide">
                  {step.title}
                </h3>
                
                <p className="font-sans text-[13px] text-ink-600 leading-relaxed font-thai tracking-wide">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Button (Quiet Luxury style) */}
        <div className="text-center mt-20 animate-fade-up flex justify-center">
          <a
            href="#booking"
            className="inline-flex items-center justify-center px-10 py-4 bg-ink-800 text-cream-50 text-[10px] tracking-[0.25em] uppercase font-bold rounded-sm
                     hover:bg-champagne-600 hover:text-white transition-all duration-500 shadow-warm-md hover:shadow-champagne-md w-full max-w-[320px] sm:w-auto sm:min-w-[280px]"
          >
            Request a Consultation
          </a>
        </div>
      </div>
    </section>
  )
}
