import { useState } from "react";
import { Search, Package, Clock, CheckCircle2, Truck, Star, MessageCircle, Loader2 } from "lucide-react";
import { playTap, playChime } from "@/lib/sounds";
import { haptic } from "@/lib/haptics";

const API = import.meta.env.BASE_URL?.replace(/\/$/, "") + "/api";

const STATUS_STEPS = [
  { key: "pending",    label: "Order Received",  icon: Clock,         color: "#FFB800" },
  { key: "confirmed",  label: "Confirmed",        icon: CheckCircle2,  color: "#4CAF50" },
  { key: "dispatched", label: "Dispatched",       icon: Truck,         color: "#2196F3" },
  { key: "delivered",  label: "Delivered",        icon: Star,          color: "#FF6B00" },
];

interface OrderResult {
  id: number;
  orderRef: string;
  customerName: string;
  phone: string;
  totalAmount: number;
  status: string;
  items: { productName: string; qty: number; unit: string }[];
  adminNote?: string;
  createdAt: string;
}
interface EnquiryResult {
  id: number;
  name: string;
  phone: string;
  businessName?: string;
  message: string;
  status: string;
  adminNote?: string;
  createdAt: string;
}

const STATUS_LABEL: Record<string, string> = {
  new:       "Received",
  contacted: "We'll call you soon",
  converted: "Partner Onboarded",
  pending:   "Order Received",
  confirmed: "Confirmed & Being Packed",
  dispatched:"Dispatched",
  delivered: "Delivered",
};

export function OrderTracking() {
  const [phone, setPhone]       = useState("");
  const [orders, setOrders]     = useState<OrderResult[]>([]);
  const [enquiries, setEnquiries] = useState<EnquiryResult[]>([]);
  const [loading, setLoading]   = useState(false);
  const [searched, setSearched] = useState(false);

  const track = async () => {
    const clean = phone.replace(/\D/g, "");
    if (clean.length < 10) return;
    setLoading(true); playTap(); haptic.tap();
    try {
      const [oRes, eRes] = await Promise.all([
        fetch(`${API}/orders/track/${clean}`).then(r => r.json()),
        fetch(`${API}/enquiries/track/${clean}`).then(r => r.json()),
      ]);
      setOrders(oRes.success  ? oRes.data  : []);
      setEnquiries(eRes.success ? eRes.data : []);
      setSearched(true);
      if (oRes.data?.length || eRes.data?.length) { playChime(); haptic.success(); }
    } catch {
      setOrders([]); setEnquiries([]); setSearched(true);
    }
    setLoading(false);
  };

  const stepIndex = (status: string) => STATUS_STEPS.findIndex(s => s.key === status);

  return (
    <section id="track" className="py-20 relative z-10 bg-card/20">
      <div className="container px-4 md:px-6 max-w-2xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-sm font-bold tracking-[0.3em] text-secondary uppercase mb-3 flex items-center justify-center gap-2">
            <Package className="w-4 h-4" />
            Order Tracking
          </h2>
          <h3 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-3">
            Track Your Enquiry or Order
          </h3>
          <p className="text-muted-foreground text-sm">
            Enter the phone number you used when placing your order or submitting an enquiry.
          </p>
        </div>

        {/* Search bar */}
        <div className="flex gap-2 mb-8">
          <input
            type="tel"
            value={phone}
            onChange={e => setPhone(e.target.value)}
            onKeyDown={e => e.key === "Enter" && track()}
            placeholder="Enter your phone number"
            className="flex-1 bg-card border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary text-foreground placeholder:text-muted-foreground/50"
          />
          <button
            onClick={track}
            disabled={loading}
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-5 py-3 rounded-xl font-bold text-sm flex items-center gap-2 disabled:opacity-60 active:scale-95 transition-all"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
            Track
          </button>
        </div>

        {/* Results */}
        {searched && orders.length === 0 && enquiries.length === 0 && (
          <div className="text-center py-12 space-y-4">
            <p className="text-5xl">🔍</p>
            <p className="font-serif font-bold text-xl">No records found</p>
            <p className="text-muted-foreground text-sm max-w-xs mx-auto">
              No orders or enquiries found for this number. Try a different number or contact us on WhatsApp.
            </p>
            <a
              href="https://wa.me/919535179856?text=Hi! I want to track my order/enquiry."
              target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] text-white font-bold px-5 py-2.5 rounded-xl text-sm mt-2 active:scale-95 transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              Ask on WhatsApp
            </a>
          </div>
        )}

        {/* Orders */}
        {orders.map(order => (
          <div key={order.id} className="bg-card border border-border/60 rounded-2xl p-5 mb-4">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-xs text-muted-foreground font-mono">Order #{order.orderRef}</p>
                <p className="font-serif font-bold text-lg">{order.customerName}</p>
              </div>
              <span className="text-lg font-black text-primary">₹{order.totalAmount.toFixed(0)}</span>
            </div>
            {/* Progress bar */}
            <div className="flex items-center gap-0 mb-4">
              {STATUS_STEPS.map((step, i) => {
                const active  = i <= stepIndex(order.status);
                const current = i === stepIndex(order.status);
                const Icon    = step.icon;
                return (
                  <div key={step.key} className="flex items-center flex-1">
                    <div className={`flex flex-col items-center gap-1 ${i < STATUS_STEPS.length - 1 ? "flex-1" : ""}`}>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all ${active ? "border-transparent" : "border-border bg-card"}`}
                           style={active ? { backgroundColor: step.color } : {}}>
                        <Icon className="w-4 h-4" style={{ color: active ? "#fff" : "#6b7280" }} />
                        {current && <span className="absolute w-8 h-8 rounded-full animate-ping" style={{ backgroundColor: step.color + "40" }} />}
                      </div>
                      <p className="text-[9px] font-semibold text-center leading-tight max-w-[60px]"
                         style={{ color: active ? step.color : "#6b7280" }}>
                        {step.label}
                      </p>
                    </div>
                    {i < STATUS_STEPS.length - 1 && (
                      <div className="flex-1 h-0.5 mx-1 mb-4 rounded-full" style={{ backgroundColor: i < stepIndex(order.status) ? STATUS_STEPS[i].color : "#374151" }} />
                    )}
                  </div>
                );
              })}
            </div>
            {order.adminNote && (
              <div className="bg-secondary/10 border border-secondary/20 rounded-xl p-3 mb-3">
                <p className="text-xs text-secondary font-semibold">Message from us:</p>
                <p className="text-sm mt-0.5">{order.adminNote}</p>
              </div>
            )}
            <div className="space-y-1">
              {order.items.map((item, i) => (
                <div key={i} className="flex justify-between text-xs text-muted-foreground">
                  <span>{item.productName}</span>
                  <span>{item.qty} {item.unit}</span>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Enquiries */}
        {enquiries.map(enq => (
          <div key={enq.id} className="bg-card border border-border/60 rounded-2xl p-5 mb-4">
            <div className="flex items-start justify-between mb-2">
              <div>
                <p className="text-xs text-muted-foreground">Partnership Enquiry</p>
                <p className="font-serif font-bold text-lg">{enq.name}</p>
                {enq.businessName && <p className="text-sm text-muted-foreground">{enq.businessName}</p>}
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-bold"
                    style={{ backgroundColor: enq.status === "converted" ? "#4CAF5020" : "#FFB80020",
                             color: enq.status === "converted" ? "#4CAF50" : "#FFB800" }}>
                {STATUS_LABEL[enq.status] || enq.status}
              </span>
            </div>
            <p className="text-sm text-muted-foreground">{enq.message}</p>
            {enq.adminNote && (
              <div className="bg-secondary/10 border border-secondary/20 rounded-xl p-3 mt-3">
                <p className="text-xs text-secondary font-semibold">Note from our team:</p>
                <p className="text-sm mt-0.5">{enq.adminNote}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
