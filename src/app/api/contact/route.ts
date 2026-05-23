import { NextRequest, NextResponse } from "next/server";
import { createAdminClient, mapGoalToEnergyGoal } from "@/lib/supabase-admin";
import { sendContactConfirmation, sendAdminContactAlert } from "@/lib/resend";
import { notifyNewContact } from "@/lib/line";
import type { ContactFormData, ApiResponse } from "@/types";

export const runtime = "edge";
export const dynamic = "force-dynamic";



export async function POST(req: NextRequest) {
  try {
    const body: ContactFormData = await req.json();

    // ── Validate ─────────────────────────────────────────────────────
    if (!body.name || !body.phone) {
      return NextResponse.json<ApiResponse>(
        { success: false, error: "กรุณากรอกข้อมูลให้ครบถ้วน (ชื่อ และ เบอร์โทรศัพท์)" },
        { status: 400 }
      );
    }

    if (body.email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(body.email)) {
        return NextResponse.json<ApiResponse>(
          { success: false, error: "รูปแบบอีเมลไม่ถูกต้อง" },
          { status: 400 }
        );
      }
    }

    // ── Prepare Data ──────────────────────────────────────────────────
    const emailForDb = body.email || `no-email-${body.phone}@migijames.com`;
    const messageWithLineId = body.lineId
      ? `[LINE ID: ${body.lineId}]${body.message ? ` | ${body.message}` : ""}`
      : body.message;

    // ── Save to Supabase ──────────────────────────────────────────────
    try {
      const supabase = createAdminClient();
      const energyGoal = body.goal ? mapGoalToEnergyGoal(body.goal) : null;
      const { error: dbError } = await supabase.from("contacts").insert({
        name:      body.name,
        email:     emailForDb,
        phone:     body.phone,
        message:   messageWithLineId,
        goal:      energyGoal,
        birthdate: body.birthdate ?? null,
        source:    "website",
        status:    "new",
      });

      if (dbError) {
        console.error("Supabase contacts insert error (logged quietly):", dbError);
        // Continue — don't block if DB has issue
      }
    } catch (dbErr) {
      console.error("Supabase contacts insertion exception caught (graceful degradation):", dbErr);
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
