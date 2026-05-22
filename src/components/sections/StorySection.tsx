export default function StorySection() {
  return (
    <section
      id=”story”
      aria-labelledby=”story-heading”
      itemScope
      itemType=”https://schema.org/AboutPage”
      className=”bg-cream-100 py-28 md:py-36 px-6 relative overflow-hidden”
    >
      {/* Subtle organic background lights */}
      <div className=”absolute top-0 right-0 w-1/2 h-full bg-[radial-gradient(ellipse_60%_60%_at_80%_20%,rgba(201,168,132,0.06),transparent)] pointer-events-none” />
      <div className=”absolute bottom-0 left-0 w-1/3 h-2/3 bg-[radial-gradient(ellipse_50%_50%_at_10%_90%,rgba(232,217,197,0.1),transparent)] pointer-events-none” />

      <div className=”max-w-7xl mx-auto relative z-10”>
        <div className=”grid lg:grid-cols-12 gap-16 lg:gap-24 items-center”>

          {/* Left: Story Image */}
          <div className=”lg:col-span-6 relative group order-2 lg:order-1”>
            <div className=”absolute inset-0 bg-champagne-300/20 translate-x-3 translate-y-3 rounded-sm transition-transform duration-700 group-hover:translate-x-1.5 group-hover:translate-y-1.5” />
            <div className=”relative aspect-[4/5] sm:aspect-[4/3] lg:aspect-[3/4] w-full overflow-hidden rounded-sm shadow-warm-md border border-champagne-200/40”>
              <img
                src=”/images/story-craft.png”
                alt=”กระบวนการสรรสร้างอัญมณีสั่งทำเฉพาะบุคคล Bespoke Sacred Jewelry โดย MigiJames กรุงเทพฯ ประเทศไทย”
                width={600}
                height={800}
                loading=”lazy”
                className=”w-full h-full object-cover transition-transform duration-[3000ms] ease-out group-hover:scale-105”
              />
              <div className=”absolute inset-0 bg-gradient-to-t from-ink-900/20 via-transparent to-transparent opacity-80” />
            </div>

            <div className=”absolute -bottom-6 -right-6 bg-white border border-champagne-300 px-6 py-4 rounded-sm shadow-warm-sm hidden sm:block animate-fade-in”>
              <div className=”text-[9px] tracking-[0.3em] text-ink-400 font-bold uppercase mb-1”>DESIGN PHILOSOPHY</div>
              <div className=”font-serif text-sm text-champagne-600 font-bold”>SACRED CURIOSITY</div>
            </div>
          </div>

          {/* Right: Editorial Text Block */}
          <div className=”lg:col-span-6 order-1 lg:order-2 space-y-8 lg:pr-6”>
            <div className=”text-[10px] font-bold tracking-[0.3em] uppercase text-champagne-600 flex items-center gap-3”>
              <span className=”w-8 h-px bg-champagne-400” />
              THE ESSENCE OF ALIGNMENT
            </div>

            <h2
              id=”story-heading”
              className=”font-prompt text-[clamp(2rem,4vw,3.2rem)] font-light text-ink-800 leading-[1.15] tracking-wide”
            >
              ทำไม MigiJames จึงแตกต่างจาก <br />
              <em className=”font-serif-italic text-champagne-500 not-italic”>ทุกร้านจิวเวลรี่ที่คุณเคยรู้จัก</em>
            </h2>

            <div className=”space-y-6 font-sans text-xs md:text-[13px] text-ink-600 leading-relaxed font-thai tracking-wider opacity-95”>
              {/* AEO: Direct definition — answers “MigiJames คืออะไร” */}
              <p itemProp=”description”>
                <strong>MigiJames</strong> คือแบรนด์ <strong>อัญมณีสั่งทำเฉพาะบุคคล (Bespoke Sacred Jewelry)</strong> ในประเทศไทย
                ที่เชี่ยวชาญการปรับความถี่พลังงานอัญมณีแท้ให้สอดรับดวงชะตาของคุณโดยเฉพาะ
                ร้านจิวเวลรี่ทั่วไปวัดคุณค่าที่วัสดุและราคา — แต่เราเชื่อว่าเครื่องประดับที่แท้จริงคือ
                <strong> ตัวนำพลังงานชีวิต</strong> ที่ออกแบบตรงกับโครงสร้างพลังงานจิตวิญญาณของคุณ
              </p>

              {/* AEO: Quotable claim — answers “ทำไมต้องเลือกอัญมณีพลังงาน” */}
              <blockquote
                cite=”https://migijames.com”
                className=”border-l border-champagne-400 pl-6 py-1 my-8 italic text-ink-800 text-[15px] md:text-base font-serif tracking-wide leading-relaxed”
              >
                “เมื่อคุณสวมอัญมณีที่ปรับแต่งความถี่ให้ตรงกับดวงดาวของคุณ
                มันจะไม่ใช่แค่เครื่องประดับอีกต่อไป —
                แต่คือเครื่องมือเสริมพลังจิตวิญญาณชั้นสูงที่มีเพียงชิ้นเดียวในโลก”
              </blockquote>

              {/* E-E-A-T: Experience + expertise + GEO keywords */}
              <p className=”pt-2”>
                ด้วยประสบการณ์กว่า <strong>7 ปี</strong> ในการคัดสรร <strong>อัญมณีแท้หายากระดับนานาชาติ</strong>
                พร้อมกระบวนการ <strong>Cosmic Alignment</strong> ที่พัฒนาขึ้นเฉพาะ
                MigiJames ได้ส่งมอบเครื่องประดับพลังงานกว่า <strong>500 ชิ้น</strong>
                ให้กับผู้ที่ต้องการ <strong>เสริมดวงและขยายพลังตัวตน</strong>
                ผ่านศาสตร์อัญมณีและโหราศาสตร์อย่างแท้จริง
              </p>
            </div>

            {/* Core Values — AEO: answers “ทำไมต้องเลือก MigiJames” */}
            <div className=”grid grid-cols-2 gap-6 pt-6 border-t border-champagne-200/50”>
              <div>
                <h4 className=”font-prompt text-sm font-bold text-ink-800 tracking-wider mb-2”>✦ Cosmic Resonance</h4>
                <p className=”font-sans text-[11px] text-ink-400 font-thai tracking-widest leading-relaxed”>
                  ปรับความถี่อัญมณีให้สอดรับดวงชะตาและราศีเฉพาะบุคคล
                </p>
              </div>
              <div>
                <h4 className=”font-prompt text-sm font-bold text-ink-800 tracking-wider mb-2”>✦ Pure Masterpiece</h4>
                <p className=”font-sans text-[11px] text-ink-400 font-thai tracking-widest leading-relaxed”>
                  หัตถกรรมชิ้นเดียวในโลก คัดสรรเพื่อจิตวิญญาณคุณโดยเฉพาะ
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

