import { notFound } from 'next/navigation'
import Link from 'next/link'
import { COLLECTIONS, getCollection } from '@/lib/collections'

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

  const mockProducts = [
    {
      id: 1,
      name: `${collection.name} Resonance Ring`,
      price: 28900,
      image: '/images/masterpiece-heart.jpg',
      benefit: `เชื่อมต่อ${collection.energy}`,
    },
    {
      id: 2,
      name: `${collection.name} Celestial Necklace`,
      price: 42900,
      image: '/images/story-craft1.jpg',
      benefit: 'ปรับสมดุลพลังงานภายใน',
    },
    {
      id: 3,
      name: `${collection.name} Infinite Bracelet`,
      price: 35000,
      image: '/images/hero-luxury1.jpg',
      benefit: 'เสริมสร้างสภาวะ Flow อย่างต่อเนื่อง',
    },
  ]

  return (
    <main className="min-h-screen bg-canvas text-ink pt-24 pb-16">
      {/* ── Hero Banner ── */}
      <section className="relative pt-16 pb-20 md:pt-24 md:pb-28 px-6 bg-canvas border-b border-hairline">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="w-16 h-16 bg-surface-1 border border-hairline rounded-none flex items-center justify-center mx-auto mb-8 shadow-none">
            <Icon className="w-7 h-7 text-ink" strokeWidth={1.25} />
          </div>

          <div className="font-ui-atelier text-[11px] tracking-[2.5px] text-ink-muted flex items-center justify-center gap-4 mb-6">
            <span className="w-12 h-px bg-hairline" />
            {collection.name} COLLECTION
            <span className="w-12 h-px bg-hairline" />
          </div>

          <h1 className="font-display-atelier text-display-xl text-ink mb-6">
            {collection.nameTh}
          </h1>

          <p className="font-serif-italic text-xl md:text-2xl text-ink-muted tracking-wide">
            &ldquo;{collection.tagline}&rdquo;
          </p>
        </div>
      </section>

      {/* ── The Energy Resonance ── */}
      <section className="py-20 px-6 max-w-3xl mx-auto text-center">
        <h2 className="font-display-atelier text-display-md text-ink mb-8">
          พลังงานแห่ง <span className="font-serif-italic lowercase tracking-normal text-ink-muted">{collection.energy}</span>
        </h2>
        <p className="font-thai font-light text-sm md:text-[15px] text-ink-muted leading-relaxed">
          {collection.description} คอลเลคชันนี้ถูกรังสรรค์ขึ้นเพื่อตอบสนองต่อคลื่นความถี่เฉพาะบุคคลที่ต้องการความชัดเจนและความสมดุลจากภายในสู่ภายนอก
        </p>
      </section>

      {/* ── Masterpiece Showcase ── */}
      <section className="py-12 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="font-ui-atelier text-[10px] text-ink-muted mb-2">Exclusive Pieces</p>
          <h3 className="font-display-atelier text-2xl md:text-3xl text-ink">The Masterpieces</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {mockProducts.map((product) => (
            <article
              key={product.id}
              className="group bg-surface-1 border border-hairline rounded-none shadow-none p-6 transition-colors duration-300 hover:border-ink/50"
            >
              <div className="relative aspect-[4/5] bg-canvas border border-hairline rounded-none overflow-hidden mb-6">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />
                <div className="absolute top-3 left-3 bg-canvas/85 border border-hairline rounded-none px-2.5 py-1 font-ui-atelier text-[9px] text-ink-muted">
                  {collection.name} Series
                </div>
              </div>

              <div>
                <h4 className="font-display-atelier text-xl text-ink mb-2">
                  {product.name}
                </h4>
                <p className="font-thai font-light text-xs text-ink-muted mb-4">
                  {product.benefit}
                </p>
                <p className="font-ui font-light text-sm text-ink tracking-[1.5px]">
                  ฿{product.price.toLocaleString()}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ── CTA / Next Steps ── */}
      <section className="py-20 px-6 mt-12 bg-surface-1 border-y border-hairline text-center">
        <h2 className="font-display-atelier text-display-md text-ink mb-6">
          DISCOVER YOUR PERSONAL ENERGY
        </h2>
        <p className="font-thai font-light text-sm text-ink-muted max-w-xl mx-auto mb-10 leading-relaxed">
          ค้นหาว่าคอลเลคชัน {collection.nameTh} นี้สอดคล้องกับโครงสร้างพลังงานเฉพาะตัวของคุณอย่างไร ผ่านกระบวนการ Personal Energy Design ของ MIGI &amp; JAMES
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/#astro-match"
            className="inline-flex items-center justify-center px-8 py-3.5 rounded-[99px] bg-transparent border border-[#0A0A0A] text-[#0A0A0A] font-ui text-[12px] font-normal uppercase tracking-[2px] transition-colors duration-300 hover:bg-[#0A0A0A] hover:text-white w-full sm:w-auto"
          >
            DISCOVER YOUR ENERGY
          </Link>
          <Link
            href="/#collections"
            className="inline-flex items-center justify-center px-8 py-3.5 rounded-[99px] bg-transparent border border-[#0A0A0A] text-[#0A0A0A] font-ui text-[12px] font-normal uppercase tracking-[2px] transition-colors duration-300 hover:bg-[#0A0A0A] hover:text-white w-full sm:w-auto"
          >
            BACK TO COLLECTIONS
          </Link>
        </div>
      </section>
    </main>
  )
}
