import React, { useState, useEffect } from "react";
import logoPath from "@/assets/logo.png";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Story", href: "#story" },
    { name: "Products", href: "#products" },
    { name: "Partners", href: "#partner" },
    { name: "Heritage", href: "#heritage" },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/80 backdrop-blur-md border-b border-border/50 shadow-sm shadow-primary/5 py-2"
          : "bg-transparent py-4"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <a 
          href="#" 
          className="flex items-center gap-3 group"
          data-testid="link-home-logo"
        >
          <div className="relative w-12 h-12 rounded-full bg-black/20 flex items-center justify-center overflow-hidden border border-primary/20 group-hover:border-primary/50 transition-colors">
            <img 
              src={logoPath} 
              alt="Malaiamman Agencies Logo" 
              className="w-10 h-10 object-contain drop-shadow-[0_0_8px_rgba(255,184,0,0.5)]" 
            />
          </div>
          <div className="flex flex-col">
            <span className="font-serif font-bold text-lg md:text-xl text-primary-foreground leading-none">
              MALAIAMMAN
            </span>
            <span className="text-[10px] md:text-xs text-secondary tracking-[0.2em] uppercase">
              Agencies Since 1930
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <div className="flex gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-semibold text-muted-foreground hover:text-primary transition-colors uppercase tracking-wider"
                data-testid={`link-nav-${link.name.toLowerCase()}`}
              >
                {link.name}
              </a>
            ))}
          </div>
          <Button 
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-serif tracking-wide rounded-sm shadow-[0_0_15px_rgba(255,107,0,0.3)] hover:shadow-[0_0_25px_rgba(255,107,0,0.5)] transition-all"
            asChild
            data-testid="button-nav-contact"
          >
            <a href="#contact">Enquire Now</a>
          </Button>
        </div>

        {/* Mobile Nav Toggle */}
        <button
          className="md:hidden p-2 text-foreground"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          data-testid="button-mobile-menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-background/95 backdrop-blur-lg border-b border-border p-4 flex flex-col gap-4 shadow-xl">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-lg font-serif text-foreground hover:text-primary py-2 border-b border-border/30"
              onClick={() => setMobileMenuOpen(false)}
              data-testid={`link-mobile-nav-${link.name.toLowerCase()}`}
            >
              {link.name}
            </a>
          ))}
          <Button 
            className="w-full mt-4 bg-primary text-primary-foreground font-serif tracking-wide"
            asChild
          >
            <a href="#contact" onClick={() => setMobileMenuOpen(false)}>Enquire Now</a>
          </Button>
        </div>
      )}
    </nav>
  );
}
