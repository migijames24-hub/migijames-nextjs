const TESTIMONIALS = [
  {
    name: 'คุณอรอนงค์ ว.',
    role: 'Executive Director · ราศีสิงห์',
    stone: 'Yellow Sapphire · Bespoke Ring',
    quote:
      'ตั้งแต่สวมใส่แหวนบุษราคัมที่ MIGI & JAMES ออกแบบให้สอดคล้องกับพลังงานเฉพาะตัว รู้สึกได้ถึงความนิ่งและคมชัดในการตัดสินใจทางธุรกิจ การเจรจากับพาร์ทเนอร์ระดับสูงเป็นไปอย่างราบรื่นและมั่นคงขึ้นมากค่ะ',
    type: 'Executive Alignment · แหวนสั่งทำพิเศษ',
  },
  {
    name: 'คุณวิชัย ส.',
    role: 'Managing Partner · ราศีกรกฎ',
    stone: 'South Sea Pearl & Moonstone',
    quote:
      'เลือกสั่งออกแบบสร้อยมุกและมูนสโตนให้ภรรยาในวาระสำคัญ เธอประทับใจในความประณีตและการถอดรหัสพลังงานที่สะท้อนตัวตนของเธอได้อย่างแท้จริง เป็นความสง่างามที่สวมใส่ได้ทุกวันครับ',
    type: 'Inner Harmony · สร้อยคอดีไซน์เฉพาะบุคคล',
  },
  {
    name: 'คุณมาลี ท.',
    role: 'Founder & CEO · ราศีมกร',
    stone: 'Curated Natural Diamond',
    quote:
      'MIGI & JAMES ไม่ใช่เพียงจิวเวลรีทั่วไป แต่คือการออกแบบพลังงานส่วนบุคคลที่ถ่ายทอดเรื่องราวและเป้าหมายชีวิตลงในชิ้นงานอย่างมีรสนิยม ใส่แล้วรู้สึกถึงสมดุลภายในและความมั่นใจในทุกบทบาทค่ะ',
    type: 'Sovereign Presence · ต่างหูดีไซน์พิเศษ',
  },
]

export default function TestimonialsSection() {
  return (
    <section className="bg-white border-t border-black/15 py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-16">
          <div className="font-ui-atelier text-[11px] text-[#666666] flex items-center justify-center gap-4 mb-5">
            <span className="w-8 h-px bg-black/15" />
            Client Perspectives
            <span className="w-8 h-px bg-black/15" />
          </div>
          <h2 className="font-display-atelier text-display-md text-[#0A0A0A] mb-5">
            Reflections of <span className="font-serif-italic">Alignment</span>
          </h2>
          <p className="font-ui text-[15px] font-light text-[#666666] max-w-lg mx-auto leading-relaxed">
            เรื่องราวจากผู้บริหารและสุภาพสตรีที่เลือกออกแบบพลังงานเฉพาะบุคคลร่วมกับ MIGI &amp; JAMES เพื่อความสมดุลภายในและศักยภาพที่เหนือระดับ
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <article
              key={t.name}
              className="bg-[#F5F5F5] border border-black/15 rounded-none shadow-none p-8 hover:border-[#0A0A0A]/50 transition-colors duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="font-ui-atelier text-[11px] text-[#666666] mb-6">
                  {t.stone}
                </div>
                <blockquote className="font-ui text-[15px] font-light text-[#0A0A0A] leading-[1.8] mb-8">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
              </div>

              <div className="border-t border-black/15 pt-5 mt-4">
                <div className="font-display-atelier text-base text-[#0A0A0A]">{t.name}</div>
                <div className="font-ui text-xs font-light text-[#666666] mt-1">{t.role}</div>
                <div className="font-ui-atelier text-[10px] text-[#666666] mt-3">
                  {t.type}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
