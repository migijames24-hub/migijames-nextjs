import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { createAdminClient } from "@/lib/supabase-admin";
import { ChevronRight, Star, Gem, ArrowLeft, ShieldCheck, Calendar } from "lucide-react";
import { REVIEW_CATEGORIES, REVIEW_SUBCATEGORIES, ZODIAC_TH, ELEMENT_TH } from "@/lib/review-taxonomy";

export const runtime = "edge";

interface Props {
  params: Promise<{ slug: string }>;
}

// 1. Fetch Review data from Supabase
async function getReviewData(slug: string) {
  const supabase = createAdminClient();
  
  const { data: review } = await supabase
    .from("reviews")
    .select(`
      *,
      review_media (*),
      review_products (product_id)
    `)
    .eq("slug", slug)
    .eq("status", "published")
    .single();

  if (!review) return null;

  // Resolve products
  const productIds = (review.review_products || []).map((rp: any) => rp.product_id);
  let products: any[] = [];
  if (productIds.length > 0) {
    const { data: prodData } = await supabase
      .from("products")
      .select("id, name, name_th, slug, price, img_main_url")
      .in("id", productIds);
    products = prodData || [];
  }

  // Resolve related reviews (in same sub_category, max 3)
  const { data: related } = await supabase
    .from("reviews")
    .select("id, slug, ai_headline, client_name, rating, sub_category")
    .eq("sub_category", review.sub_category)
    .eq("status", "published")
    .neq("id", review.id)
    .limit(3);

  const { review_products, review_media, ...reviewProps } = review;
  return {
    ...reviewProps,
    media: (review_media || []).sort((a: any, b: any) => a.sort_order - b.sort_order),
    products,
    related: related || []
  };
}

// 2. Generate Metadata dynamically for SEO
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const review = await getReviewData(slug);
  
  if (!review) {
    return {
      title: "Review Not Found - MigiJames",
    };
  }

  const title = review.seo_title || `${review.ai_headline || review.title} | รีวิวความสำเร็จลูกค้า MigiJames`;
  const description = review.seo_description || review.ai_summary || `ความประทับใจและผลสำเร็จที่เปลี่ยนชีวิตของคุณ ${review.client_name}`;

  return {
    title,
    description,
    alternates: {
      canonical: `https://migijames.com/reviews/${slug}`,
    },
    openGraph: {
      title,
      description,
      url: `https://migijames.com/reviews/${slug}`,
      type: "article",
      images: review.original_screenshot_url ? [review.original_screenshot_url] : [],
    },
  };
}

// 3. Render Detail Page Component
export default async function ReviewDetailPage({ params }: Props) {
  const { slug } = await params;
  const review = await getReviewData(slug);

  if (!review) {
    notFound();
  }

  const subCat = REVIEW_SUBCATEGORIES.find(s => s.slug === review.sub_category);
  const category = REVIEW_CATEGORIES.find(c => c.slug === review.primary_category);
  const mainProduct = review.products && review.products.length > 0 ? review.products[0] : null;

  // Build fallback JSON-LD if not explicitly specified
  let jsonLdString = "";
  if (review.json_ld) {
    jsonLdString = typeof review.json_ld === "string" ? review.json_ld : JSON.stringify(review.json_ld);
  } else {
    // Generate standard Product Review Schema
    const schemaObj = {
      "@context": "https://schema.org",
      "@type": "Product",
      "name": mainProduct?.name_th || "เครื่องรางมงคลเสริมดวงชะตา MigiJames",
      "image": mainProduct?.img_main_url || review.original_screenshot_url,
      "description": "บูชาแหวนพญานาค วัตถุมงคลและเครื่องรางพรีเมียมจากคุณเมจิเจมส์",
      "brand": {
        "@type": "Brand",
        "name": "MigiJames"
      },
      "review": {
        "@type": "Review",
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": review.rating.toString(),
          "bestRating": "5"
        },
        "author": {
          "@type": "Person",
          "name": review.client_name
        },
        "reviewBody": review.content,
        "name": review.ai_headline || review.title
      }
    };
    jsonLdString = JSON.stringify(schemaObj);
  }

  // Parse FAQ schema if any
  let faqSchemaData = null;
  if (review.faq_schema) {
    try {
      faqSchemaData = typeof review.faq_schema === "string" ? JSON.parse(review.faq_schema) : review.faq_schema;
    } catch (e) {
      console.error("Failed to parse FAQ schema:", e);
    }
  }

  return (
    <main className="min-h-screen bg-[#FAF8F5] py-16 px-4 md:px-8 relative overflow-hidden font-sans text-[#2C2416]">
      {/* Background Soft Aura Tones */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-[#EFECE6]/50 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-[#F3EDE2]/45 rounded-full blur-[80px] pointer-events-none" />

      {/* Structured Data Script Injection */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString }}
      />
      {faqSchemaData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "mainEntity": faqSchemaData.map((faq: any) => ({
                "@type": "Question",
                "name": faq.question || faq.q,
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": faq.answer || faq.a
                }
              }))
            })
          }}
        />
      )}

      <div className="max-w-4xl mx-auto space-y-10 relative z-10">
        
        {/* Navigation Breadcrumbs */}
        <nav className="flex items-center gap-2 text-xs font-semibold text-[#A8987E]">
          <Link href="/" className="hover:text-[#8C7A5C] transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link href="/reviews" className="hover:text-[#8C7A5C] transition-colors">Reviews</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#6E6350] truncate max-w-[200px]">{review.ai_headline || review.title}</span>
        </nav>

        {/* Back Button */}
        <Link 
          href="/reviews"
          className="inline-flex items-center gap-2 text-xs font-bold text-[#8C7A5C] hover:text-[#6E6350] transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
          ย้อนกลับไปหน้ารวมรีวิวทั้งหมด
        </Link>

        {/* Single Luxury Review Card Display */}
        <article className="bg-white border border-[#EBE7DF] rounded-3xl p-8 md:p-12 shadow-warm-md relative overflow-hidden">
          {/* Subtle gold stamp decoration */}
          <div className="absolute top-8 right-8 text-[#EBE7DF]/40 font-serif text-6xl select-none font-extralight pointer-events-none">
            ✦
          </div>

          <div className="space-y-8">
            
            {/* Header info: Rating Stars & Verification Badge */}
            <div className="flex flex-wrap justify-between items-center gap-4 border-b border-[#EBE7DF]/60 pb-6">
              <div className="flex items-center gap-4">
                <div className="flex text-amber-500 gap-0.5">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                {review.is_verified !== false && (
                  <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#8C7A5C] bg-[#FAF8F5] px-3 py-1 rounded-full border border-[#EBE7DF]">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    Verified Customer
                  </span>
                )}
              </div>
              
              <div className="flex gap-2">
                {category && (
                  <span 
                    className="text-[9px] uppercase tracking-[0.2em] font-bold px-3 py-1 rounded-sm"
                    style={{ backgroundColor: category.color, color: "#6E6350" }}
                  >
                    {category.nameEn}
                  </span>
                )}
                {subCat && (
                  <span className="bg-[#FAF8F5] border border-[#EBE7DF] text-[#7A6E58] text-[9px] tracking-[0.2em] font-bold uppercase px-3 py-1 rounded-sm">
                    {subCat.name}
                  </span>
                )}
              </div>
            </div>

            {/* AI Generated Headline */}
            <h1 className="font-serif text-2xl md:text-4xl font-light text-[#2C2416] leading-tight tracking-wide">
              “{review.ai_headline || review.title}”
            </h1>

            {/* AI Summary Highlight Block */}
            {review.ai_summary && (
              <div className="bg-[#FAF8F5] border-l-4 border-[#D4AF37] p-5 rounded-r-xl">
                <p className="text-xs md:text-sm text-[#5C5240] leading-relaxed italic">
                  {review.ai_summary}
                </p>
              </div>
            )}

            {/* Key Results badges */}
            {review.key_results && review.key_results.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {review.key_results.map((res: string, idx: number) => (
                  <span 
                    key={idx} 
                    className="bg-[#FAF8F5] border border-[#EBE7DF] text-[#6E6350] text-xs font-medium px-3 py-1 rounded-sm shadow-warm-xs"
                  >
                    {res}
                  </span>
                ))}
              </div>
            )}

            {/* Full customer content */}
            <div className="space-y-4 pt-4">
              <h2 className="text-xs tracking-widest font-bold text-[#A8987E] uppercase">ประจักษ์พยานและความรู้สึกจากลูกค้า</h2>
              <p className="text-sm text-[#6E6350] leading-relaxed whitespace-pre-line font-sans font-light">
                {review.content}
              </p>
            </div>

            {/* Native HTML5 Collapsible Evidence Accordion */}
            {review.original_screenshot_url && (
              <details className="border border-[#EBE7DF] rounded-2xl overflow-hidden bg-[#FAF8F5]/30 group transition-all duration-350">
                <summary className="w-full flex justify-between items-center px-6 py-4 bg-[#EBE7DF]/20 hover:bg-[#EBE7DF]/35 transition-colors text-xs font-bold tracking-wider text-[#6E6350] cursor-pointer list-none select-none">
                  <span>ดูแชทสนทนาหลักฐานต้นฉบับ (Verified Chat Conversation)</span>
                  <span className="text-[10px] bg-white px-2 py-0.5 rounded border border-[#EBE7DF] text-slate-500 font-semibold group-open:hidden">
                    คลิกเพื่อแสดงหลักฐาน
                  </span>
                  <span className="text-[10px] bg-white px-2 py-0.5 rounded border border-[#EBE7DF] text-slate-500 font-semibold hidden group-open:inline">
                    ย่อกลับ
                  </span>
                </summary>
                <div className="p-6 border-t border-[#EBE7DF]/60 bg-white flex flex-col items-center justify-center space-y-3">
                  <img
                    src={review.original_screenshot_url}
                    alt="Original conversation chat screenshot from Messenger/LINE"
                    className="max-h-[500px] object-contain rounded-lg shadow-warm-md border border-[#EBE7DF]/80"
                  />
                  <div className="text-[10px] text-[#A8987E] italic">
                    หลักฐานการคุยแชทจริง ได้รับการยืนยันและปิดบังข้อมูลส่วนตัวเพื่อความปลอดภัยเรียบร้อย
                  </div>
                </div>
              </details>
            )}

            {/* Additional gallery media */}
            {review.media && review.media.length > 0 && (
              <div className="space-y-3 pt-4">
                <h3 className="text-xs tracking-widest font-bold text-[#A8987E] uppercase">ภาพถ่ายและวิดีโอเพิ่มเติม</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {review.media.map((med: any) => (
                    <div 
                      key={med.id} 
                      className="relative aspect-square rounded-none overflow-hidden bg-surface-1 border border-hairline group/med cursor-zoom-in"
                    >
                      {med.media_type === "video" ? (
                        <video 
                          src={med.url} 
                          preload="metadata"
                          playsInline
                          poster={med.poster_url || "/images/hero-luxury1.jpg"}
                          className="w-full h-full object-cover" 
                          controls
                          muted 
                        />
                      ) : (
                        <img 
                          src={med.url} 
                          alt="Review attachment gallery" 
                          className="w-full h-full object-cover transition-transform duration-500 group-hover/med:scale-105" 
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Linked Product Box with high conversion CTA */}
            {mainProduct && (
              <div className="bg-[#FAF8F5] border border-[#EBE7DF] rounded-2xl p-6 md:p-8 flex flex-col md:flex-row justify-between items-center gap-6 mt-8">
                <div className="flex gap-4 items-center">
                  <div className="w-16 h-16 rounded-xl bg-white border border-[#EBE7DF] flex items-center justify-center overflow-hidden flex-shrink-0">
                    {mainProduct.img_main_url ? (
                      <img src={mainProduct.img_main_url} className="w-full h-full object-cover" alt={mainProduct.name_th} />
                    ) : (
                      <span className="text-xl text-[#A8987E]">✦</span>
                    )}
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-[#A8987E] uppercase tracking-widest">เครื่องรางมงคลที่หนุนพลังงานในรีวิวนี้</div>
                    <h3 className="text-sm md:text-base font-bold text-[#2C2416] mt-0.5">{mainProduct.name_th}</h3>
                    <p className="text-xs text-[#8C7A5C] mt-1 font-serif font-bold">
                      ราคาบูชา: ฿{Number(mainProduct.price).toLocaleString()}
                    </p>
                  </div>
                </div>

                <Link
                  href={review.recommended_sale_page || (subCat ? subCat.salePage : `/products/${mainProduct.slug}`)}
                  className="px-8 py-3 bg-[#2C2416] text-[#FAF8F5] text-xs font-bold uppercase tracking-widest rounded-xl hover:bg-champagne-950 transition-colors shadow-warm-xs flex items-center gap-2 group/btn flex-shrink-0"
                >
                  <Gem className="w-4 h-4 text-[#D4AF37]" />
                  เชื่อมพลังงานชิ้นนี้ ✦
                </Link>
              </div>
            )}
            
            {/* Card Footer Credentials */}
            <div className="border-t border-[#EBE7DF]/80 pt-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-xs font-semibold text-[#A8987E]">
              <div>
                <span className="text-[#6E6350]">รีวิวโดย:</span> {review.client_name}
                {review.client_zodiac && (
                  <span className="ml-2">
                    (ราศี{ZODIAC_TH[review.client_zodiac] || review.client_zodiac} · ธาตุ{ELEMENT_TH[review.client_element] || review.client_element})
                  </span>
                )}
              </div>
              
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  {new Date(review.created_at).toLocaleDateString("th-TH", {
                    year: "numeric",
                    month: "long",
                    day: "numeric"
                  })}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                <span className="text-[10px] tracking-widest text-[#7A6E58] uppercase">Migijames Brand</span>
              </div>
            </div>

          </div>
        </article>

        {/* Related Reviews Section */}
        {review.related && review.related.length > 0 && (
          <section className="space-y-6 pt-6">
            <h2 className="font-serif text-xl font-light text-[#2C2416] tracking-wide border-b border-[#EBE7DF]/60 pb-3">
              รีวิวที่เกี่ยวข้องในหมวดหมู่นี้
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {review.related.map((rel: any) => (
                <Link
                  key={rel.id}
                  href={`/reviews/${rel.slug || rel.id}`}
                  className="bg-white border border-[#EBE7DF] rounded-2xl p-5 shadow-warm-xs hover:shadow-warm-md hover:border-champagne-300 transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex justify-between items-center text-[10px]">
                      <div className="flex text-amber-500 gap-0.5">
                        {Array.from({ length: rel.rating }).map((_, i) => (
                          <Star key={i} className="w-2.5 h-2.5 fill-current" />
                        ))}
                      </div>
                      <span className="text-[#A8987E] uppercase font-bold tracking-wider text-[8px]">
                        {rel.sub_category}
                      </span>
                    </div>
                    <h3 className="font-serif text-sm font-light text-[#2C2416] leading-snug line-clamp-3">
                      “{rel.ai_headline || rel.title}”
                    </h3>
                  </div>
                  <div className="border-t border-[#EBE7DF]/60 pt-3 mt-4 text-[10px] font-bold text-[#A8987E]">
                    โดย {rel.client_name}
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

      </div>
    </main>
  );
}
