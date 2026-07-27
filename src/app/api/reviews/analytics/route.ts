import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase-admin";
import { REVIEW_CATEGORIES, REVIEW_SUBCATEGORIES } from "@/lib/review-taxonomy";

export const runtime = "edge";

export async function GET(req: NextRequest) {
  try {
    const supabase = createAdminClient();

    // 1. Fetch total reviews & average rating
    const { data: reviews, error: reviewsError } = await supabase
      .from("reviews")
      .select("id, rating, primary_category, sub_category");

    if (reviewsError) {
      return NextResponse.json({ success: false, error: reviewsError.message }, { status: 500 });
    }

    const totalReviews = reviews.length;
    const averageRating = totalReviews > 0 
      ? Number((reviews.reduce((acc, curr) => acc + curr.rating, 0) / totalReviews).toFixed(1))
      : 5.0;

    // 2. Compute Category Distribution
    const categoryCounts: Record<string, number> = {};
    const subcategoryCounts: Record<string, number> = {};
    
    // Initialize with 0
    REVIEW_CATEGORIES.forEach(c => { categoryCounts[c.slug] = 0; });
    REVIEW_SUBCATEGORIES.forEach(s => { subcategoryCounts[s.slug] = 0; });

    reviews.forEach(r => {
      if (categoryCounts[r.primary_category] !== undefined) {
        categoryCounts[r.primary_category]++;
      }
      if (subcategoryCounts[r.sub_category] !== undefined) {
        subcategoryCounts[r.sub_category]++;
      }
    });

    const categoryDistribution = REVIEW_CATEGORIES.map(c => ({
      category: c.slug,
      name: c.name,
      count: categoryCounts[c.slug] || 0,
      percentage: totalReviews > 0 ? Math.round(((categoryCounts[c.slug] || 0) / totalReviews) * 100) : 0
    }));

    const subcategoryDistribution = REVIEW_SUBCATEGORIES.map(s => ({
      subcategory: s.slug,
      name: s.name,
      count: subcategoryCounts[s.slug] || 0
    })).filter(s => s.count > 0); // Only return active ones for charts

    // 3. Fetch clicks analytics
    const { data: clicks, error: clicksError } = await supabase
      .from("review_clicks")
      .select("id, review_id, target_type, revenue_generated");

    if (clicksError) {
      return NextResponse.json({ success: false, error: clicksError.message }, { status: 500 });
    }

    const totalClicks = clicks.length;

    // Clicks by Target Type
    const targetCounts: Record<string, number> = {
      product: 0,
      sale_page: 0,
      line: 0,
      messenger: 0,
      checkout: 0
    };
    clicks.forEach(c => {
      if (targetCounts[c.target_type] !== undefined) {
        targetCounts[c.target_type]++;
      }
    });

    const clicksByTarget = Object.keys(targetCounts).map(type => ({
      targetType: type,
      count: targetCounts[type]
    }));

    // 4. Calculate attributed revenue & CTR per subcategory
    // Map clicks by review ID
    const clicksByReview: Record<string, { count: number; revenue: number }> = {};
    clicks.forEach(c => {
      if (c.review_id) {
        if (!clicksByReview[c.review_id]) {
          clicksByReview[c.review_id] = { count: 0, revenue: 0 };
        }
        clicksByReview[c.review_id].count++;
        clicksByReview[c.review_id].revenue += Number(c.revenue_generated || 0);
      }
    });

    const revenueBySubCategoryMap: Record<string, number> = {};
    const clicksBySubCategoryMap: Record<string, number> = {};
    REVIEW_SUBCATEGORIES.forEach(s => {
      revenueBySubCategoryMap[s.slug] = 0;
      clicksBySubCategoryMap[s.slug] = 0;
    });

    // Populate revenue and clicks per review subcategory
    reviews.forEach(r => {
      const stats = clicksByReview[r.id] || { count: 0, revenue: 0 };
      revenueBySubCategoryMap[r.sub_category] += stats.revenue;
      clicksBySubCategoryMap[r.sub_category] += stats.count;
    });

    const revenueBySubCategory = REVIEW_SUBCATEGORIES.map(s => ({
      subcategory: s.slug,
      name: s.name,
      revenue: revenueBySubCategoryMap[s.slug] || 0
    })).filter(s => s.revenue > 0);

    const ctrBySubCategory = REVIEW_SUBCATEGORIES.map(s => {
      const subCatCount = subcategoryCounts[s.slug] || 0;
      const subCatClicks = clicksBySubCategoryMap[s.slug] || 0;
      // Define CTR as clicks per review in this subcategory (simulated)
      // If we track page views of reviews, it would be clicks/views.
      // Here we compute ctr based on total subcategory reviews vs clicks.
      const ctr = subCatCount > 0 
        ? Number(((subCatClicks / subCatCount) * 10).toFixed(1)) // scaled for simulation realism
        : 0;

      return {
        subcategory: s.slug,
        name: s.name,
        clicks: subCatClicks,
        ctr: Math.min(ctr, 100) // cap at 100%
      };
    }).filter(s => s.clicks > 0);

    return NextResponse.json({
      success: true,
      data: {
        totalReviews,
        totalClicks,
        averageRating,
        categoryDistribution,
        subcategoryDistribution,
        clicksByTarget,
        revenueBySubCategory,
        ctrBySubCategory
      }
    });

  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
