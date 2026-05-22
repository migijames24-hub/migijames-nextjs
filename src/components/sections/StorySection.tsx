export default function StorySection() {
  return (
    <section id="story" className="bg-cream-100 py-28 md:py-36 px-6 relative overflow-hidden">
      {/* Subtle organic background lights */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[radial-gradient(ellipse_60%_60%_at_80%_20%,rgba(201,168,132,0.06),transparent)] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-1/3 h-2/3 bg-[radial-gradient(ellipse_50%_50%_at_10%_90%,rgba(232,217,197,0.1),transparent)] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Editorial Layout: Alternating grid */}
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          
          {/* Left: Beautiful full-bleed feeling story image */}
          <div className="lg:col-span-6 relative group order-2 lg:order-1">
            <div className="absolute inset-0 bg-champagne-300/20 translate-x-3 translate-y-3 rounded-sm transition-transform duration-700 group-hover:translate-x-1.5 group-hover:translate-y-1.5" />
            <div className="relative aspect-[4/5] sm:aspect-[4/3] lg:aspect-[3/4] w-full overflow-hidden rounded-sm shadow-warm-md border border-champagne-200/40">
              <img
                src="/images/story-craft.png"
                alt="MigiJames Crafts & Spiritual Alignment"
                className="w-full h-full object-cover transition-transform duration-[3000ms] ease-out group-hover:scale-105"
              />
              {/* Soft warm luxury gradient over image */}
              <div className="absolute inset-0 bg-gradient-to-t from-ink-900/20 via-transparent to-transparent opacity-80" />
            </div>
            
            {/* Soft decorative badge underneath */}
            <div className="absolute -bottom-6 -right-6 bg-white border border-champagne-300 px-6 py-4 rounded-sm shadow-warm-sm hidden sm:block animate-fade-in">
              <div className="text-[9px] tracking-[0.3em] text-ink-400 font-bold uppercase mb-1">DESIGN PHILOSOPHY</div>
              <div className="font-serif text-sm text-champagne-600 font-bold">SACRED CURIOSITY</div>
            </div>
          </div>

          {/* Right: Premium Editorial Text Block */}
          <div className="lg:col-span-6 order-1 lg:order-2 space-y-8 lg:pr-6">
            <div className="text-[10px] font-bold tracking-[0.3em] uppercase text-champagne-600 flex items-center gap-3">
              <span className="w-8 h-px bg-champagne-400" />
              THE ESSENCE OF ALIGNMENT
            </div>
            
            <h2 className="font-prompt text-[clamp(2rem,4vw,3.2rem)] font-light text-ink-800 leading-[1.15] tracking-wide">
              ทำไมมิจิเจมส์ จึงแผกต่างจาก <br />
              <em className="font-serif-italic text-champagne-500 not-italic">ทุกเรื่องราวที่คุณเคยพบ</em>
            </h2>
            
            <div className="space-y-6 font-sans text-xs md:text-[13px] text-ink-600 leading-relaxed font-thai tracking-wider opacity-95">
              <p>
                ร้านจิวเวลรี่ทั่วไปจัดสรรเพียงมูลค่าของเนื้อสารวัตถุภายนอก แต่ที่ <strong>MigiJames</strong> เราเชื่อว่าเครื่องประดับคือ "การถ่ายเทพลังงานชีวิตชิ้นเอก" 
                ทุกกระบวนการสรรค์สร้างเริ่มต้นขึ้นด้วยความละเอียดอ่อนลึกซึ้งผ่านการศึกษาแผนผังพลังงานตัวตนที่แท้จริง
              </p>
              
              <blockquote className="border-l border-champagne-400 pl-6 py-1 my-8 italic text-ink-800 text-[15px] md:text-base font-serif tracking-wide leading-relaxed">
                “เมื่อคุณได้สวมใส่อัญมณีที่ได้รับการจัดระเบียบคลื่นความถี่พลังงานร่วมกับดวงดาว มันจะไม่ใช่เพียงเครื่องประดับทั่วไปอีกต่อไป แต่มันคือประตูส่งเสริมจิตวิญญาณชั้นสูง”
              </blockquote>

              <p className="pt-2">
                เราทำการคัดสรรอัญมณีแท้หายากระดับโลกด้วยความตั้งใจ พร้อมประกอบพิธีการจัดเรียงโครงสร้างโมเลกุลด้วยความสั่นสะเทือนพลังบวก เพื่อส่งมอบความมั่งคั่งและขยายแสงสว่างจากตัวตนภายในของคุณออกมาอย่างชัดเจนที่สุด
              </p>
            </div>

            {/* Subtle Brand Core Values */}
            <div className="grid grid-cols-2 gap-6 pt-6 border-t border-champagne-200/50">
              <div>
                <h4 className="font-prompt text-sm font-bold text-ink-800 tracking-wider mb-2">✦ Cosmic Resonance</h4>
                <p className="font-sans text-[11px] text-ink-400 font-thai tracking-widest leading-relaxed">จัดเรียงพลังงานอัญมณีสอดรับคลื่นความถี่ดวงดาว</p>
              </div>
              <div>
                <h4 className="font-prompt text-sm font-bold text-ink-800 tracking-wider mb-2">✦ Pure Masterpiece</h4>
                <p className="font-sans text-[11px] text-ink-400 font-thai tracking-widest leading-relaxed">มีเพียงหนึ่งเดียวในโลกสำหรับความจำเพาะจิตวิญญาณคุณ</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

