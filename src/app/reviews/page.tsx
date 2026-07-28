"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import NavBar from "@/components/layout/NavBar";
import FooterSection from "@/components/layout/FooterSection";
import { REVIEW_CATEGORIES, REVIEW_SUBCATEGORIES } from "@/lib/review-taxonomy";
import { Search, Star, Sparkles, Filter, ChevronRight, Gem, ExternalLink } from "lucide-react";

// Map of zodiac signs in Thai
const ZODIAC_TH: Record<string, string> = {
  aries: "เมษ", taurus: "พฤษภ", gemini: "เมถุน", cancer: "กรกฎ",
  leo: "สิงห์", virgo: "กันย์", libra: "ตุลย์", scorpio: "พิจิก",
  sagittarius: "ธนู", capricorn: "มกร", aquarius: "กุมภ์", pisces: "มีน"
};

// Map of elements in Thai
const ELEMENT_TH: Record<string, string> = {
  fire: "ไฟ", earth: "ดิน", air: "ลม", water: "น้ำ"
};

export default function ReviewsPage() {
  const [reviews, setReviews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalCount, setTotalCount] = useState(0);
  
  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedSubCategory, setSelectedSubCategory] = useState("");
  const [selectedRating, setSelectedRating] = useState("");
  const [products, setProducts] = useState<any[]>([]);
  const [selectedProduct, setSelectedProduct] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [expandedScreenshots, setExpandedScreenshots] = useState<Record<string, boolean>>({});

  // Fetch products for filtering options
  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch("/api/developer/test", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "supabase" })
        });
        const data = await res.json();
        if (data.success && Array.isArray(data.data)) {
          setProducts(data.data);
        }
      } catch (err) {
        console.error("Error fetching products:", err);
      }
    }
    fetchProducts();
  }, []);

  // Fetch reviews based on search/filters
  const fetchReviews = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (selectedCategory) params.append("category", selectedCategory);
      if (selectedSubCategory) params.append("subcategory", selectedSubCategory);
      if (selectedRating) params.append("rating", selectedRating);
      if (selectedProduct) params.append("productId", selectedProduct);
      if (searchQuery) params.append("q", searchQuery);
      params.append("page", page.toString());
      params.append("limit", "6");

      const res = await fetch(`/api/reviews?${params.toString()}`);
      const data = await res.json();

      if (data.success) {
        setReviews(data.data);
        setTotalCount(data.pagination.total);
        setTotalPages(data.pagination.pages);
      }
    } catch (err) {
      console.error("Error fetching reviews:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, [selectedCategory, selectedSubCategory, selectedRating, selectedProduct, page]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    fetchReviews();
  };

  // Log click event for tracking CTR
  const handleCtaClick = async (reviewId: string, targetType: string, targetId: string) => {
    try {
      await fetch("/api/reviews/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          reviewId,
          targetType,
          targetId,
          revenue: 38900 // Mock revenue value (e.g. Hero Product Price) for simulated conversion metrics
        })
      });
    } catch (err) {
      console.error("Error tracking CTA click:", err);
    }
  };

  // Get active subcategories based on selected category
  const activeSubcategories = selectedCategory
    ? REVIEW_SUBCATEGORIES.filter(s => s.categorySlug === selectedCategory)
    : REVIEW_SUBCATEGORIES;

  return (
    <>
      <NavBar />

      {/* Schema.org Rich Snippet JSON-LD */}
      {reviews.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Product",
              "name": "MigiJames Alchemical Jewelry",
              "image": "https://migijames.com/images/logo.png",
              "description": "Sacred alchemical jewelry custom designed based on your star charts.",
              "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": "4.9",
                "reviewCount": totalCount > 0 ? totalCount.toString() : "120",
                "bestRating": "5",
                "worstRating": "1"
              },
              "review": reviews.slice(0, 3).map(r => ({
                "@type": "Review",
                "author": {
                  "@type": "Person",
                  "name": r.client_name
                },
                "datePublished": r.created_at.split("T")[0],
                "reviewBody": r.content,
                "name": r.title,
                "reviewRating": {
                  "@type": "Rating",
                  "bestRating": "5",
                  "ratingValue": r.rating.toString(),
                  "worstRating": "1"
                }
              }))
            })
          }}
        />
      )}

      <main className="min-h-screen bg-[#FDFBF7] pt-28 pb-24 px-6 relative overflow-hidden">
        {/* Decorative background gradients */}
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-champagne-100/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-champagne-200/10 rounded-full blur-[150px] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          
          {/* Header Section */}
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <div className="text-[10px] tracking-[0.4em] font-bold text-champagne-600 uppercase mb-4 flex items-center justify-center gap-3">
              <span className="w-8 h-px bg-champagne-300" />
              Sacred Resonance
              <span className="w-8 h-px bg-champagne-300" />
            </div>
            <h1 className="font-prompt text-4xl md:text-5xl font-light text-ink-800 leading-tight mb-6">
              บันทึกกระแส <em className="font-serif-italic text-champagne-600 not-italic">พลังงาน & ความก้าวหน้า</em>
            </h1>
            <p className="font-sans text-xs md:text-sm text-ink-600 leading-relaxed max-w-xl mx-auto">
              เรื่องราวความสอดคล้องทางพลังงานและคำชื่นชมจากใจของครอบครัว MigiJames ที่ได้รับการคัดสรรพลังดาวและออกแบบอัญมณีคู่บารมีเฉพาะบุคคล
            </p>
          </div>

          {/* Search & Filter Panel */}
          <div className="bg-white border border-champagne-200/60 rounded-2xl p-6 md:p-8 shadow-warm-xs mb-12">
            <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
              {/* Search Keyword */}
              <div className="md:col-span-2 space-y-1.5">
                <label className="block text-[10px] tracking-wider uppercase font-bold text-ink-500">ค้นหาเรื่องราว</label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="พิมพ์คำค้นหา (เช่น โชคลาภ, ได้เงินแสน, สวย)..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-full border border-champagne-200 bg-cream-50/20 focus:border-champagne-400 focus:outline-none font-sans text-xs h-10 transition-colors"
                  />
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <Search className="w-3.5 h-3.5 text-champagne-500" />
                  </div>
                </div>
              </div>

              {/* Main Category */}
              <div className="space-y-1.5">
                <label className="block text-[10px] tracking-wider uppercase font-bold text-ink-500">หมวดหมู่หลัก</label>
                <select
                  value={selectedCategory}
                  onChange={(e) => {
                    setSelectedCategory(e.target.value);
                    setSelectedSubCategory(""); // reset subcategory
                    setPage(1);
                  }}
                  className="w-full px-3 py-2 rounded-lg border border-champagne-200 bg-white focus:border-champagne-400 focus:outline-none font-sans text-xs h-10 transition-colors"
                >
                  <option value="">ทั้งหมด (All Categories)</option>
                  {REVIEW_CATEGORIES.map(c => (
                    <option key={c.slug} value={c.slug}>{c.nameEn} · {c.name}</option>
                  ))}
                </select>
              </div>

              {/* Action Submit */}
              <div>
                <button
                  type="submit"
                  className="w-full bg-ink-800 text-cream-50 py-3 rounded-full text-xs font-semibold uppercase tracking-wider h-10 hover:bg-champagne-600 transition-colors shadow-warm-sm flex items-center justify-center gap-1.5"
                >
                  <Filter className="w-3.5 h-3.5" />
                  ค้นหา & คัดกรอง
                </button>
              </div>
            </form>

            {/* Expanded Filters */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4 pt-4 border-t border-champagne-100">
              {/* Sub Category */}
              <div className="space-y-1.5">
                <label className="block text-[10px] tracking-wider uppercase font-bold text-ink-400">หมวดหมู่ย่อย</label>
                <select
                  value={selectedSubCategory}
                  onChange={(e) => {
                    setSelectedSubCategory(e.target.value);
                    setPage(1);
                  }}
                  className="w-full px-3 py-2 rounded-lg border border-champagne-200 bg-white focus:border-champagne-400 focus:outline-none font-sans text-xs h-10 transition-colors"
                >
                  <option value="">ทั้งหมด (All Subcategories)</option>
                  {activeSubcategories.map(s => (
                    <option key={s.slug} value={s.slug}>{s.nameEn} · {s.name}</option>
                  ))}
                </select>
              </div>

              {/* Rating */}
              <div className="space-y-1.5">
                <label className="block text-[10px] tracking-wider uppercase font-bold text-ink-400">คะแนนรีวิว</label>
                <select
                  value={selectedRating}
                  onChange={(e) => {
                    setSelectedRating(e.target.value);
                    setPage(1);
                  }}
                  className="w-full px-3 py-2 rounded-lg border border-champagne-200 bg-white focus:border-champagne-400 focus:outline-none font-sans text-xs h-10 transition-colors"
                >
                  <option value="">ทั้งหมด (All Ratings)</option>
                  <option value="5">★★★★★ (5 Stars)</option>
                  <option value="4">★★★★☆ (4 Stars)</option>
                  <option value="3">★★★☆☆ (3 Stars)</option>
                </select>
              </div>

              {/* Linked Product */}
              <div className="space-y-1.5">
                <label className="block text-[10px] tracking-wider uppercase font-bold text-ink-400">สินค้าที่อ้างอิง</label>
                <select
                  value={selectedProduct}
                  onChange={(e) => {
                    setSelectedProduct(e.target.value);
                    setPage(1);
                  }}
                  className="w-full px-3 py-2 rounded-lg border border-champagne-200 bg-white focus:border-champagne-400 focus:outline-none font-sans text-xs h-10 transition-colors"
                >
                  <option value="">ทั้งหมด (All Products)</option>
                  {products.map(p => (
                    <option key={p.id} value={p.id}>{p.name_th}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Active Category Meta Headers */}
          {selectedCategory && (
            <div className="mb-6 flex flex-wrap gap-2 animate-fade-in">
              <span className="bg-champagne-100 border border-champagne-200 px-3 py-1 rounded-full text-xs text-champagne-800 font-semibold flex items-center gap-1.5">
                ✦ {REVIEW_CATEGORIES.find(c => c.slug === selectedCategory)?.nameEn}
                <button onClick={() => setSelectedCategory("")} className="hover:text-red-500 font-bold ml-1">×</button>
              </span>
              {selectedSubCategory && (
                <span className="bg-ink-800 text-cream-50 px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5">
                  ✦ {REVIEW_SUBCATEGORIES.find(s => s.slug === selectedSubCategory)?.name}
                  <button onClick={() => setSelectedSubCategory("")} className="hover:text-champagne-300 font-bold ml-1">×</button>
                </span>
              )}
            </div>
          )}

          {/* Loading Vibe */}
          {loading ? (
            <div className="py-24 text-center space-y-4">
              <Sparkles className="w-8 h-8 animate-spin text-champagne-500 mx-auto" />
              <p className="font-serif text-sm italic text-ink-500">กำลังดึงคลื่นพลังงานประทับใจ...</p>
            </div>
          ) : reviews.length === 0 ? (
            <div className="py-24 text-center border border-dashed border-champagne-300 bg-white rounded-2xl p-8 max-w-xl mx-auto space-y-4">
              <p className="font-serif text-base font-bold text-ink-800">ไม่พบเรื่องราวความประทับใจที่ตรงกับเงื่อนไข</p>
              <p className="font-sans text-xs text-ink-500">ท่านสามารถลองปรับเป้าหมาย ค้นหาด้วยคำอื่น หรือเลือกหมวดหมู่อื่นเพื่อเชื่อมโยงความถี่พลังงานเพิ่มเติมได้ค่ะ</p>
            </div>
          ) : (
            <>
              {/* Reviews Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                {reviews.map((r) => {
                  const subCat = REVIEW_SUBCATEGORIES.find(s => s.slug === r.sub_category);
                  const category = REVIEW_CATEGORIES.find(c => c.slug === r.primary_category);
                  const linkedProduct = r.products && r.products.length > 0 ? r.products[0] : null;

                  return (
                    <article
                      key={r.id}
                      className="bg-white border border-[#EBE7DF] rounded-3xl p-8 shadow-warm-xs hover:shadow-champagne-sm transition-all duration-300 flex flex-col justify-between relative overflow-hidden group"
                    >
                      {/* Quiet Luxury subtle background gradient hover */}
                      <div className="absolute top-0 right-0 w-36 h-36 bg-[#FAF7F0] rounded-full blur-[30px] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                      <div className="space-y-5 relative z-10">
                        {/* Rating Stars & Category Badge */}
                        <div className="flex justify-between items-center">
                          <div className="flex text-amber-500 gap-0.5">
                            {Array.from({ length: r.rating }).map((_, i) => (
                              <Star key={i} className="w-3.5 h-3.5 fill-current" />
                            ))}
                          </div>
                          <div className="flex gap-2 items-center">
                            {category && (
                              <span 
                                className="text-[8px] uppercase tracking-[0.15em] font-bold px-2 py-0.5 rounded-sm"
                                style={{ backgroundColor: category.color, color: "#6E6350" }}
                              >
                                {category.nameEn}
                              </span>
                            )}
                            {r.is_verified !== false && (
                              <span className="flex items-center gap-1 text-[#8C7A5C] text-[8px] tracking-wider uppercase font-semibold">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                Verified
                              </span>
                            )}
                          </div>
                        </div>

                        {/* AI Generated Headline / Title */}
                        <div>
                          <h3 className="font-serif text-lg font-light text-[#2C2416] leading-snug group-hover:text-champagne-750 transition-colors">
                            <Link href={`/reviews/${r.slug || r.id}`} className="hover:underline">
                              “{r.ai_headline || r.title}”
                            </Link>
                          </h3>
                        </div>

                        {/* AI Generated Summary (max 70 words) */}
                        {r.ai_summary && (
                          <p className="text-[11.5px] text-[#5C5240] leading-relaxed italic border-l border-[#D4AF37] pl-3">
                            {r.ai_summary}
                          </p>
                        )}

                        {/* Key Results highlights */}
                        {r.key_results && r.key_results.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {r.key_results.map((res: string, idx: number) => (
                              <span key={idx} className="bg-[#FAF8F5] border border-[#EBE7DF] text-[#6E6350] text-[9.5px] font-medium px-2 py-0.5 rounded-sm">
                                {res}
                              </span>
                            ))}
                          </div>
                        )}

                        {/* Original Customer Voice */}
                        <div className="pt-3 border-t border-champagne-100">
                          <p className="font-sans text-xs text-[#6E6350] leading-relaxed line-clamp-3 font-light">
                            {r.content}
                          </p>
                        </div>

                        {/* Evidence Collapsible (original Messenger screenshot) */}
                        {r.original_screenshot_url && (
                          <div className="border border-[#EBE7DF] rounded-xl overflow-hidden bg-[#FAF8F5]/50 mt-3">
                            <button
                              type="button"
                              onClick={() => setExpandedScreenshots(prev => ({ ...prev, [r.id]: !prev[r.id] }))}
                              className="w-full flex justify-between items-center px-4 py-2 bg-[#EBE7DF]/30 text-[#6E6350] hover:bg-[#EBE7DF]/40 transition-colors text-[9.5px] font-bold tracking-wider"
                            >
                              <span>ดูบทสนทนาต้นฉบับ (Evidence)</span>
                              <span>{expandedScreenshots[r.id] ? "▲ ซ่อน" : "▼ แสดงแชทหลักฐาน"}</span>
                            </button>
                            {expandedScreenshots[r.id] && (
                              <div className="p-3 border-t border-[#EBE7DF]/60 bg-[#FAF8F5] flex justify-center">
                                <img
                                  src={r.original_screenshot_url}
                                  alt="Original chat conversation evidence"
                                  className="max-h-[250px] object-contain rounded shadow-xs"
                                />
                              </div>
                            )}
                          </div>
                        )}

                        {/* Additional Gallery images */}
                        {r.media && r.media.length > 0 && (
                          <div className="grid grid-cols-4 gap-1.5 pt-1">
                            {r.media.slice(0, 4).map((med: any) => (
                              <div key={med.id} className="relative aspect-square rounded overflow-hidden bg-cream-50 border border-champagne-200/40">
                                <img src={med.url} alt="Review attachment photo" className="w-full h-full object-cover" />
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Related Product Connection */}
                        {linkedProduct && (
                          <div className="bg-[#FAF8F5] border border-[#EBE7DF] rounded-xl p-3 flex gap-3 mt-4">
                            <div className="w-10 h-10 rounded bg-white border border-[#EBE7DF]/60 flex items-center justify-center flex-shrink-0 overflow-hidden text-[9px] text-[#A8987E]">
                              ✦
                            </div>
                            <div className="flex-1 min-w-0 flex flex-col justify-between">
                              <div className="truncate text-[10.5px] font-bold text-[#2C2416]">{linkedProduct.name_th}</div>
                              <div className="flex justify-between items-center mt-1">
                                <span className="text-[10px] font-serif text-[#8C7A5C]">฿{Number(linkedProduct.price).toLocaleString()}</span>
                                <Link 
                                  href={`/products/${linkedProduct.slug || "naga-diamond-ring"}`}
                                  className="text-[8.5px] font-bold uppercase tracking-wider text-[#A8987E] hover:underline"
                                >
                                  View Product
                                </Link>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Footer: User ID & Campaign CTA */}
                      <div className="border-t border-[#EBE7DF] pt-4 mt-6 space-y-4">
                        <div className="flex justify-between items-center text-xs">
                          <div>
                            <div className="font-bold text-[#2C2416]">{r.client_name}</div>
                            {r.client_zodiac && (
                              <div className="text-[9.5px] text-[#A8987E] mt-0.5">
                                ราศี{ZODIAC_TH[r.client_zodiac] || r.client_zodiac} · ธาตุ{ELEMENT_TH[r.client_element] || r.client_element}
                              </div>
                            )}
                          </div>
                          
                          {/* More Details link */}
                          <Link 
                            href={`/reviews/${r.slug || r.id}`}
                            className="text-[9.5px] font-bold text-champagne-700 hover:text-champagne-850 flex items-center gap-0.5 group/link"
                          >
                            อ่านรีวิวเต็ม
                            <ChevronRight className="w-3 h-3 transition-transform group-hover/link:translate-x-0.5" />
                          </Link>
                        </div>

                        {/* CTA button links */}
                        {subCat && (
                          <Link
                            href={r.recommended_sale_page || subCat.salePage}
                            onClick={() => handleCtaClick(r.id, "sale_page", r.recommended_sale_page || subCat.salePage)}
                            className="w-full py-2.5 bg-[#2C2416] text-[#FAF8F5] rounded-xl text-[9.5px] font-bold uppercase tracking-widest text-center block hover:bg-champagne-950 transition-colors shadow-warm-xs flex items-center justify-center gap-1.5"
                          >
                            <Gem className="w-3 h-3 text-[#D4AF37]" />
                            เชื่อมโยงรับพลังงานชิ้นนี้ ✦
                          </Link>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Pagination Controls */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-8">
                  <button
                    disabled={page === 1}
                    onClick={() => setPage(page - 1)}
                    className="px-4 py-2 border border-champagne-200 rounded-full font-sans text-xs text-ink-650 hover:bg-cream-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    ก่อนหน้า
                  </button>
                  <span className="font-sans text-xs text-ink-500 px-3">
                    หน้า {page} จาก {totalPages}
                  </span>
                  <button
                    disabled={page === totalPages}
                    onClick={() => setPage(page + 1)}
                    className="px-4 py-2 border border-champagne-200 rounded-full font-sans text-xs text-ink-650 hover:bg-cream-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    ถัดไป
                  </button>
                </div>
              )}
            </>
          )}

        </div>
      </main>

      <FooterSection />
    </>
  );
}
