import type { Metadata } from "next";
import { DM_Sans, Cormorant_Garamond, Sarabun, Prompt } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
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
    "เพชรสั่งทำ", "อัญมณีตามดวง", "jewelry พลังงาน",
    "เครื่องประดับนำโชค", "bespoke jewelry Thailand", "MigiJames", "Sacred Jewelry",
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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th" className={`${dmSans.variable} ${cormorant.variable} ${sarabun.variable} ${prompt.variable}`}>
      <body className="bg-cream-100 text-ink-800 font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
