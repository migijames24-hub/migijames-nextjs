import { Metadata } from 'next'
import NavBar from "@/components/layout/NavBar"
import FooterSection from "@/components/layout/FooterSection"
import TrackerClient from "./TrackerClient"

export const metadata: Metadata = {
  title: "Bespoke Order Tracker | ติดตามสถานะการรังสรรค์จิวเวลรี่",
  description: "ระบบติดตามสถานะการรังสรรค์จิวเวลรี่อัญมณีเฉพาะบุคคล (Bespoke Series) ของแบรนด์ MigiJames ตรวจสอบขั้นตอนการคำนวณแผนผังดวงดาว คัดสรรอัญมณี สเก็ตช์ภาพดีไซน์ และพิธีส่งมอบพลังงานศักดิ์สิทธิ์",
  keywords: [
    "ติดตามสถานะเครื่องประดับ", "สั่งทำจิวเวลรี่", "MigiJames Order Tracker",
    "Bespoke Jewelry Thailand", "อัญมณีพลังงานเฉพาะบุคคล"
  ]
}

export default function TrackerPage() {
  return (
    <>
      <NavBar />
      <main className="min-h-screen bg-[#FAF8F5] pt-28 pb-20 relative overflow-hidden">
        {/* Decorative aura element for page context */}
        <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-champagne-100/10 blur-[130px] rounded-full pointer-events-none -z-10" />
        
        <TrackerClient />
      </main>
      <FooterSection />
    </>
  )
}
