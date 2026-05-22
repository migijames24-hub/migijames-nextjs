import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase";
import { sendContactConfirmation, sendAdminContactAlert } from "@/lib/resend";
import { notifyNewContact } from "@/lib/line";
import type { ContactFormData, ApiResponse } from "@/types";

export const runtime = "edge";


export async function POST(req: NextRequest) {
  try {
    const body: ContactFormData = await req.json();

    // ── Validate ─────────────────────────────────────────────────────
    if (!body.name || !body.phone || !body.email) {
      return NextResponse.json<ApiResponse>(
        { success: false, error: "กรุณากรอกข้อมูลให้ครบถ้วน" },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      return NextResponse.json<ApiResponse>(
        { success: false, error: "รูปแบบอีเมลไม่ถูกต้อง" },
        { status: 400 }
      );
    }

    // ── Save to Supabase ──────────────────────────────────────────────
    const supabase = createAdminClient();
    const { error: dbError } = await supabase.from("contacts").insert({
      name:      body.name,
      email:     body.email,
      phone:     body.phone,
      message:   body.message,
      goal:      body.goal ?? null,
      birthdate: body.birthdate ?? null,
      source:    "website",
      status:    "new",
    });

    if (dbError) {
      console.error("Supabase insert error:", dbError);
      // Continue — don't block if DB has issue
    }

    // ── Send Email + LINE (parallel) ──────────────────────────────────
    await Promise.allSettled([
      sendContactConfirmation(body),
      sendAdminContactAlert(body),
      notifyNewContact(body),
    ]);

    return NextResponse.json<ApiResponse>({ success: true });

  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json<ApiResponse>(
      { success: false, error: "เกิดข้อผิดพลาด กรุณาลองใหม่" },
      { status: 500 }
    );
  }
}
