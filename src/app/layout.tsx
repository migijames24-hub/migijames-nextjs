import type { Metadata } from "next";
import { DM_Sans, Cormorant_Garamond, Sarabun } from "next/font/google";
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

export const metadata: Metadata = {
  title: {
    default:  "MigiJames — Jewelry Story Telling",
    template: "%s | MigiJames",
  },
  description:
    "เพชรที่เลือกคุณ — ไม่ใช่คุณเลือกเพชร ออกแบบอัญมณีเฉพาะบุคคลผ่านศาสตร์ดวงชะตาและพลังงาน",
  keywords: [
    "เพชรสั่งทำ", "อัญมณีตามดวง", "jewelry พลังงาน",
    "เครื่องประดับนำโชค", "bespoke jewelry Thailand", "MigiJames",
  ],
  openGraph: {
    type:        "website",
    locale:      "th_TH",
    url:         "https://migijames.com",
    siteName:    "MigiJames",
    title:       "MigiJames — Jewelry Story Telling",
    description: "เพชรที่เลือกคุณ — ออกแบบอัญมณีเฉพาะบุคคลผ่านดวงชะตาและพลังงาน",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card:        "summary_large_image",
    title:       "MigiJames — Jewelry Story Telling",
    description: "เพชรที่เลือกคุณ — ออกแบบอัญมณีเฉพาะบุคคล",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th" className={`${dmSans.variable} ${cormorant.variable} ${sarabun.variable}`}>
      <body className="bg-cream-100 text-ink-800 font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
