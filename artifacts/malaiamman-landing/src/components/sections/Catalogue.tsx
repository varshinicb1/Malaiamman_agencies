import { useState } from "react";
import { X, ZoomIn } from "lucide-react";

// Import all catalogue images
import ssp1 from "@/assets/catalogue/ssp_1.jpg";
import ssp2 from "@/assets/catalogue/ssp_2.jpg";
import devdarshan1 from "@/assets/catalogue/devdarshan_1.jpg";
import devdarshan2 from "@/assets/catalogue/devdarshan_2.jpg";
import neev from "@/assets/catalogue/neev.jpg";
import haridarshan1 from "@/assets/catalogue/haridarshan_1.jpg";
import haridarshan2 from "@/assets/catalogue/haridarshan_2.jpg";
import lotus1 from "@/assets/catalogue/lotus_1.jpg";
import lotus2 from "@/assets/catalogue/lotus_2.jpg";
import vaigai1 from "@/assets/catalogue/vaigai_1.jpg";
import vaigaiRollon from "@/assets/catalogue/vaigai_rollon.jpg";
import kingPerfumery from "@/assets/catalogue/king_perfumery.jpg";

interface Brand {
  id: string;
  name: string;
  tagline: string;
  accentColor: string;
  pages: { src: string; label: string }[];
}

const brands: Brand[] = [
  {
    id: "ssp",
    name: "S.S.P",
    tagline: "Pooja Essentials — Since 1930",
    accentColor: "#DC2626",
    pages: [
      { src: ssp1, label: "Turmeric • Rosewater • Pooja Tablets • Javvadhu" },
      { src: ssp2, label: "Camphor • Chandan • Roll-On Perfumes • Oils" },
    ],
  },
  {
    id: "devdarshan",
    name: "DevDarshan",
    tagline: "Spreading Fragrance Since 1954",
    accentColor: "#0891B2",
    pages: [
      { src: devdarshan1, label: "Chandan Tika • Luxury Agarbathi • Premium Royale Series" },
      { src: devdarshan2, label: "Colour Cone Jars • Perfume Dhoop • Air Freshener • Sage" },
    ],
  },
  {
    id: "neev",
    name: "Neev International",
    tagline: "Khushbuon ki Nayi Parampara",
    accentColor: "#DB2777",
    pages: [
      { src: neev, label: "Cup Dhoop • Havan Tikki • Fusion Agarbathi • Camphor Cones" },
    ],
  },
  {
    id: "haridarshan",
    name: "Hari Darshan",
    tagline: "Mehke Mann, Hoke Prasann",
    accentColor: "#B45309",
    pages: [
      { src: haridarshan1, label: "Tikka Paste • Premium Chandan • Hawan Samagiri • Dhoop Cones" },
      { src: haridarshan2, label: "Havan Cups • Wet Dhoop • Gugal Dhoop • Gangajal Wipes" },
    ],
  },
  {
    id: "lotus",
    name: "Lotus Benzoin",
    tagline: "Premium Sambrani Products",
    accentColor: "#BE185D",
    pages: [
      { src: lotus1, label: "Bharath Sambrani • Sambrani Powder • Pal Sambrani Cup Dhoop" },
      { src: lotus2, label: "Manjal Cup • Thulsi Cup • Sandal Mini Cups • Dasangam Jar" },
    ],
  },
  {
    id: "vaigai",
    name: "Vaigai Agarbathies",
    tagline: "Premium Incense & Perfumes",
    accentColor: "#7C3AED",
    pages: [
      { src: vaigai1, label: "Natural Sambrani Jar • Javadh • Red Rose • Mysore Sandal • Jasmine" },
      { src: vaigaiRollon, label: "Roll-On Perfumes — Sandalwood • Parijatha • Vetiver • Gulab" },
    ],
  },
  {
    id: "king",
    name: "King Perfumery",
    tagline: "Export Quality — Crafted in Tradition",
    accentColor: "#D97706",
    pages: [
      { src: kingPerfumery, label: "Aira Sandal • Vibuthi • Temple Davanam • Mogra Spray — 5ml" },
    ],
  },
];

function Lightbox({ src, onClose }: { src: string; onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-[200] bg-black/90 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <button
        className="absolute top-4 right-4 text-white/80 hover:text-white bg-white/10 rounded-full p-2 z-10"
        onClick={onClose}
        aria-label="Close"
      >
        <X className="w-6 h-6" />
      </button>
      <img
        src={src}
        alt="Product catalogue page"
        className="max-h-[90vh] max-w-[90vw] object-contain rounded-lg shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      />
    </div>
  );
}

export function Catalogue() {
  const [activeBrand, setActiveBrand] = useState(brands[0].id);
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);

  const current = brands.find((b) => b.id === activeBrand)!;

  return (
    <section id="products" className="py-24 relative z-10">
      {lightboxSrc && <Lightbox src={lightboxSrc} onClose={() => setLightboxSrc(null)} />}

      <div className="container px-4 md:px-6">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-sm font-bold tracking-[0.3em] text-secondary uppercase mb-4">
            Product Catalogue
          </h2>
          <h3 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Our Brands
          </h3>
          <p className="text-muted-foreground text-lg">
            We distribute 7 trusted brands — tap any page to view full details.
          </p>
        </div>

        {/* Brand tab strip — horizontal scroll on mobile */}
        <div className="flex gap-2 overflow-x-auto pb-3 mb-10 scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0 md:flex-wrap md:justify-center">
          {brands.map((b) => (
            <button
              key={b.id}
              onClick={() => setActiveBrand(b.id)}
              className={`shrink-0 px-4 py-2 rounded-full text-sm font-bold tracking-wide border transition-all ${
                activeBrand === b.id
                  ? "text-white border-transparent shadow-lg"
                  : "bg-transparent text-muted-foreground border-border hover:border-primary/50 hover:text-primary-foreground"
              }`}
              style={
                activeBrand === b.id
                  ? { backgroundColor: b.accentColor, borderColor: b.accentColor }
                  : {}
              }
            >
              {b.name}
            </button>
          ))}
        </div>

        {/* Active brand header */}
        <div className="mb-8 text-center md:text-left">
          <h4
            className="text-2xl md:text-3xl font-serif font-bold mb-1"
            style={{ color: current.accentColor }}
          >
            {current.name}
          </h4>
          <p className="text-muted-foreground font-medium">{current.tagline}</p>
        </div>

        {/* Product pages grid */}
        <div
          className={`grid gap-4 md:gap-6 ${
            current.pages.length === 1
              ? "grid-cols-1 max-w-md mx-auto"
              : "grid-cols-1 sm:grid-cols-2"
          }`}
        >
          {current.pages.map((page, i) => (
            <div key={i} className="group relative cursor-pointer" onClick={() => setLightboxSrc(page.src)}>
              <div
                className="overflow-hidden rounded-xl border border-border/50 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.01]"
                style={{ borderColor: `${current.accentColor}33` }}
              >
                <img
                  src={page.src}
                  alt={`${current.name} products page ${i + 1}`}
                  className="w-full object-cover"
                  loading="lazy"
                />
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 rounded-xl transition-all duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/20 backdrop-blur-sm rounded-full p-4">
                    <ZoomIn className="w-8 h-8 text-white" />
                  </div>
                </div>
              </div>
              {/* Caption */}
              <p className="mt-3 text-xs text-muted-foreground text-center leading-relaxed px-2">
                {page.label}
              </p>
            </div>
          ))}
        </div>

        {/* Brand count indicator */}
        <div className="flex justify-center gap-2 mt-10">
          {brands.map((b) => (
            <button
              key={b.id}
              onClick={() => setActiveBrand(b.id)}
              className="w-2 h-2 rounded-full transition-all"
              style={{
                backgroundColor: activeBrand === b.id ? b.accentColor : "#6b7280",
                transform: activeBrand === b.id ? "scale(1.4)" : "scale(1)",
              }}
              aria-label={b.name}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
