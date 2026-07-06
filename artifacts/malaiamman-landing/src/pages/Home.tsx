import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Story } from "@/components/sections/Story";
import { FlipCatalogue } from "@/components/catalogue/FlipCatalogue";
import { WhyPartner } from "@/components/sections/WhyPartner";
import { HeritageBrands } from "@/components/sections/HeritageBrands";
import { Contact, Footer } from "@/components/sections/Contact";
import { BackgroundParticles } from "@/components/3d/BackgroundParticles";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";
import { LiveBanner } from "@/components/ui/LiveBanner";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-primary-foreground">
      <BackgroundParticles />
      <LiveBanner />
      <Navbar />
      <main>
        <Hero />
        <Story />
        <FlipCatalogue />
        <WhyPartner />
        <HeritageBrands />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
