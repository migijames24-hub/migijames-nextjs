import NavBar from "@/components/layout/NavBar";
import HeroSection from "@/components/sections/HeroSection";
import StorySection from "@/components/sections/StorySection";
import CollectionsSection from "@/components/sections/CollectionsSection";
import AstroMatchSection from "@/components/sections/AstroMatchSection";
import BespokeSection from "@/components/sections/BespokeSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import BookingSection from "@/components/sections/BookingSection";
import FooterSection from "@/components/layout/FooterSection";

export default function HomePage() {
  return (
    <>
      <NavBar />
      <main className="min-h-screen">
        <HeroSection />
        <StorySection />
        <CollectionsSection />
        <AstroMatchSection />
        <BespokeSection />
        <TestimonialsSection />
        <BookingSection />
      </main>
      <FooterSection />
    </>
  );
}
