import { Product } from "./index";

export type ReviewCategorySlug =
  | "luck"         // A. ผลลัพธ์ด้านโชคลาภและการเงิน (Luck & Prosperity)
  | "career"       // B. ผลลัพธ์ด้านอาชีพและธุรกิจ (Career & Business)
  | "love"         // C. ความรักและเมตตา (Love & Relationships)
  | "spiritual"    // D. สิ่งศักดิ์สิทธิ์และประสบการณ์ทางจิตวิญญาณ (Spiritual Experience)
  | "product"      // E. รีวิวสินค้า (Product Reviews)
  | "service"      // F. รีวิวบริการ (Customer Experience)
  | "special";     // G. เรื่องราวพิเศษ (Special Stories)

export type ReviewSubCategorySlug =
  // A. Luck & Prosperity
  | "luck"
  | "lottery"
  | "luck-before-receiving"
  | "ten-thousand"
  | "hundred-thousand"
  | "million"
  | "finance"
  | "debt"
  // B. Career & Business
  | "career"
  | "business"
  | "insurance"
  | "trading"
  | "sell-land"
  | "land"
  // C. Love & Relationships
  | "love"
  | "patronage"
  // D. Spiritual Experience
  | "divine-mother"
  | "answered-prayer"
  | "snake"
  | "dream"
  | "spiritual-experience"
  | "no-ritual"
  // E. Product Reviews
  | "beautiful"
  | "diamond"
  | "quality"
  | "received"
  // F. Customer Experience
  | "service"
  | "trust"
  | "refund"
  // G. Special Stories
  | "lost-found";

export interface ReviewCategory {
  slug: ReviewCategorySlug;
  name: string;
  nameEn: string;
  color: string; // Tailored HSL background or accent color
}

export interface ReviewSubCategory {
  slug: ReviewSubCategorySlug;
  categorySlug: ReviewCategorySlug;
  name: string;
  nameEn: string;
  salePage: string;          // Maps to specific Sale Page
  adsAudience: string;       // Maps to Meta Ads Custom Audience
  pixelEvent: string;        // Maps to Meta Pixel Custom Event name
}

export interface ReviewMedia {
  id?: string;
  review_id?: string;
  url: string;
  media_type: "image" | "video";
  sort_order: number;
}

export interface Review {
  id: string;
  title: string;
  content: string;
  rating: number;
  client_name: string;
  client_zodiac?: string | null;
  client_element?: string | null;
  primary_category: ReviewCategorySlug;
  sub_category: ReviewSubCategorySlug;
  tags: string[];
  emotion?: string | null;
  intent?: string | null;
  recommended_product_id?: string | null;
  recommended_sale_page?: string | null;
  recommended_ads_campaign?: string | null;
  seo_score?: number | null;
  
  // AI Generated & Extraction Fields
  ai_headline?: string | null;
  ai_summary?: string | null;
  key_results?: string[];
  original_screenshot_url?: string | null;
  ai_extraction?: {
    money_amount?: string | null;
    timeline?: string | null;
    location?: string | null;
    business_type?: string | null;
    product_mention?: string | null;
    prayer_mention?: string | null;
    result_type?: string | null;
    highlights?: string[];
  } | null;

  // Workflow Control
  status?: "draft" | "published";
  is_featured?: boolean;
  is_verified?: boolean;

  // SEO & Rich Schema
  seo_title?: string | null;
  seo_description?: string | null;
  slug?: string | null;
  json_ld?: any;
  faq_schema?: any;

  created_at: string;
  updated_at: string;
}

export interface ReviewWithDetails extends Review {
  media: ReviewMedia[];
  products: Product[];
}

export interface ReviewClick {
  id: string;
  review_id: string | null;
  target_type: "product" | "sale_page" | "line" | "messenger" | "checkout";
  target_id: string;
  revenue_generated: number;
  pixel_event_sent: boolean;
  created_at: string;
}

export interface ReviewAnalytics {
  totalReviews: number;
  totalClicks: number;
  averageRating: number;
  categoryDistribution: {
    category: ReviewCategorySlug;
    name: string;
    count: number;
    percentage: number;
  }[];
  subcategoryDistribution: {
    subcategory: ReviewSubCategorySlug;
    name: string;
    count: number;
  }[];
  clicksByTarget: {
    targetType: string;
    count: number;
  }[];
  revenueBySubCategory: {
    subcategory: ReviewSubCategorySlug;
    name: string;
    revenue: number;
  }[];
  ctrBySubCategory: {
    subcategory: ReviewSubCategorySlug;
    name: string;
    clicks: number;
    ctr: number; // Click-Through-Rate percentage
  }[];
}
