import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import TopNav from "@/components/layout/TopNav";
import FooterSection from "@/components/layout/FooterSection";
import { createAdminClient } from "@/lib/supabase-admin";
import { ChevronRight, Star, ArrowLeft, Calendar } from "lucide-react";
import { REVIEW_CATEGORIES, REVIEW_SUBCATEGORIES, ZODIAC_TH, ELEMENT_TH } from "@/lib/review-taxonomy";

export const runtime = "edge";

interface Props {
  params: Promise<{ slug: string }>;
}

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

  const productIds = (review.review_products || []).map((rp: any) => rp.product_id);
  let products: any[] = [];
  if (productIds.length > 0) {
    const { data: prodData } = await supabase
      .from("products")
      .select("id, name, name_th, slug, price, img_main_url")
      .in("id", productIds);
    products = prodData || [];
  }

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

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const review = await getReviewData(slug);

  if (!review) {
    return {
      title: "Review Not Found - MIGI & JAMES",
    };
  }

  const title = review.seo_title || `${review.ai_headline || review.title} | MIGI & JAMES`;
  const description = review.seo_description || review.ai_summary || `เรื่องราวความสอดคล้องทางพลังงานของ ${review.client_name}`;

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

export default async function ReviewDetailPage({ params }: Props) {
  const { slug } = await params;
  const review = await getReviewData(slug);

  if (!review) {
    notFound();
  }

  const subCat = REVIEW_SUBCATEGORIES.find(s => s.slug === review.sub_category);
  const category = REVIEW_CATEGORIES.find(c => c.slug === review.primary_category);
  const mainProduct = review.products && review.products.length > 0 ? review.products[0] : null;

  let jsonLdString = "";
  if (review.json_ld) {
    jsonLdString = typeof review.json_ld === "string" ? review.json_ld : JSON.stringify(review.json_ld);
  } else {
    const schemaObj = {
      "@context": "https://schema.org",
      "@type": "Product",
      "name": mainProduct?.name_th || "MIGI & JAMES Bespoke Energy Jewelry",
      "image": mainProduct?.img_main_url || review.original_screenshot_url,
      "description": "Bespoke personal energy jewelry crafted by MIGI & JAMES.",
      "brand": {
        "@type": "Brand",
        "name": "MIGI & JAMES"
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

  let faqSchemaData = null;
  if (review.faq_schema) {
    try {
      faqSchemaData = typeof review.faq_schema === "string" ? JSON.parse(review.faq_schema) : review.faq_schema;
    } catch (e) {
      console.error("Failed to parse FAQ schema:", e);
    }
  }

  return (
    <>
      <TopNav />

      <main className="min-h-screen bg-gradient-to-b from-[#F4F6F8] via-[#FFFFFF] to-[#FAF8F5] pt-32 pb-24 px-6 font-ui text-[#0A0A0A]">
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

        <div className="max-w-4xl mx-auto space-y-10">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-ui-atelier text-[10px] tracking-[2px] text-[#5A626A]">
            <Link href="/" className="hover:text-[#0A0A0A] transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3" strokeWidth={1.5} />
            <Link href="/reviews" className="hover:text-[#0A0A0A] transition-colors">Reviews</Link>
            <ChevronRight className="w-3 h-3" strokeWidth={1.5} />
            <span className="text-[#0A0A0A] truncate max-w-[220px]">{review.ai_headline || review.title}</span>
          </nav>

          {/* Back Link */}
          <Link
            href="/reviews"
            className="inline-flex items-center gap-2 font-ui-atelier text-[11px] tracking-[2px] text-[#5A626A] hover:text-[#0A0A0A] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.5} />
            All Perspectives
          </Link>

          {/* Main Review Card (0px architectural container) */}
          <article className="bg-white border border-black/15 rounded-none shadow-none p-8 md:p-12">
            <div className="space-y-8">
              {/* Rating & Categories */}
              <div className="flex flex-wrap justify-between items-center gap-4 border-b border-black/10 pb-6">
                <div className="flex items-center gap-4">
                  <div className="flex text-[#0A0A0A] gap-1">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  {review.is_verified !== false && (
                    <span className="font-ui-atelier text-[10px] tracking-[2px] text-[#5A626A] bg-[#F4F6F8] px-3 py-1 rounded-none border border-black/10">
                      Verified Client
                    </span>
                  )}
                </div>

                <div className="flex gap-2">
                  {category && (
                    <span className="font-ui-atelier text-[9.5px] tracking-[2px] px-3 py-1 rounded-none border border-black/15 bg-[#FAF8F5] text-[#0A0A0A]">
                      {category.nameEn}
                    </span>
                  )}
                  {subCat && (
                    <span className="font-thai text-[10px] font-light px-3 py-1 rounded-none border border-black/10 bg-[#F4F6F8] text-[#5A626A]">
                      {subCat.name}
                    </span>
                  )}
                </div>
              </div>

              {/* Headline */}
              <h1 className="font-display text-2xl md:text-4xl font-light text-[#0A0A0A] leading-tight tracking-wide">
                “{review.ai_headline || review.title}”
              </h1>

              {/* Summary */}
              {review.ai_summary && (
                <div className="bg-[#FAF8F5] border-l-2 border-[#0A0A0A] p-5 rounded-none">
                  <p className="font-thai text-xs md:text-sm font-light text-[#0A0A0A] leading-relaxed">
                    {review.ai_summary}
                  </p>
                </div>
              )}

              {/* Key Results */}
              {review.key_results && review.key_results.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {review.key_results.map((res: string, idx: number) => (
                    <span
                      key={idx}
                      className="bg-[#F4F6F8] border border-black/10 text-[#0A0A0A] font-thai text-xs font-light px-3 py-1 rounded-none"
                    >
                      {res}
                    </span>
                  ))}
                </div>
              )}

              {/* Full Content */}
              <div className="space-y-4 pt-4">
                <h2 className="font-ui-atelier text-[11px] tracking-[2px] text-[#5A626A]">
                  Client Reflection
                </h2>
                <p className="font-thai text-sm text-[#5A626A] leading-relaxed whitespace-pre-line font-light">
                  {review.content}
                </p>
              </div>

              {/* Collapsible Evidence */}
              {review.original_screenshot_url && (
                <details className="border border-black/15 rounded-none overflow-hidden bg-[#FAF8F5] group">
                  <summary className="w-full flex justify-between items-center px-6 py-4 bg-[#F4F6F8] hover:bg-white transition-colors font-ui-atelier text-[10px] tracking-[2px] text-[#0A0A0A] cursor-pointer list-none select-none">
                    <span>Verified Conversation Evidence</span>
                    <span className="border border-black/15 bg-white px-2.5 py-1 rounded-none text-[9px] group-open:hidden">
                      Show
                    </span>
                    <span className="border border-black/15 bg-white px-2.5 py-1 rounded-none text-[9px] hidden group-open:inline">
                      Hide
                    </span>
                  </summary>
                  <div className="p-6 border-t border-black/10 bg-white flex flex-col items-center justify-center space-y-3">
                    <img
                      src={review.original_screenshot_url}
                      alt="Original conversation chat evidence"
                      className="max-h-[500px] object-contain rounded-none border border-black/10"
                    />
                    <div className="font-thai text-[11px] font-light text-[#5A626A]">
                      บันทึกบทสนทนาจริงโดยปิดบังข้อมูลส่วนบุคคลเพื่อความเป็นส่วนตัว
                    </div>
                  </div>
                </details>
              )}

              {/* Additional Media */}
              {review.media && review.media.length > 0 && (
                <div className="space-y-3 pt-4">
                  <h3 className="font-ui-atelier text-[11px] tracking-[2px] text-[#5A626A]">
                    Gallery
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {review.media.map((med: any) => (
                      <div
                        key={med.id}
                        className="relative aspect-square rounded-none overflow-hidden bg-[#F4F6F8] border border-black/10"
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
                            className="w-full h-full object-cover"
                          />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Linked Product */}
              {mainProduct && (
                <div className="bg-[#FAF8F5] border border-black/15 rounded-none p-6 md:p-8 flex flex-col md:flex-row justify-between items-center gap-6 mt-8">
                  <div className="flex gap-4 items-center">
                    <div className="w-16 h-16 rounded-none bg-white border border-black/10 flex items-center justify-center overflow-hidden flex-shrink-0">
                      {mainProduct.img_main_url ? (
                        <img src={mainProduct.img_main_url} className="w-full h-full object-cover" alt={mainProduct.name_th} />
                      ) : (
                        <span className="font-ui-atelier text-xs text-[#5A626A]">MJ</span>
                      )}
                    </div>
                    <div>
                      <div className="font-ui-atelier text-[10px] tracking-[2px] text-[#5A626A]">
                        Aligned Piece
                      </div>
                      <h3 className="font-thai text-sm md:text-base font-normal text-[#0A0A0A] mt-0.5">
                        {mainProduct.name_th}
                      </h3>
                      <p className="font-ui text-xs font-light text-[#5A626A] mt-1">
                        ฿{Number(mainProduct.price).toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <Link
                    href={review.recommended_sale_page || (subCat ? subCat.salePage : `/products/${mainProduct.slug}`)}
                    className="px-8 py-3.5 rounded-[99px] bg-transparent border border-[#0A0A0A] text-[#0A0A0A] font-ui-atelier text-[11px] tracking-[2px] hover:bg-[#0A0A0A] hover:text-white transition-colors duration-300 flex-shrink-0"
                  >
                    Explore This Piece
                  </Link>
                </div>
              )}

              {/* Footer Metadata */}
              <div className="border-t border-black/10 pt-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-xs text-[#5A626A]">
                <div>
                  <span className="text-[#0A0A0A]">{review.client_name}</span>
                  {review.client_zodiac && (
                    <span className="ml-2 font-thai font-light">
                      (ราศี{ZODIAC_TH[review.client_zodiac] || review.client_zodiac} · ธาตุ{ELEMENT_TH[review.client_element] || review.client_element})
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1.5 font-ui font-light">
                    <Calendar className="w-3.5 h-3.5" strokeWidth={1.5} />
                    {new Date(review.created_at).toLocaleDateString("th-TH", {
                      year: "numeric",
                      month: "long",
                      day: "numeric"
                    })}
                  </span>
                  <span className="font-ui-atelier text-[10px] tracking-[2px] text-[#0A0A0A]">
                    MIGI &amp; JAMES
                  </span>
                </div>
              </div>
            </div>
          </article>

          {/* Related Reviews */}
          {review.related && review.related.length > 0 && (
            <section className="space-y-6 pt-6">
              <h2 className="font-display-atelier text-xl text-[#0A0A0A] border-b border-black/10 pb-3">
                Related Perspectives
              </h2>
              <div className="grid md:grid-cols-3 gap-6">
                {review.related.map((rel: any) => (
                  <Link
                    key={rel.id}
                    href={`/reviews/${rel.slug || rel.id}`}
                    className="bg-[#F4F6F8] border border-black/10 hover:border-[#0A0A0A] rounded-none shadow-none p-5 transition-colors duration-300 flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      <div className="flex justify-between items-center text-[10px]">
                        <div className="flex text-[#0A0A0A] gap-0.5">
                          {Array.from({ length: rel.rating }).map((_, i) => (
                            <Star key={i} className="w-2.5 h-2.5 fill-current" />
                          ))}
                        </div>
                        <span className="font-ui-atelier text-[8px] tracking-[1.5px] text-[#5A626A]">
                          {rel.sub_category}
                        </span>
                      </div>
                      <h3 className="font-display text-base font-light text-[#0A0A0A] leading-snug line-clamp-3">
                        “{rel.ai_headline || rel.title}”
                      </h3>
                    </div>
                    <div className="border-t border-black/10 pt-3 mt-4 font-ui text-[10px] text-[#5A626A]">
                      {rel.client_name}
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>

      <FooterSection />
    </>
  );
}
