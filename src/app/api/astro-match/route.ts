import { NextRequest } from "next/server";
import { notifyAstroMatch } from "@/lib/line";

// Cloudflare Pages + @cloudflare/next-on-pages requires Edge Runtime
export const runtime = "edge";
export const dynamic = "force-dynamic";

// ── Inlined Types & Interfaces ────────────────────────────────────────
type ZodiacSign = "aries" | "taurus" | "gemini" | "cancer" | "leo" | "virgo" | "libra" | "scorpio" | "sagittarius" | "capricorn" | "aquarius" | "pisces";
type ZodiacElement = "fire" | "earth" | "air" | "water";
type EnergyGoal = "wealth" | "love" | "health" | "power" | "protection";

interface AstroMatchFormData {
  birthdate: string;
  goal: string;
  name?: string;
  phone?: string;
}

interface AstroMatchResult {
  zodiac_sign: ZodiacSign;
  element: ZodiacElement;
  goal: EnergyGoal;
  recommended_gems: string[];
  energy_message: string;
  suggested_products: any[];
  created_at: string;
}

// ── Inlined EnergyGoal Mapper ─────────────────────────────────────────
function mapGoalToEnergyGoal(goal?: string): EnergyGoal {
  if (!goal) return "wealth";
  const mapping: Record<string, EnergyGoal> = {
    money: "wealth",
    love: "love",
    health: "health",
    career: "wealth",
    power: "power",
    "inner-peace": "protection",
    confidence: "power",
    communication: "power",
    spiritual: "protection",
    wealth: "wealth",
    protection: "protection",
  };
  return mapping[goal] || "wealth";
}

// ── Zodiac calculation ────────────────────────────────────────────────
function getZodiacSign(birthdate: string): { sign: ZodiacSign; element: ZodiacElement } {
  const date   = new Date(birthdate);
  const month  = date.getMonth() + 1;
  const day    = date.getDate();

  let sign: ZodiacSign;
  if      ((month === 3 && day >= 21) || (month === 4 && day <= 19)) sign = "aries";
  else if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) sign = "taurus";
  else if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) sign = "gemini";
  else if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) sign = "cancer";
  else if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) sign = "leo";
  else if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) sign = "virgo";
  else if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) sign = "libra";
  else if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) sign = "scorpio";
  else if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) sign = "sagittarius";
  else if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) sign = "capricorn";
  else if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) sign = "aquarius";
  else sign = "pisces";

  const elementMap: Record<ZodiacSign, ZodiacElement> = {
    aries: "fire", leo: "fire", sagittarius: "fire",
    taurus: "earth", virgo: "earth", capricorn: "earth",
    gemini: "air", libra: "air", aquarius: "air",
    cancer: "water", scorpio: "water", pisces: "water",
  };

  return { sign, element: elementMap[sign] };
}

// ── Call Google Gemini API for personalized reading ───────────────────
async function getAstroReading(
  sign: ZodiacSign,
  element: ZodiacElement,
  goal: string
): Promise<{ gems: string[]; message: string }> {
  const goalTh: Record<string, string> = {
    wealth: "ความมั่งคั่งและการเงิน",
    money:  "การเงินและดึงดูดโชคลาภ",
    love:   "ความรักและความสัมพันธ์",
    health: "สุขภาพและพลังชีวิต",
    power:  "อำนาจและความสำเร็จ",
    protection: "ความคุ้มครองและความปลอดภัย",
  };

  const signTh: Record<ZodiacSign, string> = {
    aries: "เมษ", taurus: "พฤษภ", gemini: "เมถุน", cancer: "กรกฎ",
    leo: "สิงห์", virgo: "กันย์", libra: "ตุลย์", scorpio: "พิจิก",
    sagittarius: "ธนู", capricorn: "มกร", aquarius: "กุมภ์", pisces: "มีน",
  };

  const elementTh: Record<ZodiacElement, string> = {
    fire: "ไฟ", earth: "ดิน", air: "ลม", water: "น้ำ",
  };

  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("Missing GEMINI_API_KEY env variable");
    }

    const prompt = `คุณคือ MigiJames ผู้เชี่ยวชาญด้านศาสตร์อัญมณีและพลังงาน
    
ลูกค้าราศี${signTh[sign]} ธาตุ${elementTh[element]} ต้องการเสริม${goalTh[goal] || goal}

ตอบเป็น JSON เท่านั้น ห้ามมี markdown และไม่มีตัวอักษรอื่นนอกเหนือจาก JSON:
{
  "gems": ["อัญมณี1", "อัญมณี2", "อัญมณี3"],
  "message": "ข้อความพลังงานส่วนตัวสำหรับลูกค้า 2-3 ประโยค อบอุ่น จริงใจ ให้กำลังใจ"
}`;

    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: prompt
              }
            ]
          }
        ],
        generationConfig: {
          responseMimeType: "application/json"
        }
      }),
    });

    if (!res.ok) throw new Error(`Gemini API error status: ${res.status}`);

    const data = await res.json() as any;
    let text: string = data?.candidates?.[0]?.content?.parts?.[0]?.text || "{}";

    // Strip markdown code fences if Gemini wraps JSON in ```json ... ```
    text = text.trim().replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/i, "").trim();

    let parsed: { gems?: string[]; message?: string } = {};
    try {
      parsed = JSON.parse(text);
    } catch {
      console.warn("Gemini returned non-JSON, using fallback");
    }

    if (parsed.gems && parsed.message) return parsed as { gems: string[]; message: string };
    
    // Parsed JSON missing required fields — fall through to fallback
    throw new Error("Gemini response missing gems or message fields");
  } catch (err) {
    console.warn("Gemini API call failed, using high-vibe fallback:", err);
    const fallbackGems: Record<ZodiacElement, string[]> = {
      fire: ["เพชร (Diamond)", "ทับทิม (Ruby)", "โกเมน (Garnet)"],
      earth: ["เพชร (Diamond)", "มรกต (Emerald)", "บุษราคัม (Yellow Sapphire)"],
      air: ["เพชร (Diamond)", "ไพลิน (Blue Sapphire)", "อเมทิสต์ (Amethyst)"],
      water: ["ไข่มุก (Pearl)", "อความารีน (Aquamarine)", "โอปอล (Opal)"]
    };

    return {
      gems: fallbackGems[element] || ["เพชร (Diamond)", "ไพลิน (Blue Sapphire)", "มรกต (Emerald)"],
      message: `กระแสพลังดวงดาวและธาตุ${elementTh[element]}ของชาวราศี${signTh[sign]}ในขณะนี้ สอดประสานกันอย่างสมบูรณ์แบบ อัญมณีแห่งชะตาลิขิตพร้อมร่วมเดินทางเพื่อปกป้องและเปิดรับความสว่างไสวในทุกๆ มิติของชีวิตค่ะ`,
    };
  }
}

// ── Inlined LINE Notify helper ────────────────────────────────────────
async function lineNotify(message: string): Promise<boolean> {
  const token = process.env.LINE_NOTIFY_TOKEN;
  if (!token || token === "your-line-notify-token") {
    return false;
  }
  try {
    const res = await fetch("https://notify-api.line.me/api/notify", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: `message=${encodeURIComponent(message)}`,
    });
    return res.ok;
  } catch {
    return false;
  }
}

// ── Route handler ─────────────────────────────────────────────────────
export async function POST(req: NextRequest) {
  try {
    const body: AstroMatchFormData = await req.json();

    if (!body.birthdate || !body.goal) {
      return new Response(
        JSON.stringify({ success: false, error: "กรุณากรอกวันเกิดและเป้าหมาย" }),
        {
          status: 400,
          headers: { "Content-Type": "application/json" },
        }
      );
    }

    const { sign, element } = getZodiacSign(body.birthdate);
    const { gems, message } = await getAstroReading(sign, element, body.goal);

    const energyGoal = mapGoalToEnergyGoal(body.goal);

    const result: AstroMatchResult = {
      zodiac_sign:        sign,
      element:            element,
      goal:               energyGoal,
      recommended_gems:   gems,
      energy_message:     message,
      suggested_products: [],
      created_at:         new Date().toISOString(),
    };

    // ── Save to Supabase via Native REST API (No SDK to prevent Edge crashes) ──
    try {
      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
      const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
      
      if (supabaseUrl && serviceKey) {
        const dbRes = await fetch(`${supabaseUrl}/rest/v1/astro_matches`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "apikey": serviceKey,
            "Authorization": `Bearer ${serviceKey}`,
          },
          body: JSON.stringify({
            birthdate:       body.birthdate,
            zodiac_sign:     sign,
            element,
            goal:            energyGoal,
            recommended_gems: gems,
            energy_message:  message,
            name:            body.name ?? null,
            phone:           body.phone ?? null,
          }),
        });
        if (!dbRes.ok) {
          console.warn("Supabase REST insert returned status:", dbRes.status);
        }
      } else {
        console.warn("Supabase credentials missing in Environment Variables");
      }
    } catch (dbErr) {
      console.warn("Supabase REST insertion caught (graceful degradation):", dbErr);
    }

    // ── Notify admin via LINE (LINE OA + LINE Notify) ──────────────────
    if (body.name && body.phone) {
      const goalTh: Record<string, string> = {
        wealth: "ความมั่งคั่งและการเงิน",
        money:  "การเงินและดึงดูดโชคลาภ",
        love:   "ความรักและความสัมพันธ์",
        health: "สุขภาพและพลังชีวิต",
        power:  "อำนาจและความสำเร็จ",
        protection: "ความคุ้มครองและความปลอดภัย",
      };

      const signTh: Record<string, string> = {
        aries: "เมษ", taurus: "พฤษภ", gemini: "เมถุน", cancer: "กรกฎ",
        leo: "สิงห์", virgo: "กันย์", libra: "ตุลย์", scorpio: "พิจิก",
        sagittarius: "ธนู", capricorn: "มกร", aquarius: "กุมภ์", pisces: "มีน",
      };

      const elementTh: Record<string, string> = {
        fire: "ไฟ", earth: "ดิน", air: "ลม", water: "น้ำ",
      };

      await notifyAstroMatch({
        name: body.name,
        phone: body.phone,
        birthdate: body.birthdate,
        zodiacSign: signTh[sign] || sign,
        element: elementTh[element] || element,
        goal: goalTh[energyGoal] || body.goal || "ไม่ระบุ",
        gems: gems
      }).catch((err) => {
        console.error("Failed to notify Astro Match via LINE:", err);
      });
    }

    return new Response(
      JSON.stringify({
        success: true,
        data:    result,
      }),
      {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }
    );

  } catch (err: any) {
    console.error("Astro match error:", err);
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: "เกิดข้อผิดพลาด กรุณาลองใหม่",
        devError: err?.message || String(err),
        devStack: err?.stack || ""
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}
