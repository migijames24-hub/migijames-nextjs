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
      .map(p => `- ID: ${p.id}, Name: ${p.name_th} (${p.name}), Slug: ${p.slug}`)
      .join("\n");

    const systemPrompt = `You are a branding analyst and spiritual strategist for MigiJames (Sacred Alchemical Jewelry).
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

Determine:
1. primary_category (must be one of the 7 main category slugs: luck, career, love, spiritual, product, service, special)
2. sub_category (must be one of the 30 subcategory slugs)
3. tags (array of 3 to 5 relevant Thai keywords like 'เงิน', 'โชคลาภ', 'ปัง', 'ความรัก', 'สุขภาพ')
4. emotion (e.g. Joy, Surprise, Peace, Gratitude, Love, Trust)
5. intent (e.g. Wealth, Love, Career, Spiritual, Customer Experience, Quality)
6. recommended_product_id (match to the ID of the closest product in the list, or null if no match)
7. recommended_sale_page (from the recommended list above)
8. recommended_ads_campaign (e.g. "Wealth Campaign", "Spiritual Stories Campaign")
9. seo_score (estimate a rating from 80 to 100 based on word count and richness of keywords)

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
  "seo_score": 95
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
