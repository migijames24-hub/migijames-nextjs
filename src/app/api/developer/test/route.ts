import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase-admin";
import { sendContactConfirmation } from "@/lib/resend";
import { notifyNewContact, notifyAstroMatch } from "@/lib/line";
import { getPresignedUploadUrl, buildKey } from "@/lib/r2";

export const runtime = "edge";



export async function POST(req: NextRequest) {
  try {
    const { action, payload } = await req.json();

    if (action === "supabase") {
      const supabase = createAdminClient();
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .limit(3);
      if (error) {
        return NextResponse.json({ success: false, error: error.message });
      }
      return NextResponse.json({ success: true, data });
    }

    if (action === "resend") {
      const { email, name } = payload || {};
      if (!email || !name) {
        return NextResponse.json({ success: false, error: "กรุณาระบุชื่อและอีเมลทดสอบ" }, { status: 400 });
      }
      const res = await sendContactConfirmation({
        name,
        email,
        phone: "099-999-9999",
        message: "ระบบทดสอบ Developer Sandbox (Next.js Latest Upgrade) ประสบความสำเร็จ!",
      });
      return NextResponse.json({ success: true, data: res });
    }

    if (action === "line") {
      const res1 = await notifyNewContact({
        name: "Developer Test Client (Contact)",
        phone: "088-888-8888",
        email: "developer@migijames.com",
        goal: "wealth",
        message: "🔔 ข้อความทดสอบระบบจาก Developer Sandbox (Next.js Latest)",
      });
      const res2 = await notifyAstroMatch({
        name: "Developer Test Client (Astro Match)",
        phone: "088-888-8888",
        birthdate: "1995-10-24",
        zodiacSign: "พิจิก",
        element: "น้ำ",
        goal: "การเงินและดึงดูดโชคลาภ",
        gems: ["โอปอล (Opal)", "ทับทิม (Ruby)", "เพชร (Diamond)"]
      });
      return NextResponse.json({ success: res1 || res2 });
    }

    if (action === "r2") {
      const key = buildKey("misc", "sandbox-test.jpg");
      const uploadUrl = await getPresignedUploadUrl(key, "image/jpeg");
      return NextResponse.json({ success: true, data: { key, uploadUrl } });
    }

    if (action === "create-mock-order") {
      const { name, phone, tier, zodiac_sign, element, summary, amount, status } = payload || {};

      if (!name || !phone || !summary) {
        return NextResponse.json({ success: false, error: "กรุณาระบุชื่อ เบอร์โทรศัพท์ และรายละเอียดชิ้นงาน" }, { status: 400 });
      }

      const supabase = createAdminClient();

      // Check if client exists
      const { data: existingClient, error: clientFindError } = await supabase
        .from("clients")
        .select("id")
        .eq("phone", phone)
        .maybeSingle();

      let clientId = existingClient?.id;

      if (clientId) {
        // Update client
        const { error: clientUpdateError } = await supabase
          .from("clients")
          .update({
            full_name: name,
            tier: tier || "regular",
            zodiac_sign: zodiac_sign || null,
            element: element || null,
            lucky_gems: payload.lucky_gems || [],
            updated_at: new Date().toISOString()
          })
          .eq("id", clientId);

        if (clientUpdateError) {
          return NextResponse.json({ success: false, error: `Update client failed: ${clientUpdateError.message}` });
        }
      } else {
        // Insert client
        const { data: newClient, error: clientInsertError } = await supabase
          .from("clients")
          .insert({
            full_name: name,
            phone: phone,
            tier: tier || "regular",
            zodiac_sign: zodiac_sign || null,
            element: element || null,
            lucky_gems: payload.lucky_gems || []
          })
          .select("id")
          .single();

        if (clientInsertError || !newClient) {
          return NextResponse.json({ success: false, error: `Insert client failed: ${clientInsertError?.message || "unknown"}` });
        }
        clientId = newClient.id;
      }

      // Insert consultation
      const { data: newConsult, error: consultInsertError } = await supabase
        .from("consultations")
        .insert({
          client_id: clientId,
          type: "in-person",
          summary: summary,
          products: payload.products || [],
          amount: amount || 0,
          status: status || "inquiry",
          created_at: new Date().toISOString(),
          delivered_at: status === "delivered" ? new Date().toISOString() : null
        })
        .select("*")
        .single();

      if (consultInsertError || !newConsult) {
        return NextResponse.json({ success: false, error: `Insert consultation failed: ${consultInsertError?.message || "unknown"}` });
      }

      return NextResponse.json({
        success: true,
        data: {
          client_id: clientId,
          consultation: newConsult
        }
      });
    }

    return NextResponse.json({ success: false, error: "Invalid action" }, { status: 400 });

  } catch (err: any) {
    console.error("Developer test API error:", err);
    return NextResponse.json({ success: false, error: err.message || "Internal server error" }, { status: 500 });
  }
}
