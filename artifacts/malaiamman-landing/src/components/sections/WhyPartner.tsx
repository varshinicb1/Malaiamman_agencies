import { ShieldCheck, Truck, Gem, Handshake } from "lucide-react";

export function WhyPartner() {
  const reasons = [
    {
      title: "Century-Old Supply Chain",
      description: "Direct relationships with primary manufacturers ensuring consistent supply and lowest wholesale rates.",
      icon: <Truck className="w-8 h-8 text-primary" strokeWidth={1.5} />,
    },
    {
      title: "Quality Vetted",
      description: "Every product line passes our strict traditional purity standards before reaching your shelves.",
      icon: <Gem className="w-8 h-8 text-secondary" strokeWidth={1.5} />,
    },
    {
      title: "Absolute Reliability",
      description: "A 96-year track record means we honor our commitments. When you order, we deliver.",
      icon: <ShieldCheck className="w-8 h-8 text-primary" strokeWidth={1.5} />,
    },
    {
      title: "Wholesaler Friendly",
      description: "Flexible margins, robust packaging, and dedicated support for large retail and supermarket chains.",
      icon: <Handshake className="w-8 h-8 text-secondary" strokeWidth={1.5} />,
    },
  ];

  return (
    <section id="partner" className="py-24 relative z-10 overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-radial-gradient from-primary/5 to-transparent rounded-full blur-3xl pointer-events-none translate-x-1/3 -translate-y-1/3" style={{ background: 'radial-gradient(circle, hsla(25, 100%, 50%, 0.05) 0%, transparent 70%)' }} />

      <div className="container px-4 md:px-6">
        <div className="flex flex-col md:flex-row gap-8 md:gap-16 items-center">
          
          <div className="w-full md:w-1/3 space-y-6">
            <h2 className="text-sm font-bold tracking-[0.3em] text-secondary uppercase mb-2">For Businesses</h2>
            <h3 className="text-3xl md:text-5xl font-serif font-bold text-foreground">Why Partner With Us</h3>
            <p className="text-muted-foreground text-lg font-light">
              Modern retail requires consistent supply, but sacred products require absolute purity. We deliver both.
            </p>
          </div>

          <div className="w-full md:w-2/3 grid sm:grid-cols-2 gap-6 md:gap-8">
            {reasons.map((reason, index) => (
              <div 
                key={index}
                className="bg-card/40 backdrop-blur-md border border-border/50 p-6 rounded-lg hover:border-primary/50 transition-colors group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity transform translate-x-4 -translate-y-4 scale-150 pointer-events-none">
                  {reason.icon}
                </div>
                <div className="w-14 h-14 rounded-full bg-background border border-border flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {reason.icon}
                </div>
                <h4 className="text-xl font-serif font-bold text-primary-foreground mb-3">{reason.title}</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">{reason.description}</p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
