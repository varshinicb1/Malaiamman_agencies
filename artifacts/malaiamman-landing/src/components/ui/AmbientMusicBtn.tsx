import { useState, useEffect } from "react";
import { Music, VolumeX } from "lucide-react";
import { startAmbient, stopAmbient, isAmbientPlaying, getSoundsEnabled } from "@/lib/sounds";
import { haptic } from "@/lib/haptics";

export function AmbientMusicBtn() {
  const [playing, setPlaying] = useState(false);
  const [shown,   setShown]   = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShown(true), 2500);
    return () => clearTimeout(t);
  }, []);

  const toggle = () => {
    haptic.tap();
    if (isAmbientPlaying()) {
      stopAmbient();
      setPlaying(false);
    } else {
      startAmbient();
      setPlaying(true);
    }
  };

  if (!shown) return null;

  return (
    <div className="fixed bottom-24 right-4 z-[140] flex flex-col items-end gap-1.5 animate-in slide-in-from-bottom-4 fade-in duration-500">
      {!playing && (
        <div className="bg-background/90 backdrop-blur-sm border border-border/60 rounded-2xl rounded-br-none px-3 py-2 max-w-[180px] shadow-lg">
          <p className="text-xs text-muted-foreground leading-snug">
            🎵 Play Indian classical ambient
          </p>
        </div>
      )}
      <button
        onClick={toggle}
        aria-label={playing ? "Pause ambient music" : "Play ambient music"}
        className={`relative w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-all active:scale-90 hover:scale-110 border ${
          playing
            ? "bg-secondary/20 border-secondary/60 text-secondary"
            : "bg-card/80 border-border/60 text-muted-foreground hover:text-secondary hover:border-secondary/50"
        }`}
      >
        {playing && (
          <span className="absolute inset-0 rounded-full border-2 border-secondary/40 animate-ping" />
        )}
        {playing ? <Music className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
      </button>
    </div>
  );
}
