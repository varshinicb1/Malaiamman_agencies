import { Badge } from "@/components/ui/badge";

export function HeritageBrands() {
  const brands = [
    { name: "Gokul Santol", category: "Talcum Powder", year: "1948" },
    { name: "Asoka", category: "Supari", year: "1935" },
    { name: "Meenakshi", category: "Pan Chutney", year: "1952" },
    { name: "Cycle", category: "Agarbathi", year: "1948" },
    { name: "Mangaldeep", category: "Incense", year: "1990s" },
    { name: "Nandi", category: "Camphor", year: "1960" },
  ];

  return (
    <section id="heritage" className="py-24 relative z-10 border-y border-border/30 bg-muted/20">
      <div className="container px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold tracking-[0.3em] text-primary uppercase mb-4">Trusted Distributors</h2>
          <h3 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-6">Heritage Brands</h3>
          <p className="text-muted-foreground text-lg">
            We are proud wholesale distributors for some of India's most iconic consumer and spiritual brands.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
          {brands.map((brand, i) => (
            <div 
              key={i} 
              className="flex flex-col items-center justify-center p-4 md:p-8 bg-background/60 border border-border/50 rounded-xl hover:bg-card hover:border-secondary/30 transition-all text-center"
            >
              <h4 className="text-base md:text-xl lg:text-2xl font-serif font-bold text-primary-foreground mb-2">{brand.name}</h4>
              <p className="text-muted-foreground text-sm font-medium mb-4">{brand.category}</p>
              <Badge variant="outline" className="border-secondary/50 text-secondary bg-secondary/5 font-mono text-xs">
                Est. {brand.year}
              </Badge>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
