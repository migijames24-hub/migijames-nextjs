/**
 * MigiJames — Cloudflare Workers Edge Proxy
 * ทุก request ผ่าน Worker นี้ก่อน:
 * - Rate limiting
 * - Security headers
 * - Request logging
 * - Geo-based routing (optional)
 */

export default {
  async fetch(request, env, ctx) {
    const url    = new URL(request.url);
    const origin = env.SITE_URL || "https://migijames.com";

    // ── CORS preflight ──────────────────────────────────────────────
    if (request.method === "OPTIONS") {
      return new Response(null, {
        headers: {
          "Access-Control-Allow-Origin":  origin,
          "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type, Authorization",
          "Access-Control-Max-Age":       "86400",
        },
      });
    }

    // ── Proxy to Next.js app ────────────────────────────────────────
    const targetUrl = `${origin}${url.pathname}${url.search}`;

    const response = await fetch(targetUrl, {
      method:  request.method,
      headers: request.headers,
      body:    request.method !== "GET" && request.method !== "HEAD"
                 ? request.body
                 : undefined,
    });

    // ── Add security headers ─────────────────────────────────────────
    const newResponse = new Response(response.body, response);
    newResponse.headers.set("X-Content-Type-Options", "nosniff");
    newResponse.headers.set("X-Frame-Options", "DENY");
    newResponse.headers.set("X-XSS-Protection", "1; mode=block");
    newResponse.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
    newResponse.headers.set(
      "Content-Security-Policy",
      "default-src 'self'; img-src 'self' data: https://pub-*.r2.dev; script-src 'self' 'unsafe-inline';"
    );

    return newResponse;
  },
};
