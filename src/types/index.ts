// ── Collections ───────────────────────────────────────────────────────
export type CollectionSlug =
  | "touch"
  | "me"
  | "heart"
  | "open-your-soul"
  | "connect-your-wise";

export interface Collection {
  slug:        CollectionSlug;
  name:        string;
  nameTh:      string;
  tagline:     string;
  energy:      string;
  description: string;
  color:       string;
  icon:        any; // Changed to any to support React components from lucide-react
}

// ── Products ──────────────────────────────────────────────────────────
export interface Product {
  id:              string;
  collection_slug: CollectionSlug;
  name:            string;
  name_th:         string;
  slug:            string;
  description:     string;
  energy_story:    string;
  price:           number;
  original_price:  number | null;
  materials:       string[];
  suitable_signs:  ZodiacSign[];
  suitable_goals:  EnergyGoal[];
  images:          ProductImage[];
  is_limited:      boolean;
  is_featured:     boolean;
  status:          "active" | "draft" | "sold_out";
  created_at:      string;
}

export interface ProductImage {
  url:      string;
  alt:      string;
  is_main:  boolean;
  order:    number;
}

// ── Astrology ─────────────────────────────────────────────────────────
export type ZodiacSign =
  | "aries" | "taurus" | "gemini" | "cancer"
  | "leo" | "virgo" | "libra" | "scorpio"
  | "sagittarius" | "capricorn" | "aquarius" | "pisces";

export type ZodiacElement = "fire" | "earth" | "air" | "water";

export type EnergyGoal = "wealth" | "love" | "health" | "power" | "protection";

export interface AstroProfile {
  birthdate:   string;
  zodiac_sign: ZodiacSign;
  element:     ZodiacElement;
  goal:        EnergyGoal;
}

export interface AstroMatchResult {
  zodiac_sign:       ZodiacSign;
  element:           ZodiacElement;
  goal:              EnergyGoal;
  recommended_gems:  string[];
  energy_message:    string;
  suggested_products: Pick<Product, "id" | "name" | "slug" | "images" | "price" | "collection_slug">[];
  created_at:        string;
}

// ── CRM / Clients ─────────────────────────────────────────────────────
export type ClientTier = "regular" | "vip" | "vvip";

export interface Client {
  id:              string;
  full_name:       string;
  email:           string;
  phone:           string;
  line_user_id:    string | null;
  birthdate:       string | null;
  zodiac_sign:     ZodiacSign | null;
  element:         ZodiacElement | null;
  lucky_gems:      string[];
  tier:            ClientTier;
  total_spent:     number;
  notes:           string;
  created_at:      string;
  last_contact_at: string | null;
}

export interface ConsultationRecord {
  id:          string;
  client_id:   string;
  type:        "in-person" | "online" | "line";
  summary:     string;
  products:    string[];
  amount:      number;
  status:      "inquiry" | "in-progress" | "delivered" | "cancelled";
  created_at:  string;
  delivered_at: string | null;
}

// ── Contact / Forms ───────────────────────────────────────────────────
export interface ContactFormData {
  name:      string;
  email?:    string;
  phone:     string;
  message:   string;
  lineId?:   string;
  goal?:     EnergyGoal;
  birthdate?: string;
}

export interface AstroMatchFormData {
  birthdate: string;
  goal:      EnergyGoal;
}

// ── API Responses ─────────────────────────────────────────────────────
export interface ApiResponse<T = void> {
  success: boolean;
  data?:   T;
  error?:  string;
}

// ── Client Astro Matching ─────────────────────────────────────────────
export type DestinyFocus =
  | 'money'
  | 'love'
  | 'health'
  | 'career'
  | 'power'
  | 'inner-peace'
  | 'confidence'
  | 'communication'
  | 'spiritual';

export interface ZodiacProfile {
  sign: string;
  element: string;
  ruling_planet: string;
  lucky_stones: string[];
  lucky_colors: string[];
  lucky_numbers: number[];
  personality: string;
  strengths: string[];
  gem_benefit: string;
}

export interface RecommendedStone {
  name: string;
  emoji: any; // Changed to any to support React components from lucide-react
  benefit: string;
  reason: string;
  power_level: number;
}

export interface EnergyLevel {
  label: string;
  value: number; // 0 to 100
}

export interface FingerGuidance {
  finger: string;
  hand: string;
  energy: string;
  description: string;
}

export interface SacredPractice {
  thought: string;
  speech: string;
  action: string;
  ritual: string;
}

export interface AstroMatchClientResult {
  zodiac: ZodiacProfile;
  recommended_stones: RecommendedStone[];
  personal_message: string;
  // New deep advisor fields
  yin_yang: {
    type: 'Yin (พลังงานหยั่งรู้ สงบ อ่อนโยน)' | 'Yang (พลังงานสร้างสรรค์ ขับเคลื่อน มุ่งมั่น)';
    description: string;
  };
  life_energy_levels: EnergyLevel[];
  soul_resonance: {
    deep_need: string;
    description: string;
  };
  finger_guidance: FingerGuidance;
  sacred_practice: SacredPractice;
}

