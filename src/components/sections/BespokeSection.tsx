const STEPS = [
  {
    n: '01',
    icon: '🔮',
    title: 'วิเคราะห์พื้นดวงชะตา',
    desc: 'นัดปรึกษาส่วนตัวผ่านระบบ วางแผนวิเคราะห์พื้นดวงชะตา ธาตุสำคัญ และพลังงานที่คุณต้องการจัดสรรเสริมส่ง',
  },
  {
    n: '02',
    icon: '✦',
    title: 'คัดสรรอัญมณีคู่บารมี',
    desc: 'คัดสรรอัญมณีล้ำค่าคู่ควรและถูกโฉลกกับดวงชะตาชีวิตคุณอย่างเหมาะสม พร้อมอธิบายคุณสมบัติเฉพาะตัว',
  },
  {
    n: '03',
    icon: '✏️',
    title: 'รังสรรค์และร่วมออกแบบ',
    desc: 'รังสรรค์ไอเดียร่วมออกแบบชิ้นงานกับดีไซเนอร์และช่างฝีมือชั้นสูง และสามารถตรวจสอบความคืบหน้าแบบเรียลไทม์',
  },
  {
    n: '04',
    icon: '💎',
    title: 'ส่งมอบผลงานล้ำค่า',
    desc: 'ส่งมอบเครื่องประดับพลังงานพร้อมใบรับรองสากล GIA และเอกสารบันทึกการจัดสรรพลังงานพิเศษของชิ้นงานนั้น',
  },
]

export default function BespokeSection() {
  return (
    <section id="bespoke" className="bg-white py-24 md:py-32 px-6 relative overflow-hidden">
      {/* Subtle background luxury texture grid */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#c9a884 0.6px, transparent 0.6px)', backgroundSize: '36px 36px' }} />
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Title Block */}
        <div className="grid md:grid-cols-2 gap-8 items-start mb-16 md:mb-20">
          <div className="animate-fade-up">
            <div className="text-xs font-semibold tracking-widest uppercase text-champagne-600 flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-champagne-300" />
              Bespoke Journey
            </div>
            <h2 className="font-serif text-display-md text-ink-800 font-bold leading-tight">
              เส้นทางการรังสรรค์อัญมณี <br className="hidden sm:inline" />
              <em className="font-serif-italic text-champagne-600 not-italic">สไตล์สั่งทำพิเศษ (Bespoke)</em>
            </h2>
          </div>
          <div className="animate-fade-up">
            <p className="font-sans text-sm text-ink-600 leading-relaxed md:pt-8 max-w-md">
              ทุกชิ้นงานสั่งทำของ MigiJames เริ่มต้นด้วยความละเอียดอ่อนจากการทำความเข้าใจตัวตนและพลังงานรอบตัวคุณ 
              ผ่านขั้นตอนที่ออกแบบมาอย่างพิถีพิถันเพื่อผลงานที่ทรงคุณค่าและสมบูรณ์แบบสูงสุด
            </p>
          </div>
        </div>

        {/* 4 Steps Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STEPS.map((step, i) => (
            <div key={step.n} className="group cursor-pointer">
              <div className="h-full p-8 border border-champagne-200/60 bg-cream-50/50 rounded-2xl shadow-warm-sm group-hover:border-champagne-400 group-hover:bg-white transition-all duration-300">
                <div className="flex justify-between items-start mb-8">
                  <div className="font-serif text-4xl text-champagne-200 font-bold group-hover:text-champagne-300 transition-colors duration-300">
                    {step.n}
                  </div>
                  <div className="text-2xl filter drop-shadow-sm group-hover:scale-110 transition-transform duration-300">
                    {step.icon}
                  </div>
                </div>
                
                <h3 className="font-serif text-lg text-ink-800 font-bold mb-3 group-hover:text-champagne-600 transition-colors duration-300">
                  {step.title}
                </h3>
                
                <p className="font-sans text-xs text-ink-500 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center mt-16 animate-fade-up">
          <a href="#booking" className="btn-primary min-w-[260px] shadow-warm-sm">
            นัดปรึกษารังสรรค์พิเศษส่วนตัว 🔮
          </a>
        </div>
      </div>
    </section>
  )
}
