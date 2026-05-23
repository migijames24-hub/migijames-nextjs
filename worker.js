/**
 * MigiJames — Cloudflare Pages Functions Edge Proxy
 * ไม่ใช่ standalone Worker — เป็น Security Header middleware
 * ทำงานเป็น Pages Functions (_middleware) ถ้าต้องการ
 * 
 * ⚠️ worker.js นี้ไม่ถูกใช้งานใน Cloudflare Pages โดยตรง
 * ให้ใช้ src/middleware.ts แทนสำหรับ Next.js middleware
 */

export default {
  async fetch(request, env, ctx) {
    // ส่ง request ไปยัง next-on-pages handler โดยตรง
    // ไม่ fetch ตัวเอง (ป้องกัน infinite loop)
    return env.ASSETS.fetch(request);
  },
};
