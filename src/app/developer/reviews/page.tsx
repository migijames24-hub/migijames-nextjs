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
    seo_score: 95,

    // New Fields
    ai_headline: "",
    ai_summary: "",
    keyResultsInput: "", // comma separated
    original_screenshot_url: "",
    status: "draft", // draft | published
    is_featured: false,
    is_verified: true,
    seo_title: "",
    seo_description: "",
    slug: "",
    json_ld: "{}",
    faq_schema: "[]",

    // ai_extraction items
    money_amount: "",
    timeline: "",
    location: "",
    business_type: "",
    product_mention: "",
    prayer_mention: "",
    result_type: "",
    highlightsInput: "" // comma separated
  });
  
  const [mediaList, setMediaList] = useState<{ url: string; media_type: "image" | "video"; sort_order: number }[]>([]);
  const [linkedProductIds, setLinkedProductIds] = useState<string[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  
  // UI States
  const [uploading, setUploading] = useState(false);
  const [uploadingScreenshot, setUploadingScreenshot] = useState(false);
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
      const res = await fetch("/api/reviews?limit=100&status=all");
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
    const { name, value, type } = e.target;
    const val = type === "checkbox" ? (e.target as HTMLInputElement).checked : value;
    
    setForm(prev => {
      const updated = { ...prev, [name]: val };
      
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

          // New fields
          ai_headline: ai.ai_headline || prev.ai_headline,
          ai_summary: ai.ai_summary || prev.ai_summary,
          keyResultsInput: ai.key_results ? ai.key_results.join(", ") : prev.keyResultsInput,
          seo_title: ai.seo_title || prev.seo_title,
          seo_description: ai.seo_description || prev.seo_description,
          slug: ai.slug || prev.slug,
          json_ld: ai.json_ld ? JSON.stringify(ai.json_ld, null, 2) : prev.json_ld,
          faq_schema: ai.faq_schema ? JSON.stringify(ai.faq_schema, null, 2) : prev.faq_schema,

          // Extraction fields
          money_amount: ai.ai_extraction?.money_amount || prev.money_amount,
          timeline: ai.ai_extraction?.timeline || prev.timeline,
          location: ai.ai_extraction?.location || prev.location,
          business_type: ai.ai_extraction?.business_type || prev.business_type,
          product_mention: ai.ai_extraction?.product_mention || prev.product_mention,
          prayer_mention: ai.ai_extraction?.prayer_mention || prev.prayer_mention,
          result_type: ai.ai_extraction?.result_type || prev.result_type,
          highlightsInput: ai.ai_extraction?.highlights ? ai.ai_extraction.highlights.join(", ") : prev.highlightsInput
        }));
        setStatusMessage({ type: "success", text: "✦ AI วิเคราะห์ สรุปบทสนทนา ดึงคีย์เวิร์ด และสร้าง SEO ให้โดยอัตโนมัติสำเร็จแล้ว!" });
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

  // Upload Single Messenger Screenshot directly
  const handleScreenshotUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploadingScreenshot(true);
    setStatusMessage(null);
    try {
      const file = files[0];
      
      // 1. Request presigned upload URL
      const uploadUrlRes = await fetch(`/api/reviews/upload-url?filename=${encodeURIComponent("screenshot_" + Date.now() + "_" + file.name)}&contentType=${encodeURIComponent(file.type)}`);
      const uploadUrlData = await uploadUrlRes.json();

      if (!uploadUrlData.success) {
        throw new Error(uploadUrlData.error || "Failed to generate upload URL");
      }

      const { uploadUrl, publicUrl } = uploadUrlData.data;

      // 2. Direct upload to R2 via PUT
      const uploadRes = await fetch(uploadUrl, {
        method: "PUT",
        headers: {
          "Content-Type": file.type,
        },
        body: file,
      });

      if (!uploadRes.ok) {
        throw new Error("Failed uploading screenshot to storage");
      }

      setForm(prev => ({
        ...prev,
        original_screenshot_url: publicUrl
      }));
      setStatusMessage({ type: "success", text: "อัปโหลดภาพหลักฐานแชท Messenger/LINE สำเร็จเรียบร้อย!" });
    } catch (err: any) {
      console.error(err);
      setStatusMessage({ type: "error", text: `อัปโหลดหลักฐานล้มเหลว: ${err.message}` });
    } finally {
      setUploadingScreenshot(false);
    }
  };

  // Save / Update Review
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setStatusMessage(null);

    const tagsArray = form.tagsInput
      ? form.tagsInput.split(",").map(t => t.trim()).filter(Boolean)
      : [];

    const keyResultsArray = form.keyResultsInput
      ? form.keyResultsInput.split(",").map(t => t.trim()).filter(Boolean)
      : [];

    const highlightsArray = form.highlightsInput
      ? form.highlightsInput.split(",").map(t => t.trim()).filter(Boolean)
      : [];

    // Parse JSON safely
    let parsedJsonLd = {};
    try {
      parsedJsonLd = JSON.parse(form.json_ld);
    } catch (err) {
      console.warn("Invalid JSON-LD, using empty object:", err);
    }

    let parsedFaq = [];
    try {
      parsedFaq = JSON.parse(form.faq_schema);
    } catch (err) {
      console.warn("Invalid FAQ schema, using empty array:", err);
    }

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

      // New fields
      ai_headline: form.ai_headline || null,
      ai_summary: form.ai_summary || null,
      key_results: keyResultsArray,
      original_screenshot_url: form.original_screenshot_url || null,
      status: form.status,
      is_featured: form.is_featured,
      is_verified: form.is_verified,
      seo_title: form.seo_title || null,
      seo_description: form.seo_description || null,
      slug: form.slug || null,
      json_ld: parsedJsonLd,
      faq_schema: parsedFaq,

      // Nested ai_extraction
      ai_extraction: {
        money_amount: form.money_amount || null,
        timeline: form.timeline || null,
        location: form.location || null,
        business_type: form.business_type || null,
        product_mention: form.product_mention || null,
        prayer_mention: form.prayer_mention || null,
        result_type: form.result_type || null,
        highlights: highlightsArray
      },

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
      seo_score: review.seo_score || 95,

      // New fields
      ai_headline: review.ai_headline || "",
      ai_summary: review.ai_summary || "",
      keyResultsInput: review.key_results ? review.key_results.join(", ") : "",
      original_screenshot_url: review.original_screenshot_url || "",
      status: review.status || "draft",
      is_featured: review.is_featured || false,
      is_verified: review.is_verified !== undefined ? review.is_verified : true,
      seo_title: review.seo_title || "",
      seo_description: review.seo_description || "",
      slug: review.slug || "",
      json_ld: review.json_ld ? JSON.stringify(review.json_ld, null, 2) : "{}",
      faq_schema: review.faq_schema ? JSON.stringify(review.faq_schema, null, 2) : "[]",

      // extraction mapping
      money_amount: review.ai_extraction?.money_amount || "",
      timeline: review.ai_extraction?.timeline || "",
      location: review.ai_extraction?.location || "",
      business_type: review.ai_extraction?.business_type || "",
      product_mention: review.ai_extraction?.product_mention || "",
      prayer_mention: review.ai_extraction?.prayer_mention || "",
      result_type: review.ai_extraction?.result_type || "",
      highlightsInput: review.ai_extraction?.highlights ? review.ai_extraction.highlights.join(", ") : ""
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
      seo_score: 95,

      // New fields
      ai_headline: "",
      ai_summary: "",
      keyResultsInput: "",
      original_screenshot_url: "",
      status: "draft",
      is_featured: false,
      is_verified: true,
      seo_title: "",
      seo_description: "",
      slug: "",
      json_ld: "{}",
      faq_schema: "[]",

      // extraction mapping
      money_amount: "",
      timeline: "",
      location: "",
      business_type: "",
      product_mention: "",
      prayer_mention: "",
      result_type: "",
      highlightsInput: ""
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

        {/* Tab content 3: Form with Split Live Preview */}
        {activeTab === "form" && (
          <div className="max-w-[1600px] mx-auto animate-fade-in">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* LEFT COLUMN: Form Inputs (col-span-7) */}
              <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl shadow-sm p-6 md:p-8 space-y-6">
                <div className="flex justify-between items-center border-b pb-4">
                  <h2 className="text-base font-bold uppercase text-slate-700 tracking-wider">
                    {editingId ? "แก้ไขบันทึกรีวิว" : "สร้างและลงทะเบียนรีวิวใหม่"}
                  </h2>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-500 font-semibold">สถานะเผยแพร่:</span>
                    <select
                      name="status"
                      value={form.status}
                      onChange={handleInputChange}
                      className="px-2.5 py-1 rounded border border-slate-200 text-xs font-bold bg-slate-50"
                    >
                      <option value="draft">Draft (ร่างคำนำ)</option>
                      <option value="published">Published (เผยแพร่สาธารณะ)</option>
                    </select>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  {/* Section A: Customer Info */}
                  <div className="space-y-4">
                    <h3 className="text-xs font-bold uppercase text-slate-500 tracking-wider">A. ข้อมูลลูกค้าและคะแนน</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-slate-600">ชื่อลูกค้า/นามแฝง *</label>
                        <input
                          type="text"
                          required
                          name="client_name"
                          value={form.client_name}
                          onChange={handleInputChange}
                          placeholder="เช่น คุณธนกร ส."
                          className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-slate-600">ราศี (Zodiac Sign)</label>
                        <select
                          name="client_zodiac"
                          value={form.client_zodiac}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs"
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
                          className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs"
                        >
                          <option value="">เลือกธาตุ...</option>
                          {Object.keys(ELEMENT_TH).map(el => (
                            <option key={el} value={el}>ธาตุ{ELEMENT_TH[el]}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <div className="md:col-span-3 space-y-1.5">
                        <label className="block text-xs font-bold text-slate-600">หัวข้อแอดมินกรอกสั้นๆ (ใช้ภายในระบบ) *</label>
                        <input
                          type="text"
                          required
                          name="title"
                          value={form.title}
                          onChange={handleInputChange}
                          placeholder="เช่น ยังไม่ทันได้ของแต่การงานพุ่งทันที"
                          className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-slate-600">คะแนนประทับใจ *</label>
                        <select
                          name="rating"
                          value={form.rating}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs font-bold"
                        >
                          <option value="5">5 ดาว (ดีเยี่ยม)</option>
                          <option value="4">4 ดาว (ดีมาก)</option>
                          <option value="3">3 ดาว (ปานกลาง)</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Section B: Original Conversation Upload */}
                  <div className="space-y-4 pt-4 border-t border-slate-100">
                    <h3 className="text-xs font-bold uppercase text-slate-500 tracking-wider">B. แชทและหลักฐานการสนทนาต้นฉบับ</h3>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <label className="block text-xs font-bold text-slate-600">เนื้อหารีวิวต้นฉบับ (ข้อความคุยแชท) *</label>
                        <button
                          type="button"
                          onClick={runAiClassification}
                          disabled={classifying || !form.content}
                          className="px-3 py-1 bg-slate-900 text-cream-50 text-[10px] font-bold uppercase tracking-wider rounded-full hover:bg-slate-800 transition-colors flex items-center gap-1 shadow-warm-xs disabled:opacity-50"
                        >
                          {classifying ? (
                            <>
                              <Sparkles className="w-3 animate-spin" />
                              AI กำลังจัดหมวดหมู่และสกัดคำ...
                            </>
                          ) : (
                            <>
                              <Sparkles className="w-3" />
                              เรียกใช้ AI Auto-Extract & Classify ✦
                            </>
                          )}
                        </button>
                      </div>
                      <textarea
                        required
                        rows={5}
                        name="content"
                        value={form.content}
                        onChange={handleInputChange}
                        placeholder="วางบทสนทนาแชท หรือข้อความเล่าเรื่องของลูกค้าที่แคปเจอร์มาเพื่อแปลงเป็นรีวิวการ์ด..."
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs font-sans leading-relaxed"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Messenger/LINE Main Screenshot Upload */}
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-600">ภาพแชทหลักฐาน (Messenger/LINE Screenshot)</label>
                        <div className="border border-dashed border-slate-200 rounded-lg p-4 bg-slate-50 hover:bg-slate-100 transition-colors relative flex flex-col items-center justify-center min-h-[110px]">
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleScreenshotUpload}
                            disabled={uploadingScreenshot}
                            className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                          />
                          <div className="text-center space-y-1.5">
                            <Upload className="w-4 h-4 text-slate-500 mx-auto" />
                            <div className="text-[11px] font-bold text-slate-700">อัปโหลดหลักฐานรูปแชทหลัก</div>
                            <div className="text-[9px] text-slate-400">รูปภาพแคปหน้าจอที่จะถูกแสดงแบบพับพิกัด</div>
                          </div>
                        </div>
                        {uploadingScreenshot && (
                          <div className="text-[10px] text-slate-500 italic flex items-center gap-1">
                            <Sparkles className="w-3 h-3 animate-spin text-slate-400" />
                            กำลังส่งภาพขึ้นเก็บ R2 Cloudflare...
                          </div>
                        )}
                        {form.original_screenshot_url && (
                          <div className="flex items-center gap-2 border border-slate-200 p-2 rounded bg-slate-50 mt-1">
                            <img src={form.original_screenshot_url} className="w-12 h-12 object-cover rounded border" alt="Evidence chat" />
                            <div className="flex-1 min-w-0">
                              <div className="text-[9px] text-slate-400 truncate">Screenshot อัปโหลดสำเร็จ</div>
                              <div className="text-[10px] text-emerald-600 font-semibold truncate">{form.original_screenshot_url}</div>
                            </div>
                            <button
                              type="button"
                              onClick={() => setForm(prev => ({ ...prev, original_screenshot_url: "" }))}
                              className="text-xs text-red-500 hover:text-red-700 font-bold px-1.5"
                            >
                              ลบ
                            </button>
                          </div>
                        )}
                      </div>

                      {/* Additional Media Upload */}
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-600">รูปถ่ายประกอบอื่นๆ (ถ้ามี)</label>
                        <div className="border border-dashed border-slate-200 rounded-lg p-4 bg-slate-50 hover:bg-slate-100 transition-colors relative flex flex-col items-center justify-center min-h-[110px]">
                          <input
                            type="file"
                            multiple
                            accept="image/*,video/*"
                            onChange={handleMediaUpload}
                            disabled={uploading}
                            className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                          />
                          <div className="text-center space-y-1.5">
                            <Upload className="w-4 h-4 text-slate-500 mx-auto" />
                            <div className="text-[11px] font-bold text-slate-700">อัปโหลดแกลเลอรีรูปสินค้าจริง</div>
                            <div className="text-[9px] text-slate-400">รูปถ่ายส่งของ หรือภาพแหวนที่ลูกค้าสวมใส่</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Previews of mediaList */}
                    {mediaList.length > 0 && (
                      <div className="grid grid-cols-4 gap-2 pt-2">
                        {mediaList.map((med, idx) => (
                          <div key={idx} className="relative aspect-video rounded border bg-black group overflow-hidden">
                            {med.media_type === "video" ? (
                              <video src={med.url} className="w-full h-full object-cover" muted />
                            ) : (
                              <img src={med.url} alt="Gallery item" className="w-full h-full object-cover" />
                            )}
                            <button
                              type="button"
                              onClick={() => removeMedia(idx)}
                              className="absolute top-1 right-1 p-0.5 bg-red-500 text-white rounded-full hover:bg-red-650 opacity-80 hover:opacity-100 transition-all"
                            >
                              <Trash className="w-3 h-3" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Section C: AI Generated Text & Extractions */}
                  <div className="space-y-4 pt-4 border-t border-slate-100">
                    <div className="flex justify-between items-center">
                      <h3 className="text-xs font-bold uppercase text-slate-500 tracking-wider">C. ผลลัพธ์และข้อความการ์ดที่ AI สร้าง</h3>
                      <span className="text-[9px] bg-slate-100 px-2 py-0.5 rounded text-slate-650 font-bold uppercase">Taxonomy v2.0</span>
                    </div>

                    <div className="space-y-3">
                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-slate-600">AI Generated Headline (พาดหัวการ์ดสะกดจิต) *</label>
                        <input
                          type="text"
                          required
                          name="ai_headline"
                          value={form.ai_headline}
                          onChange={handleInputChange}
                          placeholder="เช่น ปิดการขายที่ดินภายใน 5 วัน กำไร 2 แสนบาท"
                          className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-900"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <div className="flex justify-between items-center">
                          <label className="block text-xs font-bold text-slate-600">AI Summary (สรุปรีวิวย่อ - สูงสุด 70 คำ) *</label>
                          <span className={`text-[10px] font-semibold ${
                            (form.ai_summary || "").split(/\s+/).length > 70 ? "text-red-500" : "text-slate-400"
                          }`}>
                            ประมาณ {(form.ai_summary || "").length} อักษร / {(form.ai_summary || "").split(/\s+/).filter(Boolean).length} คำ
                          </span>
                        </div>
                        <textarea
                          required
                          rows={3}
                          name="ai_summary"
                          value={form.ai_summary}
                          onChange={handleInputChange}
                          placeholder="เขียนสรุปใจความกระชับไม่เกิน 70 คำ..."
                          className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs leading-relaxed"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-slate-600">Key Results Tags (ผลสำเร็จหลัก คั่นด้วยจุลภาค ,) *</label>
                        <input
                          type="text"
                          required
                          name="keyResultsInput"
                          value={form.keyResultsInput}
                          onChange={handleInputChange}
                          placeholder="เช่น ✓ ขายที่ดินสำเร็จ, ✓ กำไร 200,000 บาท, ✓ ได้เงินแสน"
                          className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs"
                        />
                      </div>
                    </div>

                    <div className="bg-slate-50 p-4 rounded-lg border border-slate-150 grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-1.5">
                        <label className="block text-[10px] font-bold text-slate-500 uppercase">เงินที่ได้รับ (Amount)</label>
                        <input
                          type="text"
                          name="money_amount"
                          value={form.money_amount}
                          onChange={handleInputChange}
                          placeholder="เช่น 200,000 บาท"
                          className="w-full px-2.5 py-1.5 rounded border border-slate-200 text-xs bg-white"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="block text-[10px] font-bold text-slate-500 uppercase">ระยะเวลา (Timeline)</label>
                        <input
                          type="text"
                          name="timeline"
                          value={form.timeline}
                          onChange={handleInputChange}
                          placeholder="เช่น 5 วัน"
                          className="w-full px-2.5 py-1.5 rounded border border-slate-200 text-xs bg-white"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="block text-[10px] font-bold text-slate-500 uppercase">สถานที่ (Location)</label>
                        <input
                          type="text"
                          name="location"
                          value={form.location}
                          onChange={handleInputChange}
                          placeholder="เช่น เชียงใหม่"
                          className="w-full px-2.5 py-1.5 rounded border border-slate-200 text-xs bg-white"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="block text-[10px] font-bold text-slate-500 uppercase">ประเภทธุรกิจ (Business Type)</label>
                        <input
                          type="text"
                          name="business_type"
                          value={form.business_type}
                          onChange={handleInputChange}
                          placeholder="เช่น ค้าขายที่ดิน"
                          className="w-full px-2.5 py-1.5 rounded border border-slate-200 text-xs bg-white"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="block text-[10px] font-bold text-slate-500 uppercase">สินค้าที่กล่าวถึง (Product Mention)</label>
                        <input
                          type="text"
                          name="product_mention"
                          value={form.product_mention}
                          onChange={handleInputChange}
                          placeholder="เช่น แหวนพญานาค"
                          className="w-full px-2.5 py-1.5 rounded border border-slate-200 text-xs bg-white"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="block text-[10px] font-bold text-slate-500 uppercase">สิ่งศักดิ์สิทธิ์ที่อ้างอิง (Prayer)</label>
                        <input
                          type="text"
                          name="prayer_mention"
                          value={form.prayer_mention}
                          onChange={handleInputChange}
                          placeholder="เช่น พญาศรีสัตตฯ"
                          className="w-full px-2.5 py-1.5 rounded border border-slate-200 text-xs bg-white"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-slate-600">หมวดหมู่ย่อย (Sub Category Slug)</label>
                        <select
                          name="sub_category"
                          value={form.sub_category}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs font-semibold"
                        >
                          {REVIEW_SUBCATEGORIES.map(s => (
                            <option key={s.slug} value={s.slug}>{s.name} ({s.slug})</option>
                          ))}
                        </select>
                      </div>
                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-slate-600">หมวดหมู่หลัก (Primary Category)</label>
                        <input
                          type="text"
                          readOnly
                          name="primary_category"
                          value={form.primary_category}
                          className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-slate-100 text-slate-500 text-xs font-bold"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-slate-600">แคมเปญโฆษณา (Recommended Ads)</label>
                        <input
                          type="text"
                          name="recommended_ads_campaign"
                          value={form.recommended_ads_campaign}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-slate-650">ลิงก์แนะนำสินค้า (Recommended Sale Page)</label>
                        <input
                          type="text"
                          name="recommended_sale_page"
                          value={form.recommended_sale_page}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-blue-700"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-slate-650">ผลสำเร็จแบบย่อย (Highlights - คั่นด้วยจุลภาค)</label>
                        <input
                          type="text"
                          name="highlightsInput"
                          value={form.highlightsInput}
                          onChange={handleInputChange}
                          placeholder="เช่น 200000, 5วัน, ขายที่ดิน"
                          className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Section D: SEO & Meta settings */}
                  <div className="space-y-4 pt-4 border-t border-slate-100">
                    <h3 className="text-xs font-bold uppercase text-slate-500 tracking-wider">D. การตั้งค่า SEO & Search Snippet</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-1.5 md:col-span-2">
                        <label className="block text-xs font-bold text-slate-600">SEO URL Slug (มิตรต่อ URL) *</label>
                        <input
                          type="text"
                          required
                          name="slug"
                          value={form.slug}
                          onChange={handleInputChange}
                          placeholder="เช่น sell-land-fast-200k"
                          className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs font-mono"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-slate-600">SEO Score *</label>
                        <input
                          type="number"
                          required
                          name="seo_score"
                          value={form.seo_score}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs font-bold"
                        />
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-slate-600">SEO Meta Title *</label>
                        <input
                          type="text"
                          required
                          name="seo_title"
                          value={form.seo_title}
                          onChange={handleInputChange}
                          placeholder="หัวข้อสำหรับแสดงผลบน Google Search"
                          className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs font-semibold"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-slate-600">SEO Meta Description *</label>
                        <textarea
                          rows={2}
                          required
                          name="seo_description"
                          value={form.seo_description}
                          onChange={handleInputChange}
                          placeholder="คำอธิบายสำหรับแสดงผลบน Google Search..."
                          className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs leading-relaxed"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-1.5 md:col-span-2">
                        <label className="block text-xs font-bold text-slate-600">Keywords (คั่นด้วยจุลภาค)</label>
                        <input
                          type="text"
                          name="tagsInput"
                          value={form.tagsInput}
                          onChange={handleInputChange}
                          placeholder="คีย์เวิร์ดสำหรับระบบสถิติ"
                          className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-slate-600">Emotion & Intent</label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            name="emotion"
                            value={form.emotion}
                            onChange={handleInputChange}
                            placeholder="Emotion"
                            className="w-1/2 px-3 py-2 rounded-lg border border-slate-200 text-xs"
                          />
                          <input
                            type="text"
                            name="intent"
                            value={form.intent}
                            onChange={handleInputChange}
                            placeholder="Intent"
                            className="w-1/2 px-3 py-2 rounded-lg border border-slate-200 text-xs"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="block text-[10px] font-bold text-slate-500 uppercase">JSON-LD Schema</label>
                        <textarea
                          rows={4}
                          name="json_ld"
                          value={form.json_ld}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 rounded-lg border border-slate-200 text-[10px] font-mono leading-relaxed"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="block text-[10px] font-bold text-slate-500 uppercase">FAQ Schema Array</label>
                        <textarea
                          rows={4}
                          name="faq_schema"
                          value={form.faq_schema}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 rounded-lg border border-slate-200 text-[10px] font-mono leading-relaxed"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Section E: Linked Product Connection */}
                  <div className="space-y-4 pt-4 border-t border-slate-100">
                    <h3 className="text-xs font-bold uppercase text-slate-500 tracking-wider">E. การเชื่อมโยงสินค้า</h3>
                    <div className="space-y-2">
                      <label className="block text-xs font-bold text-slate-600">เชื่อมโยงกับสินค้าแบรนด์ Migijames</label>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                        {products.map(p => (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => toggleLinkedProduct(p.id)}
                            className={`p-2.5 rounded-lg border text-left text-xs transition-all flex items-center justify-between ${
                              linkedProductIds.includes(p.id)
                                ? "border-slate-800 bg-slate-50 font-bold"
                                : "border-slate-200 hover:border-slate-300"
                            }`}
                          >
                            <div className="min-w-0">
                              <div className="truncate">{p.name_th}</div>
                              <div className="text-[10px] text-slate-400 truncate">{p.name} · ฿{Number(p.price).toLocaleString()}</div>
                            </div>
                            {linkedProductIds.includes(p.id) && (
                              <CheckCircle className="w-4 h-4 text-slate-800 flex-shrink-0" />
                            )}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Section F: Features Toggles */}
                  <div className="space-y-3 pt-4 border-t border-slate-100">
                    <h3 className="text-xs font-bold uppercase text-slate-500 tracking-wider">F. การตั้งค่าแสดงผลพิเศษ</h3>
                    <div className="flex flex-wrap gap-6 text-xs font-semibold">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          name="is_featured"
                          checked={form.is_featured}
                          onChange={handleInputChange}
                          className="w-4 h-4 rounded border-slate-300 text-slate-900 focus:ring-slate-900"
                        />
                        <span>ปักหมุดรีวิวแนะนำพิเศษ (Featured Review)</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          name="is_verified"
                          checked={form.is_verified}
                          onChange={handleInputChange}
                          className="w-4 h-4 rounded border-slate-300 text-slate-900 focus:ring-slate-900"
                        />
                        <span>ลูกค้าผ่านการยืนยันตัวตนแล้ว (Verified Customer)</span>
                      </label>
                    </div>
                  </div>

                  {/* Buttons */}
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
                      className="px-8 py-2.5 bg-slate-950 text-cream-50 rounded-lg text-xs font-semibold hover:bg-slate-800 transition-colors shadow-md flex items-center justify-center gap-1.5 disabled:opacity-50"
                    >
                      {submitting ? (
                        <>
                          <Sparkles className="w-3.5 h-3.5 animate-spin" />
                          กำลังประมวลผลเซฟข้อมูล...
                        </>
                      ) : (
                        <>
                          บันทึกการเปลี่ยนแปลงและอัปโหลด ✦
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>

              {/* RIGHT COLUMN: Live Premium Review Card Preview (col-span-5) */}
              <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
                
                {/* 1. Review Card Render Box */}
                <div className="bg-slate-900 p-2 rounded-2xl shadow-xl border border-slate-800">
                  <div className="bg-[#FAF8F5] border border-[#EBE7DF] rounded-xl p-8 space-y-6 relative overflow-hidden font-sans">
                    {/* Soft background aura */}
                    <div className="absolute top-0 right-0 w-44 h-44 bg-[#EFECE6]/40 rounded-full blur-[40px] pointer-events-none" />
                    
                    {/* Header: Badges & Verified Label */}
                    <div className="flex justify-between items-center relative z-10">
                      <div className="flex gap-2">
                        {form.is_featured && (
                          <span className="bg-[#D4AF37] text-white text-[8px] tracking-[0.2em] font-bold uppercase px-2 py-0.5 rounded-sm shadow-sm flex items-center gap-0.5">
                            ✦ Featured
                          </span>
                        )}
                        <span className="bg-[#EBE7DF] text-[#7A6E58] text-[8px] tracking-[0.2em] font-bold uppercase px-2 py-0.5 rounded-sm">
                          {form.sub_category.toUpperCase()}
                        </span>
                      </div>
                      
                      {form.is_verified && (
                        <div className="flex items-center gap-1 text-[#8C7A5C] text-[9px] font-bold tracking-wider uppercase">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                          Verified Customer
                        </div>
                      )}
                    </div>

                    {/* Star ratings */}
                    <div className="flex text-amber-500 gap-0.5 relative z-10">
                      {Array.from({ length: form.rating }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>

                    {/* AI Generated Headline */}
                    <h3 className="font-serif text-xl md:text-2xl font-light text-[#2C2416] leading-snug tracking-wide relative z-10">
                      “{form.ai_headline || "พาดหัวสรุปสไตล์ Quiet Luxury ที่มีผลลัพธ์ดึงดูดใจ"}”
                    </h3>

                    {/* AI Summary */}
                    <p className="text-xs text-[#5C5240] leading-relaxed italic border-l-2 border-[#D4AF37] pl-3 relative z-10">
                      {form.ai_summary || "บทสรุปสังเคราะห์จาก AI ประจักษ์พยานความประทับใจความสมปรารถนาของลูกค้า จะปรากฏตรงนี้..."}
                    </p>

                    {/* Key Results tags */}
                    <div className="flex flex-wrap gap-1.5 pt-1 relative z-10">
                      {form.keyResultsInput ? (
                        form.keyResultsInput.split(",").map((result, idx) => (
                          <span key={idx} className="bg-[#F0EDE6] border border-[#E4DFD5] text-[#5C5240] text-[10px] font-medium px-2.5 py-1 rounded-sm flex items-center">
                            {result.trim()}
                          </span>
                        ))
                      ) : (
                        <span className="text-[10px] text-slate-400 italic">ผลสำเร็จป้ายทอง...</span>
                      )}
                    </div>

                    {/* Formatted Customer Story */}
                    <div className="pt-2 border-t border-[#EBE7DF]/80 relative z-10">
                      <div className="text-[10px] tracking-wider font-bold text-[#A8987E] uppercase mb-1.5">Original Voice จากลูกค้า</div>
                      <p className="text-xs text-[#6E6350] leading-relaxed whitespace-pre-line font-sans">
                        {form.content || "ข้อความเล่าเรื่องราวความรู้สึกและผลสำเร็จฉบับเต็มของลูกค้าจริง..."}
                      </p>
                    </div>

                    {/* Collapsible Evidence Screen Mockup */}
                    {form.original_screenshot_url && (
                      <div className="border border-[#E4DFD5] rounded-lg bg-[#FAF8F5] overflow-hidden">
                        <div className="flex items-center justify-between px-3 py-2 bg-[#EBE7DF]/30 text-[#5C5240] text-[10px] font-bold">
                          <span>ดูบทสนทนาต้นฉบับ (Original Chat)</span>
                          <span className="text-[9px] bg-[#FAF8F5] px-1.5 py-0.5 rounded border border-[#EBE7DF] text-slate-500">Collapsed</span>
                        </div>
                        <div className="p-2 border-t border-[#E4DFD5]/50 bg-[#FAF8F5]">
                          <img src={form.original_screenshot_url} className="w-full max-h-[160px] object-cover rounded opacity-80" alt="evidence screenshot" />
                        </div>
                      </div>
                    )}

                    {/* Recommended Product Box */}
                    <div className="bg-white border border-[#EBE7DF] rounded-lg p-3 flex gap-3 shadow-warm-xs relative z-10">
                      <div className="w-12 h-12 rounded bg-[#FAF8F5] border border-[#EBE7DF] flex items-center justify-center flex-shrink-0 overflow-hidden">
                        <div className="w-7 h-7 rounded-full bg-[#EBE7DF]/40" />
                      </div>
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="text-[9px] font-bold text-[#A8987E] uppercase tracking-wider">พลังงานที่สอดคล้อง</div>
                          <div className="text-xs font-bold text-[#2C2416] truncate">
                            {linkedProductIds.length > 0 && products.length > 0
                              ? products.find(p => p.id === linkedProductIds[0])?.name_th || "วงเงินเพชรพญานาค"
                              : "วงเงินเพชรพญานาค"
                            }
                          </div>
                        </div>
                        <div className="flex justify-between items-center mt-1">
                          <span className="text-[10px] font-serif font-bold text-[#8C7A5C]">
                            {linkedProductIds.length > 0 && products.length > 0
                              ? "฿" + Number(products.find(p => p.id === linkedProductIds[0])?.price || 38900).toLocaleString()
                              : "฿38,900"
                            }
                          </span>
                          <span className="text-[8px] font-bold uppercase tracking-wider text-[#A8987E] hover:underline">
                            View Product ✦
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Card Footer: Client Credentials */}
                    <div className="border-t border-[#EBE7DF]/80 pt-4 flex justify-between items-end relative z-10">
                      <div>
                        <div className="font-bold text-xs text-[#2C2416]">{form.client_name || "ลูกค้าคุณผู้หญิง S."}</div>
                        <div className="text-[10px] text-[#A8987E] mt-0.5 font-medium">
                          {form.client_zodiac ? `ราศี${ZODIAC_TH[form.client_zodiac]}` : "ราศี -"} · {form.client_element ? `ธาตุ${ELEMENT_TH[form.client_element]}` : "ธาตุ -"}
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                        <span className="text-[8px] font-bold uppercase tracking-widest text-[#7A6E58]">Migijames Brand</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 2. Google Search Snippet Preview */}
                <div className="bg-white p-5 border border-slate-200 rounded-xl shadow-sm space-y-3 font-sans">
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">จำลองการแสดงผลบน Google (SEO Preview)</h4>
                  <div className="space-y-1">
                    <div className="text-xs text-slate-600 truncate font-mono">https://migijames.com/reviews/{form.slug || "sell-land-fast-200k"}</div>
                    <div className="text-base text-blue-800 hover:underline truncate font-semibold leading-snug cursor-pointer">
                      {form.seo_title || `${form.ai_headline || "รีวิวผลลัพธ์"} | MigiJames`}
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                      {form.seo_description || "สรุปเรื่องราวแชทความประทับใจของลูกค้าจริง ที่นี่..."}
                    </p>
                  </div>
                </div>

              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
