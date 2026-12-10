import TopNav from "@/components/layout/TopNav";
import AtelierHero from "@/components/sections/AtelierHero";
import BrandPhilosophySection from "@/components/sections/BrandPhilosophySection";
import CollectionEditorialGrid from "@/components/sections/CollectionEditorialGrid";
import StorySection from "@/components/sections/StorySection";
import CollectionsSection from "@/components/sections/CollectionsSection";
import EnergyAlignmentRitual from "@/components/sections/EnergyAlignmentRitual";
import BespokeSection from "@/components/sections/BespokeSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import FooterSection from "@/components/layout/FooterSection";

export default function HomePage() {
  return (
    <>
      <TopNav />
      <main className="min-h-screen bg-canvas">
        <AtelierHero />
        <BrandPhilosophySection />
        <CollectionEditorialGrid />
        <StorySection />
        <CollectionsSection />
        <EnergyAlignmentRitual />
        <BespokeSection />
        <TestimonialsSection />
      </main>
      <FooterSection />
    </>
  );
}
