import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import { HeroLotus } from "@/components/3d/HeroLotus";

export function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex flex-col items-center justify-center overflow-hidden">
      {/* 3D Lotus Background */}
      <HeroLotus />

      {/* Radial gradient overlay for depth */}
      <div className="absolute inset-0 bg-radial-gradient from-transparent via-background/60 to-background z-0 pointer-events-none" 
           style={{ background: 'radial-gradient(circle at center, transparent 0%, hsl(var(--background)) 80%)' }} 
      />

      <div className="container relative z-10 px-4 md:px-6 flex flex-col items-center text-center mt-24 md:mt-20">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-secondary/30 bg-secondary/10 backdrop-blur-sm mb-6 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
          <span className="text-xs font-semibold tracking-widest text-secondary uppercase">
            Four Generations of Trust
          </span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-b from-white via-primary-foreground to-primary/80 mb-6 drop-shadow-sm text-glow animate-in fade-in zoom-in-95 duration-1000 delay-150">
          Malaiamman <br className="md:hidden" />
          Agencies
        </h1>
        
        <div className="flex items-center gap-4 mb-8 text-muted-foreground font-semibold tracking-[0.2em] uppercase text-sm md:text-base animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300">
          <span>Since 1930</span>
          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
          <span>Bangalore</span>
        </div>

        <p className="max-w-2xl text-lg md:text-xl text-foreground/80 mb-10 leading-relaxed font-light animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-500">
          Distributing premium pooja supplies, heritage incense, and sacred consumer brands to wholesalers and supermarkets across India.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-700">
          <Button 
            size="lg" 
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-serif tracking-widest px-8 shadow-[0_0_20px_rgba(255,107,0,0.4)] transition-all hover:scale-105"
            asChild
            data-testid="button-hero-catalogue"
          >
            <a href="#products">View Catalogue</a>
          </Button>
          <Button 
            size="lg" 
            variant="outline"
            className="border-secondary text-secondary hover:bg-secondary/10 font-serif tracking-widest px-8 transition-all"
            asChild
            data-testid="button-hero-contact"
          >
            <a href="#contact">Partner With Us</a>
          </Button>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 animate-bounce cursor-pointer">
        <a href="#story" aria-label="Scroll down">
          <ChevronDown className="w-8 h-8 text-secondary/60 hover:text-secondary transition-colors" />
        </a>
      </div>
    </section>
  );
}
