const TESTIMONIALS = [
  {
    name: 'คุณอรอนงค์ ว.',
    zodiac: 'ราศีสิงห์ · ธาตุไฟ',
    stone: '💎 บุษราคัมพรีเมียม',
    quote: 'ตั้งแต่ใส่แหวนบุษราคัมที่ MigiJames ออกแบบให้ตามดวงชะตา รู้สึกได้เลยว่าชีวิตงานดีขึ้นมากอย่างเห็นได้ชัด ลูกค้าและพันธมิตรให้ความไว้วางใจเจรจาง่ายขึ้นอย่างน่าประหลาดใจค่ะ',
    type: 'เสริมการเงิน · แหวน Bespoke',
  },
  {
    name: 'คุณวิชัย ส.',
    zodiac: 'ราศีกรกฎ · ธาตุน้ำ',
    stone: '✨ มุกแท้ & มูนสโตนนำโชค',
    quote: 'เลือกสั่งทำสร้อยมุกและมูนสโตนให้ภรรยาตามคำแนะนำจากพื้นดวง เธอประทับใจและชอบการออกแบบมาก รู้สึกถึงความสุข พลังงานเชิงบวก และความมั่นใจในทุกครั้งที่เธอสวมใส่ครับ',
    type: 'เสริมความรักและความอบอุ่น · สร้อยคอ',
  },
  {
    name: 'คุณมาลี ท.',
    zodiac: 'ราศีมกร · ธาตุดิน',
    stone: '💍 เพชรคัดสรรพิเศษ',
    quote: 'MigiJames ไม่ใช่เพียงร้านเครื่องประดับทั่วไป แต่คือการถอดรหัสร้อยเรียงเรื่องราวชีวิตและพลังงานที่ดีของเราลงในผลงาน ประทับใจผลงานอันประณีตและการเอาใจใส่จนต้องบอกต่อครอบครัวเลยค่ะ',
    type: 'เสริมบารมีและอำนาจ · ต่างหูดีไซน์พิเศษ',
  },
]

export default function TestimonialsSection() {
  return (
    <section className="bg-cream-100 py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-16">
          <div className="text-xs font-semibold tracking-widest uppercase text-champagne-600 flex items-center justify-center gap-4 mb-4">
            <span className="w-8 h-px bg-champagne-300" />
            Client Testimonials
            <span className="w-8 h-px bg-champagne-300" />
          </div>
          <h2 className="font-prompt text-display-md text-ink-800 font-bold mb-4">
            เสียงสะท้อนความประทับใจจาก <em className="font-serif-italic text-champagne-600 not-italic">ลูกค้าจริง</em>
          </h2>
          <p className="font-sans text-[15px] md:text-sm text-ink-600 max-w-md mx-auto leading-relaxed">
            หลายพันเรื่องราวการจัดสรรพลังงานที่เปลี่ยนเป็นความสุขและความมั่นใจในการดำเนินชีวิตของลูกค้าคนสำคัญ
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, idx) => (
            <div 
              key={t.name} 
              className="bg-white border border-champagne-200/60 rounded-xl p-8 shadow-warm-sm hover:shadow-champagne-sm transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="font-sans text-xs font-bold tracking-wider text-champagne-600 mb-5">
                  {t.stone}
                </div>
                <blockquote className="font-serif-italic text-[16px] text-ink-700 leading-relaxed mb-6">
                  "{t.quote}"
                </blockquote>
              </div>
              
              <div className="border-t border-champagne-200/50 pt-4 mt-4">
                <div className="font-sans text-sm text-ink-800 font-bold">{t.name}</div>
                <div className="font-sans text-xs text-ink-600 mt-1">{t.zodiac}</div>
                <div className="font-sans text-[10px] font-bold tracking-widest uppercase text-champagne-600/70 mt-2">
                  {t.type}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
