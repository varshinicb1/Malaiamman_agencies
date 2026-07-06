import { useProgress } from "@react-three/drei";
import logoPath from "@/assets/logo.png";
import { useEffect, useState } from "react";
import { isWebGLAvailable } from "@/lib/webgl";

function WebGLLoader() {
  const { progress, active } = useProgress();
  const [show, setShow] = useState(true);

  useEffect(() => {
    if (!active && progress === 100) {
      const timer = setTimeout(() => setShow(false), 800);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [active, progress]);

  if (!show) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background transition-opacity duration-1000 ${
        active || progress < 100 ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    >
      <div className="relative flex flex-col items-center">
        <div className="relative w-32 h-32 flex items-center justify-center mb-8">
          <div className="absolute inset-0 rounded-full border-t-2 border-primary animate-spin" style={{ animationDuration: "3s" }} />
          <div className="absolute inset-2 rounded-full border-r-2 border-secondary animate-spin" style={{ animationDuration: "2s", animationDirection: "reverse" }} />
          <div className="absolute inset-4 rounded-full border-b-2 border-destructive/50 animate-spin" style={{ animationDuration: "4s" }} />
          <img src={logoPath} alt="Loading..." className="w-16 h-16 object-contain drop-shadow-[0_0_15px_rgba(255,184,0,0.8)] animate-pulse" />
        </div>
        <h2 className="font-serif text-2xl text-primary-foreground mb-2 tracking-widest text-glow">MALAIAMMAN</h2>
        <p className="text-secondary text-sm font-semibold tracking-[0.3em] uppercase mb-8">Since 1930</p>
        <div className="w-64 h-1 bg-muted rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-300 ease-out" style={{ width: `${progress}%` }} />
        </div>
        <p className="mt-4 text-xs font-mono text-muted-foreground">{progress.toFixed(0)}% Initialized</p>
      </div>
    </div>
  );
}

/** Shows a branded loading screen for WebGL assets; skips entirely if WebGL is unavailable */
export function GlobalLoader() {
  // If WebGL is not available, there's nothing async to wait for — skip the loader entirely
  if (!isWebGLAvailable()) return null;
  return <WebGLLoader />;
}
