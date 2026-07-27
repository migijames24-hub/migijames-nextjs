"use client";

export const runtime = "edge";

import React, { useState, useEffect, use } from "react";
import Link from "next/link";
import NavBar from "@/components/layout/NavBar";
import FooterSection from "@/components/layout/FooterSection";
import { getCategoryBySlug, getSubCategoryBySlug, ZODIAC_TH } from "@/lib/review-taxonomy";
import { Star, Sparkles, Gem, ChevronLeft, ArrowRight, MessageCircle } from "lucide-react";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function CategoryLandingPage({ params }: PageProps) {
  // Resolve the params promise using React.use()
  const resolvedParams = use(params);
  const { slug } = resolvedParams;

  const [reviews, setReviews] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Identify if slug is Category or Subcategory
  const category = getCategoryBySlug(slug);
  const subCategory = getSubCategoryBySlug(slug);

  const title = subCategory 
    ? `รีวิวความสำเร็จ · ${subCategory.name}` 
    : category 
      ? `หมวดหมู่รีวิว · ${category.name}` 
      : "รีวิวความสำเร็จ";

  const description = subCategory 
    ? `เรื่องราวความสุขความเจริญรุ่งเรืองที่เกี่ยวเนื่องกับหัวข้อ ${subCategory.name} (${subCategory.nameEn}) ในการถอดรหัสร้อยเรียงชิ้นงาน`
    : category
      ? `พลังงานบวกและประสบการณ์จากลูกค้าจริงในหมวด ${category.name} (${category.nameEn})`
      : "บันทึกเรื่องราวมงคล";

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      try {
        // 1. Fetch matching reviews
        const reviewParam = subCategory ? `subcategory=${slug}` : `category=${slug}`;
        const revRes = await fetch(`/api/reviews?${reviewParam}&limit=12`);
        const revData = await revRes.json();
        if (revData.success) {
          setReviews(revData.data);
        }

        // 2. Fetch products to recommend
        const prodRes = await fetch("/api/developer/test", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "supabase" })
        });
        const prodData = await prodRes.json();
        if (prodData.success && Array.isArray(prodData.data)) {
          // Filter products based on category/subcategory suitability
          // For luck -> wealth, career -> wealth/power, love -> love, etc.
          const suitabilityFilter = () => {
            if (slug.includes("luck") || slug.includes("lottery") || slug.includes("thousand") || slug.includes("million") || slug.includes("finance") || slug.includes("debt")) {
              return "wealth";
            }
            if (slug.includes("career") || slug.includes("business") || slug.includes("insurance") || slug.includes("trading") || slug.includes("land")) {
              return "wealth"; // also career
            }
            if (slug.includes("love") || slug.includes("patronage")) {
              return "love";
            }
            return "";
          };

          const targetGoal = suitabilityFilter();
          if (targetGoal) {
            const filtered = prodData.data.filter((p: any) => 
              p.suitable_goals && p.suitable_goals.includes(targetGoal)
            );
            setProducts(filtered.length > 0 ? filtered : prodData.data.slice(0, 3));
          } else {
            setProducts(prodData.data.slice(0, 3));
          }
        }
      } catch (err) {
        console.error("Error fetching landing page data:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [slug]);

  // Log CTA Click event
  const trackCta = async (reviewId: string | null, targetType: string, targetId: string) => {
    try {
      await fetch("/api/reviews/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          reviewId,
          targetType,
          targetId,
          revenue: 38900
        })
      });
    } catch (err) {
      console.error("Error tracking landing page CTA:", err);
    }
  };

  return (
    <>
      <NavBar />

      <main className="min-h-screen bg-[#FDFBF7] pt-28 pb-24 px-6 relative overflow-hidden">
        {/* Sacred Light Blurs */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-champagne-100/30 rounded-full blur-[110px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-champagne-200/10 rounded-full blur-[130px] pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10">
          {/* Back Button */}
          <Link 
            href="/reviews"
            className="inline-flex items-center gap-1 text-xs text-ink-500 hover:text-champagne-600 transition-colors mb-12"
          >
            <ChevronLeft className="w-4 h-4" />
            กลับสู่หน้ารวมรีวิวทั้งหมด
          </Link>

          {/* Hero Header */}
          <div className="border-b border-champagne-200/60 pb-12 mb-16">
            <div className="text-[10px] tracking-[0.4em] font-bold text-champagne-600 uppercase mb-4 flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5" />
              Taxonomy Collection Page
            </div>
            <h1 className="font-prompt text-4xl md:text-5xl font-light text-ink-800 leading-tight mb-4">
              {title}
            </h1>
            <p className="font-sans text-xs md:text-sm text-ink-600 leading-relaxed max-w-2xl">
              {description}
            </p>
          </div>

          {loading ? (
            <div className="py-24 text-center space-y-4">
              <Sparkles className="w-8 h-8 animate-spin text-champagne-500 mx-auto" />
              <p className="font-serif text-sm italic text-ink-500">กำลังเชื่อมคลื่นความถี่พลังงาน...</p>
            </div>
          ) : (
            <div className="grid lg:grid-cols-3 gap-12">
              {/* Left Column: Reviews Grid */}
              <div className="lg:col-span-2 space-y-8">
                <h2 className="font-prompt text-lg font-semibold text-ink-800 border-l-2 border-champagne-400 pl-3 mb-6">
                  เรื่องราวจากลูกค้าจริง ({reviews.length})
                </h2>

                {reviews.length === 0 ? (
                  <div className="p-8 border border-champagne-200/60 bg-white rounded-xl text-center space-y-2">
                    <p className="font-serif text-sm font-semibold text-ink-700">ยังไม่มีรีวิวในกลุ่มพลังงานนี้</p>
                    <p className="font-sans text-xs text-ink-500">ทีมงานกำลังดำเนินการรวบรวมเรื่องราวปาฏิหาริย์และอัญมณีจัดสรรพลังงานเข้ามาในระบบเพิ่มเติมค่ะ</p>
                  </div>
                ) : (
                  <div className="grid md:grid-cols-2 gap-6">
                    {reviews.map((r) => (
                      <div 
                        key={r.id}
                        className="bg-white border border-champagne-200/40 rounded-xl p-6 shadow-warm-xxs flex flex-col justify-between"
                      >
                        <div className="space-y-3.5">
                          <div className="flex justify-between items-center">
                            <div className="flex text-amber-400">
                              {Array.from({ length: r.rating }).map((_, i) => (
                                <Star key={i} className="w-3 h-3 fill-current" />
                              ))}
                            </div>
                            <span className="text-[10px] text-ink-400">{r.created_at.split("T")[0]}</span>
                          </div>

                          <div>
                            <h4 className="font-prompt text-sm font-semibold text-ink-800 leading-snug mb-1">{r.title}</h4>
                            <p className="font-sans text-[11px] text-ink-600 leading-relaxed line-clamp-4">{r.content}</p>
                          </div>
                        </div>

                        <div className="border-t border-champagne-100 pt-3 mt-4 flex items-center justify-between">
                          <span className="font-sans text-[10px] font-bold text-ink-700">{r.client_name}</span>
                          {r.client_zodiac && (
                            <span className="font-sans text-[9px] text-ink-400">ราศี{ZODIAC_TH[r.client_zodiac] || r.client_zodiac}</span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Right Column: Alchemical Recommendations */}
              <div className="space-y-8">
                <div className="bg-white border border-champagne-300/60 rounded-2xl p-6 md:p-8 shadow-warm-xs space-y-6 sticky top-24">
                  <div className="text-center space-y-2">
                    <div className="w-10 h-10 rounded-full bg-champagne-100 flex items-center justify-center text-champagne-700 mx-auto">
                      <Gem className="w-5 h-5" />
                    </div>
                    <h3 className="font-prompt text-base font-semibold text-ink-800">แนะนำเครื่องประกอบคลื่นพลังดาว</h3>
                    <p className="font-sans text-[11px] text-ink-500 leading-relaxed">
                      อัญมณีคู่บารมีที่เสริมสร้างความถี่ให้สอดรับกับผลลัพธ์ในหมวดหมู่นี้โดยตรง
                    </p>
                  </div>

                  {/* Recommendations Grid */}
                  <div className="space-y-4">
                    {products.map((p) => (
                      <div 
                        key={p.id}
                        className="border border-champagne-200/50 bg-[#FCFAF7] rounded-xl p-4 flex gap-4 hover:border-champagne-300 transition-colors"
                      >
                        <div className="w-16 h-16 rounded-lg bg-cream-100 flex-shrink-0 overflow-hidden border border-champagne-200/30">
                          {p.images && p.images[0] ? (
                            <img src={p.images[0].url} alt={p.name} className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-[10px] text-ink-400 font-serif">Gem</div>
                          )}
                        </div>

                        <div className="flex flex-col justify-between flex-grow">
                          <div>
                            <h4 className="font-prompt text-xs font-bold text-ink-800 line-clamp-1">{p.name_th}</h4>
                            <p className="font-sans text-[9px] text-ink-400 mt-0.5 line-clamp-1">{p.name}</p>
                          </div>
                          <div className="flex justify-between items-end mt-2">
                            <span className="font-sans text-xs font-bold text-ink-900">฿{Number(p.price).toLocaleString()}</span>
                            
                            <Link
                              href={`/#booking`} // standard checkout/booking path
                              onClick={() => trackCta(null, "product", p.id)}
                              className="font-sans text-[9px] font-bold text-champagne-650 hover:text-champagne-750 flex items-center gap-0.5"
                            >
                              สั่งดีไซน์
                              <ArrowRight className="w-2.5 h-2.5" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Sacred Direct CTA */}
                  <div className="border-t border-champagne-200/50 pt-6 space-y-3">
                    <Link
                      href="https://line.me/R/ti/p/%40migijames" // LINE OA link
                      target="_blank"
                      onClick={() => trackCta(null, "line", "@migijames")}
                      className="w-full py-3 bg-emerald-600 text-white rounded-full text-xs font-bold uppercase tracking-wider text-center flex items-center justify-center gap-2 hover:bg-emerald-700 transition-all shadow-warm-sm"
                    >
                      <MessageCircle className="w-4 h-4 fill-current" />
                      ปรึกษาวิเคราะห์พลังดาวทาง LINE
                    </Link>
                    <p className="font-sans text-[9px] text-ink-400 text-center leading-relaxed">
                      สแกนและสเก็ตช์ภาพชิ้นงานตามดวงชะตารูปแบบเฉพาะของท่านกับคุณมิกิเจมส์โดยตรง
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      <FooterSection />
    </>
  );
}
