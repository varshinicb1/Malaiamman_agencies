import { useEffect, useState } from "react";

export function ScrollEnquiryPrompt() {
  const [show, setShow]         = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (dismissed) return;
    let shown = false;
    const onScroll = () => {
      const scrolled = window.scrollY / (document.body.scrollHeight - window.innerHeight);
      if (scrolled > 0.45 && !shown) {
        shown = true;
        setShow(true);
        setTimeout(() => setShow(false), 8000);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [dismissed]);

  if (dismissed || !show) return null;

  return (
    <div
      className="fixed bottom-24 left-0 right-0 flex justify-center z-[125] px-4 pointer-events-none"
      style={{ animation: "slideUpFade 0.5s ease both" }}
    >
      <div className="pointer-events-auto bg-primary/95 backdrop-blur-sm text-primary-foreground rounded-2xl px-4 py-3 shadow-2xl shadow-primary/30 flex items-center gap-3 max-w-sm w-full">
        <div className="text-2xl">🌺</div>
        <div className="flex-1">
          <p className="text-xs font-bold leading-snug">Ready to stock premium pooja supplies?</p>
          <p className="text-[10px] opacity-80 mt-0.5">Get wholesale pricing within 24 hours.</p>
        </div>
        <div className="flex flex-col gap-1.5 shrink-0">
          <a
            href="#contact"
            onClick={() => setDismissed(true)}
            className="bg-white text-primary text-[10px] font-black px-3 py-1.5 rounded-xl hover:bg-white/90 transition-colors whitespace-nowrap"
          >
            Enquire Now
          </a>
          <button
            onClick={() => { setShow(false); setDismissed(true); }}
            className="text-[9px] opacity-60 hover:opacity-90 text-center"
          >
            Not now
          </button>
        </div>
      </div>
    </div>
  );
}
