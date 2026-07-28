import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase-admin";

export const runtime = "edge";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    if (!slug) {
      return NextResponse.json({ success: false, error: "กรุณาระบุ slug รีวิว" }, { status: 400 });
    }

    const supabase = createAdminClient();

    // ดึงข้อมูล review และ join media, product
    const { data: review, error } = await supabase
      .from("reviews")
      .select(`
        *,
        review_media (*),
        review_products (product_id)
      `)
      .eq("slug", slug)
      .single();

    if (error || !review) {
      return NextResponse.json({ success: false, error: "ไม่พบรีวิวที่ระบุ" }, { status: 404 });
    }

    // Resolve products
    const productIds = (review.review_products || []).map((rp: any) => rp.product_id);
    let products: any[] = [];
    if (productIds.length > 0) {
      const { data: prodData } = await supabase
        .from("products")
        .select("id, name, name_th, slug, price, collection_slug")
        .in("id", productIds);
      products = prodData || [];
    }

    const { review_products, review_media, ...reviewProps } = review;
    const formattedReview = {
      ...reviewProps,
      media: (review_media || []).sort((a: any, b: any) => a.sort_order - b.sort_order),
      products
    };

    return NextResponse.json({
      success: true,
      data: formattedReview
    });

  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
