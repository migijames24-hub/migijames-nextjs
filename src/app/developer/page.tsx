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

  // ── 5. Bespoke CRM Sandbox ─────────────────────────────────────────────
  const [crmLoading, setCrmLoading] = useState(false);
  const [crmResult, setCrmResult] = useState<TestResult | null>(null);
  const [crmForm, setCrmForm] = useState({
    name: "",
    phone: "",
    tier: "regular",
    zodiac_sign: "",
    element: "",
    lucky_gems: "",
    summary: "",
    products: "",
    amount: 0,
    status: "inquiry",
  });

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

  // ── 5. Bespoke Order CRM Builder ────────────────────────────────────────
  const quickFillPreset = (preset: string) => {
    if (preset === "master-fa") {
      setCrmForm({
        name: "เด่น มาสเตอร์ฟา",
        phone: "089-999-9999",
        tier: "vvip",
        zodiac_sign: "มังกร",
        element: "ไฟ",
        lucky_gems: "ไพลิน, ทับทิม, ไหมทอง",
        summary: "ออกแบบกำไลจักรพรรดิเบญจธาตุ เสริมบารมีและอำนาจการปกครอง",
        products: "กำไลหินมงคล Custom, จี้หินเสริมดวง",
        amount: 29900,
        status: "in-progress",
      });
    } else if (preset === "vip-customer") {
      setCrmForm({
        name: "คุณกมลวรรณ รุ่งเรือง",
        phone: "081-111-1111",
        tier: "vip",
        zodiac_sign: "กรกฎ",
        element: "น้ำ",
        lucky_gems: "อความารีน, ลาริมาร์, ไข่มุกแท้",
        summary: "สร้อยข้อมือหินอความารีนพรีเมียม เสริมดวงสุขภาพและความสงบทางอารมณ์",
        products: "สร้อยข้อมือ Aquamarine Premium 10mm",
        amount: 12500,
        status: "inquiry",
      });
    } else if (preset === "delivered-order") {
      setCrmForm({
        name: "คุณธนพัฒน์ ทรัพย์ทวี",
        phone: "082-222-2222",
        tier: "regular",
        zodiac_sign: "พิจิก",
        element: "ดิน",
        lucky_gems: "ไทเกอร์อาย, นิลดำ",
        summary: "แหวนหินตาเสือกรอบเงินแท้รมดำ เสริมการเจรจาต่อรองธุรกิจและการปกป้องคุ้มครอง",
        products: "แหวนหินตาเสือเงินแท้",
        amount: 5900,
        status: "delivered",
      });
    }
  };

  const handleCrmSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCrmLoading(true);
    setCrmResult(null);
    try {
      const luckyGemsArray = crmForm.lucky_gems
        ? crmForm.lucky_gems.split(",").map((g) => g.trim()).filter(Boolean)
        : [];
      const productsArray = crmForm.products
        ? crmForm.products.split(",").map((p) => p.trim()).filter(Boolean)
        : [];

      const res = await fetch("/api/developer/test", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "create-mock-order",
          payload: {
            name: crmForm.name,
            phone: crmForm.phone,
            tier: crmForm.tier,
            zodiac_sign: crmForm.zodiac_sign || null,
            element: crmForm.element || null,
            lucky_gems: luckyGemsArray,
            summary: crmForm.summary,
            products: productsArray,
            amount: Number(crmForm.amount) || 0,
            status: crmForm.status,
          },
        }),
      });
      const data = await res.json();
      setCrmResult(data);
    } catch (err: any) {
      setCrmResult({ success: false, error: err.message });
    } finally {
      setCrmLoading(false);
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

        {/* ── Section 3: CRM Builder ────────────────────────────────────── */}
        <section className="mt-16 mb-12">
          <h2 className="font-serif text-2xl md:text-3xl text-ink-800 mb-6 border-l-2 border-champagne-400 pl-4">
            3. เครื่องมือสร้างข้อมูลออเดอร์มงคลจำลอง (Supabase Bespoke Order CRM Builder)
          </h2>
          
          <div className="bg-white border border-champagne-200 rounded-2xl p-6 md:p-8 shadow-sm">
            <div className="flex flex-col lg:flex-row justify-between lg:items-center border-b border-champagne-100 pb-6 mb-6 gap-4">
              <div>
                <h3 className="font-serif text-xl font-medium text-ink-900">✨ บันทึกข้อมูลลูกค้า & สถานะ Bespoke Order</h3>
                <p className="text-sm text-ink-600 font-light mt-1">
                  สร้างหรืออัปเดตข้อมูลลูกค้าลงฐานข้อมูลจริง เพื่อทดสอบระบบ Bespoke Order Tracker ค้นหาด้วยเบอร์โทรศัพท์
                </p>
              </div>
              
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs text-ink-500 font-medium">Quick Fill Presets:</span>
                <button
                  type="button"
                  onClick={() => quickFillPreset("master-fa")}
                  className="bg-cream-100 hover:bg-champagne-100 border border-champagne-200 text-ink-800 text-xs px-3 py-1.5 rounded-lg transition-colors"
                >
                  👑 VVIP Master Fa (089-999-9999)
                </button>
                <button
                  type="button"
                  onClick={() => quickFillPreset("vip-customer")}
                  className="bg-cream-100 hover:bg-champagne-100 border border-champagne-200 text-ink-800 text-xs px-3 py-1.5 rounded-lg transition-colors"
                >
                  ✨ VIP คุณกมลวรรณ (081-111-1111)
                </button>
                <button
                  type="button"
                  onClick={() => quickFillPreset("delivered-order")}
                  className="bg-cream-100 hover:bg-champagne-100 border border-champagne-200 text-ink-800 text-xs px-3 py-1.5 rounded-lg transition-colors"
                >
                  📦 Delivered คุณธนพัฒน์ (082-222-2222)
                </button>
              </div>
            </div>

            {crmResult && (
              <div className="mb-6">
                {crmResult.success ? (
                  <div className="bg-green-50 border border-green-200 rounded-xl p-5 text-sm text-green-800">
                    <div className="flex items-start gap-3">
                      <div className="text-2xl">🎉</div>
                      <div className="flex-1">
                        <p className="font-semibold text-green-900 mb-1">บันทึกข้อมูลและสร้างออเดอร์จำลองสำเร็จ!</p>
                        <p className="text-xs text-green-700 font-light mb-3">
                          ข้อมูลได้รับการอัปเดตลงตาราง `clients` และ `consultations` เรียบร้อยแล้ว
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono bg-white/60 p-3 rounded-lg border border-green-100 mb-4">
                          <div><strong>Client ID:</strong> {crmResult.data.client_id}</div>
                          <div><strong>Consultation ID:</strong> {crmResult.data.consultation.id}</div>
                          <div><strong>ลูกค้า:</strong> {crmForm.name}</div>
                          <div><strong>เบอร์โทร:</strong> {crmForm.phone}</div>
                          <div><strong>สถานะ:</strong> <span className="underline font-bold uppercase">{crmResult.data.consultation.status}</span></div>
                          <div><strong>ยอดรวม:</strong> {crmResult.data.consultation.amount.toLocaleString()} บาท</div>
                        </div>
                        <div className="flex flex-wrap gap-3">
                          <a
                            href={`/tracker?q=${crmForm.phone}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center bg-green-700 hover:bg-green-800 text-white text-xs font-medium px-4 py-2.5 rounded-lg transition-colors shadow-sm"
                          >
                            🔍 เปิดดูบน Bespoke Tracker สำหรับออเดอร์นี้ →
                          </a>
                          <button
                            type="button"
                            onClick={() => setCrmResult(null)}
                            className="bg-white hover:bg-cream-50 border border-green-200 text-green-800 text-xs font-medium px-4 py-2.5 rounded-lg transition-colors"
                          >
                            ปิดป้ายแจ้งเตือน
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="bg-red-50 border border-red-200 rounded-xl p-5 text-sm text-red-800">
                    <div className="flex items-start gap-3">
                      <div className="text-2xl">❌</div>
                      <div>
                        <p className="font-semibold text-red-900 mb-1">บันทึกข้อมูลล้มเหลว</p>
                        <p className="text-xs font-mono">{crmResult.error || "เกิดข้อผิดพลาดในการเขียนข้อมูลลง Supabase"}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            <form onSubmit={handleCrmSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* ฝั่งซ้าย: ข้อมูลลูกค้า */}
                <div className="space-y-4">
                  <h4 className="font-serif text-base font-medium text-ink-800 border-b border-cream-200 pb-2">
                    👤 ข้อมูลลูกค้า (Client Profile)
                  </h4>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] tracking-wider font-semibold uppercase text-ink-500 mb-1">
                        ชื่อ-นามสกุลจริง <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="กรอกชื่อลูกค้า"
                        value={crmForm.name}
                        onChange={(e) => setCrmForm({ ...crmForm, name: e.target.value })}
                        className="input text-sm py-2.5 px-3 min-h-[44px]"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] tracking-wider font-semibold uppercase text-ink-500 mb-1">
                        เบอร์โทรศัพท์ <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="เช่น 089-999-9999"
                        value={crmForm.phone}
                        onChange={(e) => setCrmForm({ ...crmForm, phone: e.target.value })}
                        className="input text-sm py-2.5 px-3 min-h-[44px]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="block text-[10px] tracking-wider font-semibold uppercase text-ink-500 mb-1">
                        ระดับลูกค้า (Tier)
                      </label>
                      <select
                        value={crmForm.tier}
                        onChange={(e) => setCrmForm({ ...crmForm, tier: e.target.value })}
                        className="input text-sm py-2.5 px-2 min-h-[44px] bg-white cursor-pointer"
                      >
                        <option value="regular">Regular</option>
                        <option value="vip">VIP ✨</option>
                        <option value="vvip">VVIP 👑</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-[10px] tracking-wider font-semibold uppercase text-ink-500 mb-1">
                        ราศีเกิด (Zodiac)
                      </label>
                      <input
                        type="text"
                        placeholder="เช่น มังกร"
                        value={crmForm.zodiac_sign}
                        onChange={(e) => setCrmForm({ ...crmForm, zodiac_sign: e.target.value })}
                        className="input text-sm py-2.5 px-3 min-h-[44px]"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] tracking-wider font-semibold uppercase text-ink-500 mb-1">
                        ธาตุเจ้าเรือน
                      </label>
                      <input
                        type="text"
                        placeholder="เช่น ไฟ"
                        value={crmForm.element}
                        onChange={(e) => setCrmForm({ ...crmForm, element: e.target.value })}
                        className="input text-sm py-2.5 px-3 min-h-[44px]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] tracking-wider font-semibold uppercase text-ink-500 mb-1">
                      อัญมณีนำโชคจำลอง (คั่นด้วยจุลภาค `,`)
                    </label>
                    <input
                      type="text"
                      placeholder="ไพลิน, ทับทิม, ไหมทอง"
                      value={crmForm.lucky_gems}
                      onChange={(e) => setCrmForm({ ...crmForm, lucky_gems: e.target.value })}
                      className="input text-sm py-2.5 px-3 min-h-[44px]"
                    />
                  </div>
                </div>

                {/* ฝั่งขวา: ข้อมูลชิ้นงาน & ออเดอร์ */}
                <div className="space-y-4">
                  <h4 className="font-serif text-base font-medium text-ink-800 border-b border-cream-200 pb-2">
                    💎 รายละเอียดออเดอร์ (Bespoke Order Details)
                  </h4>
                  
                  <div>
                    <label className="block text-[10px] tracking-wider font-semibold uppercase text-ink-500 mb-1">
                      สรุปรายละเอียดความต้องการ (Summary) <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      required
                      rows={2}
                      placeholder="อธิบายสรุปความต้องการดวง อัญมณีที่จัด และดีไซน์..."
                      value={crmForm.summary}
                      onChange={(e) => setCrmForm({ ...crmForm, summary: e.target.value })}
                      className="input text-sm py-2.5 px-3 min-h-[70px] resize-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] tracking-wider font-semibold uppercase text-ink-500 mb-1">
                        มูลค่าออเดอร์ (บาท)
                      </label>
                      <input
                        type="number"
                        placeholder="เช่น 15900"
                        value={crmForm.amount || ""}
                        onChange={(e) => setCrmForm({ ...crmForm, amount: Number(e.target.value) })}
                        className="input text-sm py-2.5 px-3 min-h-[44px]"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] tracking-wider font-semibold uppercase text-ink-500 mb-1">
                        สถานะการจัดทำ (Status)
                      </label>
                      <select
                        value={crmForm.status}
                        onChange={(e) => setCrmForm({ ...crmForm, status: e.target.value })}
                        className="input text-sm py-2.5 px-2 min-h-[44px] bg-white cursor-pointer"
                      >
                        <option value="inquiry">Step I: วิเคราะห์และวางดาวชะตา (Inquiry)</option>
                        <option value="in-progress">Step II & III: จัดหาอัญมณี & ออกแบบตัวเรือน (In-Progress)</option>
                        <option value="delivered">Step IV: ปลุกเสก & จัดส่งแล้ว (Delivered)</option>
                        <option value="cancelled">ยกเลิกรายการ (Cancelled)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] tracking-wider font-semibold uppercase text-ink-500 mb-1">
                      รายการสินค้าที่สั่งจัดทำ (คั่นด้วยจุลภาค `,`)
                    </label>
                    <input
                      type="text"
                      placeholder="เช่น กำไลหินมงคล Custom, จี้หินเสริมดวง"
                      value={crmForm.products}
                      onChange={(e) => setCrmForm({ ...crmForm, products: e.target.value })}
                      className="input text-sm py-2.5 px-3 min-h-[44px]"
                    />
                  </div>
                </div>

              </div>

              <div className="border-t border-champagne-100 pt-6 flex justify-end">
                <button
                  type="submit"
                  disabled={crmLoading}
                  className="btn-primary w-full md:w-auto md:px-8 py-3.5 tracking-wider uppercase text-xs min-h-[44px] flex items-center justify-center gap-2"
                >
                  {crmLoading ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-4.5 w-4.5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      กำลังบันทึกลง Supabase...
                    </>
                  ) : (
                    "บันทึกข้อมูลจำลอง Bespoke Order ลง Supabase 🚀"
                  )}
                </button>
              </div>
            </form>
          </div>
        </section>

      </div>
    </div>
  );
}
