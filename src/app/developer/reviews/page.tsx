"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { 
  Plus, Edit2, Trash2, Sparkles, Star, Upload, BarChart2, ShieldAlert, CheckCircle, 
  Trash, ArrowLeft, ArrowUpRight, TrendingUp, DollarSign, MousePointerClick, MessageSquare 
} from "lucide-react";
import { REVIEW_CATEGORIES, REVIEW_SUBCATEGORIES, ZODIAC_TH, ELEMENT_TH } from "@/lib/review-taxonomy";

export default function AdminReviewsDashboard() {
  // Navigation states
  const [activeTab, setActiveTab] = useState<"list" | "form" | "analytics">("analytics");

  // Review List State
  const [reviews, setReviews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Form State
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({
    title: "",
    content: "",
    rating: 5,
    client_name: "",
    client_zodiac: "",
    client_element: "",
    primary_category: "luck",
    sub_category: "luck",
    tagsInput: "",
    emotion: "",
    intent: "",
    recommended_product_id: "",
    recommended_sale_page: "",
    recommended_ads_campaign: "",
    seo_score: 95
  });
  
  const [mediaList, setMediaList] = useState<{ url: string; media_type: "image" | "video"; sort_order: number }[]>([]);
  const [linkedProductIds, setLinkedProductIds] = useState<string[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  
  // UI States
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [classifying, setClassifying] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // Analytics State
  const [analytics, setAnalytics] = useState<any>(null);
  const [analyticsLoading, setAnalyticsLoading] = useState(true);

  // Load reviews and products
  const loadData = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/reviews?limit=100");
      const data = await res.json();
      if (data.success) {
        setReviews(data.data);
      }

      // Load products list for dropdowns
      const prodRes = await fetch("/api/developer/test", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "supabase" })
      });
      const prodData = await prodRes.json();
      if (prodData.success) {
        setProducts(prodData.data);
      }
    } catch (err) {
      console.error("Error loading admin data:", err);
    } finally {
      setLoading(false);
    }
  };

  // Load analytics
  const loadAnalytics = async () => {
    setAnalyticsLoading(true);
    try {
      const res = await fetch("/api/reviews/analytics");
      const data = await res.json();
      if (data.success) {
        setAnalytics(data.data);
      }
    } catch (err) {
      console.error("Error loading analytics:", err);
    } finally {
      setAnalyticsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
    loadAnalytics();
  }, []);

  // Handle Input Changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm(prev => {
      const updated = { ...prev, [name]: value };
      
      // Auto mapping to appropriate sale page if subcategory changes
      if (name === "sub_category") {
        const subCat = REVIEW_SUBCATEGORIES.find(s => s.slug === value);
        if (subCat) {
          updated.primary_category = subCat.categorySlug;
          updated.recommended_sale_page = subCat.salePage;
          updated.recommended_ads_campaign = `${subCat.adsAudience} Campaign`;
        }
      }
      return updated;
    });
  };

  // Gemini AI Auto-Classify trigger
  const runAiClassification = async () => {
    if (!form.content.trim()) {
      setStatusMessage({ type: "error", text: "กรุณาระบุเนื้อหารีวิวก่อนเริ่มการวิเคราะห์ด้วย AI" });
      return;
    }
    
    setClassifying(true);
    setStatusMessage(null);
    try {
      const res = await fetch("/api/reviews/ai-classify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: form.content })
      });
      const data = await res.json();

      if (data.success && data.data) {
        const ai = data.data;
        setForm(prev => ({
          ...prev,
          primary_category: ai.primary_category || prev.primary_category,
          sub_category: ai.sub_category || prev.sub_category,
          tagsInput: ai.tags ? ai.tags.join(", ") : prev.tagsInput,
          emotion: ai.emotion || prev.emotion,
          intent: ai.intent || prev.intent,
          recommended_product_id: ai.recommended_product_id || prev.recommended_product_id,
          recommended_sale_page: ai.recommended_sale_page || prev.recommended_sale_page,
          recommended_ads_campaign: ai.recommended_ads_campaign || prev.recommended_ads_campaign,
          seo_score: ai.seo_score || prev.seo_score,
        }));
        setStatusMessage({ type: "success", text: "✦ AI วิเคราะห์และจำแนกหมวดหมู่รีวิวสำเร็จ!" });
      } else {
        setStatusMessage({ type: "error", text: data.error || "เกิดข้อผิดพลาดในการวิเคราะห์ด้วย AI" });
      }
    } catch (err: any) {
      setStatusMessage({ type: "error", text: err.message });
    } finally {
      setClassifying(false);
    }
  };

  // Media Upload handler using Cloudflare R2 Presigned URLs
  const handleMediaUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    setStatusMessage(null);
    try {
      const newUploadedMedia: typeof mediaList = [];

      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        
        // 1. Request presigned upload URL from our API
        const uploadUrlRes = await fetch(`/api/reviews/upload-url?filename=${encodeURIComponent(file.name)}&contentType=${encodeURIComponent(file.type)}`);
        const uploadUrlData = await uploadUrlRes.json();

        if (!uploadUrlData.success) {
          throw new Error(uploadUrlData.error || "Failed to generate upload URL");
        }

        const { uploadUrl, publicUrl } = uploadUrlData.data;

        // 2. Direct upload to Cloudflare R2 bucket via PUT
        const uploadRes = await fetch(uploadUrl, {
          method: "PUT",
          headers: {
            "Content-Type": file.type,
          },
          body: file,
        });

        if (!uploadRes.ok) {
          throw new Error("Failed uploading media file to storage");
        }

        newUploadedMedia.push({
          url: publicUrl,
          media_type: file.type.startsWith("video/") ? "video" : "image",
          sort_order: mediaList.length + i,
        });
      }

      setMediaList(prev => [...prev, ...newUploadedMedia]);
      setStatusMessage({ type: "success", text: `อัปโหลดไฟล์สื่อสำเร็จ (${files.length} รายการ)` });
    } catch (err: any) {
      console.error(err);
      setStatusMessage({ type: "error", text: `อัปโหลดล้มเหลว: ${err.message}` });
    } finally {
      setUploading(false);
    }
  };

  const removeMedia = (idx: number) => {
    setMediaList(prev => prev.filter((_, i) => i !== idx));
  };

  // Save / Update Review
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setStatusMessage(null);

    const tagsArray = form.tagsInput
      ? form.tagsInput.split(",").map(t => t.trim()).filter(Boolean)
      : [];

    const reviewPayload = {
      id: editingId,
      title: form.title,
      content: form.content,
      rating: Number(form.rating),
      client_name: form.client_name,
      client_zodiac: form.client_zodiac || null,
      client_element: form.client_element || null,
      primary_category: form.primary_category,
      sub_category: form.sub_category,
      tags: tagsArray,
      emotion: form.emotion || null,
      intent: form.intent || null,
      recommended_product_id: form.recommended_product_id || null,
      recommended_sale_page: form.recommended_sale_page || null,
      recommended_ads_campaign: form.recommended_ads_campaign || null,
      seo_score: Number(form.seo_score),
      media: mediaList,
      productIds: linkedProductIds
    };

    try {
      const endpoint = editingId ? "/api/reviews/admin" : "/api/reviews/admin";
      const method = editingId ? "PUT" : "POST";

      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(reviewPayload)
      });
      const data = await res.json();

      if (data.success) {
        setStatusMessage({ 
          type: "success", 
          text: editingId ? "แก้ไขข้อมูลรีวิวสำเร็จเรียบร้อยแล้ว!" : "เพิ่มรีวิวเข้าสู่ระบบสำเร็จเรียบร้อยแล้ว!" 
        });
        resetForm();
        loadData();
        loadAnalytics();
        setActiveTab("list");
      } else {
        setStatusMessage({ type: "error", text: data.error || "เกิดข้อผิดพลาดในการบันทึกข้อมูล" });
      }
    } catch (err: any) {
      setStatusMessage({ type: "error", text: err.message });
    } finally {
      setSubmitting(false);
    }
  };

  // Start Editing Review
  const startEdit = (review: any) => {
    setEditingId(review.id);
    setForm({
      title: review.title,
      content: review.content,
      rating: review.rating,
      client_name: review.client_name,
      client_zodiac: review.client_zodiac || "",
      client_element: review.client_element || "",
      primary_category: review.primary_category,
      sub_category: review.sub_category,
      tagsInput: review.tags ? review.tags.join(", ") : "",
      emotion: review.emotion || "",
      intent: review.intent || "",
      recommended_product_id: review.recommended_product_id || "",
      recommended_sale_page: review.recommended_sale_page || "",
      recommended_ads_campaign: review.recommended_ads_campaign || "",
      seo_score: review.seo_score || 95
    });
    setMediaList(review.media || []);
    setLinkedProductIds(review.products ? review.products.map((p: any) => p.id) : []);
    setActiveTab("form");
  };

  // Delete Review
  const handleDelete = async (id: string) => {
    if (!confirm("คุณแน่ใจว่าต้องการลบรีวิวนี้ออกจากระบบจริงหรือไม่? การกระทำนี้ไม่สามารถย้อนกลับได้")) return;

    try {
      const res = await fetch(`/api/reviews/admin?id=${id}`, { method: "DELETE" });
      const data = await res.json();

      if (data.success) {
        setStatusMessage({ type: "success", text: "ลบรีวิวออกจากระบบสำเร็จแล้ว" });
        loadData();
        loadAnalytics();
      } else {
        setStatusMessage({ type: "error", text: data.error || "ไม่สามารถลบข้อมูลได้" });
      }
    } catch (err: any) {
      setStatusMessage({ type: "error", text: err.message });
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setForm({
      title: "",
      content: "",
      rating: 5,
      client_name: "",
      client_zodiac: "",
      client_element: "",
      primary_category: "luck",
      sub_category: "luck",
      tagsInput: "",
      emotion: "",
      intent: "",
      recommended_product_id: "",
      recommended_sale_page: "",
      recommended_ads_campaign: "",
      seo_score: 95
    });
    setMediaList([]);
    setLinkedProductIds([]);
  };

  const toggleLinkedProduct = (pId: string) => {
    setLinkedProductIds(prev => 
      prev.includes(pId) ? prev.filter(id => id !== pId) : [...prev, pId]
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans pb-16">
      
      {/* Top Navbar */}
      <header className="bg-slate-900 text-white py-4 px-6 shadow-md flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/developer" className="p-1.5 bg-slate-800 hover:bg-slate-700 rounded-md transition-colors">
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="text-lg font-bold tracking-tight">MigiJames Review Intelligence System (MRIS)</h1>
            <p className="text-[10px] text-slate-400">Admin Developer Control Panel · Taxonomy v2.0</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Ready (Edge Enabled)</span>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 mt-8">
        
        {/* Alerts / Status Banner */}
        {statusMessage && (
          <div className={`mb-6 p-4 rounded-lg flex items-start gap-3 border ${
            statusMessage.type === "success" 
              ? "bg-emerald-50 border-emerald-200 text-emerald-800" 
              : "bg-red-50 border-red-200 text-red-800"
          }`}>
            <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <p className="text-sm font-semibold">{statusMessage.text}</p>
          </div>
        )}

        {/* Tab Controls */}
        <div className="flex border-b border-slate-200 mb-8 gap-2">
          <button
            onClick={() => setActiveTab("analytics")}
            className={`py-3 px-6 text-sm font-semibold flex items-center gap-2 border-b-2 transition-all ${
              activeTab === "analytics" 
                ? "border-slate-800 text-slate-900" 
                : "border-transparent text-slate-500 hover:text-slate-700"
            }`}
          >
            <BarChart2 className="w-4 h-4" />
            สรุปผลสถิติและโฆษณา (Analytics)
          </button>
          <button
            onClick={() => setActiveTab("list")}
            className={`py-3 px-6 text-sm font-semibold flex items-center gap-2 border-b-2 transition-all ${
              activeTab === "list" 
                ? "border-slate-800 text-slate-900" 
                : "border-transparent text-slate-500 hover:text-slate-700"
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            รายการรีวิว ({reviews.length})
          </button>
          <button
            onClick={() => {
              if (activeTab !== "form") resetForm();
              setActiveTab("form");
            }}
            className={`py-3 px-6 text-sm font-semibold flex items-center gap-2 border-b-2 transition-all ${
              activeTab === "form" 
                ? "border-slate-800 text-slate-900" 
                : "border-transparent text-slate-500 hover:text-slate-700"
            }`}
          >
            <Plus className="w-4 h-4" />
            {editingId ? "แก้ไขรีวิว ✦" : "เพิ่มรีวิวใหม่ ✦"}
          </button>
        </div>

        {/* Tab content 1: Analytics */}
        {activeTab === "analytics" && (
          <div className="space-y-8 animate-fade-in">
            {analyticsLoading ? (
              <div className="p-24 text-center space-y-4 bg-white rounded-2xl border border-slate-200 shadow-sm">
                <Sparkles className="w-8 h-8 animate-spin text-slate-400 mx-auto" />
                <p className="text-sm font-serif italic text-slate-500">กำลังประมวลผลโมเดลสถิติความถี่...</p>
              </div>
            ) : analytics ? (
              <>
                {/* Stats Summary Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">รีวิวทั้งหมด</span>
                      <h3 className="text-2xl font-bold text-slate-800 mt-1">{analytics.totalReviews}</h3>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-700">
                      <MessageSquare className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">ยอดกดลิงก์ CTR Clicks</span>
                      <h3 className="text-2xl font-bold text-slate-800 mt-1">{analytics.totalClicks}</h3>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700">
                      <MousePointerClick className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">คะแนนเฉลี่ย</span>
                      <h3 className="text-2xl font-bold text-slate-800 mt-1 flex items-center gap-1.5">
                        {analytics.averageRating}
                        <Star className="w-5 h-5 fill-amber-400 text-amber-400 inline" />
                      </h3>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-700">
                      <Star className="w-5 h-5 fill-current" />
                    </div>
                  </div>
                  <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">ยอดขายที่เหนี่ยวนำ (Attributed)</span>
                      <h3 className="text-2xl font-bold text-slate-800 mt-1">
                        ฿{analytics.revenueBySubCategory.reduce((acc: number, curr: any) => acc + curr.revenue, 0).toLocaleString()}
                      </h3>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700">
                      <DollarSign className="w-5 h-5" />
                    </div>
                  </div>
                </div>

                <div className="grid lg:grid-cols-2 gap-8">
                  {/* Category Distribution */}
                  <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
                    <h3 className="text-sm font-bold uppercase text-slate-700 tracking-wider">จำนวนรีวิวจำแนกตามหมวดหมู่หลัก (Taxonomy Groups)</h3>
                    <div className="space-y-4">
                      {analytics.categoryDistribution.map((c: any) => (
                        <div key={c.category} className="space-y-1">
                          <div className="flex justify-between text-xs font-semibold">
                            <span className="text-slate-700">{c.name} ({c.category})</span>
                            <span className="text-slate-600">{c.count} รีวิว ({c.percentage}%)</span>
                          </div>
                          <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                            <div 
                              className="bg-slate-800 h-full rounded-full transition-all duration-500" 
                              style={{ width: `${c.percentage}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Revenue by SubCategory */}
                  <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
                    <h3 className="text-sm font-bold uppercase text-slate-700 tracking-wider">รายได้แคมเปญเหนี่ยวนำแบ่งตามกลุ่มรีวิวย่อย</h3>
                    {analytics.revenueBySubCategory.length === 0 ? (
                      <p className="text-xs text-slate-400 italic py-12 text-center">ยังไม่มีข้อมูลยอดขายเหนี่ยวนำในระบบ</p>
                    ) : (
                      <div className="space-y-4">
                        {analytics.revenueBySubCategory.map((s: any) => (
                          <div key={s.subcategory} className="flex justify-between items-center border-b border-slate-100 pb-3">
                            <div>
                              <div className="text-xs font-bold text-slate-800">{s.name}</div>
                              <div className="text-[10px] text-slate-400">Campaign Target: {s.subcategory}</div>
                            </div>
                            <span className="text-sm font-bold text-emerald-600">฿{s.revenue.toLocaleString()}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="grid lg:grid-cols-2 gap-8">
                  {/* CTR Performance by Subcategory */}
                  <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
                    <h3 className="text-sm font-bold uppercase text-slate-700 tracking-wider">อันดับอัตราการคลิกผ่าน (CTR) สูงสุด</h3>
                    {analytics.ctrBySubCategory.length === 0 ? (
                      <p className="text-xs text-slate-400 italic py-12 text-center">ยังไม่มีข้อมูลการคลิกผ่านเพื่อวิเคราะห์ค่า CTR</p>
                    ) : (
                      <div className="space-y-4">
                        {analytics.ctrBySubCategory.map((s: any) => (
                          <div key={s.subcategory} className="space-y-1">
                            <div className="flex justify-between text-xs">
                              <span className="font-semibold text-slate-700">{s.name}</span>
                              <span className="font-bold text-slate-900">{s.ctr}% CTR ({s.clicks} clicks)</span>
                            </div>
                            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                              <div 
                                className="bg-blue-600 h-full rounded-full transition-all duration-500" 
                                style={{ width: `${Math.min(s.ctr * 2, 100)}%` }} // scaled for display
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Clicks by CTA Target type */}
                  <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
                    <h3 className="text-sm font-bold uppercase text-slate-700 tracking-wider">เป้าหมายปุ่ม CTA ที่ผู้ใช้คลิกมากที่สุด</h3>
                    <div className="space-y-4">
                      {analytics.clicksByTarget.map((target: any) => (
                        <div key={target.targetType} className="flex justify-between items-center border-b border-slate-100 pb-3">
                          <span className="text-xs font-semibold uppercase text-slate-600">{target.targetType}</span>
                          <span className="text-sm font-bold text-slate-800">{target.count} ครั้ง</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </>
            ) : null}
          </div>
        )}

        {/* Tab content 2: List */}
        {activeTab === "list" && (
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden animate-fade-in">
            {loading ? (
              <div className="p-24 text-center space-y-4">
                <Sparkles className="w-8 h-8 animate-spin text-slate-400 mx-auto" />
                <p className="text-sm font-serif italic text-slate-500">กำลังดึงรายการความประทับใจ...</p>
              </div>
            ) : reviews.length === 0 ? (
              <div className="p-24 text-center space-y-4">
                <p className="text-sm text-slate-500">ยังไม่มีข้อมูลรีวิวในระบบ</p>
                <button
                  onClick={() => setActiveTab("form")}
                  className="px-4 py-2 bg-slate-800 text-white rounded-md text-xs font-semibold hover:bg-slate-700 transition-all"
                >
                  เริ่มเพิ่มรีวิวชิ้นแรก ✦
                </button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-[10px] uppercase font-bold text-slate-500 tracking-wider">
                      <th className="py-4 px-6">ชื่อลูกค้า</th>
                      <th className="py-4 px-6">หัวข้อรีวิว</th>
                      <th className="py-4 px-6">หมวดหมู่หลัก</th>
                      <th className="py-4 px-6">หมวดหมู่ย่อย</th>
                      <th className="py-4 px-6">คะแนน</th>
                      <th className="py-4 px-6">SEO Score</th>
                      <th className="py-4 px-6 text-right">ดำเนินการ</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs">
                    {reviews.map((r) => (
                      <tr key={r.id} className="hover:bg-slate-50 transition-colors">
                        <td className="py-4 px-6 font-bold text-slate-800">
                          {r.client_name}
                          {r.client_zodiac && (
                            <span className="block text-[10px] text-slate-400 font-normal">ราศี{ZODIAC_TH[r.client_zodiac] || r.client_zodiac}</span>
                          )}
                        </td>
                        <td className="py-4 px-6 font-medium text-slate-700 max-w-xs truncate">{r.title}</td>
                        <td className="py-4 px-6">
                          <span className="bg-slate-100 px-2.5 py-1 rounded text-[10px] uppercase font-bold tracking-wider text-slate-600">
                            {r.primary_category}
                          </span>
                        </td>
                        <td className="py-4 px-6">
                          <span className="bg-slate-800 text-cream-50 px-2.5 py-1 rounded text-[10px] uppercase font-semibold">
                            {REVIEW_SUBCATEGORIES.find(s => s.slug === r.sub_category)?.name || r.sub_category}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-amber-500 font-bold">{r.rating} / 5</td>
                        <td className="py-4 px-6 font-bold text-slate-750">
                          <span className={`px-2 py-0.5 rounded ${
                            r.seo_score >= 90 ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"
                          }`}>{r.seo_score || "N/A"} / 100</span>
                        </td>
                        <td className="py-4 px-6 text-right space-x-2">
                          <button
                            onClick={() => startEdit(r)}
                            className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-150 rounded transition-colors inline-block"
                            title="แก้ไข"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDelete(r.id)}
                            className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded transition-colors inline-block"
                            title="ลบ"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Tab content 3: Form */}
        {activeTab === "form" && (
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 md:p-8 animate-fade-in max-w-4xl mx-auto">
            <h2 className="text-base font-bold uppercase text-slate-700 tracking-wider mb-6 border-b pb-4">
              {editingId ? "แก้ไขบันทึกรีวิว" : "สร้างและลงทะเบียนรีวิวใหม่"}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Row 1: Client Metadata */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-600">ชื่อลูกค้า *</label>
                  <input
                    type="text"
                    required
                    name="client_name"
                    value={form.client_name}
                    onChange={handleInputChange}
                    placeholder="เช่น คุณธนกร ส."
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 focus:border-slate-400 focus:outline-none text-xs"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-600">ราศี (Zodiac Sign)</label>
                  <select
                    name="client_zodiac"
                    value={form.client_zodiac}
                    onChange={handleInputChange}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 focus:border-slate-400 focus:outline-none text-xs"
                  >
                    <option value="">เลือกราศี...</option>
                    {Object.keys(ZODIAC_TH).map(sign => (
                      <option key={sign} value={sign}>ราศี{ZODIAC_TH[sign]}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-600">ธาตุเสริมดวงชะตา (Element)</label>
                  <select
                    name="client_element"
                    value={form.client_element}
                    onChange={handleInputChange}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 focus:border-slate-400 focus:outline-none text-xs"
                  >
                    <option value="">เลือกธาตุ...</option>
                    {Object.keys(ELEMENT_TH).map(el => (
                      <option key={el} value={el}>ธาตุ{ELEMENT_TH[el]}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Row 2: Title and Rating */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="md:col-span-3 space-y-1.5">
                  <label className="block text-xs font-bold text-slate-600">หัวข้อข่าว / หัวข้อรีวิว *</label>
                  <input
                    type="text"
                    required
                    name="title"
                    value={form.title}
                    onChange={handleInputChange}
                    placeholder="เช่น ยังไม่ทันได้ของแต่การงานพุ่งทันที"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 focus:border-slate-400 focus:outline-none text-xs"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-600">คะแนนรีวิว *</label>
                  <select
                    name="rating"
                    value={form.rating}
                    onChange={handleInputChange}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 focus:border-slate-400 focus:outline-none text-xs"
                  >
                    <option value="5">5 ดาว (ดีเยี่ยม)</option>
                    <option value="4">4 ดาว (ดีมาก)</option>
                    <option value="3">3 ดาว (ปานกลาง)</option>
                  </select>
                </div>
              </div>

              {/* Content Textarea & AI auto classify */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <label className="block text-xs font-bold text-slate-600">เนื้อหารีวิวทั้งหมด *</label>
                  <button
                    type="button"
                    onClick={runAiClassification}
                    disabled={classifying || !form.content}
                    className="px-3.5 py-1.5 bg-slate-800 text-cream-50 text-[10px] font-bold uppercase tracking-wider rounded-full hover:bg-slate-700 transition-colors flex items-center gap-1 shadow-warm-xs disabled:opacity-50"
                  >
                    {classifying ? (
                      <>
                        <Sparkles className="w-3 animate-spin" />
                        AI กำลังจัดหมวดหมู่...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-3" />
                        AI Auto-Classify ✦
                      </>
                    )}
                  </button>
                </div>
                <textarea
                  required
                  rows={6}
                  name="content"
                  value={form.content}
                  onChange={handleInputChange}
                  placeholder="กรอกเนื้อหารีวิวที่ลูกค้าเล่าหรือแชทไลน์ของลูกค้า..."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 focus:border-slate-400 focus:outline-none text-xs font-sans leading-relaxed"
                />
              </div>

              {/* Advanced Taxonomy Metadata (Populated by AI or Manual) */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 space-y-6">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
                  <ShieldAlert className="w-4 h-4 text-slate-500" />
                  การประเมินและการจัดกลุ่มโดย AI & SEO Taxonomy (MRIS Engine)
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* SubCategory slug selector */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-500">หมวดหมู่ย่อย (Sub Category Slug)</label>
                    <select
                      name="sub_category"
                      value={form.sub_category}
                      onChange={handleInputChange}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-white focus:border-slate-400 focus:outline-none text-xs font-semibold"
                    >
                      {REVIEW_SUBCATEGORIES.map(s => (
                        <option key={s.slug} value={s.slug}>{s.name} ({s.slug})</option>
                      ))}
                    </select>
                  </div>

                  {/* Category slug */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-500">หมวดหมู่หลัก (Primary Category)</label>
                    <input
                      type="text"
                      readOnly
                      name="primary_category"
                      value={form.primary_category}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-slate-100 text-slate-500 text-xs font-bold"
                    />
                  </div>

                  {/* SEO score */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-500">SEO Score (คะแนนความสมบูรณ์คำค้น)</label>
                    <input
                      type="number"
                      name="seo_score"
                      value={form.seo_score}
                      onChange={handleInputChange}
                      min="0"
                      max="100"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-white focus:border-slate-400 focus:outline-none text-xs font-bold"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Recommended Sale Page */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-500">แนะนำ Sale Page ปลายทาง</label>
                    <input
                      type="text"
                      name="recommended_sale_page"
                      value={form.recommended_sale_page}
                      onChange={handleInputChange}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-white focus:border-slate-400 focus:outline-none text-xs font-semibold text-blue-750"
                    />
                  </div>

                  {/* Recommended Ads Campaign */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-500">แนะนำ Ads Audience Campaign</label>
                    <input
                      type="text"
                      name="recommended_ads_campaign"
                      value={form.recommended_ads_campaign}
                      onChange={handleInputChange}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-white focus:border-slate-400 focus:outline-none text-xs font-semibold"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Tags input */}
                  <div className="space-y-1.5 md:col-span-2">
                    <label className="block text-xs font-bold text-slate-500">Tags (คั่นด้วยเครื่องหมายจุลภาค ,)</label>
                    <input
                      type="text"
                      name="tagsInput"
                      value={form.tagsInput}
                      onChange={handleInputChange}
                      placeholder="เช่น ได้เงินแสน, เรื่องงาน, แหวนมงคล"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-white focus:border-slate-400 focus:outline-none text-xs"
                    />
                  </div>

                  {/* Sentiment Emotion */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-500">Emotion (อารมณ์ความรู้สึก)</label>
                    <input
                      type="text"
                      name="emotion"
                      value={form.emotion}
                      onChange={handleInputChange}
                      placeholder="เช่น Surprise / Joy"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-white focus:border-slate-400 focus:outline-none text-xs font-bold"
                    />
                  </div>
                </div>
              </div>

              {/* Linked products checkboxes */}
              <div className="space-y-3">
                <label className="block text-xs font-bold text-slate-650">เชื่อมโยงรีวิวนี้กับสินค้าในแบรนด์</label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {products.map(p => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => toggleLinkedProduct(p.id)}
                      className={`p-3 rounded-lg border text-left text-xs transition-all flex items-center justify-between ${
                        linkedProductIds.includes(p.id)
                          ? "border-slate-800 bg-slate-50 font-bold"
                          : "border-slate-200 hover:border-slate-350"
                      }`}
                    >
                      <div>
                        <div>{p.name_th}</div>
                        <div className="text-[10px] text-slate-450 font-normal">{p.name}</div>
                      </div>
                      {linkedProductIds.includes(p.id) && (
                        <CheckCircle className="w-4 h-4 text-slate-800 flex-shrink-0" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Multi-media File Upload section */}
              <div className="space-y-3">
                <label className="block text-xs font-bold text-slate-650">รูปภาพและวิดีโอประกอบรีวิว</label>
                
                {/* Upload drag drop box */}
                <div className="border-2 border-dashed border-slate-200 rounded-xl p-6 hover:border-slate-400 transition-colors bg-slate-50 text-center relative">
                  <input
                    type="file"
                    multiple
                    accept="image/*,video/*"
                    onChange={handleMediaUpload}
                    disabled={uploading}
                    className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                  />
                  <div className="space-y-2">
                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-650 mx-auto">
                      <Upload className="w-5 h-5" />
                    </div>
                    <div className="text-xs font-bold text-slate-750">คลิกเพื่อเลือกไฟล์ หรือ ลากวางที่นี่</div>
                    <div className="text-[10px] text-slate-400">รูปภาพ PNG, JPG หรือ วิดีโอ MP4 อัปโหลดตรงเข้า Cloudflare R2</div>
                  </div>
                </div>

                {/* Uploading loading spinner */}
                {uploading && (
                  <div className="flex items-center justify-center gap-2 text-xs text-slate-500 font-serif italic py-2">
                    <Sparkles className="w-4 h-4 animate-spin text-slate-400" />
                    กำลังอัปโหลดไฟล์สื่อประทับไปยัง R2...
                  </div>
                )}

                {/* Uploaded media previews */}
                {mediaList.length > 0 && (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-3">
                    {mediaList.map((med, idx) => (
                      <div key={idx} className="relative aspect-video rounded-lg overflow-hidden border border-slate-200 bg-black group">
                        {med.media_type === "video" ? (
                          <video src={med.url} className="w-full h-full object-cover" muted />
                        ) : (
                          <img src={med.url} alt="Uploaded attachment" className="w-full h-full object-cover" />
                        )}
                        <button
                          type="button"
                          onClick={() => removeMedia(idx)}
                          className="absolute top-1.5 right-1.5 p-1 bg-red-650 text-white rounded-full opacity-80 hover:opacity-100 transition-all hover:scale-105"
                          title="ลบรูปนี้"
                        >
                          <Trash className="w-3.5 h-3.5" />
                        </button>
                        <span className="absolute bottom-1 right-1 bg-black/60 text-white text-[9px] px-1.5 py-0.5 rounded-sm">
                          Index {idx}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Form Buttons */}
              <div className="border-t pt-6 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => {
                    resetForm();
                    setActiveTab("list");
                  }}
                  className="px-6 py-2.5 border border-slate-200 rounded-lg text-xs font-semibold text-slate-500 hover:bg-slate-50"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-8 py-2.5 bg-slate-800 text-cream-50 rounded-lg text-xs font-semibold hover:bg-slate-750 transition-colors shadow-md flex items-center justify-center gap-1.5 disabled:opacity-50"
                >
                  {submitting ? (
                    <>
                      <Sparkles className="w-3.5 h-3.5 animate-spin" />
                      กำลังบันทึกข้อมูล...
                    </>
                  ) : (
                    <>
                      บันทึกข้อมูลรีวิว ✦
                    </>
                  )}
                </button>
              </div>

            </form>
          </div>
        )}

      </div>
    </div>
  );
}
