const TESTIMONIALS = [
  {
    name: "คุณอรอนงค์ ว.",
    role: "Executive Director",
    stone: "Yellow Sapphire · Bespoke Ring",
    quote:
      "ตั้งแต่สวมใส่แหวนบุษราคัมที่ MIGI & JAMES ออกแบบให้สอดคล้องกับพลังงานเฉพาะตัว รู้สึกได้ถึงความนิ่งและคมชัดในการตัดสินใจทางธุรกิจมากขึ้นค่ะ",
  },
  {
    name: "คุณวิชัย ส.",
    role: "Managing Partner",
    stone: "South Sea Pearl & Moonstone",
    quote:
      "เลือกสั่งออกแบบสร้อยมุกและมูนสโตนให้ภรรยาในวาระสำคัญ เธอประทับใจในความประณีตและการถอดรหัสพลังงานที่สะท้อนตัวตนของเธอได้อย่างแท้จริงครับ",
  },
  {
    name: "คุณมาลี ท.",
    role: "Founder & CEO",
    stone: "Curated Natural Diamond",
    quote:
      "MIGI & JAMES คือการออกแบบพลังงานส่วนบุคคลที่ถ่ายทอดเป้าหมายชีวิตลงในชิ้นงานอย่างมีรสนิยม ใส่แล้วรู้สึกถึงสมดุลและความมั่นใจในทุกบทบาทค่ะ",
  },
];

export default function TestimonialsSection() {
  return (
    <section
      id="perspectives"
      aria-labelledby="perspectives-heading"
      className="bg-[#FFFFFF] text-[#0A0A0A] border-t border-black/15 py-24 md:py-32 px-6"
    >
      <div className="max-w-7xl mx-auto">
        {/* Minimal Editorial Header */}
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <p className="font-ui-atelier text-[11px] text-[#666666] tracking-[2.5px] mb-3">
            CLIENT PERSPECTIVES
          </p>
          <h2
            id="perspectives-heading"
            className="font-display-atelier text-display-md text-[#0A0A0A] mb-4"
          >
            REFLECTIONS OF ALIGNMENT
          </h2>
          <p className="font-ui font-light text-[15px] text-[#666666] leading-relaxed">
            Voices from leaders who commission their personal energy with MIGI &amp; JAMES.
          </p>
        </div>

        {/* 3-Column 0px Architectural Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <article
              key={t.name}
              className="bg-[#F5F5F5] border border-black/15 rounded-none shadow-none p-8 hover:border-[#0A0A0A]/50 transition-colors duration-300 flex flex-col justify-between"
            >
              <div>
                <p className="font-ui-atelier text-[10px] text-[#666666] tracking-[2px] mb-6">
                  {t.stone}
                </p>
                <blockquote className="font-ui text-[15px] font-light text-[#0A0A0A] leading-[1.75] mb-8">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
              </div>

              <div className="border-t border-black/15 pt-5">
                <p className="font-display-atelier text-base text-[#0A0A0A]">
                  {t.name}
                </p>
                <p className="font-ui text-xs font-light text-[#666666] mt-1">
                  {t.role}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
