"use client";

import React, { useState } from "react";

interface TestResult {
  success: boolean;
  error?: string;
  data?: any;
}

export default function DeveloperSandbox() {
  const [supabaseLoading, setSupabaseLoading] = useState(false);
  const [supabaseResult, setSupabaseResult] = useState<TestResult | null>(null);

  const [emailLoading, setEmailLoading] = useState(false);
  const [emailResult, setEmailResult] = useState<TestResult | null>(null);
  const [emailInput, setEmailInput] = useState("");
  const [nameInput, setNameInput] = useState("");

  const [lineLoading, setLineLoading] = useState(false);
  const [lineResult, setLineResult] = useState<TestResult | null>(null);

  const [r2Loading, setR2Loading] = useState(false);
  const [r2Result, setR2Result] = useState<TestResult | null>(null);

  // ── 1. Test Supabase Database ──────────────────────────────────────────
  const testSupabase = async () => {
    setSupabaseLoading(true);
    setSupabaseResult(null);
    try {
      const res = await fetch("/api/developer/test", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "supabase" }),
      });
      const data = await res.json();
      setSupabaseResult(data);
    } catch (err: any) {
      setSupabaseResult({ success: false, error: err.message });
    } finally {
      setSupabaseLoading(false);
    }
  };

  // ── 2. Test Resend Email ──────────────────────────────────────────────
  const testEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput || !nameInput) return;
    setEmailLoading(true);
    setEmailResult(null);
    try {
      const res = await fetch("/api/developer/test", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "resend",
          payload: { email: emailInput, name: nameInput },
        }),
      });
      const data = await res.json();
      setEmailResult(data);
    } catch (err: any) {
      setEmailResult({ success: false, error: err.message });
    } finally {
      setEmailLoading(false);
    }
  };

  // ── 3. Test LINE Notify ────────────────────────────────────────────────
  const testLine = async () => {
    setLineLoading(true);
    setLineResult(null);
    try {
      const res = await fetch("/api/developer/test", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "line" }),
      });
      const data = await res.json();
      setLineResult(data);
    } catch (err: any) {
      setLineResult({ success: false, error: err.message });
    } finally {
      setLineLoading(false);
    }
  };

  // ── 4. Test Cloudflare R2 ──────────────────────────────────────────────
  const testR2 = async () => {
    setR2Loading(true);
    setR2Result(null);
    try {
      const res = await fetch("/api/developer/test", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "r2" }),
      });
      const data = await res.json();
      setR2Result(data);
    } catch (err: any) {
      setR2Result({ success: false, error: err.message });
    } finally {
      setR2Loading(false);
    }
  };

  const stackLayers = [
    { num: 1, name: "Frontend + API", tech: "Next.js 16 (Turbopack) & App Router", tier: "Free Tier", status: "Active" },
    { num: 2, name: "Type Safety", tech: "TypeScript 5.x", tier: "Free Tier", status: "Active" },
    { num: 3, name: "Styling", tech: "Tailwind CSS 3.4 (Champagne System)", tier: "Free Tier", status: "Active" },
    { num: 4, name: "Database", tech: "Supabase PostgreSQL (Active RLS)", tier: "500MB DB", status: "Integrated" },
    { num: 5, name: "Authentication", tech: "Supabase Auth (SSR Cookies Helper)", tier: "50k Active Users", status: "Integrated" },
    { num: 6, name: "File Storage", tech: "Cloudflare R2 (presigned URL S3 Client)", tier: "10GB Storage (No Egress Fee)", status: "Integrated" },
    { num: 7, name: "Hosting CDN", tech: "Cloudflare Pages", tier: "Unlimited Bandwidth", status: "Active" },
    { num: 8, name: "Email Engine", tech: "Resend (HTML Story Templates)", tier: "3,000 Emails/Month", status: "Integrated" },
    { num: 9, name: "Notifications", tech: "LINE Notify & Messaging API Flex Messages", tier: "Unlimited Push", status: "Integrated" },
    { num: 10, name: "Edge Workers", tech: "Cloudflare Workers Edge Proxy & Headers", tier: "100k requests/day", status: "Active" },
    { num: 11, name: "Domain", tech: "Cloudflare Registrar (migijames.com)", tier: "DNS Only", status: "Configured" },
  ];

  return (
    <div className="min-h-screen bg-cream-50 text-ink-900 selection:bg-champagne-200 selection:text-ink-900 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* ── Header ────────────────────────────────────────────────────── */}
        <div className="border-b border-champagne-200 pb-8 mb-12 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4">
            <div>
              <h1 className="font-serif text-5xl md:text-6xl font-medium tracking-tight mb-2 text-ink-900">
                <em>Developer</em> Sandbox
              </h1>
              <p className="font-sans text-xs tracking-[0.22em] text-champagne-700 uppercase">
                Premium 11-Layer Serverless Stack Tester
              </p>
            </div>
            <a href="/" className="btn-outline text-xs tracking-wider uppercase py-2 px-4 self-center sm:self-auto">
              ← กลับหน้าหลัก (Home)
            </a>
          </div>
        </div>

        {/* ── Section 1: Stack Status ───────────────────────────────────── */}
        <section className="mb-16">
          <h2 className="font-serif text-2xl md:text-3xl text-ink-800 mb-6 border-l-2 border-champagne-400 pl-4">
            1. สแกนสถานะ 11-Layer Tech Stack
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {stackLayers.map((layer) => (
              <div
                key={layer.num}
                className="bg-white border border-champagne-100 hover:border-champagne-300 rounded-xl p-5 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start mb-3">
                    <span className="text-[10px] font-mono tracking-widest text-champagne-600 uppercase bg-cream-100 px-2 py-0.5 rounded">
                      Layer {layer.num}
                    </span>
                    <span
                      className={`text-[10px] tracking-wider font-semibold uppercase px-2 py-0.5 rounded-full ${
                        layer.status === "Active"
                          ? "bg-green-50 text-green-700 border border-green-200"
                          : layer.status === "Integrated"
                          ? "bg-champagne-50 text-champagne-800 border border-champagne-200"
                          : "bg-ink-50 text-ink-600 border border-ink-200"
                      }`}
                    >
                      {layer.status}
                    </span>
                  </div>
                  <h3 className="font-serif text-lg font-medium text-ink-900 mb-1">{layer.name}</h3>
                  <p className="text-sm text-ink-600 font-light mb-4">{layer.tech}</p>
                </div>
                <div className="border-t border-cream-100 pt-3 flex justify-between items-center text-xs">
                  <span className="text-ink-400">โควตาฟรี</span>
                  <span className="font-medium text-champagne-800">{layer.tier}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Section 2: Interactive Sandbox ───────────────────────────── */}
        <section>
          <h2 className="font-serif text-2xl md:text-3xl text-ink-800 mb-6 border-l-2 border-champagne-400 pl-4">
            2. เครื่องมือทดสอบระบบหลังบ้าน (Interactive Integration Sandbox)
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* 2.1 Supabase DB Test */}
            <div className="bg-white border border-champagne-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="font-serif text-xl font-medium text-ink-900 mb-2">🗄️ Supabase PostgreSQL Client</h3>
                <p className="text-sm text-ink-600 font-light mb-6">
                  ดึงและตรวจสอบการทำงานของ Database ผ่าน Admin Client เพื่อเช็คว่าตารางสินค้าและ RLS กำหนดไว้อย่างสมบูรณ์
                </p>
                
                {supabaseResult && (
                  <div className="mb-6">
                    {supabaseResult.success ? (
                      <div className="bg-cream-50 border border-champagne-200 rounded-lg p-4 text-xs font-mono text-ink-700 overflow-x-auto max-h-[180px]">
                        <p className="text-green-700 font-semibold mb-2">✅ เชื่อมต่อฐานข้อมูลสำเร็จ (เรียกดูสินค้า):</p>
                        <pre>{JSON.stringify(supabaseResult.data, null, 2)}</pre>
                      </div>
                    ) : (
                      <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-xs text-red-700">
                        ❌ เชื่อมต่อล้มเหลว: {supabaseResult.error}
                      </div>
                    )}
                  </div>
                )}
              </div>
              
              <button
                onClick={testSupabase}
                disabled={supabaseLoading}
                className="btn-primary w-full py-3.5 tracking-wider uppercase text-xs"
                suppressHydrationWarning={true}
              >
                {supabaseLoading ? "กำลังดึงข้อมูล..." : "ดึงรายการสินค้าจาก Supabase"}
              </button>
            </div>

            {/* 2.2 Resend Email Test */}
            <div className="bg-white border border-champagne-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="font-serif text-xl font-medium text-ink-900 mb-2">📧 Resend Transactional Email</h3>
                <p className="text-sm text-ink-600 font-light mb-6">
                  ทดลองส่งอีเมลยืนยันการรับเรื่อง (Contact Confirmation Template) หน้าตาหรูหราไปยังอีเมลทดสอบของครูเด่น
                </p>
                
                {emailResult && (
                  <div className="mb-6">
                    {emailResult.success ? (
                      <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-xs text-green-700">
                        ✅ ส่งอีเมลทดสอบเรียบร้อย! โปรดเช็คกล่องข้อความขาเข้า (Inbox)
                      </div>
                    ) : (
                      <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-xs text-red-700">
                        ❌ ส่งอีเมลล้มเหลว: {emailResult.error || "โปรดตรวจสอบการตั้งค่าตัวแปรสิ่งแวดล้อม (RESEND_API_KEY)"}
                      </div>
                    )}
                  </div>
                )}

                <form onSubmit={testEmail} className="space-y-4 mb-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] tracking-wider font-semibold uppercase text-ink-500 mb-1">ชื่อผู้รับ</label>
                      <input
                        type="text"
                        required
                        placeholder="เด่น มาสเตอร์ฟา"
                        value={nameInput}
                        onChange={(e) => setNameInput(e.target.value)}
                        className="input text-sm py-2 px-3"
                        suppressHydrationWarning={true}
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] tracking-wider font-semibold uppercase text-ink-500 mb-1">อีเมลผู้รับ</label>
                      <input
                        type="email"
                        required
                        placeholder="den@migijames.com"
                        value={emailInput}
                        onChange={(e) => setEmailInput(e.target.value)}
                        className="input text-sm py-2 px-3"
                        suppressHydrationWarning={true}
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    disabled={emailLoading || !emailInput || !nameInput}
                    className="btn-primary w-full py-3.5 tracking-wider uppercase text-xs"
                    suppressHydrationWarning={true}
                  >
                    {emailLoading ? "กำลังส่งอีเมล..." : "ส่งอีเมลทดสอบผ่าน Resend"}
                  </button>
                </form>
              </div>
            </div>

            {/* 2.3 LINE Notify Admin Test */}
            <div className="bg-white border border-champagne-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="font-serif text-xl font-medium text-ink-900 mb-2">💬 LINE Notify Instant Alerts</h3>
                <p className="text-sm text-ink-600 font-light mb-6">
                  จำลองการแจ้งเตือนแอดมินกลุ่มเมื่อลูกค้าส่งฟอร์มดวง/ติดต่อ โดยส่งข้อมูลจำลองตรงไปยัง LINE Notify Token
                </p>
                
                {lineResult && (
                  <div className="mb-6">
                    {lineResult.success ? (
                      <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-xs text-green-700">
                        ✅ ยิงไลน์แจ้งเตือนแอดมินสำเร็จ! ส่งข้อมูลไปยัง LINE Notify เรียบร้อย
                      </div>
                    ) : (
                      <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-xs text-red-700">
                        ❌ แจ้งเตือนผ่าน LINE ล้มเหลว: โปรดเช็ค `LINE_NOTIFY_TOKEN` ใน .env.local
                      </div>
                    )}
                  </div>
                )}
              </div>
              
              <button
                onClick={testLine}
                disabled={lineLoading}
                className="btn-primary w-full py-3.5 tracking-wider uppercase text-xs"
                suppressHydrationWarning={true}
              >
                {lineLoading ? "กำลังส่งข้อมูล..." : "ส่งข้อความจำลองแจ้งเตือนแอดมินเข้า LINE Group"}
              </button>
            </div>

            {/* 2.4 Cloudflare R2 presigned URL Test */}
            <div className="bg-white border border-champagne-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="font-serif text-xl font-medium text-ink-900 mb-2">🖼️ Cloudflare R2 Presigned S3 Client</h3>
                <p className="text-sm text-ink-600 font-light mb-6">
                  ออกใบรับรองสิทธิ์ (Presigned Upload URL) เพื่อให้เบราว์เซอร์ของผู้ใช้อัปโหลดรูปภาพตรงเข้า R2 Bucket โดยไม่ต้องผ่านโฮสต์ให้ช้า
                </p>
                
                {r2Result && (
                  <div className="mb-6">
                    {r2Result.success ? (
                      <div className="bg-cream-50 border border-champagne-200 rounded-lg p-4 text-xs font-mono text-ink-700 overflow-x-auto">
                        <p className="text-green-700 font-semibold mb-2">✅ ออก Presigned Upload URL ลำเร็จ:</p>
                        <p className="mb-1 text-ink-500"><strong>คีย์ไฟล์ (Storage Key):</strong> {r2Result.data.key}</p>
                        <p className="truncate text-ink-500"><strong>ลิ้งค์สำหรับอัปโหลด (Presigned URL):</strong> <a href={r2Result.data.uploadUrl} target="_blank" rel="noreferrer" className="text-champagne-700 underline">{r2Result.data.uploadUrl}</a></p>
                      </div>
                    ) : (
                      <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-xs text-red-700">
                        ❌ ออกลิ้งค์อัปโหลดล้มเหลว: {r2Result.error || "โปรดตรวจสอบการกำหนดตัวแปรบัญชี Cloudflare S3"}
                      </div>
                    )}
                  </div>
                )}
              </div>
              
              <button
                onClick={testR2}
                disabled={r2Loading}
                className="btn-primary w-full py-3.5 tracking-wider uppercase text-xs"
                suppressHydrationWarning={true}
              >
                {r2Loading ? "กำลังออกสิทธิ์..." : "สร้าง Presigned Upload URL สำหรับ Cloudflare R2"}
              </button>
            </div>

          </div>
        </section>

      </div>
    </div>
  );
}
