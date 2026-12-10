import type { Metadata } from 'next'
import Link from 'next/link'
import TopNav from '@/components/layout/TopNav'
import FooterSection from '@/components/layout/FooterSection'

export const metadata: Metadata = {
  title: 'Philosophy — The Four Pillars of Energy Design',
  description:
    'Explore the MIGI & JAMES philosophy: The Four Pillars of Energy Design (Discover, Unlock, Align, Flow) and our unhurried Bangkok fine jewelry craftsmanship.',
}

const FOUR_PILLARS = [
  {
    index: '01',
    title: 'Discover',
    thaiTitle: 'ค้นพบตัวตนและคลื่นพลังงานเฉพาะตัว',
    description:
      'Every piece begins not with a gemstone, but with quiet observation. We map your personal energy architecture, leadership rhythm, and emotional resonance to understand what truly supports your presence.',
    thaiDescription:
      'ทุกชิ้นงานเริ่มต้นจากการรับฟังและทำความเข้าใจโครงสร้างพลังงานเฉพาะบุคคล จังหวะชีวิต และบทบาทที่คุณกำลังก้าวเดิน เพื่อค้นหาสิ่งที่สะท้อนตัวตนของคุณอย่างแท้จริง',
  },
  {
    index: '02',
    title: 'Unlock',
    thaiTitle: 'ปลดล็อกศักยภาพที่ซ่อนอยู่ภายใน',
    description:
      'True clarity emerges when internal resistance softens. Through intentional gemstone pairing and proportion, we design forms that gently open space for confidence, focus, and decisive calm.',
    thaiDescription:
      'ความชัดเจนเกิดขึ้นเมื่อความลังเลภายในคลี่คลาย เราคัดสรรอัญมณีและสัดส่วนงานออกแบบที่ช่วยเปิดพื้นที่ให้ความมั่นใจ สมาธิ และความสงบนิ่งอันทรงพลังทำงานได้อย่างเต็มที่',
  },
  {
    index: '03',
    title: 'Align',
    thaiTitle: 'จัดเรียงจังหวะชีวิตให้สอดคล้อง',
    description:
      'Luxury is not excess; it is precision. We calibrate natural stone frequencies, precious metals, and structural balance so that what you wear moves in quiet harmony with who you are becoming.',
    thaiDescription:
      'ความหรูหราที่แท้จริงคือความพอดี เราผสานคุณสมบัติตามธรรมชาติของอัญมณีแท้ โลหะมีค่า และสมดุลของรูปทรง ให้สอดรับกับจังหวะชีวิตและเป้าหมายในบทต่อไปของคุณ',
  },
  {
    index: '04',
    title: 'Flow',
    thaiTitle: 'ใช้ชีวิตในสภาวะแห่งความลื่นไหล',
    description:
      'When inner alignment is established, effort turns into grace. Your bespoke piece becomes a tactile daily anchor—reminding you to lead, create, and rest in your own natural flow.',
    thaiDescription:
      'เมื่อภายในสอดคล้องเป็นหนึ่งเดียว ทุกการตัดสินใจและการสร้างสรรค์จึงเป็นไปอย่างเป็นธรรมชาติ เครื่องประดับเฉพาะบุคคลจึงทำหน้าที่เป็นจุดยึดเหนี่ยวอันเงียบสงบในทุกวันของคุณ',
  },
]

const CRAFT_CHAPTERS = [
  {
    index: 'I',
    title: 'Sourcing With Restraint',
    thaiTitle: 'การคัดสรรอัญมณีอย่างพิถีพิถัน',
    image: '/images/story-craft1.jpg',
    alt: 'Master gemologist inspecting natural gemstones at the MIGI & JAMES atelier',
    copy: 'We source unheated, ethically traced gemstones individually—evaluating not only clarity and cut, but the quiet presence each stone holds under natural daylight.',
    thaiCopy:
      'เราคัดเลือกอัญมณีแท้ทีละเม็ดอย่างไม่เร่งรีบ โดยพิจารณาทั้งความบริสุทธิ์ การเจียระไน และความสง่างามของแสงสะท้อนภายใต้แสงธรรมชาติ',
  },
  {
    index: 'II',
    title: 'Architectural Drafting',
    thaiTitle: 'การร่างแบบด้วยสัดส่วนทางสถาปัตยกรรม',
    image: '/images/story-craft2.jpg',
    alt: 'Architectural jewelry sketching and proportion study on paper',
    copy: 'Each commission is drafted by hand to honor the anatomy of the wearer. Every line, bezel, and negative space is calculated for effortless daily wear.',
    thaiCopy:
      'งานทุกชิ้นถูกร่างแบบด้วยมือให้รับกับสรีระของผู้สวมใส่ เส้นสาย ตัวเรือน และพื้นที่ว่างถูกคำนวณอย่างแม่นยำเพื่อให้สวมใส่ได้สบายในทุกวัน',
  },
  {
    index: 'III',
    title: 'Master Bench Craftsmanship',
    thaiTitle: 'งานฝีมือช่างทองชั้นสูงในกรุงเทพฯ',
    image: '/images/story-craft3.jpg',
    alt: 'Fine jewelry artisan hand-setting precious metal at the workbench',
    copy: 'Inside our Bangkok atelier, veteran goldsmiths shape 18K gold and platinum with unhurried precision—preserving the tactile warmth of human craftsmanship.',
    thaiCopy:
      'ภายในอาเตอลิเยร์ของเราในกรุงเทพฯ ช่างทองผู้เชี่ยวชาญบรรจงขึ้นรูปทองคำ 18K และแพลทินัมด้วยมือทีละขั้นตอน เพื่อรักษามิติและความประณีตในทุกรายละเอียด',
  },
  {
    index: 'IV',
    title: 'Quiet Permanence',
    thaiTitle: 'ความงามอันยั่งยืนเหนือกาลเวลา',
    image: '/images/story-craft4.jpg',
    alt: 'Finished bespoke fine jewelry piece inspected in daylight',
    copy: 'Before leaving the atelier, every piece undergoes final daylight inspection and personal calibration—crafted to accompany you across decades, not seasons.',
    thaiCopy:
      'ก่อนส่งมอบ ทุกชิ้นงานผ่านการตรวจสอบภายใต้แสงธรรมชาติและการปรับสมดุลขั้นสุดท้าย เพื่อเป็นงานศิลปะส่วนตัวที่อยู่เคียงข้างคุณไปอีกยาวนาน',
  },
]

export default function PhilosophyPage() {
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <TopNav />

      <main className="pt-[65px]">
        {/* Editorial Opening Header */}
        <section className="border-b border-black/15 py-20 md:py-28 px-6 md:px-12">
          <div className="max-w-5xl mx-auto text-center">
            <p className="eyebrow mb-5">Atelier Philosophy — Since 2018</p>
            <h1 className="font-display text-display-lg font-light uppercase tracking-[2.5px] text-[#0A0A0A] leading-tight mb-6">
              Personal Energy Designers
            </h1>
            <p className="font-display text-xl md:text-2xl font-light italic text-[#0A0A0A]/85 mb-8">
              &ldquo;Because true luxury is living in alignment with who you are.&rdquo;
            </p>
            <div className="w-16 h-px bg-black/15 mx-auto mb-8" />
            <p className="font-ui text-base md:text-[17px] font-light text-[#666666] leading-[1.8] max-w-2xl mx-auto">
              MIGI &amp; JAMES is a private fine jewelry atelier in Bangkok dedicated to women who
              lead with clarity. We do not craft mass-market ornaments—we design bespoke personal
              energy pieces that anchor your inner alignment and natural flow.
            </p>
            <p className="font-thai text-[15px] font-light text-[#666666] leading-[1.85] max-w-2xl mx-auto mt-4">
              MIGI &amp; JAMES คืออาเตอลิเยร์จิวเวลรี่เฉพาะบุคคลที่ก่อตั้งขึ้นเพื่อผู้หญิงที่ให้ความสำคัญกับความชัดเจนภายใน
              เราออกแบบเครื่องประดับพลังงานเฉพาะบุคคลด้วยความประณีต เพื่อสะท้อนตัวตนและสนับสนุนสภาวะ Flow ในแบบของคุณ
            </p>
          </div>
        </section>

        {/* The Four Pillars of Energy Design */}
        <section className="py-20 md:py-28 px-6 md:px-12 border-b border-black/15">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-black/15 mb-12">
              <div>
                <p className="eyebrow mb-3">Methodology</p>
                <h2 className="section-title">The Four Pillars of Energy Design</h2>
              </div>
              <p className="font-ui text-[13px] font-light text-[#666666] max-w-md leading-relaxed">
                Discover Your Energy. Unlock Your Potential. Live in Your Flow.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {FOUR_PILLARS.map((pillar) => (
                <article
                  key={pillar.index}
                  className="bg-surface-1 border border-black/15 rounded-none shadow-none p-8 flex flex-col justify-between transition-colors duration-300 hover:border-black/45"
                >
                  <div>
                    <div className="flex items-center justify-between pb-5 mb-6 border-b border-black/15">
                      <span className="font-ui text-[11px] font-light uppercase tracking-[2px] text-[#666666]">
                        Pillar {pillar.index}
                      </span>
                      <span className="font-ui text-[11px] font-light uppercase tracking-[2px] text-[#666666]">
                        0{Number(pillar.index)} / 04
                      </span>
                    </div>
                    <h3 className="font-display text-2xl font-light uppercase tracking-[2.5px] text-[#0A0A0A] mb-2">
                      {pillar.title}
                    </h3>
                    <p className="font-thai text-sm font-normal text-[#0A0A0A] mb-5">
                      {pillar.thaiTitle}
                    </p>
                    <p className="font-ui text-[14px] font-light text-[#666666] leading-[1.75] mb-4">
                      {pillar.description}
                    </p>
                  </div>
                  <p className="font-thai text-[13px] font-light text-[#666666] leading-[1.8] pt-4 border-t border-[#E5E5E5]">
                    {pillar.thaiDescription}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Craftsmanship & Atelier Story */}
        <section className="py-20 md:py-28 px-6 md:px-12 border-b border-black/15">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-2xl mb-16">
              <p className="eyebrow mb-3">Craftsmanship &amp; Story</p>
              <h2 className="section-title mb-5">Unhurried Atelier Craft</h2>
              <p className="font-ui text-[15px] font-light text-[#666666] leading-[1.75]">
                Every MIGI &amp; JAMES creation is shaped by human hands over weeks of quiet focus—combining
                gemological rigor with architectural restraint.
              </p>
              <p className="font-thai text-[14px] font-light text-[#666666] leading-[1.8] mt-2">
                ทุกชิ้นงานถูกรังสรรค์ขึ้นด้วยมืออย่างไม่เร่งรีบ ผสานศาสตร์แห่งอัญมณีเข้ากับความสง่างามทางสถาปัตยกรรม
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
              {CRAFT_CHAPTERS.map((chapter) => (
                <article
                  key={chapter.index}
                  className="bg-surface-1 border border-black/15 rounded-none shadow-none overflow-hidden flex flex-col transition-colors duration-300 hover:border-black/45"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-none border-b border-black/15 bg-white">
                    <img
                      src={chapter.image}
                      alt={chapter.alt}
                      className="w-full h-full object-cover rounded-none transition-transform duration-700 hover:scale-[1.02]"
                    />
                  </div>
                  <div className="p-8 md:p-10 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="eyebrow mb-3">Chapter {chapter.index}</p>
                      <h3 className="font-display text-2xl font-light uppercase tracking-[2.5px] text-[#0A0A0A] mb-2">
                        {chapter.title}
                      </h3>
                      <p className="font-thai text-sm font-normal text-[#0A0A0A] mb-5">
                        {chapter.thaiTitle}
                      </p>
                      <p className="font-ui text-[14px] font-light text-[#666666] leading-[1.75] mb-4">
                        {chapter.copy}
                      </p>
                    </div>
                    <p className="font-thai text-[13px] font-light text-[#666666] leading-[1.8] pt-4 border-t border-[#E5E5E5]">
                      {chapter.thaiCopy}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Closing Editorial CTA */}
        <section className="py-24 md:py-32 px-6 md:px-12 bg-surface-1">
          <div className="max-w-3xl mx-auto text-center">
            <p className="eyebrow mb-4">Begin Your Alignment</p>
            <h2 className="section-title mb-6">Discover Your Personal Energy</h2>
            <p className="font-ui text-[15px] font-light text-[#666666] leading-[1.8] mb-3">
              Enter your personal resonance assessment to explore the gemstone frequencies and
              silhouettes aligned with your current chapter.
            </p>
            <p className="font-thai text-[14px] font-light text-[#666666] leading-[1.85] mb-10">
              เริ่มต้นค้นหาคลื่นพลังงานและอัญมณีที่สอดรับกับจังหวะชีวิตของคุณในบทต่อไป
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/#astro-match" className="btn-cta">
                Discover Your Energy
              </Link>
              <Link href="/bespoke" className="btn-cta">
                Explore Bespoke Journey
              </Link>
            </div>
          </div>
        </section>
      </main>

      <FooterSection />
    </div>
  )
}
