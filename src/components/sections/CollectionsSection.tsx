import { COLLECTIONS, HERO_PRODUCT } from "@/lib/collections";
import Link from "next/link";

export default function CollectionsSection() {
  return (
    <section id="collections" className="bg-white py-28 md:py-36 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="text-[10px] font-bold tracking-[0.3em] uppercase text-champagne-600 flex items-center justify-center gap-4 mb-4">
            <span className="w-10 h-px bg-champagne-300" />
            ENERGY-ALIGNED COLLECTIONS
            <span className="w-10 h-px bg-champagne-300" />
          </div>
          <h2 className="font-prompt text-[clamp(2rem,4vw,3.2rem)] font-light text-ink-800 tracking-wide mb-6">
            5 คอลเลคชั่นพลังงาน <em className="font-serif-italic text-champagne-500 not-italic">อัญมณีลิขิตชะตา</em>
          </h2>
          <p className="font-sans text-xs md:text-[13px] text-ink-400 max-w-xl mx-auto leading-relaxed tracking-wider font-thai opacity-90">
            คัดสรรคลื่นพลังธรรมชาติที่ตรงกับตัวตนและแผนที่ดวงดาวของคุณ เพื่อดึงดูดกระแสพลังงานชีวิตที่เป็นระบบ นำความสงบและรุ่งเรืองเข้ามาสู่ชีวิตอย่างไร้รอยต่อ
          </p>
        </div>

        {/* Collections Grid (5 items) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 mb-28">
          {COLLECTIONS.map((item, idx) => (
            <Link
              key={item.slug}
              href={`/collections/${item.slug}`}
              className="bg-cream-50/70 border border-champagne-200/50 rounded-sm p-8 text-center cursor-pointer block
                         hover:-translate-y-2 hover:border-champagne-400/80 hover:bg-white
                         transition-all duration-500 shadow-warm-sm hover:shadow-champagne-md group relative overflow-hidden"
            >
              {/* Background abstract overlay for luxury vibes */}
              <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-champagne-200/10 to-transparent pointer-events-none rounded-full blur-md" />
              
              <div className="w-16 h-16 bg-white border border-champagne-200/80 rounded-full flex items-center justify-center mx-auto mb-6
                              group-hover:bg-champagne-50 group-hover:border-champagne-400 transition-all duration-500 shadow-sm">
                <span className="filter drop-shadow-sm group-hover:scale-110 transition-transform duration-500">
                  <item.icon className="w-7 h-7 text-champagne-600 group-hover:text-champagne-700 transition-colors" strokeWidth={1.5} />
                </span>
              </div>

              <h3 className="font-prompt text-lg text-ink-800 font-bold mb-1 tracking-wide">
                {item.name}
              </h3>
              <p className="font-sans text-[10px] text-champagne-600 font-bold tracking-[0.2em] uppercase mb-4">
                {item.nameTh}
              </p>

              <div className="font-serif text-xs italic text-ink-700 font-medium mb-4 min-h-[2rem] flex items-center justify-center tracking-wider leading-relaxed">
                "{item.tagline}"
              </div>

              <p className="font-sans text-[11px] text-ink-500 leading-relaxed min-h-[4rem] font-thai opacity-90">
                {item.description}
              </p>

              <div className="mt-6 pt-4 border-t border-champagne-200/40 text-[9px] font-bold tracking-[0.2em] text-champagne-600 uppercase flex items-center justify-center gap-2">
                {item.energy}
                <span className="text-champagne-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300">→</span>
              </div>
            </Link>
          ))}
        </div>

        {/* Featured Masterpiece (Double-page Spread Style) */}
        <div className="border border-champagne-200/80 bg-cream-50/50 rounded-sm overflow-hidden shadow-warm-md">
          <div className="grid lg:grid-cols-12 gap-0 items-stretch">
            
            {/* Left Page: Large Editorial Portrait Image */}
            <div className="lg:col-span-5 relative min-h-[380px] lg:min-h-full overflow-hidden group">
              <img
                src="/images/masterpiece-heart.png"
                alt="Heart Infinity Wealth Masterpiece"
                className="w-full h-full object-cover object-center absolute inset-0 transition-transform duration-[4000ms] ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-900/30 via-transparent to-transparent" />
              
              {/* Image signature tag */}
              <div className="absolute bottom-6 left-6 z-10">
                <span className="px-3 py-1 bg-white/90 backdrop-blur-sm border border-champagne-300 text-[8px] tracking-[0.3em] text-ink-800 font-bold uppercase rounded-sm">
                  Heart Collection · Limited
                </span>
              </div>
            </div>

            {/* Right Page: Elegant Details Spread */}
            <div className="lg:col-span-7 flex flex-col justify-center p-8 sm:p-12 lg:p-16 bg-cream-50/30">
              <div className="mb-4">
                <span className="text-[9px] font-bold tracking-[0.3em] text-champagne-600 uppercase bg-champagne-100 px-3 py-1.5 rounded-sm">
                  ✦ MASTERPIECE FEATURED
                </span>
              </div>

              <h3 className="font-prompt text-2xl sm:text-3xl lg:text-4xl text-ink-800 font-light tracking-wide mb-6 leading-tight">
                {HERO_PRODUCT.name}
              </h3>

              <p className="font-sans text-xs sm:text-[13px] text-ink-600 leading-relaxed mb-8 font-thai tracking-wider opacity-95">
                {HERO_PRODUCT.description} การคัดสรรแร่อัญมณีพิเศษเพื่อสอดประสานกับแรงดึงดูดธรรมชาติ รังสรรค์ด้วยประณีตศิลป์ชั้นสูงเพื่อให้ตัวคุณและพลังงานแวดล้อมสอดประสานกันอย่างสมบูรณ์แบบสูงสุด
              </p>

              <div className="flex items-baseline gap-4 mb-8">
                <span className="text-3xl font-serif font-light text-ink-800 tracking-wider">
                  ฿{HERO_PRODUCT.price.toLocaleString()}
                </span>
                <span className="text-sm text-ink-300 line-through">
                  ฿{HERO_PRODUCT.original_price.toLocaleString()}
                </span>
                <span className="text-[10px] font-bold tracking-widest text-success bg-success/10 px-2 py-1 rounded-sm uppercase">
                  Save ฿{(HERO_PRODUCT.original_price - HERO_PRODUCT.price).toLocaleString()}
                </span>
              </div>

              <div className="border-t border-champagne-200 pt-8 mb-8">
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-3.5 gap-x-6 text-[11px] text-ink-500 font-thai tracking-wider leading-relaxed">
                  <li className="flex items-center gap-2">
                    <span className="text-champagne-500 text-sm">✦</span> พลังงานดึงดูดความอุดมสมบูรณ์ไม่สิ้นสุด
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-champagne-500 text-sm">✦</span> ออกแบบร่วมกับแผนผังพลังดาวรายบุคคล
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-champagne-500 text-sm">✦</span> คัดสรรอัญมณีแท้พร้อมใบเซอร์สากล
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-champagne-500 text-sm">✦</span> ลิมิเต็ดซีรีส์ จำกัดเพียงไม่กี่ชิ้นต่อปี
                  </li>
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="#booking"
                  className="px-6 py-4 bg-ink-800 text-cream-50 text-[10px] tracking-[0.25em] uppercase font-bold text-center rounded-sm
                           hover:bg-champagne-600 hover:text-white transition-all duration-500 shadow-warm-sm flex-1"
                >
                  Bespoke Order
                </a>
                <a
                  href="#astro-match"
                  className="px-6 py-4 border border-ink-800/20 text-ink-800 text-[10px] tracking-[0.25em] uppercase font-bold text-center rounded-sm
                           hover:border-ink-800 hover:bg-ink-800 hover:text-cream-50 transition-all duration-500 flex-1"
                >
                  Analyze Compatibility
                </a>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
