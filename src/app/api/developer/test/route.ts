import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase";
import { sendContactConfirmation } from "@/lib/resend";
import { notifyNewContact } from "@/lib/line";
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
      const res = await notifyNewContact({
        name: "Developer Test Client",
        phone: "088-888-8888",
        email: "developer@migijames.com",
        goal: "wealth",
        message: "🔔 ข้อความทดสอบระบบจาก Developer Sandbox (Next.js Latest)",
      });
      return NextResponse.json({ success: res });
    }

    if (action === "r2") {
      const key = buildKey("misc", "sandbox-test.jpg");
      const uploadUrl = await getPresignedUploadUrl(key, "image/jpeg");
      return NextResponse.json({ success: true, data: { key, uploadUrl } });
    }

    return NextResponse.json({ success: false, error: "Invalid action" }, { status: 400 });

  } catch (err: any) {
    console.error("Developer test API error:", err);
    return NextResponse.json({ success: false, error: err.message || "Internal server error" }, { status: 500 });
  }
}
