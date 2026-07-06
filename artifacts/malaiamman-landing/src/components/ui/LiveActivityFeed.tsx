import { useEffect, useState, useRef } from "react";

interface Activity {
  id: number;
  icon: string;
  text: string;
  location: string;
  time: string;
}

const ACTIVITY_POOL: Omit<Activity, "id" | "time">[] = [
  { icon: "📦", text: "New wholesale order placed",          location: "Mangalore, KA"  },
  { icon: "🤝", text: "Partnership enquiry submitted",       location: "Chennai, TN"    },
  { icon: "📲", text: "Catalogue requested via WhatsApp",    location: "Hyderabad, TS"  },
  { icon: "🏪", text: "Supermarket onboarded as partner",    location: "Mysuru, KA"     },
  { icon: "📦", text: "Bulk Javvadhu order confirmed",       location: "Kochi, KL"      },
  { icon: "🤝", text: "Distributor enquiry received",        location: "Coimbatore, TN" },
  { icon: "📲", text: "Price list requested",                location: "Hubli, KA"      },
  { icon: "🏪", text: "New retail store signed up",          location: "Pune, MH"       },
  { icon: "📦", text: "Camphor range re-order placed",       location: "Bengaluru, KA"  },
  { icon: "🤝", text: "Franchise enquiry sent",              location: "Tirupati, AP"   },
  { icon: "📦", text: "SSP Agarbathi restocked",             location: "Vijayawada, AP" },
  { icon: "📲", text: "Product samples requested",           location: "Mumbai, MH"     },
  { icon: "🏪", text: "Pooja store registered as partner",   location: "Udupi, KA"      },
  { icon: "📦", text: "DevDarshan range bulk order",         location: "Salem, TN"      },
  { icon: "🤝", text: "Trade pricing inquiry received",      location: "Thrissur, KL"   },
];

function formatTime(secsAgo: number): string {
  if (secsAgo < 60)  return `${secsAgo}s ago`;
  if (secsAgo < 3600) return `${Math.floor(secsAgo / 60)}m ago`;
  return `${Math.floor(secsAgo / 3600)}h ago`;
}

let globalId = 0;

export function LiveActivityFeed() {
  const [toast, setToast] = useState<Activity | null>(null);
  const [visible, setVisible]   = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const idxRef     = useRef(Math.floor(Math.random() * ACTIVITY_POOL.length));

  const showNext = () => {
    const item  = ACTIVITY_POOL[idxRef.current % ACTIVITY_POOL.length];
    idxRef.current++;

    const secsAgo = Math.floor(Math.random() * 55) + 2;
    setToast({ ...item, id: globalId++, time: formatTime(secsAgo) });
    setVisible(true);

    timeoutRef.current = setTimeout(() => {
      setVisible(false);
    }, 5500);
  };

  useEffect(() => {
    const initial = setTimeout(showNext, 5000);
    const interval = setInterval(showNext, 22000);
    return () => {
      clearTimeout(initial);
      clearInterval(interval);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  if (!toast) return null;

  return (
    <div
      className="fixed bottom-6 left-4 z-[130] max-w-[260px] transition-all duration-500"
      style={{
        opacity:    visible ? 1 : 0,
        transform:  visible ? "translateY(0)" : "translateY(16px)",
        pointerEvents: visible ? "auto" : "none",
      }}
    >
      <div className="bg-background/95 backdrop-blur-xl border border-border/60 rounded-2xl p-3 shadow-2xl shadow-black/40 flex items-start gap-3">
        <div className="w-9 h-9 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-lg shrink-0 mt-0.5">
          {toast.icon}
        </div>
        <div className="min-w-0">
          <p className="text-xs font-semibold text-foreground leading-snug">{toast.text}</p>
          <p className="text-[10px] text-muted-foreground/70 mt-0.5 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block" />
            {toast.location} · {toast.time}
          </p>
        </div>
      </div>
    </div>
  );
}
