import founderImg from "@/assets/catalogue/founder.jpg";

export function Story() {
  return (
    <section id="story" className="py-24 relative z-10 border-y border-border/30 bg-card/30 backdrop-blur-sm">
      <div className="container px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-24 items-center">

          {/* Founder photo */}
          <div className="order-2 md:order-1 relative flex justify-center">
            <div className="relative w-64 md:w-80">
              {/* Decorative glow behind */}
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-secondary/30 via-primary/20 to-transparent blur-2xl" />

              {/* Golden arch frame effect */}
              <div className="relative rounded-t-[50%] rounded-b-2xl overflow-hidden border-2 border-secondary/60 shadow-[0_0_40px_rgba(255,184,0,0.25)]">
                <img
                  src={founderImg}
                  alt="Sri Vellachamy Nadar — Founder"
                  className="w-full object-cover object-top"
                />
                {/* Bottom gradient overlay with name */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-background via-background/80 to-transparent pt-16 pb-6 px-4 text-center">
                  <p className="font-serif font-bold text-lg text-primary-foreground">Sri Vellachamy Nadar</p>
                  <p className="text-secondary text-sm font-semibold tracking-widest uppercase">Founder · 1930</p>
                </div>
              </div>
            </div>

            {/* Decorative floating elements */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/20 rounded-full blur-3xl -z-10" />
            <div className="absolute -top-6 -left-6 w-40 h-40 bg-secondary/10 rounded-full blur-3xl -z-10" />
          </div>

          {/* Story text */}
          <div className="order-1 md:order-2 space-y-8">
            <div>
              <h2 className="text-sm font-bold tracking-[0.3em] text-primary uppercase mb-4 flex items-center gap-4">
                <span className="w-8 h-px bg-primary" />
                Our Heritage
              </h2>
              <h3 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-foreground leading-tight">
                A Century of <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-primary">
                  Devotion & Trust
                </span>
              </h3>
            </div>

            <div className="space-y-6 text-muted-foreground text-lg leading-relaxed font-light">
              <p>
                Founded in 1930 by Sri Vellachamy Nadar in the bustling heart of Avenue Road,
                Bangalore, Malaiamman Agencies began with a simple mission: to provide the
                purest pooja materials to the devotees of the city.
              </p>
              <p>
                Through four generations, we have guarded this legacy. While Bangalore transformed
                into a modern metropolis, our commitment to traditional quality remained unshaken.
                Today, we are one of South India's most trusted distributors, bridging ancient
                traditions with modern wholesale efficiency.
              </p>
              <p className="text-primary-foreground font-medium border-l-2 border-primary pl-4 italic">
                "Trust is not built in a day; it is nurtured over generations."
              </p>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-border/50">
              <div>
                <p className="text-3xl font-serif font-bold text-secondary mb-1">96</p>
                <p className="text-xs uppercase tracking-wider text-muted-foreground font-bold">Years</p>
              </div>
              <div>
                <p className="text-3xl font-serif font-bold text-secondary mb-1">4</p>
                <p className="text-xs uppercase tracking-wider text-muted-foreground font-bold">Generations</p>
              </div>
              <div>
                <p className="text-3xl font-serif font-bold text-secondary mb-1">1000+</p>
                <p className="text-xs uppercase tracking-wider text-muted-foreground font-bold">Partners</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
