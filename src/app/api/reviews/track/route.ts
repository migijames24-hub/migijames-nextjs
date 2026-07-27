import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase-admin";
import { getSubCategoryBySlug } from "@/lib/review-taxonomy";

export const runtime = "edge";

export async function POST(req: NextRequest) {
  try {
    const { reviewId, targetType, targetId, revenue } = await req.json();

    if (!targetType || !targetId) {
      return NextResponse.json({ success: false, error: "กรุณาระบุ targetType และ targetId" }, { status: 400 });
    }

    const supabase = createAdminClient();

    // 1. Log click in database
    const { data: clickRecord, error: clickError } = await supabase
      .from("review_clicks")
      .insert({
        review_id: reviewId || null,
        target_type: targetType,
        target_id: targetId,
        revenue_generated: revenue || 0,
        pixel_event_sent: true,
      })
      .select("*")
      .single();

    if (clickError) {
      return NextResponse.json({ success: false, error: `บันทึกสถิติล้มเหลว: ${clickError.message}` }, { status: 500 });
    }

    // 2. Fetch review category to retrieve Pixel Event name
    let pixelEventName = "ClickReviewCTA";
    let subCategorySlug = "";
    if (reviewId) {
      const { data: review } = await supabase
        .from("reviews")
        .select("sub_category")
        .eq("id", reviewId)
        .maybeSingle();

      if (review && review.sub_category) {
        subCategorySlug = review.sub_category;
        const subCat = getSubCategoryBySlug(review.sub_category);
        if (subCat) {
          pixelEventName = subCat.pixelEvent;
        }
      }
    }

    // Meta Pixel & GA4 integration mockup
    // In production, we can execute Meta Conversion API (CAPI) POST call here,
    // or return instructions to fire the pixel on the client-side.
    // Let's print out what event would be triggered.
    const trackingLog = {
      event: pixelEventName,
      params: {
        review_id: reviewId || "unknown",
        sub_category: subCategorySlug || "unknown",
        target_type: targetType,
        target_id: targetId,
        value: revenue || 0,
        currency: "THB"
      }
    };

    console.log("✦ [MRIS Tracking Engine] Sending Pixel/GA4 Event:", trackingLog);

    return NextResponse.json({
      success: true,
      data: {
        clickId: clickRecord.id,
        pixelEventName,
        pixelPayload: trackingLog.params
      }
    });

  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
