import { useState, useEffect, useRef, useCallback } from "react";
import { ChevronLeft, ChevronRight, Volume2, VolumeX, RotateCcw } from "lucide-react";
import { haptic } from "@/lib/haptics";
import { playFlip, playTap, playChime, setSoundsEnabled, getSoundsEnabled } from "@/lib/sounds";

// All catalogue images
import ssp1 from "@/assets/catalogue/ssp_1.jpg";
import ssp2 from "@/assets/catalogue/ssp_2.jpg";
import dd1 from "@/assets/catalogue/devdarshan_1.jpg";
import dd2 from "@/assets/catalogue/devdarshan_2.jpg";
import neev from "@/assets/catalogue/neev.jpg";
import hd1 from "@/assets/catalogue/haridarshan_1.jpg";
import hd2 from "@/assets/catalogue/haridarshan_2.jpg";
import lt1 from "@/assets/catalogue/lotus_1.jpg";
import lt2 from "@/assets/catalogue/lotus_2.jpg";
import vg1 from "@/assets/catalogue/vaigai_1.jpg";
import vg2 from "@/assets/catalogue/vaigai_rollon.jpg";
import kg from "@/assets/catalogue/king_perfumery.jpg";

interface CatPage {
  src: string;
  brand: string;
  brandId: string;
  label: string;
  accent: string;
  pageNum: number;
  pageTotal: number;
}

const PAGES: CatPage[] = [
  { src: ssp1,  brand: "S.S.P",             brandId: "ssp",  accent: "#DC2626", label: "Kasturi Turmeric · Rosewater · Scented Tablets · Javvadhu",              pageNum: 1, pageTotal: 2 },
  { src: ssp2,  brand: "S.S.P",             brandId: "ssp",  accent: "#DC2626", label: "Pacha Karpooram · Roll-On Perfumes · Chandan · Punugu & Aragaja Oils",   pageNum: 2, pageTotal: 2 },
  { src: dd1,   brand: "DevDarshan",         brandId: "dd",   accent: "#0891B2", label: "Chandan Tikka Paste & Tube · Luxury Bambooless Agarbathi · Royale Series", pageNum: 1, pageTotal: 2 },
  { src: dd2,   brand: "DevDarshan",         brandId: "dd",   accent: "#0891B2", label: "Colour Cone Jar · Premium Wet Dhoop · Perfume Dhoop · Sage Smudge",        pageNum: 2, pageTotal: 2 },
  { src: neev,  brand: "Neev International", brandId: "neev", accent: "#DB2777", label: "Gaumay Cup Dhoop · Havan Tikki · Fusion Agarbathi · Camphor Cones · Gaumay Sticks", pageNum: 1, pageTotal: 1 },
  { src: hd1,   brand: "Hari Darshan",       brandId: "hd",   accent: "#B45309", label: "Tikka Paste · Premium Chandan Tilak · Hawan Samagiri · Dhoop Cone Jars",  pageNum: 1, pageTotal: 2 },
  { src: hd2,   brand: "Hari Darshan",       brandId: "hd",   accent: "#B45309", label: "Havan Cup Dhoop · Black Wet Dhoop · Four-in-One · Gugal · Gangajal Wipes", pageNum: 2, pageTotal: 2 },
  { src: lt1,   brand: "Lotus Benzoin",      brandId: "lt",   accent: "#BE185D", label: "Bharath Sambrani · Sambrani Powder · Sandal Dhoop · Pal Sambrani Cup",     pageNum: 1, pageTotal: 2 },
  { src: lt2,   brand: "Lotus Benzoin",      brandId: "lt",   accent: "#BE185D", label: "Manjal Cup · Thulsi Cup · Sandal Mini Cups · Dasangam Jar · Multicolor",   pageNum: 2, pageTotal: 2 },
  { src: vg1,   brand: "Vaigai Agarbathies", brandId: "vg",   accent: "#7C3AED", label: "Natural Sambrani Jar · Javadh · Red Rose · Mysore Sandal · Jasmine Malli", pageNum: 1, pageTotal: 2 },
  { src: vg2,   brand: "Vaigai Agarbathies", brandId: "vg",   accent: "#7C3AED", label: "Roll-On Perfumes — Sandalwood · Parijatha · Vetiver · Mystic Jasmine · Gulab", pageNum: 2, pageTotal: 2 },
  { src: kg,    brand: "King Perfumery",     brandId: "kg",   accent: "#D97706", label: "Export Quality Sprays — Aira Sandal · Vibuthi · Mogra · Temple Rose · Davanam", pageNum: 1, pageTotal: 1 },
];

const BRANDS = [
  { id: "ssp",  name: "S.S.P",             accent: "#DC2626" },
  { id: "dd",   name: "DevDarshan",         accent: "#0891B2" },
  { id: "neev", name: "Neev Intl.",         accent: "#DB2777" },
  { id: "hd",   name: "Hari Darshan",       accent: "#B45309" },
  { id: "lt",   name: "Lotus Benzoin",      accent: "#BE185D" },
  { id: "vg",   name: "Vaigai",             accent: "#7C3AED" },
  { id: "kg",   name: "King Perfumery",     accent: "#D97706" },
];

type AnimDir = "left" | "right" | null;

export function FlipCatalogue() {
  const [current, setCurrent] = useState(0);
  const [exitDir, setExitDir] = useState<AnimDir>(null);
  const [enterDir, setEnterDir] = useState<AnimDir>("left");
  const [sound, setSound] = useState(true);
  const [lightbox, setLightbox] = useState(false);
  const [autoPlaying, setAutoPlaying] = useState(true);
  const cardRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef(0);
  const touchStartY = useRef(0);
  const isAnimating = useRef(false);
  const autoTimer = useRef<ReturnType<typeof setTimeout>>();
  const interactionTimer = useRef<ReturnType<typeof setTimeout>>();

  // 3D tilt via DeviceOrientation (real mobile) or mouse (desktop)
  const applyTilt = useCallback((rx: number, ry: number) => {
    if (cardRef.current) {
      cardRef.current.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    }
  }, []);

  useEffect(() => {
    // Device orientation (real phone — gyro)
    const onOrientation = (e: DeviceOrientationEvent) => {
      if (!lightbox && !isAnimating.current) {
        const rx = Math.max(-10, Math.min(10, ((e.beta ?? 40) - 40) * -0.18));
        const ry = Math.max(-14, Math.min(14, (e.gamma ?? 0) * 0.28));
        applyTilt(rx, ry);
      }
    };
    window.addEventListener("deviceorientation", onOrientation, { passive: true });
    return () => window.removeEventListener("deviceorientation", onOrientation);
  }, [applyTilt, lightbox]);

  // Mouse tilt (desktop)
  const onMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (isAnimating.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const rx = ((e.clientY - cy) / rect.height) * -18;
    const ry = ((e.clientX - cx) / rect.width) * 22;
    applyTilt(rx, ry);
  }, [applyTilt]);

  const onMouseLeave = useCallback(() => {
    if (cardRef.current) {
      cardRef.current.style.transition = "transform 0.6s ease-out";
      applyTilt(0, 0);
      setTimeout(() => { if (cardRef.current) cardRef.current.style.transition = ""; }, 600);
    }
  }, [applyTilt]);

  // Navigate
  const navigate = useCallback((dir: "next" | "prev") => {
    if (isAnimating.current) return;
    if (dir === "next" && current >= PAGES.length - 1) return;
    if (dir === "prev" && current <= 0) return;

    isAnimating.current = true;
    const goingLeft = dir === "next";
    setExitDir(goingLeft ? "left" : "right");
    setEnterDir(goingLeft ? "right" : "left");
    if (sound) playFlip(goingLeft ? "left" : "right");
    haptic.flip();

    setTimeout(() => {
      setCurrent(c => dir === "next" ? c + 1 : c - 1);
      setExitDir(null);
      setTimeout(() => { isAnimating.current = false; }, 50);
    }, 380);
  }, [current, sound]);

  // Jump to brand
  const jumpToBrand = useCallback((brandId: string) => {
    const idx = PAGES.findIndex(p => p.brandId === brandId);
    if (idx < 0 || idx === current) return;
    haptic.tap();
    if (sound) playChime();
    isAnimating.current = true;
    const goingLeft = idx > current;
    setExitDir(goingLeft ? "left" : "right");
    setEnterDir(goingLeft ? "right" : "left");
    setTimeout(() => {
      setCurrent(idx);
      setExitDir(null);
      setTimeout(() => { isAnimating.current = false; }, 50);
    }, 380);
  }, [current, sound]);

  // Auto-play
  const resetAutoTimer = useCallback(() => {
    clearTimeout(autoTimer.current);
    clearTimeout(interactionTimer.current);
    setAutoPlaying(false);
    interactionTimer.current = setTimeout(() => setAutoPlaying(true), 6000);
  }, []);

  useEffect(() => {
    if (!autoPlaying || lightbox) { clearTimeout(autoTimer.current); return; }
    autoTimer.current = setTimeout(() => {
      if (current < PAGES.length - 1) navigate("next");
      else { setCurrent(0); setEnterDir("right"); }
    }, 4500);
    return () => clearTimeout(autoTimer.current);
  }, [autoPlaying, current, lightbox, navigate]);

  // Touch swipe
  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
    resetAutoTimer();
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 44) {
      dx < 0 ? navigate("next") : navigate("prev");
    }
  };

  const toggleSound = () => {
    haptic.tap();
    playTap();
    const next = !sound;
    setSound(next);
    setSoundsEnabled(next);
  };

  const page = PAGES[current];

  return (
    <section id="products" className="relative z-10 py-16 overflow-hidden">
      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[200] bg-black/95 flex items-center justify-center p-3"
          onClick={() => { haptic.tap(); setLightbox(false); }}
        >
          <img src={page.src} alt={page.label} className="max-h-[95vh] max-w-[95vw] object-contain rounded-lg shadow-2xl" />
          <button className="absolute top-4 right-4 text-white/60 hover:text-white text-3xl font-light">✕</button>
        </div>
      )}

      <div className="container px-4 md:px-6">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-sm font-bold tracking-[0.3em] text-secondary uppercase mb-3">Product Catalogue</h2>
          <h3 className="text-3xl md:text-4xl font-serif font-bold text-foreground">Browse Our Brands</h3>
          <p className="text-muted-foreground mt-2 text-sm">Tilt your phone · Swipe to flip · Tap to zoom</p>
        </div>

        {/* Brand tabs */}
        <div className="flex gap-2 overflow-x-auto pb-3 mb-8 -mx-4 px-4 md:mx-0 md:px-0 scrollbar-hide md:flex-wrap md:justify-center">
          {BRANDS.map(b => (
            <button
              key={b.id}
              onClick={() => { jumpToBrand(b.id); resetAutoTimer(); }}
              className="shrink-0 px-3 py-1.5 rounded-full text-xs font-bold tracking-wide border transition-all duration-200"
              style={page.brandId === b.id
                ? { backgroundColor: b.accent, borderColor: b.accent, color: "#fff" }
                : { backgroundColor: "transparent", borderColor: "#374151", color: "#9ca3af" }
              }
            >
              {b.name}
            </button>
          ))}
        </div>

        {/* 3D Card Stage */}
        <div
          className="relative mx-auto select-none px-4 sm:px-0"
          style={{ maxWidth: 420 }}
          onMouseMove={onMouseMove}
          onMouseLeave={onMouseLeave}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          {/* Glow */}
          <div
            className="absolute inset-0 rounded-2xl blur-3xl opacity-30 transition-colors duration-500 pointer-events-none"
            style={{ backgroundColor: page.accent, transform: "scale(0.9) translateY(10%)" }}
          />

          {/* Card wrapper — perspective applied here */}
          <div style={{ perspective: "900px" }}>
            <div
              ref={cardRef}
              key={`card-${current}`}
              className={`relative rounded-2xl overflow-hidden shadow-2xl cursor-zoom-in
                ${exitDir === "left"  ? "catalogue-exit-left"  : ""}
                ${exitDir === "right" ? "catalogue-exit-right" : ""}
                ${!exitDir ? (enterDir === "right" ? "catalogue-enter-right" : "catalogue-enter-left") : ""}
              `}
              style={{
                border: `2px solid ${page.accent}55`,
                boxShadow: `0 25px 60px rgba(0,0,0,0.5), 0 0 40px ${page.accent}22`,
                willChange: "transform",
              }}
              onClick={() => { if (!isAnimating.current) { haptic.tap(); playTap(); setLightbox(true); } }}
            >
              <img
                src={page.src}
                alt={`${page.brand} product catalogue page ${page.pageNum}`}
                className="w-full block"
                loading="lazy"
                draggable={false}
              />

              {/* Top brand badge */}
              <div className="absolute top-3 left-3 px-3 py-1 rounded-full text-white text-xs font-bold shadow-lg backdrop-blur-sm"
                   style={{ backgroundColor: page.accent + "dd" }}>
                {page.brand}
              </div>

              {/* Bottom glass bar */}
              <div className="absolute bottom-0 left-0 right-0 bg-black/50 backdrop-blur-sm px-4 py-3">
                <p className="text-white/90 text-xs leading-snug line-clamp-2">{page.label}</p>
              </div>

              {/* Shine overlay for 3D depth */}
              <div className="absolute inset-0 pointer-events-none"
                   style={{ background: "linear-gradient(135deg, rgba(255,255,255,0.08) 0%, transparent 50%, rgba(0,0,0,0.1) 100%)" }} />
            </div>
          </div>

          {/* Swipe hint arrows */}
          <button
            onClick={() => { navigate("prev"); resetAutoTimer(); }}
            disabled={current === 0}
            className="absolute left-0 top-1/2 -translate-y-1/2 translate-x-1 sm:-translate-x-3 w-10 h-10 rounded-full bg-black/60 border border-white/10 flex items-center justify-center text-white disabled:opacity-20 hover:bg-black/80 transition-all active:scale-90 backdrop-blur-sm"
            aria-label="Previous page"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => { navigate("next"); resetAutoTimer(); }}
            disabled={current === PAGES.length - 1}
            className="absolute right-0 top-1/2 -translate-y-1/2 -translate-x-1 sm:translate-x-3 w-10 h-10 rounded-full bg-black/60 border border-white/10 flex items-center justify-center text-white disabled:opacity-20 hover:bg-black/80 transition-all active:scale-90 backdrop-blur-sm"
            aria-label="Next page"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Controls row */}
        <div className="flex items-center justify-between mt-6 max-w-[420px] mx-auto">
          {/* Auto-play indicator */}
          <button
            onClick={() => { setAutoPlaying(a => !a); haptic.tap(); }}
            className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary-foreground transition-colors"
          >
            <RotateCcw className={`w-3.5 h-3.5 ${autoPlaying ? "text-secondary animate-spin" : ""}`}
              style={autoPlaying ? { animationDuration: "4s" } : {}} />
            <span>{autoPlaying ? "Auto" : "Manual"}</span>
          </button>

          {/* Page counter */}
          <span className="text-sm font-mono text-muted-foreground">
            {current + 1} <span className="text-border">/</span> {PAGES.length}
          </span>

          {/* Sound toggle */}
          <button onClick={toggleSound} aria-label="Toggle sound"
            className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary-foreground transition-colors">
            {sound ? <Volume2 className="w-3.5 h-3.5 text-secondary" /> : <VolumeX className="w-3.5 h-3.5" />}
            <span>{sound ? "Sound on" : "Muted"}</span>
          </button>
        </div>

        {/* Dot strip */}
        <div className="flex justify-center gap-1.5 mt-4">
          {PAGES.map((p, i) => (
            <button
              key={i}
              onClick={() => { if (i !== current) { const d = i > current ? "next" : "prev"; isAnimating.current = true; setExitDir(i > current ? "left" : "right"); setEnterDir(i > current ? "right" : "left"); if (sound) playFlip(); haptic.flip(); setTimeout(() => { setCurrent(i); setExitDir(null); setTimeout(() => { isAnimating.current = false; }, 50); }, 380); } resetAutoTimer(); }}
              className="rounded-full transition-all duration-300"
              style={{
                width: i === current ? 20 : 6,
                height: 6,
                backgroundColor: i === current ? p.accent : "#374151",
              }}
              aria-label={`Go to page ${i + 1}`}
            />
          ))}
        </div>

        {/* Page info */}
        <p className="text-center text-xs text-muted-foreground/60 mt-3">
          {page.brand} · Page {page.pageNum} of {page.pageTotal}
          <span className="mx-2">·</span>Tap card to zoom full screen
        </p>
      </div>
    </section>
  );
}
