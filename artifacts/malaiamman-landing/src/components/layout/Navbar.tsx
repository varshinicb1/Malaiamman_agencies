import React, { useState, useEffect } from "react";
import logoPath from "@/assets/logo.png";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const TICKER_MESSAGES = [
  "🔥 Trusted by 1,000+ wholesale stores across India",
  "📦 New batch of Vaigai Agarbathi now in stock — WhatsApp to order",
  "🏆 96 years of supply excellence — Avenue Road, Bangalore",
  "⚡ Same-day dispatch for Bangalore orders",
  "🌺 SSP Javvadhu & Chandan — now available in bulk",
  "🤝 Supermarkets & distributors: get exclusive trade pricing",
];

export function Navbar() {
  const [isScrolled, setIsScrolled]     = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [tickerIdx, setTickerIdx]        = useState(0);
  const [tickerVisible, setTickerVisible] = useState(true);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      setTickerVisible(false);
      setTimeout(() => {
        setTickerIdx(i => (i + 1) % TICKER_MESSAGES.length);
        setTickerVisible(true);
      }, 300);
    }, 4000);
    return () => clearInterval(id);
  }, []);

  const navLinks = [
    { name: "Story",    href: "#story"    },
    { name: "Products", href: "#products" },
    { name: "Gallery",  href: "#gallery"  },
    { name: "Partners", href: "#partner"  },
    { name: "Heritage", href: "#heritage" },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      isScrolled
        ? "bg-background/90 backdrop-blur-md border-b border-border/50 shadow-sm shadow-primary/5"
        : "bg-transparent"
    }`}>
      {/* ── Ticker banner — part of the fixed nav, so no overlap ── */}
      <div
        className="w-full py-1.5 px-4 text-center text-[11px] sm:text-xs font-semibold tracking-wide overflow-hidden relative"
        style={{
          background: "linear-gradient(90deg,#FF6B00,#FFB800,#FF6B00)",
          backgroundSize: "200% 100%",
          animation: "shimmer 3s linear infinite",
        }}
      >
        <span
          className="text-white drop-shadow-sm transition-opacity duration-300"
          style={{ opacity: tickerVisible ? 1 : 0 }}
        >
          {TICKER_MESSAGES[tickerIdx]}
        </span>
      </div>

      {/* ── Main nav row ── */}
      <div className={`transition-all duration-300 ${isScrolled ? "py-2" : "py-3"}`}>
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3 group" data-testid="link-home-logo">
            <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/20 flex items-center justify-center overflow-hidden border border-primary/20 group-hover:border-primary/50 transition-colors shrink-0">
              <img
                src={logoPath}
                alt="Malaiamman Agencies Logo"
                className="w-8 h-8 sm:w-10 sm:h-10 object-contain drop-shadow-[0_0_8px_rgba(255,184,0,0.5)]"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-serif font-bold text-base sm:text-lg md:text-xl text-primary-foreground leading-none">
                MALAIAMMAN
              </span>
              <span className="text-[9px] sm:text-[10px] md:text-xs text-secondary tracking-[0.2em] uppercase">
                Agencies Since 1930
              </span>
            </div>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            <div className="flex gap-4 lg:gap-6">
              {navLinks.map(link => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-xs lg:text-sm font-semibold text-muted-foreground hover:text-primary transition-colors uppercase tracking-wider"
                  data-testid={`link-nav-${link.name.toLowerCase()}`}
                >
                  {link.name}
                </a>
              ))}
            </div>
            <Button
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-serif tracking-wide rounded-sm shadow-[0_0_15px_rgba(255,107,0,0.3)] hover:shadow-[0_0_25px_rgba(255,107,0,0.5)] transition-all text-sm"
              asChild
              data-testid="button-nav-contact"
            >
              <a href="#contact">Enquire Now</a>
            </Button>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 text-foreground"
            onClick={() => setMobileMenuOpen(o => !o)}
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-background/97 backdrop-blur-xl border-b border-border p-5 flex flex-col gap-1 shadow-2xl">
          {navLinks.map(link => (
            <a
              key={link.name}
              href={link.href}
              className="text-base font-serif text-foreground hover:text-primary py-3 border-b border-border/30 flex items-center gap-2"
              onClick={() => setMobileMenuOpen(false)}
              data-testid={`link-mobile-nav-${link.name.toLowerCase()}`}
            >
              {link.name}
            </a>
          ))}
          <Button
            className="w-full mt-4 bg-primary text-primary-foreground font-serif tracking-wide h-12"
            asChild
          >
            <a href="#contact" onClick={() => setMobileMenuOpen(false)}>Enquire Now</a>
          </Button>
        </div>
      )}
    </nav>
  );
}
