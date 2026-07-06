import { useEffect, useState } from "react";

const MESSAGES = [
  "🔥 Trusted by 1,000+ wholesale stores across India",
  "📦 New batch of Vaigai Agarbathi now in stock — WhatsApp to order",
  "🏆 96 years of unbroken supply excellence — Avenue Road, Bangalore",
  "⚡ Same-day dispatch for Bangalore orders",
  "🌺 SSP Javvadhu & Chandan — now available in bulk",
  "🤝 Supermarkets & distributors: get exclusive trade pricing",
];

export function LiveBanner() {
  const [idx, setIdx] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIdx(i => (i + 1) % MESSAGES.length);
        setVisible(true);
      }, 300);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="w-full py-2 px-4 text-center text-xs sm:text-sm font-semibold tracking-wide z-[90] relative overflow-hidden"
      style={{ background: "linear-gradient(90deg, #FF6B00, #FFB800, #FF6B00)", backgroundSize: "200% 100%", animation: "shimmer 3s linear infinite" }}
    >
      <span
        className="text-white drop-shadow-sm transition-opacity duration-300"
        style={{ opacity: visible ? 1 : 0 }}
      >
        {MESSAGES[idx]}
      </span>
    </div>
  );
}
