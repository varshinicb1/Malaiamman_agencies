import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Story } from "@/components/sections/Story";
import { FlipCatalogue } from "@/components/catalogue/FlipCatalogue";
import { CatalogueGallery } from "@/components/sections/CatalogueGallery";
import { WhyPartner } from "@/components/sections/WhyPartner";
import { HeritageBrands } from "@/components/sections/HeritageBrands";
import { Contact, Footer } from "@/components/sections/Contact";
import { BackgroundParticles } from "@/components/3d/BackgroundParticles";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";
import { AmbientMusicBtn } from "@/components/ui/AmbientMusicBtn";
import { LiveActivityFeed } from "@/components/ui/LiveActivityFeed";
import { ScrollEnquiryPrompt } from "@/components/ui/ScrollEnquiryPrompt";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-primary-foreground">
      <BackgroundParticles />
      <Navbar />
      <main>
        <Hero />
        <Story />
        <FlipCatalogue />
        <CatalogueGallery />
        <WhyPartner />
        <HeritageBrands />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <AmbientMusicBtn />
      <LiveActivityFeed />
      <ScrollEnquiryPrompt />
    </div>
  );
}
