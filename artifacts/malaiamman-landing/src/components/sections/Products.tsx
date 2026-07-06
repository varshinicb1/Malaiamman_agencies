import { TiltCard } from "@/components/ui/TiltCard";
import { Sparkles, Wind, Flame, Droplet, Star, Leaf } from "lucide-react";

const categories = [
  {
    title: "Pooja Essentials",
    icon: <Star className="w-8 h-8 text-primary" strokeWidth={1.5} />,
    color: "from-primary/20 to-transparent",
    products: [
      "Turmeric Powder (Manjal)",
      "Rosewater (Panneer)",
      "Kum Kum & Sindoor",
      "Vibhuthi / Bhasma",
      "Sandal Powder",
      "Pooja Tablets",
      "Agal Vilakku Oil",
      "Puja Wicks (Thiri)",
    ],
  },
  {
    title: "Agarbathi & Dhoop",
    icon: <Wind className="w-8 h-8 text-secondary" strokeWidth={1.5} />,
    color: "from-secondary/20 to-transparent",
    products: [
      "Cycle Pure Agarbathi",
      "Mangaldeep Agarbathi",
      "Padma Agarbathi",
      "Dhoop Sticks",
      "Dhoop Cones",
      "Rose / Jasmine / Sandalwood",
      "Charcoal Dhoop",
      "Premium Masala Agarbathi",
    ],
  },
  {
    title: "Sambrani",
    icon: <Leaf className="w-8 h-8 text-primary" strokeWidth={1.5} />,
    color: "from-primary/15 to-transparent",
    products: [
      "Sambrani Cups",
      "Sambrani Powder",
      "Sambrani Cones",
      "Benzoin Resin (Raw)",
      "Loban Sambrani",
      "Cup Dhoop (Assorted)",
    ],
  },
  {
    title: "Chandan & Javvadhu",
    icon: <Sparkles className="w-8 h-8 text-secondary" strokeWidth={1.5} />,
    color: "from-secondary/15 to-transparent",
    products: [
      "White Sandalwood Paste",
      "Red Chandan Paste",
      "Chandan Powder (Loose)",
      "Javvadhu Powder",
      "Chandan Sticks",
      "Mysore Sandal Products",
    ],
  },
  {
    title: "Camphor & Kapoor",
    icon: <Flame className="w-8 h-8 text-destructive" strokeWidth={1.5} />,
    color: "from-destructive/20 to-transparent",
    products: [
      "Nandi Camphor Tablets",
      "Camphor Balls",
      "Camphor Cones",
      "Camphor Powder",
      "Pachha Karpooram",
      "Camphor Oil",
    ],
  },
  {
    title: "Roll-On Perfumes & Attar",
    icon: <Droplet className="w-8 h-8 text-secondary" strokeWidth={1.5} />,
    color: "from-secondary/20 to-transparent",
    products: [
      "Rose Attar",
      "Jasmine Attar",
      "Sandalwood Attar",
      "Oudh / Oud Oil",
      "Kewda Attar",
      "Mixed Floral Perfumes",
      "Concentrated Perfume Oils",
    ],
  },
];

export function Products() {
  return (
    <section id="products" className="py-24 relative z-10">
      <div className="container px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold tracking-[0.3em] text-secondary uppercase mb-4">Our Catalogue</h2>
          <h3 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-6">Sacred Supplies</h3>
          <p className="text-muted-foreground text-lg">
            Sourced with devotion. Delivered with integrity. We supply only the highest quality items for worship and tradition.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {categories.map((category, index) => (
            <TiltCard key={index} title={category.title} className="min-h-72">
              <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-20 pointer-events-none rounded-xl`} />
              <div className="flex flex-col p-5 w-full">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-background/80 p-3 rounded-full border border-border/50 shrink-0">
                    {category.icon}
                  </div>
                  <h4 className="text-lg font-serif font-bold text-primary-foreground leading-tight">{category.title}</h4>
                </div>
                <ul className="space-y-1.5">
                  {category.products.map((product, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary/60 shrink-0" />
                      {product}
                    </li>
                  ))}
                </ul>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
