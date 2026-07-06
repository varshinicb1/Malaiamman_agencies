import { MessageCircle, X } from "lucide-react";
import { useState, useEffect } from "react";
import { haptic } from "@/lib/haptics";
import { playChime } from "@/lib/sounds";

const WA_NUMBER = "919535179856";
const WA_URL = `https://wa.me/${WA_NUMBER}?text=Hello%20Malaiamman%20Agencies%2C%20I%20would%20like%20to%20enquire%20about%20wholesale%20partnership.`;

const MESSAGES = [
  "👋 Chat with us on WhatsApp",
  "📦 Enquire about wholesale prices",
  "🤝 Become a partner today",
  "🛒 New stock available — ask now!",
];

export function FloatingWhatsApp() {
  const [showBubble, setShowBubble] = useState(false);
  const [msgIdx, setMsgIdx] = useState(0);
  const [dismissed, setDismissed] = useState(false);

  // Show bubble after 4 seconds
  useEffect(() => {
    const t = setTimeout(() => setShowBubble(true), 4000);
    return () => clearTimeout(t);
  }, []);

  // Rotate messages every 5s when bubble is visible
  useEffect(() => {
    if (!showBubble) return;
    const t = setInterval(() => {
      setMsgIdx(i => (i + 1) % MESSAGES.length);
    }, 5000);
    return () => clearInterval(t);
  }, [showBubble]);

  const handleClick = () => {
    haptic.success();
    playChime();
  };

  return (
    <div className="fixed bottom-6 right-4 z-[150] flex flex-col items-end gap-2">
      {/* Message bubble */}
      {showBubble && !dismissed && (
        <div className="relative bg-white rounded-2xl rounded-br-none shadow-xl px-4 py-2.5 max-w-[220px] animate-in slide-in-from-bottom-4 fade-in duration-300">
          <button
            onClick={() => { haptic.tap(); setDismissed(true); }}
            className="absolute -top-2 -right-2 w-5 h-5 bg-gray-400 text-white rounded-full flex items-center justify-center"
          >
            <X className="w-3 h-3" />
          </button>
          <p className="text-gray-800 text-sm font-medium leading-tight">
            {MESSAGES[msgIdx]}
          </p>
          {/* Triangle pointer */}
          <div className="absolute -bottom-2 right-3 w-0 h-0 border-l-[8px] border-l-transparent border-r-[0px] border-t-[8px] border-t-white" />
        </div>
      )}

      {/* Main button */}
      <a
        href={WA_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        aria-label="Chat on WhatsApp"
        className="relative w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-transform active:scale-90 hover:scale-110"
        style={{ backgroundColor: "#25D366" }}
      >
        {/* Pulse ring */}
        <span className="absolute inset-0 rounded-full animate-ping opacity-40" style={{ backgroundColor: "#25D366" }} />
        <MessageCircle className="w-7 h-7 text-white" fill="white" />
      </a>
    </div>
  );
}
