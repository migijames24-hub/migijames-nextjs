import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase-admin";

export const runtime = "edge";

export async function POST(req: NextRequest) {
  try {
    const { content } = await req.json();

    if (!content || !content.trim()) {
      return NextResponse.json({ success: false, error: "กรุณาระบุเนื้อหารีวิวที่ต้องการวิเคราะห์" }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ success: false, error: "ไม่พบ GEMINI_API_KEY ในระบบ" }, { status: 500 });
    }

    const supabase = createAdminClient();
    
    // Fetch products list to help AI match to a real product
    const { data: products } = await supabase
      .from("products")
      .select("id, name, name_th, slug")
      .limit(30);

    const productsListStr = (products || [])
    const systemPrompt = `You are a branding analyst, SEO engineer, and spiritual strategist for MigiJames (Sacred Alchemical Jewelry).
Analyze this customer review text and map it into the Migijames Review Taxonomy v2.0.

Review Text to analyze:
"${content}"

Available Products in the database:
${productsListStr || "No products currently in the database."}

Taxonomy Rules:
Main Categories (primary_category):
- luck: Luck & Prosperity (ผลลัพธ์ด้านโชคลาภและการเงิน)
- career: Career & Business (ผลลัพธ์ด้านอาชีพและธุรกิจ)
- love: Love & Relationships (ความรักและเมตตา)
- spiritual: Spiritual Experience (สิ่งศักดิ์สิทธิ์และประสบการณ์ทางจิตวิญญาณ)
- product: Product Reviews (รีวิวสินค้า)
- service: Customer Experience (รีวิวบริการ)
- special: Special Stories (เรื่องราวพิเศษ)

Subcategories (sub_category):
- luck (ได้โชคต่อเนื่อง)
- lottery (ได้โชคต่อเนื่องทุกงวด)
- luck-before-receiving (ยังไม่ทันได้แหวนก็ได้โชค)
- ten-thousand (ได้เงินหลักหมื่น)
- hundred-thousand (ได้เงินแสน)
- million (ได้หลักล้าน)
- finance (การเงิน)
- debt (ใช้หนี้)
- career (เรื่องงาน)
- business (ค้าขายดี)
- insurance (ขายประกัน)
- trading (เทรดหุ้น / เทรดทอง)
- sell-land (ขายที่ได้)
- land (ที่ดิน)
- love (ความรัก)
- patronage (ความรักดี / มีคนอุปถัมภ์)
- divine-mother (รีวิวพระแม่)
- answered-prayer (อธิษฐานศักดิ์สิทธิ์)
- snake (เจองู)
- dream (ฝัน)
- spiritual-experience (มีอาการแปลกๆ)
- no-ritual (ไม่ทำพิธี)
- beautiful (สวย)
- diamond (รวมรีวิวเพชรแบบเม็ด)
- quality (ไม่ลอก...ผ่านไปเกือบปี)
- received (ได้รับของแล้ว)
- service (บริการดี)
- trust (ไว้ใจ Migijames)
- refund (คืนเงิน)
- lost-found (ทำหาย / หาเจอแล้ว)

Recommend Sale Page (recommended_sale_page):
- Select appropriate collection path, e.g.:
  - "/collections/heart" (for luck, finance, debt, land, ten-thousand, hundred-thousand)
  - "/collections/lottery" (for lottery)
  - "/success-stories" (for luck-before-receiving)
  - "/collections/premium" (for million)
  - "/collections/career" (for career)
  - "/collections/business" (for business)
  - "/collections/insurance" (for insurance)
  - "/collections/investor" (for trading)
  - "/collections/property" (for sell-land)
  - "/collections/love" (for love)
  - "/collections/charm" (for patronage)
  - "/collections/mother-goddess" (for divine-mother)
  - "/collections/sacred" (for answered-prayer)
  - "/stories/spiritual" (for snake, dream)
  - "/faq#spiritual" (for spiritual-experience)
  - "/faq" (for no-ritual)
  - "/collections/jewelry" (for beautiful)
  - "/collections/diamond" (for diamond)
  - "/quality-guarantee" (for quality)
  - "/shipping-info" (for received)
  - "/about" (for service)
  - "/brand-story" (for trust)
  - "/guarantee" (for refund)
  - "/stories" (for lost-found)

Recommend Ads Campaign (recommended_ads_campaign):
- Suggest a creative Meta campaign, e.g. "Wealth Campaign", "Investor Campaign", "Love Campaign", "Spiritual Stories Campaign", "Diamond Luxury Campaign", etc.

Instructions for AI Generated Sections:
1. ai_headline: Generate a short, premium, compelling title in Thai (e.g. "ปิดการขายที่ดินภายใน 5 วัน", "หลังได้รับแหวน ลูกค้าติดต่อกลับทันที"). Keep it elegant and impactful. Do not make false claims.
2. ai_summary: Generate a concise summary in Thai (strictly under 70 words) focused on the customer's success/realization.
3. key_results: Generate 2-4 highlight achievements as a short list of bullet points starting with '✓' (e.g. ["✓ ขายที่ดินสำเร็จ", "✓ กำไร 200,000 บาท", "✓ ได้เงินหลักแสน"]).
4. ai_extraction:
   - money_amount: Extract money numbers, e.g. "200,000 บาท" or "ได้เงินแสน", or null if not found.
   - timeline: Extract duration, e.g. "5 วัน", "2 ปี", or null if not found.
   - location: Extract location mention (provinces, e.g., "กรุงเทพ", "เชียงใหม่") or null.
   - business_type: e.g., "อสังหาริมทรัพย์", "ขายออนไลน์", "พนักงานประจำ", or null.
   - product_mention: Mention of any Migijames product if found.
   - prayer_mention: Mentions of spiritual items or deities, e.g., "พระพิฆเนศ", "พญานาค", or null.
   - result_type: Group into "Wealth", "Love", "Career", "Luck", "Spiritual", "Service", or "Quality".
   - highlights: Array of important keywords or numbers found (e.g. ["200,000 บาท", "5 วัน", "ได้เงินล้าน"]).
5. SEO Fields:
   - seo_title: Compelling title tag, under 60 characters, in Thai (e.g., "รีวิว[พาดหัวรีวิว] | MigiJames Alchemical Jewelry")
   - seo_description: High-CTR meta description under 150 characters, summarizing the story.
   - slug: Generate a clean, English-friendly URL slug (e.g., "sell-land-property-success-200k" or "wealthy-flow-naga-ring")
   - keywords: Array of 5-8 SEO keywords in Thai/English.
   - json_ld: Build a valid JSON-LD structure matching type "Review" on "Product" (MigiJames Jewelry).
   - faq_schema: Generate an array of 1-2 FAQ items (question and answer in Thai) derived from this review (e.g. Q: "บูชาแหวนรุ่นใดถึงสมปรารถนา?" A: "ลูกค้ารายนี้แนะนำแหวน...")

Return ONLY a valid JSON object matching the format below. Do not wrap in markdown tags like \`\`\`json.
{
  "primary_category": "slug",
  "sub_category": "slug",
  "tags": ["tag1", "tag2", "tag3"],
  "emotion": "EmotionName",
  "intent": "IntentName",
  "recommended_product_id": "product_uuid_or_null",
  "recommended_sale_page": "/collections/...",
  "recommended_ads_campaign": "Campaign Name",
  "seo_score": 95,
  "ai_headline": "พาดหัวสั้นหรูหรา",
  "ai_summary": "บทสรุปสั้นกระชับไม่เกิน 70 คำ",
  "key_results": ["✓ ผลลัพธ์ 1", "✓ ผลลัพธ์ 2"],
  "ai_extraction": {
    "money_amount": "200,000 บาท",
    "timeline": "5 วัน",
    "location": null,
    "business_type": "อสังหาฯ",
    "product_mention": null,
    "prayer_mention": null,
    "result_type": "Wealth",
    "highlights": ["200,000 บาท", "5 วัน"]
  },
  "seo_title": "SEO Title",
  "seo_description": "SEO Description",
  "slug": "seo-friendly-url-slug",
  "keywords": ["keyword1", "keyword2"],
  "json_ld": {},
  "faq_schema": []
}`;

    // Call Gemini API (1.5-flash) using native fetch
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: systemPrompt }] }],
          generationConfig: {
            responseMimeType: "application/json",
            temperature: 0.1,
          },
        }),
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      return NextResponse.json({ success: false, error: `Gemini API error: ${errorText}` }, { status: 500 });
    }

    const resultData = await response.json();
    const responseText = resultData?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!responseText) {
      return NextResponse.json({ success: false, error: "ล้มเหลวในการอ่านผลวิเคราะห์จาก AI" }, { status: 500 });
    }

    const aiAnalysis = JSON.parse(responseText.trim());

    return NextResponse.json({
      success: true,
      data: aiAnalysis
    });

  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
