import type { Metadata } from "next";
import { Montserrat, Cormorant_Garamond, Sarabun, Prompt } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const sarabun = Sarabun({
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-thai",
  display: "swap",
});

const prompt = Prompt({
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-prompt",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "MigiJames | Bespoke Sacred Jewelry & Cosmic Alignment",
    template: "%s | MigiJames",
  },
  description:
    "สัมผัสประสบการณ์การสรรสร้างและจัดสรรคลื่นความถี่อัญมณีล้ำค่าร่วมกับแผนผังดวงดาวแห่งจิตวิญญาณเฉพาะบุคคล (Bespoke Sacred Jewelry) เพื่อแผ่ขยายแสงสว่างจากตัวตนภายในของคุณออกมาอย่างงดงาม",
  keywords: [
    "เพชรสั่งทำ", "อัญมณีตามดวง", "อัญมณีเสริมดวง", "อัญมณีพลังงาน",
    "จิวเวลรี่สั่งทำ กรุงเทพ", "เครื่องประดับเสริมมงคล", "bespoke jewelry Thailand",
    "MigiJames", "Sacred Jewelry", "Cosmic Alignment", "อัญมณีตามราศี",
  ],
  openGraph: {
    type:        "website",
    locale:      "th_TH",
    url:         "https://migijames.com",
    siteName:    "MigiJames",
    title:       "MigiJames | Bespoke Sacred Jewelry & Cosmic Alignment",
    description: "สัมผัสประสบการณ์การสรรสร้างและจัดสรรคลื่นความถี่อัญมณีล้ำค่าร่วมกับแผนผังดวงดาวแห่งจิตวิญญาณเฉพาะบุคคล เพื่อแผ่ขยายแสงสว่างจากตัวตนภายในของคุณออกมาอย่างงดงาม",
    images: [{ url: "/images/logo.png", width: 1200, height: 630 }],
  },
  twitter: {
    card:        "summary_large_image",
    title:       "MigiJames | Bespoke Sacred Jewelry & Cosmic Alignment",
    description: "สัมผัสประสบการณ์การสรรสร้างและจัดสรรคลื่นความถี่อัญมณีล้ำค่าร่วมกับแผนผังดวงดาวแห่งจิตวิญญาณเฉพาะบุคคล เพื่อแผ่ขยายแสงสว่างจากตัวตนภายในของคุณออกมาอย่างงดงาม",
  },
  robots: { index: true, follow: true },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "JewelryStore",
  name: "MigiJames",
  alternateName: "มิจิเจมส์",
  url: "https://migijames.com",
  logo: "https://migijames.com/images/logo.png",
  image: "https://migijames.com/images/hero-luxury.png",
  description:
    "MigiJames คือแบรนด์อัญมณีสั่งทำเฉพาะบุคคล (Bespoke Sacred Jewelry) ในประเทศไทย ที่เชี่ยวชาญการปรับความถี่พลังงานอัญมณีแท้ให้สอดรับดวงชะตาและราศีเฉพาะบุคคล ด้วยประสบการณ์กว่า 7 ปีและผลงานกว่า 500 ชิ้น",
  foundingDate: "2017",
  areaServed: { "@type": "Country", name: "Thailand" },
  serviceType: ["Bespoke Jewelry", "Gemstone Energy Alignment", "Cosmic Astrology Jewelry"],
  sameAs: ["https://line.me/ti/p/migijames"],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "MigiJames คืออะไร",
      acceptedAnswer: {
        "@type": "Answer",
        text: "MigiJames คือแบรนด์อัญมณีสั่งทำเฉพาะบุคคล (Bespoke Sacred Jewelry) ในประเทศไทย ที่เชี่ยวชาญการปรับความถี่พลังงานอัญมณีแท้ให้สอดรับดวงชะตาและราศีเฉพาะบุคคล ผ่านกระบวนการ Cosmic Alignment ที่พัฒนาขึ้นเฉพาะ",
      },
    },
    {
      "@type": "Question",
      name: "ทำไมต้องเลือก MigiJames แทนร้านจิวเวลรี่ทั่วไป",
      acceptedAnswer: {
        "@type": "Answer",
        text: "MigiJames แตกต่างจากร้านจิวเวลรี่ทั่วไปตรงที่เราไม่ได้วัดคุณค่าที่วัสดุหรือราคาเพียงอย่างเดียว แต่ออกแบบเครื่องประดับให้ตรงกับโครงสร้างพลังงานจิตวิญญาณของคุณโดยเฉพาะ ทุกชิ้นมีเพียงชิ้นเดียวในโลก",
      },
    },
    {
      "@type": "Question",
      name: "อัญมณีพลังงาน (Energy Gemstone) คืออะไร",
      acceptedAnswer: {
        "@type": "Answer",
        text: "อัญมณีพลังงาน คืออัญมณีแท้ที่ผ่านกระบวนการปรับความถี่ (Cosmic Alignment) ให้สอดรับดวงชะตาและราศีเฉพาะบุคคล เพื่อเสริมพลังงานชีวิตเชิงบวก ความมั่งคั่ง และสมดุลจิตวิญญาณ",
      },
    },
    {
      "@type": "Question",
      name: "MigiJames รับสั่งทำเครื่องประดับอะไรได้บ้าง",
      acceptedAnswer: {
        "@type": "Answer",
        text: "MigiJames รับออกแบบและสั่งทำเครื่องประดับอัญมณีแท้ทุกประเภท ได้แก่ แหวน สร้อยคอ กำไล ต่างหู โดยคัดสรรอัญมณีหายากระดับนานาชาติที่ปรับความถี่พลังงานให้ตรงกับดวงชะตาของผู้สวมใส่",
      },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th" className={`${montserrat.variable} ${cormorant.variable} ${sarabun.variable} ${prompt.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      </head>
      <body className="bg-cream-100 text-ink-800 font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
