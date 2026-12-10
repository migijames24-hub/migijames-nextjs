"use client";

export const runtime = "edge";

import React, { useState, useEffect, use } from "react";
import Link from "next/link";
import TopNav from "@/components/layout/TopNav";
import FooterSection from "@/components/layout/FooterSection";
import { getCategoryBySlug, getSubCategoryBySlug, ZODIAC_TH } from "@/lib/review-taxonomy";
import { Star, ChevronLeft, ArrowRight } from "lucide-react";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function CategoryLandingPage({ params }: PageProps) {
  const resolvedParams = use(params);
  const { slug } = resolvedParams;

  const [reviews, setReviews] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const category = getCategoryBySlug(slug);
  const subCategory = getSubCategoryBySlug(slug);

  const title = subCategory
    ? `${subCategory.nameEn} · ${subCategory.name}`
    : category
      ? `${category.nameEn} · ${category.name}`
      : "Client Perspectives";

  const description = subCategory
    ? `เรื่องราวความสอดคล้องทางพลังงานและประสบการณ์ในมิติ ${subCategory.name} (${subCategory.nameEn})`
    : category
      ? `ประสบการณ์และเรื่องราวจากผู้ครอบครองผลงานในหมวด ${category.name} (${category.nameEn})`
      : "บันทึกเรื่องราวความสอดคล้องทางพลังงาน";

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      try {
        const reviewParam = subCategory ? `subcategory=${slug}` : `category=${slug}`;
        const revRes = await fetch(`/api/reviews?${reviewParam}&limit=12`);
        const revData = await revRes.json();
        if (revData.success) {
          setReviews(revData.data);
        }

        const prodRes = await fetch("/api/developer/test", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "supabase" })
        });
        const prodData = await prodRes.json();
        if (prodData.success && Array.isArray(prodData.data)) {
          const suitabilityFilter = () => {
            if (slug.includes("luck") || slug.includes("lottery") || slug.includes("thousand") || slug.includes("million") || slug.includes("finance") || slug.includes("debt")) {
              return "wealth";
            }
            if (slug.includes("career") || slug.includes("business") || slug.includes("insurance") || slug.includes("trading") || slug.includes("land")) {
              return "wealth";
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
      <TopNav />

      <main className="min-h-screen bg-gradient-to-b from-[#F4F6F8] via-[#FFFFFF] to-[#FAF8F5] pt-32 pb-28 px-6">
        <div className="max-w-6xl mx-auto">
          <Link
            href="/reviews"
            className="inline-flex items-center gap-2 font-ui-atelier text-[11px] tracking-[2px] text-[#5A626A] hover:text-[#0A0A0A] transition-colors mb-12"
          >
            <ChevronLeft className="w-3.5 h-3.5" strokeWidth={1.5} />
            Back to All Perspectives
          </Link>

          {/* Editorial Header */}
          <div className="border-b border-black/15 pb-12 mb-16">
            <div className="font-ui-atelier text-[11px] tracking-[2.5px] text-[#5A626A] mb-4">
              Curated Collection Perspectives
            </div>
            <h1 className="font-display-atelier text-display-lg text-[#0A0A0A] mb-4">
              {title}
            </h1>
            <p className="font-thai text-sm text-[#5A626A] font-light leading-relaxed max-w-2xl">
              {description}
            </p>
          </div>

          {loading ? (
            <div className="py-24 text-center space-y-4">
              <div className="w-6 h-6 border border-[#0A0A0A] border-t-transparent rounded-full animate-spin mx-auto" />
              <p className="font-ui-atelier text-[11px] tracking-[2px] text-[#5A626A]">
                Loading Perspectives
              </p>
            </div>
          ) : (
            <div className="grid lg:grid-cols-3 gap-12">
              {/* Left Column: Reviews */}
              <div className="lg:col-span-2 space-y-8">
                <h2 className="font-display-atelier text-xl text-[#0A0A0A] border-l border-[#0A0A0A] pl-4 mb-6">
                  Client Stories ({reviews.length})
                </h2>

                {reviews.length === 0 ? (
                  <div className="p-8 border border-black/15 bg-[#FAF8F5] rounded-none text-center space-y-2">
                    <p className="font-display-atelier text-lg text-[#0A0A0A]">No Stories Yet</p>
                    <p className="font-thai text-xs font-light text-[#5A626A]">
                      กำลังรวบรวมเรื่องราวและประสบการณ์ในหมวดหมู่นี้เพิ่มเติมค่ะ
                    </p>
                  </div>
                ) : (
                  <div className="grid md:grid-cols-2 gap-6">
                    {reviews.map((r) => (
                      <article
                        key={r.id}
                        className="bg-[#F4F6F8] border border-black/10 hover:border-[#0A0A0A] transition-colors rounded-none shadow-none p-6 flex flex-col justify-between"
                      >
                        <div className="space-y-4">
                          <div className="flex justify-between items-center">
                            <div className="flex text-[#0A0A0A] gap-0.5">
                              {Array.from({ length: r.rating }).map((_, i) => (
                                <Star key={i} className="w-3 h-3 fill-current" />
                              ))}
                            </div>
                            <span className="font-ui text-[10px] text-[#5A626A]">{r.created_at.split("T")[0]}</span>
                          </div>

                          <div>
                            <h3 className="font-display text-lg font-light text-[#0A0A0A] leading-snug mb-2">
                              <Link href={`/reviews/${r.slug || r.id}`} className="hover:opacity-70 transition-opacity">
                                {r.title}
                              </Link>
                            </h3>
                            <p className="font-thai text-xs font-light text-[#5A626A] leading-relaxed line-clamp-4">
                              {r.content}
                            </p>
                          </div>
                        </div>

                        <div className="border-t border-black/10 pt-3 mt-5 flex items-center justify-between">
                          <span className="font-ui text-[11px] text-[#0A0A0A]">{r.client_name}</span>
                          {r.client_zodiac && (
                            <span className="font-thai text-[10px] font-light text-[#5A626A]">
                              ราศี{ZODIAC_TH[r.client_zodiac] || r.client_zodiac}
                            </span>
                          )}
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>

              {/* Right Column: Curated Recommendations */}
              <div className="space-y-8">
                <div className="bg-[#FAF8F5] border border-black/15 rounded-none shadow-none p-6 md:p-8 space-y-6 sticky top-24">
                  <div className="space-y-2 border-b border-black/10 pb-5">
                    <span className="font-ui-atelier text-[10px] tracking-[2px] text-[#5A626A] block">
                      Curated Pieces
                    </span>
                    <h3 className="font-display-atelier text-xl text-[#0A0A0A]">
                      Aligned Creations
                    </h3>
                    <p className="font-thai text-xs font-light text-[#5A626A] leading-relaxed">
                      ผลงานออกแบบพลังงานเฉพาะบุคคลที่สอดคล้องกับมิตินี้
                    </p>
                  </div>

                  <div className="space-y-4">
                    {products.map((p) => (
                      <div
                        key={p.id}
                        className="border border-black/10 bg-white rounded-none p-4 flex gap-4 hover:border-[#0A0A0A] transition-colors"
                      >
                        <div className="w-16 h-16 rounded-none bg-[#F4F6F8] flex-shrink-0 overflow-hidden border border-black/10">
                          {p.images && p.images[0] ? (
                            <img src={p.images[0].url} alt={p.name} className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center font-ui-atelier text-[9px] text-[#5A626A]">
                              MJ
                            </div>
                          )}
                        </div>

                        <div className="flex flex-col justify-between flex-grow min-w-0">
                          <div>
                            <h4 className="font-thai text-xs font-normal text-[#0A0A0A] line-clamp-1">{p.name_th}</h4>
                            <p className="font-ui text-[10px] font-light text-[#5A626A] mt-0.5 line-clamp-1">{p.name}</p>
                          </div>
                          <div className="flex justify-between items-end mt-2">
                            <span className="font-ui text-xs text-[#0A0A0A]">฿{Number(p.price).toLocaleString()}</span>
                            <Link
                              href="/#booking"
                              onClick={() => trackCta(null, "product", p.id)}
                              className="font-ui-atelier text-[9.5px] tracking-[1.5px] text-[#0A0A0A] hover:opacity-65 flex items-center gap-1"
                            >
                              Inquire
                              <ArrowRight className="w-3 h-3" strokeWidth={1.5} />
                            </Link>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-black/10 pt-6 space-y-3">
                    <Link
                      href="/#astro-match"
                      onClick={() => trackCta(null, "ritual", slug)}
                      className="w-full py-3.5 rounded-[99px] bg-transparent border border-[#0A0A0A] text-[#0A0A0A] font-ui-atelier text-[10px] tracking-[2px] text-center block hover:bg-[#0A0A0A] hover:text-white transition-colors duration-300"
                    >
                      Book Private Atelier Consultation
                    </Link>
                    <p className="font-thai text-[11px] font-light text-[#5A626A] text-center leading-relaxed">
                      นัดหมายปรึกษาและออกแบบพลังงานเฉพาะบุคคลร่วมกับทีม Personal Energy Designers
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
