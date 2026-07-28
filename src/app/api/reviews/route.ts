import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase-admin";

export const runtime = "edge";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");
    const subcategory = searchParams.get("subcategory");
    const tag = searchParams.get("tag");
    const productId = searchParams.get("productId");
    const query = searchParams.get("q");
    const limit = parseInt(searchParams.get("limit") || "10", 10);
    const page = parseInt(searchParams.get("page") || "1", 10);
    const offset = (page - 1) * limit;

    const supabase = createAdminClient();

    let dbQuery = supabase
      .from("reviews")
      .select(`
        *,
        review_media (*),
        review_products (product_id)
      `, { count: "exact" });

    // Apply filters
    const statusParam = searchParams.get("status");
    const featured = searchParams.get("featured");
    const slug = searchParams.get("slug");

    // Default to published reviews for public users unless requested otherwise (or 'all' for admin)
    if (statusParam && statusParam !== "all") {
      dbQuery = dbQuery.eq("status", statusParam);
    } else if (!statusParam) {
      dbQuery = dbQuery.eq("status", "published");
    }

    if (featured === "true") {
      dbQuery = dbQuery.eq("is_featured", true);
    }

    if (slug) {
      dbQuery = dbQuery.eq("slug", slug);
    }

    if (category) {
      dbQuery = dbQuery.eq("primary_category", category);
    }
    if (subcategory) {
      dbQuery = dbQuery.eq("sub_category", subcategory);
    }
    if (productId) {
      // For many-to-many, we can filter using pg sql or select then filter.
      // A simple way to filter by product is querying the review_products join table first.
      const { data: revProducts } = await supabase
        .from("review_products")
        .select("review_id")
        .eq("product_id", productId);
      
      const reviewIds = (revProducts || []).map(rp => rp.review_id);
      dbQuery = dbQuery.in("id", reviewIds.length > 0 ? reviewIds : [ '00000000-0000-0000-0000-000000000000' ]);
    }
    if (tag) {
      dbQuery = dbQuery.contains("tags", [tag]);
    }
    if (query) {
      // Fulltext search on title, content, client_name, ai_headline, or ai_summary
      dbQuery = dbQuery.or(`title.ilike.%${query}%,content.ilike.%${query}%,client_name.ilike.%${query}%,ai_headline.ilike.%${query}%,ai_summary.ilike.%${query}%`);
    }

    // Sorting: default newest
    dbQuery = dbQuery.order("created_at", { ascending: false });

    // Pagination
    dbQuery = dbQuery.range(offset, offset + limit - 1);

    const { data: reviewsData, count, error } = await dbQuery;

    if (error) {
      return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }

    // Resolve products for each review to return full product details if needed
    const reviewWithProducts = await Promise.all((reviewsData || []).map(async (review) => {
      const productIds = (review.review_products || []).map((rp: any) => rp.product_id);
      let products: any[] = [];
      if (productIds.length > 0) {
        const { data: prodData } = await supabase
          .from("products")
          .select("id, name, name_th, slug, price, collection_slug")
          .in("id", productIds);
        products = prodData || [];
      }

      // Format response review object
      const { review_products, review_media, ...reviewProps } = review;
      return {
        ...reviewProps,
        media: (review_media || []).sort((a: any, b: any) => a.sort_order - b.sort_order),
        products
      };
    }));

    return NextResponse.json({
      success: true,
      data: reviewWithProducts,
      pagination: {
        total: count || 0,
        page,
        limit,
        pages: Math.ceil((count || 0) / limit)
      }
    });

  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
