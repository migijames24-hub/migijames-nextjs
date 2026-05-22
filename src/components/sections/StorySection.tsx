export default function StorySection() {
  return (
    <section id="story" className="bg-cream-100 py-24 md:py-32 px-6 relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-cream-200/50 -skew-x-12 translate-x-1/2 pointer-events-none" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="animate-fade-up">
            <div className="text-xs font-semibold tracking-widest uppercase text-champagne-600 flex items-center gap-3 mb-6">
              <span className="w-8 h-px bg-champagne-400" />
              Phase 1 · Brand Presence
            </div>
            <h2 className="font-serif text-display-md text-ink-800 font-bold leading-tight mb-8">
              ทำไม MigiJames<br />
              ถึง <em className="text-champagne-600 not-italic">ต่างจากทุกที่</em>
            </h2>
            <div className="space-y-6 font-sans text-[15px] text-ink-600 leading-relaxed font-thai">
              <p>
                ร้านเพชรทั่วไปเน้นขายเพียงมูลค่าของตัววัตถุ แต่ที่ MigiJames เราขายประสบการณ์และพลังงานชีวิต 
                ทุกชิ้นงาน Bespoke เริ่มจากการวิเคราะห์และทำความเข้าใจเรื่องราวของดวงชะตาและตัวตนที่แท้จริงของคุณอย่างลึกซึ้ง
              </p>
              <blockquote className="border-l-2 border-champagne-400 pl-6 py-2 my-8 italic text-ink-700 text-lg font-serif">
                "เมื่อคุณสวมใส่อัญมณีที่ <span className="text-champagne-600 font-semibold">ถูกดวง</span><br />
                มันจะไม่ใช่เพียงแค่เครื่องประดับทั่วไป แต่มันคือพลังงานบวกที่จะช่วยส่งเสริมตัวตนที่ยิ่งใหญ่ของคุณ"
              </blockquote>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 animate-fade-up-delay-1">
            {[
              { icon: '🔮', title: 'วิเคราะห์พื้นดวง', desc: 'ทุกชิ้นงานออกแบบเริ่มต้นจากการเจาะลึกวิเคราะห์ดวงชะตาและธาตุหลักของคุณ' },
              { icon: '✦', title: 'ออกแบบเฉพาะตัว', desc: 'มีเพียงชิ้นเดียวในโลกที่เป็นของคุณเท่านั้น โดยช่างฝีมือชั้นสูงระดับพรีเมียม' },
              { icon: '💎', title: 'คัดสรรอัญมณีแท้', desc: 'เลือกสรรอัญมณีเม็ดงามที่มีคลื่นพลังสอดคล้องกับราศีและวันเกิดของคุณ' },
              { icon: '♾️', title: 'พลังงานยั่งยืน', desc: 'เน้นคุณค่าทางจิตใจและพลังงานที่จะช่วยเติมเต็มและคงอยู่คู่เคียงข้างคุณ' },
            ].map((item) => (
              <div key={item.title} className="card p-8 hover:border-champagne-400/30 hover:-translate-y-1 transition-all duration-300 bg-white">
                <div className="text-3xl mb-4 group-hover:scale-110 transition-transform duration-500 inline-block">{item.icon}</div>
                <h3 className="font-serif text-lg text-ink-800 font-bold mb-2">{item.title}</h3>
                <p className="font-sans text-[12px] text-ink-500 leading-relaxed font-thai">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

