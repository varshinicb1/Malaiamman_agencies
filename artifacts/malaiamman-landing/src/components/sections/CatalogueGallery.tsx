import { useState, useCallback } from "react";
import { X, ChevronLeft, ChevronRight, ZoomIn, BookOpen } from "lucide-react";
import { haptic } from "@/lib/haptics";
import { playFlip, playTap, playChime } from "@/lib/sounds";

const pageModules = import.meta.glob<{ default: string }>(
  "../../assets/catalogue-pages/*.png",
  { eager: true }
);

const PAGES: string[] = Object.keys(pageModules)
  .sort()
  .map(k => pageModules[k].default);

const PAGE_LABELS: string[] = [
  "Cover & Introduction",
  "Heritage & Legacy",
  "Brand Overview",
  "S.S.P — Pooja Essentials",
  "S.S.P — Incense & Perfumes",
  "DevDarshan — Premium Range",
  "DevDarshan — Dhoop & Cones",
  "Neev International",
  "Hari Darshan — Chandan & Paste",
  "Hari Darshan — Havan Samagiri",
  "Lotus Benzoin — Sambrani",
  "Lotus Benzoin — Cup Dhoop",
  "Vaigai Agarbathies — Sambrani",
  "Vaigai — Roll-On Perfumes",
  "King Perfumery — Attars",
  "Camphor & Kapoor Range",
  "Wholesale Pricing Guide",
  "Distribution Network",
  "Product Certifications",
  "Ordering & Delivery",
  "Partnership Terms",
  "Contact & Back Cover",
];

export function CatalogueGallery() {
  const [lightbox, setLightbox]   = useState<number | null>(null);
  const [view, setView]           = useState<"grid" | "strip">("grid");

  const open  = useCallback((i: number) => { haptic.tap(); playTap(); setLightbox(i); }, []);
  const close = useCallback(() => { haptic.tap(); playTap(); setLightbox(null); }, []);
  const prev  = useCallback(() => {
    setLightbox(p => {
      if (p === null || p === 0) return p;
      playFlip("right"); haptic.flip();
      return p - 1;
    });
  }, []);
  const next  = useCallback(() => {
    setLightbox(p => {
      if (p === null || p >= PAGES.length - 1) return p;
      playFlip("left"); haptic.flip();
      return p + 1;
    });
  }, []);

  return (
    <section id="gallery" className="py-20 relative z-10 bg-card/20">

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[200] bg-black/97 flex flex-col items-center justify-center"
          onClick={close}
        >
          <div className="relative w-full max-w-3xl px-4" onClick={e => e.stopPropagation()}>
            {/* Page number */}
            <div className="text-center mb-3">
              <span className="text-xs font-mono text-white/40">
                Page {lightbox + 1} of {PAGES.length}
              </span>
              <p className="text-sm font-serif text-secondary/80 mt-0.5">{PAGE_LABELS[lightbox]}</p>
            </div>

            <img
              src={PAGES[lightbox]}
              alt={PAGE_LABELS[lightbox]}
              className="w-full max-h-[75vh] object-contain rounded-xl shadow-2xl"
              loading="lazy"
            />

            {/* Controls */}
            <div className="flex items-center justify-between mt-4 px-2">
              <button
                onClick={prev}
                disabled={lightbox === 0}
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white disabled:opacity-20 transition-all active:scale-90"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <div className="flex gap-1.5 flex-wrap justify-center max-w-[220px]">
                {PAGES.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => { setLightbox(i); playFlip(); haptic.flip(); }}
                    className="rounded-full transition-all duration-200"
                    style={{
                      width: i === lightbox ? 18 : 6,
                      height: 6,
                      backgroundColor: i === lightbox ? "#FFB800" : "#374151",
                    }}
                  />
                ))}
              </div>
              <button
                onClick={next}
                disabled={lightbox === PAGES.length - 1}
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white disabled:opacity-20 transition-all active:scale-90"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Close */}
          <button
            onClick={close}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      )}

      <div className="container px-4 md:px-6">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h2 className="text-sm font-bold tracking-[0.3em] text-secondary uppercase mb-3 flex items-center justify-center gap-2">
            <BookOpen className="w-4 h-4" />
            Full Catalogue
          </h2>
          <h3 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Browse All {PAGES.length} Pages
          </h3>
          <p className="text-muted-foreground text-base">
            Complete product catalogue — tap any page to view full size and swipe through.
          </p>
        </div>

        {/* View toggle */}
        <div className="flex justify-center gap-3 mb-8">
          {(["grid", "strip"] as const).map(v => (
            <button
              key={v}
              onClick={() => { setView(v); playTap(); haptic.tap(); }}
              className="px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide border transition-all"
              style={view === v
                ? { backgroundColor: "#FFB800", borderColor: "#FFB800", color: "#0a0a0a" }
                : { backgroundColor: "transparent", borderColor: "#374151", color: "#9ca3af" }
              }
            >
              {v === "grid" ? "🔲 Grid" : "📜 Strip"}
            </button>
          ))}
        </div>

        {/* Grid view */}
        {view === "grid" && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 md:gap-4">
            {PAGES.map((src, i) => (
              <button
                key={i}
                onClick={() => open(i)}
                className="group relative rounded-lg overflow-hidden border border-border/50 hover:border-secondary/60 transition-all hover:scale-[1.03] active:scale-[0.98] shadow-md hover:shadow-[0_0_20px_rgba(255,184,0,0.2)]"
              >
                <img
                  src={src}
                  alt={PAGE_LABELS[i]}
                  className="w-full aspect-[3/4] object-cover object-top"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-2">
                  <p className="text-white text-[10px] font-semibold leading-tight line-clamp-2">
                    {PAGE_LABELS[i]}
                  </p>
                </div>
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="w-4 h-4 text-white drop-shadow" />
                </div>
                <div className="absolute top-2 left-2">
                  <span className="text-[9px] font-mono bg-black/60 text-white/70 px-1.5 py-0.5 rounded">
                    {i + 1}
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Strip / list view */}
        {view === "strip" && (
          <div className="flex flex-col gap-4 max-w-2xl mx-auto">
            {PAGES.map((src, i) => (
              <button
                key={i}
                onClick={() => open(i)}
                className="group flex items-center gap-4 bg-card/50 border border-border/50 hover:border-secondary/50 rounded-xl p-3 text-left transition-all hover:bg-card/80 active:scale-[0.99]"
              >
                <img
                  src={src}
                  alt={PAGE_LABELS[i]}
                  className="w-16 h-20 object-cover object-top rounded-lg border border-border/50 shrink-0"
                  loading="lazy"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-mono text-muted-foreground/60 mb-0.5">Page {i + 1}</p>
                  <p className="font-serif font-semibold text-primary-foreground text-sm leading-snug">{PAGE_LABELS[i]}</p>
                </div>
                <ZoomIn className="w-4 h-4 text-muted-foreground/50 group-hover:text-secondary shrink-0 transition-colors" />
              </button>
            ))}
          </div>
        )}

        {/* CTA */}
        <div className="text-center mt-10">
          <a
            href="https://wa.me/919535179856?text=Hello%20Malaiamman%20Agencies%2C%20I%20would%20like%20to%20request%20the%20full%20product%20catalogue."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-sm tracking-wide shadow-lg transition-all hover:scale-105 active:scale-95"
            onClick={() => { playChime(); haptic.success(); }}
          >
            📲 Request Full Catalogue on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

