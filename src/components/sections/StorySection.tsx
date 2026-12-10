export default function StorySection() {
  return (
    <section
      id="story"
      aria-labelledby="story-heading"
      className="bg-[#FFFFFF] py-28 md:py-36 px-6 border-b border-black/15"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-20 items-center">
          {/* Left: 0px Architectural Image Container */}
          <div className="lg:col-span-6 relative group order-2 lg:order-1">
            <div className="relative aspect-[4/5] sm:aspect-[4/3] lg:aspect-[3/4] w-full overflow-hidden rounded-none border border-black/15 bg-[#F5F5F5] shadow-none">
              <img
                src="/images/story-craft1.jpg"
                alt="MIGI & JAMES — Personal Energy Designers Bespoke Craftsmanship"
                width={600}
                height={800}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-[2000ms] ease-out group-hover:scale-[1.02]"
              />
            </div>

            <div className="bg-[#F5F5F5] border border-t-0 border-black/15 px-6 py-5 rounded-none shadow-none">
              <div className="font-ui-atelier text-[10px] tracking-[2px] text-[#666666] mb-1">
                Atelier Philosophy
              </div>
              <div className="font-display-atelier text-sm text-[#0A0A0A] tracking-[2.5px]">
                Personal Energy Design
              </div>
            </div>
          </div>

          {/* Right: Editorial Text Block */}
          <div className="lg:col-span-6 order-1 lg:order-2 space-y-8">
            <div className="font-ui-atelier text-[11px] tracking-[2px] text-[#666666] flex items-center gap-3">
              <span className="w-8 h-px bg-black/15" />
              The Essence of Alignment
            </div>

            <h2
              id="story-heading"
              className="font-display-atelier text-[clamp(1.75rem,3.5vw,3rem)] text-[#0A0A0A] leading-[1.2] tracking-[2.5px]"
            >
              Personal Energy Designers
              <span className="block font-thai text-xl md:text-2xl font-light normal-case tracking-normal text-[#666666] mt-3">
                มากกว่าร้านจิวเวลรี่ คือการออกแบบพลังงานเฉพาะตัวคุณ
              </span>
            </h2>

            <div className="space-y-6 font-thai text-[14px] md:text-[15px] font-light text-[#666666] leading-relaxed tracking-wide">
              <p>
                <strong className="text-[#0A0A0A] font-normal">MIGI &amp; JAMES</strong> คือ{' '}
                <strong className="text-[#0A0A0A] font-normal">Personal Energy Designers</strong>{' '}
                ที่ออกแบบอัญมณีแท้เฉพาะบุคคลสำหรับผู้หญิงที่ประสบความสำเร็จและผู้นำหญิง
                เราไม่ได้มองเครื่องประดับเป็นเพียงวัตถุหรูหราหรือความเชื่อเรื่องโชคลาง —
                แต่คือสถาปัตยกรรมพลังงานที่สอดรับกับโครงสร้างตัวตนและจังหวะชีวิตของคุณ
              </p>

              <blockquote
                cite="https://migijames.com"
                className="border-l border-black/15 pl-6 py-2 my-8 font-display italic text-[#0A0A0A] text-lg md:text-xl font-light tracking-wide leading-relaxed"
              >
                “Because true luxury is living in alignment with who you are.”
              </blockquote>

              <p>
                ด้วยประสบการณ์กว่า <strong className="text-[#0A0A0A] font-normal">7 ปี</strong>{' '}
                ในการคัดสรรอัญมณีแท้ระดับนานาชาติและกระบวนการ{' '}
                <strong className="text-[#0A0A0A] font-normal">Energy Blueprint Alignment</strong>{' '}
                เราได้สร้างสรรค์ผลงานกว่า <strong className="text-[#0A0A0A] font-normal">500 ชิ้น</strong>{' '}
                เพื่อให้คุณก้าวสู่ระดับถัดไปของศักยภาพ ความนิ่ง และ Flow ในทุกการตัดสินใจ
              </p>
            </div>

            {/* Core Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-8 border-t border-black/15">
              <div className="bg-[#F5F5F5] border border-black/15 p-6 rounded-none shadow-none">
                <h4 className="font-display-atelier text-sm text-[#0A0A0A] tracking-[2.5px] mb-2">
                  01 / Inner Alignment
                </h4>
                <p className="font-thai text-[13px] font-light text-[#666666] leading-relaxed">
                  วิเคราะห์คลื่นพลังงานเฉพาะบุคคลเพื่อออกแบบอัญมณีที่สอดรับตัวตนและเป้าหมายชีวิตอย่างแม่นยำ
                </p>
              </div>
              <div className="bg-[#F5F5F5] border border-black/15 p-6 rounded-none shadow-none">
                <h4 className="font-display-atelier text-sm text-[#0A0A0A] tracking-[2.5px] mb-2">
                  02 / Sovereign Craft
                </h4>
                <p className="font-thai text-[13px] font-light text-[#666666] leading-relaxed">
                  หัตถกรรมชิ้นเดียวในโลก ประณีตในทุกรายละเอียดเพื่อผู้หญิงที่เลือกความหมายเหนือสิ่งฉาบฉวย
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
