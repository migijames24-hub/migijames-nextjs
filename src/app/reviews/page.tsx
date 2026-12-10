"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import TopNav from "@/components/layout/TopNav";
import FooterSection from "@/components/layout/FooterSection";
import { REVIEW_CATEGORIES, REVIEW_SUBCATEGORIES } from "@/lib/review-taxonomy";
import { Search, Star, Filter, ChevronRight } from "lucide-react";

const ZODIAC_TH: Record<string, string> = {
  aries: "เมษ", taurus: "พฤษภ", gemini: "เมถุน", cancer: "กรกฎ",
  leo: "สิงห์", virgo: "กันย์", libra: "ตุลย์", scorpio: "พิจิก",
  sagittarius: "ธนู", capricorn: "มกร", aquarius: "กุมภ์", pisces: "มีน"
};

const ELEMENT_TH: Record<string, string> = {
  fire: "ไฟ", earth: "ดิน", air: "ลม", water: "น้ำ"
};

export default function ReviewsPage() {
  const [reviews, setReviews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalCount, setTotalCount] = useState(0);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedSubCategory, setSelectedSubCategory] = useState("");
  const [selectedRating, setSelectedRating] = useState("");
  const [products, setProducts] = useState<any[]>([]);
  const [selectedProduct, setSelectedProduct] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [expandedScreenshots, setExpandedScreenshots] = useState<Record<string, boolean>>({});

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

  const handleCtaClick = async (reviewId: string, targetType: string, targetId: string) => {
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
      console.error("Error tracking CTA click:", err);
    }
  };

  const activeSubcategories = selectedCategory
    ? REVIEW_SUBCATEGORIES.filter(s => s.categorySlug === selectedCategory)
    : REVIEW_SUBCATEGORIES;

  return (
    <>
      <TopNav />

      {reviews.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Product",
              "name": "MIGI & JAMES Personal Energy Jewelry",
              "image": "https://migijames.com/images/logo.png",
              "description": "Bespoke personal energy jewelry designed in alignment with your blueprint.",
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

      <main className="min-h-screen bg-gradient-to-b from-[#F4F6F8] via-[#FFFFFF] to-[#FAF8F5] pt-32 pb-28 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Editorial Header */}
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <div className="font-ui-atelier text-[11px] tracking-[2.5px] text-[#5A626A] flex items-center justify-center gap-4 mb-5">
              <span className="w-8 h-px bg-black/15" />
              CLIENT PERSPECTIVES
              <span className="w-8 h-px bg-black/15" />
            </div>
            <h1 className="font-display-atelier text-display-lg text-[#0A0A0A] mb-5">
              REFLECTIONS OF ALIGNMENT
            </h1>
            <p className="font-thai text-sm md:text-[15px] font-light text-[#5A626A] leading-relaxed max-w-xl mx-auto">
              บันทึกเรื่องราวความสอดคล้องทางพลังงานและประสบการณ์จริงจากผู้ครอบครองผลงาน MIGI &amp; JAMES
            </p>
          </div>

          {/* Search & Filter Panel (0px architectural frame) */}
          <div className="bg-[#FAF8F5] border border-black/10 rounded-none shadow-none p-6 md:p-8 mb-12">
            <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
              <div className="md:col-span-2 space-y-2">
                <label className="block font-ui-atelier text-[10px] tracking-[2px] text-[#5A626A]">
                  Search Stories
                </label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="ค้นหาเรื่องราว (เช่น ความนิ่ง, ภาวะผู้นำ, ความชัดเจน)..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-none border border-black/15 bg-white text-[#0A0A0A] placeholder:text-[#5A626A]/60 focus:border-[#0A0A0A] focus:outline-none font-ui text-xs h-11 transition-colors"
                  />
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <Search className="w-3.5 h-3.5 text-[#5A626A]" strokeWidth={1.5} />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="block font-ui-atelier text-[10px] tracking-[2px] text-[#5A626A]">
                  Category
                </label>
                <select
                  value={selectedCategory}
                  onChange={(e) => {
                    setSelectedCategory(e.target.value);
                    setSelectedSubCategory("");
                    setPage(1);
                  }}
                  className="w-full px-3.5 py-2 rounded-none border border-black/15 bg-white text-[#0A0A0A] focus:border-[#0A0A0A] focus:outline-none font-ui text-xs h-11 transition-colors"
                >
                  <option value="">All Categories</option>
                  {REVIEW_CATEGORIES.map(c => (
                    <option key={c.slug} value={c.slug}>{c.nameEn} · {c.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <button
                  type="submit"
                  className="w-full h-11 rounded-[99px] bg-transparent border border-[#0A0A0A] text-[#0A0A0A] font-ui-atelier text-[11px] tracking-[2px] hover:bg-[#0A0A0A] hover:text-white transition-colors duration-300 flex items-center justify-center gap-2"
                >
                  <Filter className="w-3.5 h-3.5" strokeWidth={1.5} />
                  Filter Stories
                </button>
              </div>
            </form>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-5 pt-5 border-t border-black/10">
              <div className="space-y-2">
                <label className="block font-ui-atelier text-[10px] tracking-[2px] text-[#5A626A]">
                  Subcategory
                </label>
                <select
                  value={selectedSubCategory}
                  onChange={(e) => {
                    setSelectedSubCategory(e.target.value);
                    setPage(1);
                  }}
                  className="w-full px-3.5 py-2 rounded-none border border-black/15 bg-white text-[#0A0A0A] focus:border-[#0A0A0A] focus:outline-none font-ui text-xs h-11 transition-colors"
                >
                  <option value="">All Subcategories</option>
                  {activeSubcategories.map(s => (
                    <option key={s.slug} value={s.slug}>{s.nameEn} · {s.name}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="block font-ui-atelier text-[10px] tracking-[2px] text-[#5A626A]">
                  Rating
                </label>
                <select
                  value={selectedRating}
                  onChange={(e) => {
                    setSelectedRating(e.target.value);
                    setPage(1);
                  }}
                  className="w-full px-3.5 py-2 rounded-none border border-black/15 bg-white text-[#0A0A0A] focus:border-[#0A0A0A] focus:outline-none font-ui text-xs h-11 transition-colors"
                >
                  <option value="">All Ratings</option>
                  <option value="5">5 / 5</option>
                  <option value="4">4 / 5</option>
                  <option value="3">3 / 5</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="block font-ui-atelier text-[10px] tracking-[2px] text-[#5A626A]">
                  Collection Piece
                </label>
                <select
                  value={selectedProduct}
                  onChange={(e) => {
                    setSelectedProduct(e.target.value);
                    setPage(1);
                  }}
                  className="w-full px-3.5 py-2 rounded-none border border-black/15 bg-white text-[#0A0A0A] focus:border-[#0A0A0A] focus:outline-none font-ui text-xs h-11 transition-colors"
                >
                  <option value="">All Pieces</option>
                  {products.map(p => (
                    <option key={p.id} value={p.id}>{p.name_th}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Active Category Badges (0px) */}
          {selectedCategory && (
            <div className="mb-8 flex flex-wrap gap-2">
              <span className="bg-[#F4F6F8] border border-black/15 px-3.5 py-1.5 rounded-none font-ui-atelier text-[10px] tracking-[2px] text-[#0A0A0A] flex items-center gap-2">
                {REVIEW_CATEGORIES.find(c => c.slug === selectedCategory)?.nameEn}
                <button
                  type="button"
                  onClick={() => setSelectedCategory("")}
                  aria-label="Clear category filter"
                  className="text-[#5A626A] hover:text-[#0A0A0A] ml-1"
                >
                  ×
                </button>
              </span>
              {selectedSubCategory && (
                <span className="bg-[#0A0A0A] text-white px-3.5 py-1.5 rounded-none font-ui-atelier text-[10px] tracking-[2px] flex items-center gap-2">
                  {REVIEW_SUBCATEGORIES.find(s => s.slug === selectedSubCategory)?.name}
                  <button
                    type="button"
                    onClick={() => setSelectedSubCategory("")}
                    aria-label="Clear subcategory filter"
                    className="text-white/70 hover:text-white ml-1"
                  >
                    ×
                  </button>
                </span>
              )}
            </div>
          )}

          {/* Loading / Empty / Grid */}
          {loading ? (
            <div className="py-24 text-center space-y-4">
              <div className="w-6 h-6 border border-[#0A0A0A] border-t-transparent rounded-full animate-spin mx-auto" />
              <p className="font-ui-atelier text-[11px] tracking-[2px] text-[#5A626A]">
                Loading Client Perspectives
              </p>
            </div>
          ) : reviews.length === 0 ? (
            <div className="py-24 text-center border border-black/15 bg-[#FAF8F5] rounded-none p-10 max-w-xl mx-auto space-y-4">
              <p className="font-display-atelier text-xl text-[#0A0A0A]">
                No Matching Stories
              </p>
              <p className="font-thai text-xs font-light text-[#5A626A] leading-relaxed">
                ไม่พบเรื่องราวที่ตรงกับเงื่อนไขการค้นหา ลองปรับหมวดหมู่หรือคำค้นหาเพิ่มเติมได้ค่ะ
              </p>
            </div>
          ) : (
            <>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-14">
                {reviews.map((r) => {
                  const subCat = REVIEW_SUBCATEGORIES.find(s => s.slug === r.sub_category);
                  const category = REVIEW_CATEGORIES.find(c => c.slug === r.primary_category);
                  const linkedProduct = r.products && r.products.length > 0 ? r.products[0] : null;

                  return (
                    <article
                      key={r.id}
                      className="bg-[#F4F6F8] border border-black/10 hover:border-[#0A0A0A] rounded-none shadow-none p-8 transition-colors duration-300 flex flex-col justify-between"
                    >
                      <div className="space-y-5">
                        {/* Rating & Category */}
                        <div className="flex justify-between items-center pb-4 border-b border-black/10">
                          <div className="flex text-[#0A0A0A] gap-1">
                            {Array.from({ length: r.rating }).map((_, i) => (
                              <Star key={i} className="w-3 h-3 fill-current" />
                            ))}
                          </div>
                          <div className="flex gap-2 items-center">
                            {category && (
                              <span className="font-ui-atelier text-[9px] tracking-[1.5px] px-2.5 py-1 rounded-none border border-black/15 bg-white text-[#0A0A0A]">
                                {category.nameEn}
                              </span>
                            )}
                            {r.is_verified !== false && (
                              <span className="font-ui-atelier text-[9px] tracking-[1.5px] text-[#5A626A]">
                                Verified
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Headline */}
                        <h3 className="font-display text-xl font-light text-[#0A0A0A] leading-snug tracking-wide">
                          <Link href={`/reviews/${r.slug || r.id}`} className="hover:opacity-70 transition-opacity">
                            “{r.ai_headline || r.title}”
                          </Link>
                        </h3>

                        {/* AI Summary */}
                        {r.ai_summary && (
                          <p className="font-thai text-xs font-light text-[#5A626A] leading-relaxed border-l border-black/25 pl-3.5">
                            {r.ai_summary}
                          </p>
                        )}

                        {/* Key Results */}
                        {r.key_results && r.key_results.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {r.key_results.map((res: string, idx: number) => (
                              <span
                                key={idx}
                                className="bg-white border border-black/10 text-[#0A0A0A] text-[10px] font-light px-2.5 py-1 rounded-none"
                              >
                                {res}
                              </span>
                            ))}
                          </div>
                        )}

                        {/* Customer Voice */}
                        <div className="pt-3 border-t border-black/10">
                          <p className="font-thai text-xs text-[#5A626A] leading-relaxed line-clamp-3 font-light">
                            {r.content}
                          </p>
                        </div>

                        {/* Evidence Collapsible */}
                        {r.original_screenshot_url && (
                          <div className="border border-black/15 rounded-none overflow-hidden bg-white mt-3">
                            <button
                              type="button"
                              onClick={() => setExpandedScreenshots(prev => ({ ...prev, [r.id]: !prev[r.id] }))}
                              className="w-full flex justify-between items-center px-4 py-2.5 bg-[#FAF8F5] text-[#0A0A0A] hover:bg-white transition-colors font-ui-atelier text-[9.5px] tracking-[1.5px]"
                            >
                              <span>Original Evidence</span>
                              <span>{expandedScreenshots[r.id] ? "Hide" : "View"}</span>
                            </button>
                            {expandedScreenshots[r.id] && (
                              <div className="p-3 border-t border-black/10 bg-white flex justify-center">
                                <img
                                  src={r.original_screenshot_url}
                                  alt="Original conversation evidence"
                                  className="max-h-[250px] object-contain rounded-none"
                                />
                              </div>
                            )}
                          </div>
                        )}

                        {/* Gallery Thumbnails */}
                        {r.media && r.media.length > 0 && (
                          <div className="grid grid-cols-4 gap-2 pt-1">
                            {r.media.slice(0, 4).map((med: any) => (
                              <div key={med.id} className="relative aspect-square rounded-none overflow-hidden bg-white border border-black/10">
                                <img src={med.url} alt="Review attachment" className="w-full h-full object-cover" />
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Linked Product */}
                        {linkedProduct && (
                          <div className="bg-[#FAF8F5] border border-black/10 rounded-none p-3.5 flex items-center justify-between gap-3 mt-4">
                            <div className="min-w-0">
                              <div className="truncate font-thai text-xs font-normal text-[#0A0A0A]">{linkedProduct.name_th}</div>
                              <span className="font-ui text-[11px] font-light text-[#5A626A]">฿{Number(linkedProduct.price).toLocaleString()}</span>
                            </div>
                            <Link
                              href={`/products/${linkedProduct.slug || "naga-diamond-ring"}`}
                              className="font-ui-atelier text-[9.5px] tracking-[1.5px] text-[#0A0A0A] hover:opacity-65 flex-shrink-0"
                            >
                              View Piece
                            </Link>
                          </div>
                        )}
                      </div>

                      {/* Card Footer */}
                      <div className="border-t border-black/10 pt-5 mt-6 space-y-4">
                        <div className="flex justify-between items-center text-xs">
                          <div>
                            <div className="font-ui text-xs font-normal text-[#0A0A0A]">{r.client_name}</div>
                            {r.client_zodiac && (
                              <div className="font-thai text-[10px] font-light text-[#5A626A] mt-0.5">
                                ราศี{ZODIAC_TH[r.client_zodiac] || r.client_zodiac} · ธาตุ{ELEMENT_TH[r.client_element] || r.client_element}
                              </div>
                            )}
                          </div>

                          <Link
                            href={`/reviews/${r.slug || r.id}`}
                            className="font-ui-atelier text-[10px] tracking-[1.5px] text-[#0A0A0A] hover:opacity-65 flex items-center gap-1"
                          >
                            Read Story
                            <ChevronRight className="w-3 h-3" strokeWidth={1.5} />
                          </Link>
                        </div>

                        {subCat && (
                          <Link
                            href={r.recommended_sale_page || subCat.salePage}
                            onClick={() => handleCtaClick(r.id, "sale_page", r.recommended_sale_page || subCat.salePage)}
                            className="w-full py-3 rounded-[99px] bg-transparent border border-[#0A0A0A] text-[#0A0A0A] font-ui-atelier text-[10px] tracking-[2px] text-center block hover:bg-[#0A0A0A] hover:text-white transition-colors duration-300"
                          >
                            Explore Aligned Piece
                          </Link>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-4 mt-10">
                  <button
                    type="button"
                    disabled={page === 1}
                    onClick={() => setPage(page - 1)}
                    className="px-6 py-2.5 border border-[#0A0A0A] rounded-[99px] bg-transparent font-ui-atelier text-[10px] tracking-[2px] text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white transition-colors disabled:opacity-35 disabled:cursor-not-allowed"
                  >
                    Previous
                  </button>
                  <span className="font-ui-atelier text-[11px] tracking-[2px] text-[#5A626A] px-2">
                    {page} / {totalPages}
                  </span>
                  <button
                    type="button"
                    disabled={page === totalPages}
                    onClick={() => setPage(page + 1)}
                    className="px-6 py-2.5 border border-[#0A0A0A] rounded-[99px] bg-transparent font-ui-atelier text-[10px] tracking-[2px] text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white transition-colors disabled:opacity-35 disabled:cursor-not-allowed"
                  >
                    Next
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
