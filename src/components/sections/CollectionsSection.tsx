import { COLLECTIONS, HERO_PRODUCT } from "@/lib/collections";

export default function CollectionsSection() {
  return (
    <section id="collections" className="bg-white py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="text-xs font-semibold tracking-widest uppercase text-champagne-600 flex items-center justify-center gap-4 mb-4">
            <span className="w-8 h-px bg-champagne-300" />
            Energy-Aligned Collections
            <span className="w-8 h-px bg-champagne-300" />
          </div>
          <h2 className="font-serif text-display-md text-ink-800 font-bold mb-4">
            5 คอลเลคชั่นพลังงาน <em className="font-serif-italic text-champagne-600 not-italic">อัญมณีลิขิตดวง</em>
          </h2>
          <p className="font-sans text-sm text-ink-400 max-w-xl mx-auto leading-relaxed">
            เลือกสรรพลังงานที่ตรงกับจิตวิญญาณและพื้นดวงชะตาของคุณ เพื่อดึงดูดพลังงานบวกและความมั่งคั่งอย่างไม่มีที่สิ้นสุด
          </p>
        </div>

        {/* Collections Grid (5 items) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-24">
          {COLLECTIONS.map((item) => (
            <div
              key={item.slug}
              className="bg-cream-50 border border-champagne-200/60 rounded-xl p-6 text-center cursor-pointer
                         hover:-translate-y-2 hover:border-champagne-400 hover:bg-white
                         transition-all duration-300 shadow-warm-sm hover:shadow-champagne-md group"
            >
              <div className="w-16 h-16 bg-cream-200/50 border border-champagne-200 rounded-full flex items-center justify-center mx-auto mb-6
                              group-hover:bg-champagne-100 group-hover:border-champagne-400 transition-colors duration-300">
                <span className="text-3xl filter drop-shadow-sm">{item.icon}</span>
              </div>

              <h3 className="font-serif text-lg text-ink-800 font-bold mb-1">
                {item.name}
              </h3>
              <p className="font-sans text-xs text-champagne-600 font-semibold tracking-wider mb-4">
                {item.nameTh}
              </p>

              <div className="font-sans text-xs text-ink-600 font-medium mb-3 min-h-[2.5rem] flex items-center justify-center">
                {item.tagline}
              </div>

              <p className="font-sans text-[11px] text-ink-400 leading-relaxed min-h-[4.5rem]">
                {item.description}
              </p>

              <div className="mt-4 pt-4 border-t border-champagne-200/40 text-[10px] font-semibold tracking-wider text-champagne-600 uppercase">
                {item.energy}
              </div>
            </div>
          ))}
        </div>

        {/* Featured Masterpiece (Hero Product) */}
        <div className="border border-champagne-300 bg-cream-50 rounded-2xl p-8 md:p-12 shadow-champagne-sm">
          <div className="grid md:grid-cols-12 gap-8 items-center">
            {/* Image Placeholder with Lux Vibes */}
            <div className="md:col-span-5 relative aspect-square bg-white border border-champagne-200 rounded-xl overflow-hidden flex flex-col items-center justify-center group shadow-inner">
              <div className="absolute inset-0 bg-radial-at-c from-champagne-100/30 to-transparent opacity-60" />
              <div className="text-center relative z-10 p-6 flex flex-col items-center">
                <span className="text-7xl mb-4 block animate-bounce duration-[3000ms]">💎</span>
                <span className="badge-collection mb-4">Heart Collection</span>
                <h4 className="font-serif text-2xl text-ink-800 font-bold mb-1">
                  Heart Infinity Wealth
                </h4>
                <p className="text-[10px] tracking-widest text-ink-400 uppercase">
                  Design Abundance
                </p>
              </div>
            </div>

            {/* Product Details */}
            <div className="md:col-span-7 flex flex-col justify-center">
              <div className="mb-2">
                <span className="text-xs font-bold tracking-widest text-champagne-600 uppercase bg-champagne-100 px-3 py-1 rounded">
                  ★ MASTERPIECE FEATURED
                </span>
              </div>

              <h3 className="font-serif text-3xl md:text-4xl text-ink-800 font-bold mb-4 leading-tight">
                {HERO_PRODUCT.name}
              </h3>

              <p className="font-sans text-sm text-ink-600 leading-relaxed mb-6">
                {HERO_PRODUCT.description}
              </p>

              <div className="flex items-baseline gap-4 mb-6">
                <span className="text-3xl font-serif font-bold text-ink-800">
                  ฿{HERO_PRODUCT.price.toLocaleString()}
                </span>
                <span className="text-lg text-ink-300 line-through">
                  ฿{HERO_PRODUCT.original_price.toLocaleString()}
                </span>
                <span className="text-xs font-semibold text-success bg-success/10 px-2 py-1 rounded">
                  ประหยัด ฿{(HERO_PRODUCT.original_price - HERO_PRODUCT.price).toLocaleString()}
                </span>
              </div>

              <div className="border-t border-champagne-200/80 pt-6 mb-6">
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-4 text-xs text-ink-500">
                  <li className="flex items-center gap-2">
                    <span className="text-champagne-500">✦</span> พลังงานการดึงดูดความมั่งคั่งไม่สิ้นสุด
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-champagne-500">✦</span> ออกแบบจากพื้นดวงชะตารายบุคคล
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-champagne-500">✦</span> อัญมณีระดับพรีเมียมคัดสรรพิเศษ
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-champagne-500">✦</span> จำนวนการผลิตแบบจำกัด (Limited Series)
                  </li>
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <a href="#booking" className="btn-primary flex-1 text-center py-3.5">
                  สั่งทำเฉพาะคุณ (Bespoke order)
                </a>
                <a href="#astro-match" className="btn-outline flex-1 text-center py-3.5">
                  วิเคราะห์ความเข้ากันดวงชะตา
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
