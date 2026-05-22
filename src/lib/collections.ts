import type { Collection } from "@/types";
import { Sparkles, Fingerprint, Gem, Waves, MoonStar } from "lucide-react";

export const COLLECTIONS: Collection[] = [
  {
    slug:        "touch",
    name:        "Touch",
    nameTh:      "สัมผัส",
    tagline:     "The First Touch That Changes Everything",
    energy:      "จุดเริ่มต้นของการเปลี่ยนแปลง",
    description: "สัมผัสแรกที่นำพลังงานใหม่เข้าสู่ชีวิต ออกแบบมาเพื่อผู้ที่พร้อมเปิดรับการเปลี่ยนแปลง",
    color:       "#E8D5C4",
    icon:        Sparkles,
  },
  {
    slug:        "me",
    name:        "Me",
    nameTh:      "ตัวตน",
    tagline:     "The Truest Version of You",
    energy:      "ค้นพบตัวตนที่แท้จริง",
    description: "ชิ้นงานที่สะท้อนความเป็นตัวคุณอย่างแท้จริง ไม่มีชิ้นไหนในโลกที่เหมือนกัน",
    color:       "#DDD0C8",
    icon:        Fingerprint,
  },
  {
    slug:        "heart",
    name:        "Heart",
    nameTh:      "หัวใจ",
    tagline:     "A Heart Full of Infinite Energy",
    energy:      "พลังงานแห่งความมั่งคั่งและความรัก",
    description: "หัวใจที่เต็มเปี่ยมด้วยพลังงานไม่สิ้นสุด ออกแบบความมั่งคั่งผ่านอัญมณีและดวงชะตา",
    color:       "#D4C4B8",
    icon:        Gem,
  },
  {
    slug:        "open-your-soul",
    name:        "Open Your Soul",
    nameTh:      "เปิดวิญญาณ",
    tagline:     "Open to Every Possibility",
    energy:      "เปิดรับทุกความเป็นไปได้ของชีวิต",
    description: "เมื่อวิญญาณเปิด จักรวาลพร้อมส่งพลังงานที่คุณต้องการเข้ามาเต็มๆ",
    color:       "#C8CCB8",
    icon:        Waves,
  },
  {
    slug:        "connect-your-wise",
    name:        "Connect Your Wise",
    nameTh:      "เชื่อมปัญญา",
    tagline:     "Connect to Your Inner Wisdom",
    energy:      "เชื่อมต่อกับปัญญาภายในที่ยิ่งใหญ่",
    description: "อัญมณีที่ช่วยเปิดช่องทางการสื่อสารระหว่างจิตใจและจักรวาล",
    color:       "#C4C0D0",
    icon:        MoonStar,
  },
];

export const getCollection = (slug: string) =>
  COLLECTIONS.find((c) => c.slug === slug);

// ── Hero Product (Heart Collection) ──────────────────────────────────
export const HERO_PRODUCT = {
  name:           "Heart Infinity Wealth Design Abundance",
  collection:     "heart" as const,
  price:          38900,
  original_price: 42900,
  description:    "ออกแบบความมั่งคั่ง ฉบับการออกแบบพลังงานง่ายๆ แต่แฝงด้วยพลังงานที่คาดไม่ถึงไว้อย่างมากมาย ผ่านประสบการณ์กว่าหลายพันเรื่องราว",
};
