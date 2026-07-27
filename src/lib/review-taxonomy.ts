import { ReviewCategory, ReviewSubCategory } from "@/types/review";

export const REVIEW_CATEGORIES: ReviewCategory[] = [
  {
    slug: "luck",
    name: "ผลลัพธ์ด้านโชคลาภและการเงิน",
    nameEn: "Luck & Prosperity",
    color: "hsl(43, 96%, 89%)", // warm gold-cream tone
  },
  {
    slug: "career",
    name: "ผลลัพธ์ด้านอาชีพและธุรกิจ",
    nameEn: "Career & Business",
    color: "hsl(210, 40%, 93%)", // soft blue-gray tone
  },
  {
    slug: "love",
    name: "ความรักและเมตตา",
    nameEn: "Love & Relationships",
    color: "hsl(350, 60%, 94%)", // soft rose-pink tone
  },
  {
    slug: "spiritual",
    name: "สิ่งศักดิ์สิทธิ์และประสบการณ์ทางจิตวิญญาณ",
    nameEn: "Spiritual Experience",
    color: "hsl(267, 30%, 93%)", // sacred lavender-violet tone
  },
  {
    slug: "product",
    name: "รีวิวสินค้า",
    nameEn: "Product Reviews",
    color: "hsl(25, 45%, 93%)", // soft bronze/sand tone
  },
  {
    slug: "service",
    name: "รีวิวบริการ",
    nameEn: "Customer Experience",
    color: "hsl(140, 25%, 93%)", // soothing mint/sage tone
  },
  {
    slug: "special",
    name: "เรื่องราวพิเศษ",
    nameEn: "Special Stories",
    color: "hsl(0, 0%, 94%)", // clean warm white/gray
  },
];

export const REVIEW_SUBCATEGORIES: ReviewSubCategory[] = [
  // A. Luck & Prosperity
  {
    slug: "luck",
    categorySlug: "luck",
    name: "ได้โชคต่อเนื่อง",
    nameEn: "Continuous Luck",
    salePage: "/collections/heart", // Wealth Collection
    adsAudience: "Luck",
    pixelEvent: "ViewReviewLuck",
  },
  {
    slug: "lottery",
    categorySlug: "luck",
    name: "ได้โชคต่อเนื่องทุกงวด",
    nameEn: "Lottery Winners",
    salePage: "/collections/lottery", // Lottery Collection
    adsAudience: "Luck",
    pixelEvent: "ViewReviewLottery",
  },
  {
    slug: "luck-before-receiving",
    categorySlug: "luck",
    name: "ยังไม่ทันได้แหวนก็ได้โชค",
    nameEn: "Luck Before Arrival",
    salePage: "/success-stories", // Success Stories
    adsAudience: "Luck",
    pixelEvent: "ViewReviewSuccess",
  },
  {
    slug: "ten-thousand",
    categorySlug: "luck",
    name: "ได้เงินหลักหมื่น",
    nameEn: "Tens of Thousands",
    salePage: "/collections/heart", // Wealth Collection
    adsAudience: "Luck",
    pixelEvent: "ViewReviewTenThousand",
  },
  {
    slug: "hundred-thousand",
    categorySlug: "luck",
    name: "ได้เงินแสน",
    nameEn: "Hundreds of Thousands",
    salePage: "/collections/heart", // Wealth Collection
    adsAudience: "Luck",
    pixelEvent: "ViewReviewHundredThousand",
  },
  {
    slug: "million",
    categorySlug: "luck",
    name: "ได้หลักล้าน",
    nameEn: "Millions Achieved",
    salePage: "/collections/premium", // Premium Collection
    adsAudience: "Luxury Jewelry",
    pixelEvent: "ViewReviewMillion",
  },
  {
    slug: "finance",
    categorySlug: "luck",
    name: "การเงิน",
    nameEn: "Financial Flow",
    salePage: "/collections/heart", // Wealth Collection
    adsAudience: "Luck",
    pixelEvent: "ViewReviewFinance",
  },
  {
    slug: "debt",
    categorySlug: "luck",
    name: "ใช้หนี้",
    nameEn: "Debt Clearing",
    salePage: "/collections/heart", // Wealth Collection
    adsAudience: "Luck",
    pixelEvent: "ViewReviewDebt",
  },

  // B. Career & Business
  {
    slug: "career",
    categorySlug: "career",
    name: "เรื่องงาน",
    nameEn: "Career Breakthrough",
    salePage: "/collections/career", // Career Collection
    adsAudience: "Career",
    pixelEvent: "ViewReviewCareer",
  },
  {
    slug: "business",
    categorySlug: "career",
    name: "ค้าขายดี",
    nameEn: "Thriving Business",
    salePage: "/collections/business", // Business Collection
    adsAudience: "Business",
    pixelEvent: "ViewReviewBusiness",
  },
  {
    slug: "insurance",
    categorySlug: "career",
    name: "ขายประกัน",
    nameEn: "Insurance Sales",
    salePage: "/collections/insurance", // Insurance Collection
    adsAudience: "Insurance",
    pixelEvent: "ViewReviewInsurance",
  },
  {
    slug: "trading",
    categorySlug: "career",
    name: "เทรดหุ้น / เทรดทอง",
    nameEn: "Trading (Stock/Gold)",
    salePage: "/collections/investor", // Investor Collection
    adsAudience: "Investor",
    pixelEvent: "ViewReviewTrading",
  },
  {
    slug: "sell-land",
    categorySlug: "career",
    name: "ขายที่ได้",
    nameEn: "Land Sold",
    salePage: "/collections/property", // Property Collection
    adsAudience: "Property",
    pixelEvent: "ViewReviewSellLand",
  },
  {
    slug: "land",
    categorySlug: "career",
    name: "ที่ดิน",
    nameEn: "Land Assets",
    salePage: "/collections/heart", // Wealth Collection
    adsAudience: "Property",
    pixelEvent: "ViewReviewLand",
  },

  // C. Love & Relationships
  {
    slug: "love",
    categorySlug: "love",
    name: "ความรัก",
    nameEn: "Love Harmony",
    salePage: "/collections/love", // Love Collection
    adsAudience: "Love",
    pixelEvent: "ViewReviewLove",
  },
  {
    slug: "patronage",
    categorySlug: "love",
    name: "ความรักดี / มีคนอุปถัมภ์",
    nameEn: "Patronage & Attraction",
    salePage: "/collections/charm", // Charm Collection
    adsAudience: "Love",
    pixelEvent: "ViewReviewPatronage",
  },

  // D. Spiritual Experience
  {
    slug: "divine-mother",
    categorySlug: "spiritual",
    name: "รีวิวพระแม่",
    nameEn: "Divine Mother",
    salePage: "/collections/mother-goddess", // Mother Goddess Collection
    adsAudience: "Spiritual",
    pixelEvent: "ViewReviewDivineMother",
  },
  {
    slug: "answered-prayer",
    categorySlug: "spiritual",
    name: "อธิษฐานศักดิ์สิทธิ์",
    nameEn: "Answered Prayers",
    salePage: "/collections/sacred", // Sacred Collection
    adsAudience: "Spiritual",
    pixelEvent: "ViewReviewAnsweredPrayer",
  },
  {
    slug: "snake",
    categorySlug: "spiritual",
    name: "เจองู",
    nameEn: "Snake Encounters",
    salePage: "/stories/spiritual", // Spiritual Stories
    adsAudience: "Spiritual",
    pixelEvent: "ViewReviewSnake",
  },
  {
    slug: "dream",
    categorySlug: "spiritual",
    name: "ฝัน",
    nameEn: "Dream Premonitions",
    salePage: "/stories/spiritual", // Spiritual Stories
    adsAudience: "Spiritual",
    pixelEvent: "ViewReviewDream",
  },
  {
    slug: "spiritual-experience",
    categorySlug: "spiritual",
    name: "มีอาการแปลกๆ",
    nameEn: "Spiritual Symptoms",
    salePage: "/faq#spiritual", // FAQ + Spiritual Story
    adsAudience: "Spiritual",
    pixelEvent: "ViewReviewSpiritualExp",
  },
  {
    slug: "no-ritual",
    categorySlug: "spiritual",
    name: "ไม่ทำพิธี",
    nameEn: "No Ritual Required",
    salePage: "/faq", // FAQ
    adsAudience: "Spiritual",
    pixelEvent: "ViewReviewNoRitual",
  },

  // E. Product Reviews
  {
    slug: "beautiful",
    categorySlug: "product",
    name: "สวย",
    nameEn: "Exquisite Beauty",
    salePage: "/collections/jewelry", // Jewelry Collection
    adsAudience: "Luxury Jewelry",
    pixelEvent: "ViewReviewBeautiful",
  },
  {
    slug: "diamond",
    categorySlug: "product",
    name: "รวมรีวิวเพชรแบบเม็ด",
    nameEn: "Loose Diamonds",
    salePage: "/collections/diamond", // Diamond Collection
    adsAudience: "Diamond",
    pixelEvent: "ViewReviewDiamond",
  },
  {
    slug: "quality",
    categorySlug: "product",
    name: "ไม่ลอก...ผ่านไปเกือบปี",
    nameEn: "Quality & Durability",
    salePage: "/quality-guarantee", // Quality Collection
    adsAudience: "Customer Experience",
    pixelEvent: "ViewReviewQuality",
  },
  {
    slug: "received",
    categorySlug: "product",
    name: "ได้รับของแล้ว",
    nameEn: "Received Package",
    salePage: "/shipping-info", // Shipping
    adsAudience: "Customer Experience",
    pixelEvent: "ViewReviewReceived",
  },

  // F. Customer Experience
  {
    slug: "service",
    categorySlug: "service",
    name: "บริการดี",
    nameEn: "Exceptional Service",
    salePage: "/about", // About Migijames
    adsAudience: "Customer Experience",
    pixelEvent: "ViewReviewService",
  },
  {
    slug: "trust",
    categorySlug: "service",
    name: "ไว้ใจ Migijames",
    nameEn: "Brand Trust",
    salePage: "/brand-story", // Brand Story
    adsAudience: "Customer Experience",
    pixelEvent: "ViewReviewTrust",
  },
  {
    slug: "refund",
    categorySlug: "service",
    name: "คืนเงิน",
    nameEn: "Refund & Satisfaction",
    salePage: "/guarantee", // Guarantee
    adsAudience: "Customer Experience",
    pixelEvent: "ViewReviewRefund",
  },

  // G. Special Stories
  {
    slug: "lost-found",
    categorySlug: "special",
    name: "ทำหาย / หาเจอแล้ว",
    nameEn: "Lost & Found",
    salePage: "/stories", // Story Collection
    adsAudience: "Customer Experience",
    pixelEvent: "ViewReviewLostFound",
  },
];

export function getCategoryBySlug(slug: string): ReviewCategory | undefined {
  return REVIEW_CATEGORIES.find((c) => c.slug === slug);
}

export function getSubCategoryBySlug(slug: string): ReviewSubCategory | undefined {
  return REVIEW_SUBCATEGORIES.find((s) => s.slug === slug);
}

export function getSubCategoriesByCategory(categorySlug: string): ReviewSubCategory[] {
  return REVIEW_SUBCATEGORIES.filter((s) => s.categorySlug === categorySlug);
}

export const ZODIAC_TH: Record<string, string> = {
  aries: "เมษ", taurus: "พฤษภ", gemini: "เมถุน", cancer: "กรกฎ",
  leo: "สิงห์", virgo: "กันย์", libra: "ตุลย์", scorpio: "พิจิก",
  sagittarius: "ธนู", capricorn: "มกร", aquarius: "กุมภ์", pisces: "มีน"
};

export const ELEMENT_TH: Record<string, string> = {
  fire: "ไฟ", earth: "ดิน", air: "ลม", water: "น้ำ"
};
