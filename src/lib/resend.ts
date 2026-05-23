import { Resend } from "resend";
import type { ContactFormData, AstroMatchResult } from "@/types";

// Lazy initialization of Resend client to prevent crashes if RESEND_API_KEY is missing at import time
let resendInstance: Resend | null = null;
function getResend() {
  if (!resendInstance) {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.warn("RESEND_API_KEY environment variable is missing. Resend will not send emails.");
      return null;
    }
    resendInstance = new Resend(apiKey);
  }
  return resendInstance;
}

const FROM    = process.env.RESEND_FROM_EMAIL || "migijames24@gmail.com";
const ADMIN   = process.env.RESEND_ADMIN_EMAIL || "migijames24@gmail.com";
const SITE    = (process.env.NEXT_PUBLIC_SITE_URL || "https://migijames.com").replace(/\/$/, "");

// ── Shared styles ─────────────────────────────────────────────────────
const baseStyle = `
  font-family: 'DM Sans', Sarabun, system-ui, sans-serif;
  color: #2C2420;
  max-width: 600px;
  margin: 0 auto;
`;

const champagneBtn = `
  display: inline-block;
  background: #C9A884;
  color: #ffffff;
  padding: 12px 28px;
  border-radius: 4px;
  text-decoration: none;
  font-weight: 600;
  font-size: 14px;
  letter-spacing: 0.04em;
`;

// ── 1. Contact confirmation → Customer ────────────────────────────────
export async function sendContactConfirmation(data: ContactFormData) {
  if (!data.email) return null;
  const resend = getResend();
  if (!resend) {
    console.warn("Skipping sendContactConfirmation: Resend client not initialized.");
    return null;
  }
  return resend.emails.send({
    from:    `MigiJames <${FROM}>`,
    to:      data.email,
    subject: "ขอบคุณที่ติดต่อ MigiJames 💎",
    html: `
      <div style="${baseStyle}">
        <div style="border-bottom: 2px solid #C9A884; padding-bottom: 16px; margin-bottom: 24px;">
          <h1 style="font-family: 'Playfair Display', Georgia, serif; font-size: 28px; color: #2C2420; margin: 0;">
            <em>Migi</em>James
          </h1>
          <p style="color: #8C7B6B; font-size: 12px; letter-spacing: 0.12em; text-transform: uppercase; margin: 4px 0 0;">
            Jewelry Story Telling
          </p>
        </div>
        <h2 style="font-size: 18px; color: #2C2420;">สวัสดีคุณ${data.name} 🌸</h2>
        <p style="line-height: 1.8; color: #5C4E43;">
          ขอบคุณที่ส่งข้อความมานะคะ เราได้รับข้อมูลของคุณเรียบร้อยแล้ว<br>
          ทีม MigiJames จะติดต่อกลับภายใน <strong>24 ชั่วโมง</strong> ค่ะ
        </p>
        <div style="background: #F8F4EE; border: 1px solid #E8D9C5; border-radius: 8px; padding: 16px 20px; margin: 24px 0;">
          <p style="margin: 0; font-size: 13px; color: #8C7B6B;">ข้อมูลที่ส่งมา:</p>
          <p style="margin: 8px 0 0; font-size: 14px;"><strong>ชื่อ:</strong> ${data.name}</p>
          <p style="margin: 4px 0 0; font-size: 14px;"><strong>โทร:</strong> ${data.phone}</p>
          ${data.message ? `<p style="margin: 4px 0 0; font-size: 14px;"><strong>ข้อความ:</strong> ${data.message}</p>` : ""}
        </div>
        <p style="text-align: center; margin: 28px 0;">
          <a href="${SITE}/#collections" style="${champagneBtn}">ชม Collections ทั้งหมด</a>
        </p>
        <p style="font-size: 12px; color: #8C7B6B; text-align: center; border-top: 1px solid #E8D9C5; padding-top: 16px;">
          MigiJames · Jewelry Story Telling Since 2018<br>
          <a href="https://lin.ee/vvWYFY2" style="color: #C9A884;">LINE: @migijames</a>
        </p>
      </div>
    `,
  });
}

// ── 2. New contact alert → Admin ──────────────────────────────────────
export async function sendAdminContactAlert(data: ContactFormData) {
  const resend = getResend();
  if (!resend) {
    console.warn("Skipping sendAdminContactAlert: Resend client not initialized.");
    return null;
  }
  return resend.emails.send({
    from:    `MigiJames System <${FROM}>`,
    to:      ADMIN,
    subject: `🔔 ลูกค้าใหม่: ${data.name} — ${data.phone}`,
    html: `
      <div style="${baseStyle}">
        <h2 style="color: #C9A884;">📬 ลูกค้าใหม่ติดต่อเข้ามา</h2>
        <table style="width:100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 8px; color: #8C7B6B; width: 100px;">ชื่อ</td><td style="padding: 8px; font-weight: 600;">${data.name}</td></tr>
          <tr style="background:#F8F4EE;"><td style="padding: 8px; color: #8C7B6B;">อีเมล</td><td style="padding: 8px;">${data.email || "ไม่ได้ระบุ"}</td></tr>
          <tr><td style="padding: 8px; color: #8C7B6B;">โทร</td><td style="padding: 8px;">${data.phone}</td></tr>
          ${data.lineId ? `<tr style="background:#F8F4EE;"><td style="padding: 8px; color: #06C755; font-weight: 600;">LINE ID</td><td style="padding: 8px; color: #06C755; font-weight: 600;">${data.lineId}</td></tr>` : ""}
          ${data.goal ? `<tr><td style="padding: 8px; color: #8C7B6B;">เป้าหมาย</td><td style="padding: 8px;">${data.goal}</td></tr>` : ""}
          ${data.birthdate ? `<tr style="background:#F8F4EE;"><td style="padding: 8px; color: #8C7B6B;">วันเกิด</td><td style="padding: 8px;">${data.birthdate}</td></tr>` : ""}
          <tr><td style="padding: 8px; color: #8C7B6B;">ข้อความ</td><td style="padding: 8px;">${data.message || "-"}</td></tr>
        </table>
        <p style="margin-top: 20px; font-size: 12px; color: #8C7B6B;">
          ส่งจาก migijames.com · ${new Date().toLocaleString("th-TH")}
        </p>
      </div>
    `,
  });
}

// ── 3. Astro match result → Customer ─────────────────────────────────
export async function sendAstroMatchResult(email: string, name: string, result: AstroMatchResult) {
  const resend = getResend();
  if (!resend) {
    console.warn("Skipping sendAstroMatchResult: Resend client not initialized.");
    return null;
  }
  return resend.emails.send({
    from:    `MigiJames <${FROM}>`,
    to:      email,
    subject: `✨ ผลการวิเคราะห์ดวงและอัญมณีของคุณ${name}`,
    html: `
      <div style="${baseStyle}">
        <div style="border-bottom: 2px solid #C9A884; padding-bottom: 16px; margin-bottom: 24px;">
          <h1 style="font-family: 'Playfair Display', Georgia, serif; font-size: 24px; margin: 0;"><em>Migi</em>James</h1>
          <p style="color: #8C7B6B; font-size: 11px; letter-spacing: 0.15em; text-transform: uppercase; margin: 4px 0 0;">Astro-Gem Analysis</p>
        </div>
        <h2 style="font-size: 18px;">ผลการวิเคราะห์ของคุณ${name} 🔮</h2>
        <div style="background: linear-gradient(135deg, #F8F4EE, #EAE0D2); border-radius: 10px; padding: 20px 24px; margin: 20px 0;">
          <p style="font-size: 13px; color: #8C7B6B; margin: 0 0 8px; text-transform: uppercase; letter-spacing: 0.1em;">ราศีและธาตุ</p>
          <p style="font-size: 22px; font-weight: 700; margin: 0; font-family: 'Playfair Display', Georgia, serif; font-style: italic;">${result.zodiac_sign} · ${result.element}</p>
          <hr style="border: none; border-top: 1px solid #C9A884; margin: 14px 0;">
          <p style="font-size: 13px; color: #8C7B6B; margin: 0 0 8px; text-transform: uppercase; letter-spacing: 0.1em;">อัญมณีที่แนะนำ</p>
          <p style="font-size: 16px; font-weight: 600; margin: 0;">${result.recommended_gems.join(" · ")}</p>
        </div>
        <p style="line-height: 1.85; color: #5C4E43; font-size: 14px; background: #FDFCF9; padding: 16px; border-left: 3px solid #C9A884; border-radius: 0 6px 6px 0;">
          ${result.energy_message}
        </p>
        <p style="text-align: center; margin: 28px 0;">
          <a href="${SITE}/contact?ref=astro" style="${champagneBtn}">นัดปรึกษาเพื่อออกแบบชิ้นงาน ↗</a>
        </p>
      </div>
    `,
  });
}
