import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase-admin";

export const runtime = "edge";

// ── Create Review ─────────────────────────────────────────────────────
export async function POST(req: NextRequest) {
  try {
    const payload = await req.json();
    const {
      title,
      content,
      rating,
      client_name,
      client_zodiac,
      client_element,
      primary_category,
      sub_category,
      tags,
      emotion,
      intent,
      recommended_product_id,
      recommended_sale_page,
      recommended_ads_campaign,
      seo_score,
      
      // New fields
      ai_headline,
      ai_summary,
      key_results,
      original_screenshot_url,
      ai_extraction,
      status,
      is_featured,
      is_verified,
      seo_title,
      seo_description,
      slug,
      json_ld,
      faq_schema,

      media, // Array of { url, media_type, sort_order }
      productIds, // Array of product UUIDs
    } = payload;

    if (!title || !content || !client_name || !primary_category || !sub_category) {
      return NextResponse.json({ success: false, error: "กรุณาระบุข้อมูลที่จำเป็นให้ครบถ้วน" }, { status: 400 });
    }

    const supabase = createAdminClient();

    // 1. Insert review
    const { data: newReview, error: reviewError } = await supabase
      .from("reviews")
      .insert({
        title,
        content,
        rating: rating || 5,
        client_name,
        client_zodiac: client_zodiac || null,
        client_element: client_element || null,
        primary_category,
        sub_category,
        tags: tags || [],
        emotion: emotion || null,
        intent: intent || null,
        recommended_product_id: recommended_product_id || null,
        recommended_sale_page: recommended_sale_page || null,
        recommended_ads_campaign: recommended_ads_campaign || null,
        seo_score: seo_score || null,

        // New fields
        ai_headline: ai_headline || null,
        ai_summary: ai_summary || null,
        key_results: key_results || [],
        original_screenshot_url: original_screenshot_url || null,
        ai_extraction: ai_extraction || {},
        status: status || "draft",
        is_featured: is_featured || false,
        is_verified: is_verified !== undefined ? is_verified : true,
        seo_title: seo_title || null,
        seo_description: seo_description || null,
        slug: slug || null,
        json_ld: json_ld || {},
        faq_schema: faq_schema || [],
      })
      .select("*")
      .single();

    if (reviewError || !newReview) {
      return NextResponse.json({ success: false, error: `สร้างรีวิวล้มเหลว: ${reviewError?.message}` }, { status: 500 });
    }

    const reviewId = newReview.id;

    // 2. Insert media if any
    if (media && Array.isArray(media) && media.length > 0) {
      const mediaRecords = media.map((item, idx) => ({
        review_id: reviewId,
        url: item.url,
        media_type: item.media_type || "image",
        sort_order: item.sort_order !== undefined ? item.sort_order : idx,
      }));
      const { error: mediaError } = await supabase
        .from("review_media")
        .insert(mediaRecords);

      if (mediaError) {
        // Log error but don't fail completely if review itself is inserted
        console.error("Error inserting review media:", mediaError);
      }
    }

    // 3. Insert product associations if any
    if (productIds && Array.isArray(productIds) && productIds.length > 0) {
      const productRecords = productIds.map((pId) => ({
        review_id: reviewId,
        product_id: pId,
      }));
      const { error: productsError } = await supabase
        .from("review_products")
        .insert(productRecords);

      if (productsError) {
        console.error("Error inserting review products:", productsError);
      }
    }

    return NextResponse.json({ success: true, data: { id: reviewId } });

  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

// ── Update Review ─────────────────────────────────────────────────────
export async function PUT(req: NextRequest) {
  try {
    const payload = await req.json();
    const {
      id,
      title,
      content,
      rating,
      client_name,
      client_zodiac,
      client_element,
      primary_category,
      sub_category,
      tags,
      emotion,
      intent,
      recommended_product_id,
      recommended_sale_page,
      recommended_ads_campaign,
      seo_score,

      // New fields
      ai_headline,
      ai_summary,
      key_results,
      original_screenshot_url,
      ai_extraction,
      status,
      is_featured,
      is_verified,
      seo_title,
      seo_description,
      slug,
      json_ld,
      faq_schema,

      media,
      productIds,
    } = payload;

    if (!id) {
      return NextResponse.json({ success: false, error: "กรุณาระบุ ID รีวิวที่ต้องการแก้ไข" }, { status: 400 });
    }

    const supabase = createAdminClient();

    // 1. Update reviews
    const { error: updateError } = await supabase
      .from("reviews")
      .update({
        title,
        content,
        rating,
        client_name,
        client_zodiac: client_zodiac || null,
        client_element: client_element || null,
        primary_category,
        sub_category,
        tags: tags || [],
        emotion: emotion || null,
        intent: intent || null,
        recommended_product_id: recommended_product_id || null,
        recommended_sale_page: recommended_sale_page || null,
        recommended_ads_campaign: recommended_ads_campaign || null,
        seo_score: seo_score || null,

        // New fields
        ai_headline: ai_headline || null,
        ai_summary: ai_summary || null,
        key_results: key_results || [],
        original_screenshot_url: original_screenshot_url || null,
        ai_extraction: ai_extraction || {},
        status: status || "draft",
        is_featured: is_featured || false,
        is_verified: is_verified !== undefined ? is_verified : true,
        seo_title: seo_title || null,
        seo_description: seo_description || null,
        slug: slug || null,
        json_ld: json_ld || {},
        faq_schema: faq_schema || [],

        updated_at: new Date().toISOString()
      })
      .eq("id", id);

    if (updateError) {
      return NextResponse.json({ success: false, error: `แก้ไขรีวิวล้มเหลว: ${updateError.message}` }, { status: 500 });
    }

    // 2. Refresh media
    // Delete old media
    await supabase.from("review_media").delete().eq("review_id", id);
    // Insert new media
    if (media && Array.isArray(media) && media.length > 0) {
      const mediaRecords = media.map((item, idx) => ({
        review_id: id,
        url: item.url,
        media_type: item.media_type || "image",
        sort_order: item.sort_order !== undefined ? item.sort_order : idx,
      }));
      await supabase.from("review_media").insert(mediaRecords);
    }

    // 3. Refresh product associations
    // Delete old associations
    await supabase.from("review_products").delete().eq("review_id", id);
    // Insert new associations
    if (productIds && Array.isArray(productIds) && productIds.length > 0) {
      const productRecords = productIds.map((pId) => ({
        review_id: id,
        product_id: pId,
      }));
      await supabase.from("review_products").insert(productRecords);
    }

    return NextResponse.json({ success: true });

  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

// ── Delete Review ─────────────────────────────────────────────────────
export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ success: false, error: "กรุณาระบุ ID รีวิวที่ต้องการลบ" }, { status: 400 });
    }

    const supabase = createAdminClient();

    // Deleting from reviews table will automatically cascade delete from
    // review_media and review_products since we set up ON DELETE CASCADE foreign keys.
    const { error } = await supabase
      .from("reviews")
      .delete()
      .eq("id", id);

    if (error) {
      return NextResponse.json({ success: false, error: `ลบรีวิวล้มเหลว: ${error.message}` }, { status: 500 });
    }

    return NextResponse.json({ success: true });

  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
