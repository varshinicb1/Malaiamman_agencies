import { useEffect } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Story } from "@/components/sections/Story";
import { FlipCatalogue } from "@/components/catalogue/FlipCatalogue";
import { CatalogueGallery } from "@/components/sections/CatalogueGallery";
import { Store } from "@/components/sections/Store";
import { OrderTracking } from "@/components/sections/OrderTracking";
import { WhyPartner } from "@/components/sections/WhyPartner";
import { HeritageBrands } from "@/components/sections/HeritageBrands";
import { Contact, Footer } from "@/components/sections/Contact";
import { BackgroundParticles } from "@/components/3d/BackgroundParticles";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";
import { LiveActivityFeed } from "@/components/ui/LiveActivityFeed";
import { ScrollEnquiryPrompt } from "@/components/ui/ScrollEnquiryPrompt";
import { initAutoAmbient } from "@/lib/sounds";

export default function Home() {
  useEffect(() => {
    initAutoAmbient();
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-primary-foreground">
      <BackgroundParticles />
      <Navbar />
      <main>
        <Hero />
        <Story />
        <FlipCatalogue />
        <CatalogueGallery />
        <Store />
        <OrderTracking />
        <WhyPartner />
        <HeritageBrands />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <LiveActivityFeed />
      <ScrollEnquiryPrompt />
    </div>
  );
}
