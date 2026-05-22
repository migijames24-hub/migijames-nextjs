import { notFound } from 'next/navigation'
import Link from 'next/link'
import { COLLECTIONS, getCollection } from '@/lib/collections'

// We make these pages 100% static (SSG) for Cloudflare Pages compatibility and instant loading speeds.
export const dynamicParams = false;

export async function generateStaticParams() {
  return COLLECTIONS.map((collection) => ({
    slug: collection.slug,
  }))
}

interface CollectionPageProps {
  params: Promise<{
    slug: string
  }>
}

export default async function CollectionPage({ params }: CollectionPageProps) {
  const { slug } = await params
  const collection = getCollection(slug)

  if (!collection) {
    notFound()
  }

  const Icon = collection.icon

  // Mock Products Data (since we don't have DB models yet)
  const mockProducts = [
    {
      id: 1,
      name: `${collection.name} Resonance Ring`,
      price: 28900,
      image: '/images/masterpiece-heart.png', // Using the existing masterpiece placeholder
      benefit: `เชื่อมต่อ${collection.energy}`,
    },
    {
      id: 2,
      name: `${collection.name} Celestial Necklace`,
      price: 42900,
      image: '/images/story-craft.png', // Placeholder
      benefit: 'ปรับสมดุลจักรวาลภายใน',
    },
    {
      id: 3,
      name: `${collection.name} Infinite Bracelet`,
      price: 35000,
      image: '/images/hero-luxury.png', // Placeholder
      benefit: 'ดึงดูดพลังงานอย่างต่อเนื่อง',
    }
  ]

  return (
    <main className="min-h-screen bg-cream-50 pt-24 pb-16">
      
      {/* ── Hero Banner ── */}
      <section className="relative pt-16 pb-24 md:pt-24 md:pb-32 px-6 overflow-hidden bg-white border-b border-champagne-200">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-[radial-gradient(ellipse_at_top_right,rgba(201,168,132,0.1),transparent)] pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center relative z-10 animate-fade-up">
          
          <div className="w-20 h-20 bg-champagne-50 border border-champagne-300 rounded-full flex items-center justify-center mx-auto mb-8 shadow-warm-sm">
             <Icon className="w-10 h-10 text-champagne-700" strokeWidth={1.5} />
          </div>

          <div className="text-[10px] font-bold tracking-[0.4em] uppercase text-champagne-600 flex items-center justify-center gap-4 mb-6">
            <span className="w-12 h-px bg-champagne-300" />
            {collection.name} COLLECTION
            <span className="w-12 h-px bg-champagne-300" />
          </div>

          <h1 className="font-prompt text-[clamp(2.5rem,5vw,4.5rem)] font-light text-ink-900 tracking-wide leading-tight mb-6">
            {collection.nameTh}
          </h1>

          <p className="font-serif italic text-xl md:text-2xl text-ink-700 font-medium tracking-wider">
            "{collection.tagline}"
          </p>

        </div>
      </section>

      {/* ── The Energy Resonance ── */}
      <section className="py-20 px-6 max-w-3xl mx-auto text-center animate-fade-up" style={{ animationDelay: '200ms' }}>
        <h2 className="font-prompt text-2xl md:text-3xl font-light text-ink-800 mb-8">
          พลังงานแห่ง <em className="font-serif-italic text-champagne-600 not-italic">{collection.energy}</em>
        </h2>
        <p className="font-sans text-sm md:text-[15px] text-ink-600 leading-relaxed tracking-wider font-thai opacity-95">
          {collection.description} คอลเลคชันนี้ถูกรังสรรค์ขึ้นเพื่อตอบสนองต่อคลื่นความถี่ของดวงชะตาที่ต้องการการเติมเต็มในด้านนี้โดยเฉพาะ การสวมใส่อัญมณีในคอลเลคชันนี้เปรียบเสมือนการจูนจิตวิญญาณของคุณให้ตรงกับคลื่นพลังงานของจักรวาล
        </p>
      </section>

      {/* ── Masterpiece Showcase (Mockups) ── */}
      <section className="py-16 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="text-[9px] font-bold tracking-[0.3em] uppercase text-ink-400 mb-2">Exclusive Pieces</div>
          <h3 className="font-serif text-2xl text-ink-800">The Masterpieces</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {mockProducts.map((product, i) => (
            <div key={product.id} className="group cursor-pointer">
              <div className="relative aspect-[4/5] bg-white border border-champagne-200/50 rounded-sm overflow-hidden mb-6 shadow-sm group-hover:shadow-warm-md transition-all duration-500">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-[2000ms] ease-out group-hover:scale-105"
                  style={{ filter: 'grayscale(20%) sepia(10%) contrast(105%)' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Overlay Tags */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 text-[8px] tracking-[0.2em] uppercase font-bold text-champagne-700 rounded-sm">
                  {collection.name} Series
                </div>
              </div>

              <div className="text-center px-4">
                <h4 className="font-prompt text-lg text-ink-800 font-medium mb-2 group-hover:text-champagne-600 transition-colors">
                  {product.name}
                </h4>
                <div className="font-serif italic text-xs text-ink-500 mb-4 tracking-wider">
                  ✦ {product.benefit} ✦
                </div>
                <div className="font-sans text-sm text-ink-900 font-bold tracking-widest">
                  ฿{product.price.toLocaleString()}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA / Next Steps ── */}
      <section className="py-24 px-6 mt-12 bg-white border-y border-champagne-200/50 text-center">
        <h2 className="font-prompt text-3xl font-light text-ink-800 mb-6">
          ค้นหาความถี่ที่ใช่สำหรับคุณ
        </h2>
        <p className="font-sans text-xs text-ink-500 max-w-xl mx-auto mb-10 leading-relaxed tracking-wider">
          อยากรู้ว่าคอลเลคชัน {collection.nameTh} นี้เหมาะสมกับโครงสร้างดวงดาวของคุณหรือไม่? ให้ระบบ Astro Matching ของเราประเมินความสอดคล้องของพลังงานให้คุณ
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link 
            href="/#astro-match" 
            className="px-8 py-4 bg-ink-800 text-cream-50 text-[10px] tracking-[0.2em] uppercase font-bold rounded-sm
                       hover:bg-champagne-600 hover:text-white transition-all duration-500 shadow-warm-md w-full sm:w-auto"
          >
            Astro Matching
          </Link>
          <Link 
            href="/#collections" 
            className="px-8 py-4 border border-champagne-300 text-ink-800 text-[10px] tracking-[0.2em] uppercase font-bold rounded-sm
                       hover:border-ink-800 hover:bg-ink-800 hover:text-white transition-all duration-500 w-full sm:w-auto"
          >
            Back to Collections
          </Link>
        </div>
      </section>

    </main>
  )
}
