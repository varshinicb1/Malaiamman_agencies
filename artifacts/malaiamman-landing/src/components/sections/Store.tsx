import { useState, useEffect } from "react";
import { ShoppingCart, Plus, Minus, X, Package, Loader2, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { playTap, playChime } from "@/lib/sounds";
import { haptic } from "@/lib/haptics";

const API = import.meta.env.BASE_URL?.replace(/\/$/, "") + "/api";

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  mrp?: number;
  category: string;
  unit: string;
  stockQty: number;
  imageUrl?: string;
  brand?: string;
  isActive: boolean;
  isFeatured: boolean;
}

interface CartItem {
  product: Product;
  qty: number;
}

const DEMO_PRODUCTS: Product[] = [
  { id: 1, name: "SSP Javvadhu Perfume",     description: "Premium traditional javvadhu paste, 50g pack",          price: 120,  mrp: 150, category: "Perfumes",   unit: "pack",  stockQty: 50, brand: "SSP",          isActive: true, isFeatured: true  },
  { id: 2, name: "DevDarshan Sambrani Cups", description: "Pure benzoin cup dhoop — 12 cups per box",               price: 80,   mrp: 100, category: "Dhoop",      unit: "box",   stockQty: 80, brand: "DevDarshan",   isActive: true, isFeatured: true  },
  { id: 3, name: "Hari Darshan Chandan",     description: "Genuine sandalwood paste, 25g",                          price: 95,   mrp: 120, category: "Chandan",    unit: "pack",  stockQty: 60, brand: "Hari Darshan", isActive: true, isFeatured: true  },
  { id: 4, name: "Vaigai Agarbathi Box",     description: "Classic floral agarbathi, 100 sticks",                   price: 45,   mrp: 60,  category: "Agarbathi",  unit: "box",   stockQty: 120, brand: "Vaigai",      isActive: true, isFeatured: false },
  { id: 5, name: "Camphor Tablets (500g)",   description: "Pure camphor tablets for havan & pooja",                 price: 180,  mrp: 220, category: "Camphor",    unit: "pack",  stockQty: 40, brand: "SSP",          isActive: true, isFeatured: true  },
  { id: 6, name: "Lotus Benzoin Sambrani",   description: "Lotus cup sambrani dhoop — premium quality",             price: 70,   mrp: 90,  category: "Dhoop",      unit: "box",   stockQty: 90, brand: "Lotus",        isActive: true, isFeatured: false },
  { id: 7, name: "King Attar Rose",          description: "Pure rose attar, 3ml roll-on bottle",                    price: 60,   mrp: 80,  category: "Perfumes",   unit: "bottle",stockQty: 75, brand: "King",         isActive: true, isFeatured: false },
  { id: 8, name: "Havan Samagiri 250g",      description: "Traditional havan mix with 16 herbs",                    price: 110,  mrp: 140, category: "Havan",      unit: "pack",  stockQty: 55, brand: "Hari Darshan", isActive: true, isFeatured: false },
];

const CATEGORIES = ["All", ...Array.from(new Set(DEMO_PRODUCTS.map(p => p.category)))];

const UPI_ID = "malaiammanagencies@upi";
const MERCHANT = "Malaiamman Agencies";

export function Store() {
  const [products, setProducts]     = useState<Product[]>(DEMO_PRODUCTS);
  const [category, setCategory]     = useState("All");
  const [cart, setCart]             = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen]     = useState(false);
  const [checkout, setCheckout]     = useState(false);
  const [form, setForm]             = useState({ name: "", phone: "", address: "", city: "" });
  const [orderPlaced, setOrderPlaced] = useState<string | null>(null);
  const [placing, setPlacing]       = useState(false);
  const [upiLink, setUpiLink]       = useState("");

  useEffect(() => {
    fetch(`${API}/products`).then(r => r.json()).then(d => {
      if (d.success && d.data?.length) setProducts(d.data);
    }).catch(() => {});
  }, []);

  const filtered = category === "All" ? products : products.filter(p => p.category === category);
  const cartTotal = cart.reduce((s, i) => s + i.product.price * i.qty, 0);
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  const addToCart = (p: Product) => {
    playTap(); haptic.tap();
    setCart(prev => {
      const ex = prev.find(i => i.product.id === p.id);
      if (ex) return prev.map(i => i.product.id === p.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { product: p, qty: 1 }];
    });
  };
  const decCart = (id: number) => {
    playTap();
    setCart(prev => prev.map(i => i.product.id === id ? { ...i, qty: i.qty - 1 } : i).filter(i => i.qty > 0));
  };
  const removeFromCart = (id: number) => {
    playTap();
    setCart(prev => prev.filter(i => i.product.id !== id));
  };
  const getQty = (id: number) => cart.find(i => i.product.id === id)?.qty ?? 0;

  const placeOrder = async () => {
    if (!form.name || !form.phone || !form.address) return;
    setPlacing(true);
    const ref = "MA" + Date.now().toString(36).toUpperCase().slice(-6);
    const items = cart.map(i => ({ productId: i.product.id, productName: i.product.name, qty: i.qty, price: i.product.price, unit: i.product.unit }));
    const link = `upi://pay?pa=${UPI_ID}&pn=${encodeURIComponent(MERCHANT)}&am=${cartTotal.toFixed(2)}&cu=INR&tn=${encodeURIComponent("Order " + ref)}`;
    setUpiLink(link);
    try {
      await fetch(`${API}/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, orderRef: ref, items, totalAmount: cartTotal }),
      });
    } catch {}
    setPlacing(false);
    setOrderPlaced(ref);
    playChime(); haptic.success();
  };

  return (
    <section id="store" className="py-20 relative z-10">
      {/* Cart button */}
      {cartCount > 0 && (
        <button
          onClick={() => { setCartOpen(true); playTap(); }}
          className="fixed bottom-6 right-4 z-[135] w-14 h-14 rounded-full bg-primary shadow-2xl shadow-primary/40 flex items-center justify-center active:scale-90 transition-all"
        >
          <ShoppingCart className="w-6 h-6 text-primary-foreground" />
          <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-secondary text-[10px] font-black text-primary flex items-center justify-center">
            {cartCount}
          </span>
        </button>
      )}

      {/* Cart drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-[200] flex">
          <div className="flex-1 bg-black/60 backdrop-blur-sm" onClick={() => setCartOpen(false)} />
          <div className="w-full max-w-sm bg-background border-l border-border flex flex-col h-full shadow-2xl">
            <div className="flex items-center justify-between p-4 border-b border-border">
              <h3 className="font-serif font-bold text-lg">Your Cart</h3>
              <button onClick={() => setCartOpen(false)}><X className="w-5 h-5" /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {cart.length === 0 && <p className="text-muted-foreground text-sm text-center mt-8">Cart is empty</p>}
              {cart.map(item => (
                <div key={item.product.id} className="flex items-center gap-3 bg-card/50 rounded-xl p-3">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold leading-snug truncate">{item.product.name}</p>
                    <p className="text-xs text-muted-foreground">₹{item.product.price} / {item.product.unit}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => decCart(item.product.id)} className="w-7 h-7 rounded-full border border-border flex items-center justify-center hover:bg-card active:scale-90 transition-all">
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="text-sm font-bold w-5 text-center">{item.qty}</span>
                    <button onClick={() => addToCart(item.product)} className="w-7 h-7 rounded-full border border-border flex items-center justify-center hover:bg-card active:scale-90 transition-all">
                      <Plus className="w-3 h-3" />
                    </button>
                    <button onClick={() => removeFromCart(item.product.id)} className="ml-1 text-muted-foreground/50 hover:text-destructive transition-colors">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            {cart.length > 0 && (
              <div className="p-4 border-t border-border space-y-3">
                <div className="flex justify-between font-bold">
                  <span>Total</span>
                  <span className="text-primary">₹{cartTotal.toFixed(0)}</span>
                </div>
                <Button className="w-full bg-primary text-primary-foreground font-bold h-12" onClick={() => { setCartOpen(false); setCheckout(true); playTap(); }}>
                  Proceed to Checkout
                </Button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Checkout modal */}
      {checkout && !orderPlaced && (
        <div className="fixed inset-0 z-[210] bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-4">
          <div className="bg-background rounded-2xl w-full max-w-md shadow-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-serif font-bold text-xl">Checkout</h3>
              <button onClick={() => setCheckout(false)}><X className="w-5 h-5 text-muted-foreground" /></button>
            </div>
            <div className="space-y-3">
              {[
                { key: "name", label: "Your Name", placeholder: "Full name", type: "text" },
                { key: "phone", label: "WhatsApp / Phone", placeholder: "+91 98765 43210", type: "tel" },
                { key: "address", label: "Delivery Address", placeholder: "Shop / building address", type: "text" },
                { key: "city", label: "City", placeholder: "Bangalore", type: "text" },
              ].map(f => (
                <div key={f.key}>
                  <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1 block">{f.label}</label>
                  <input
                    type={f.type}
                    placeholder={f.placeholder}
                    value={form[f.key as keyof typeof form]}
                    onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                    className="w-full bg-card border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-primary text-foreground placeholder:text-muted-foreground/50"
                  />
                </div>
              ))}
            </div>
            <div className="bg-card/50 rounded-xl p-3 space-y-1">
              {cart.map(i => (
                <div key={i.product.id} className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{i.product.name} × {i.qty}</span>
                  <span className="font-semibold">₹{(i.product.price * i.qty).toFixed(0)}</span>
                </div>
              ))}
              <div className="flex justify-between font-bold text-base pt-2 border-t border-border/50 mt-2">
                <span>Total</span>
                <span className="text-primary">₹{cartTotal.toFixed(0)}</span>
              </div>
            </div>
            <Button
              className="w-full bg-primary h-12 font-bold text-primary-foreground"
              onClick={placeOrder}
              disabled={placing || !form.name || !form.phone || !form.address}
            >
              {placing ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
              Place Order & Pay via UPI
            </Button>
          </div>
        </div>
      )}

      {/* Order success / UPI payment */}
      {orderPlaced && (
        <div className="fixed inset-0 z-[210] bg-black/90 flex items-center justify-center p-4">
          <div className="bg-background rounded-2xl w-full max-w-sm shadow-2xl p-6 text-center space-y-4">
            <div className="text-5xl mb-2">🎉</div>
            <h3 className="font-serif font-bold text-2xl text-primary">Order Placed!</h3>
            <p className="text-muted-foreground text-sm">Order Ref: <span className="font-mono font-bold text-foreground">{orderPlaced}</span></p>
            <p className="text-sm text-muted-foreground">Pay ₹{cartTotal.toFixed(0)} via UPI to complete your order.</p>
            <a
              href={upiLink}
              className="flex items-center justify-center gap-2 w-full bg-[#4CAF50] hover:bg-[#43A047] text-white font-bold py-3 rounded-xl transition-all active:scale-95"
            >
              <ExternalLink className="w-4 h-4" />
              Pay ₹{cartTotal.toFixed(0)} via UPI Now
            </a>
            <a
              href={`https://wa.me/919535179856?text=Hi! I placed order ${orderPlaced} for ₹${cartTotal.toFixed(0)}. Please confirm.`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold py-3 rounded-xl transition-all active:scale-95"
            >
              Confirm on WhatsApp
            </a>
            <button
              className="text-sm text-muted-foreground underline"
              onClick={() => { setOrderPlaced(null); setCheckout(false); setCart([]); }}
            >
              Done
            </button>
          </div>
        </div>
      )}

      <div className="container px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h2 className="text-sm font-bold tracking-[0.3em] text-secondary uppercase mb-3 flex items-center justify-center gap-2">
            <Package className="w-4 h-4" />
            Direct Order Store
          </h2>
          <h3 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Order Products Online
          </h3>
          <p className="text-muted-foreground">
            Wholesale & retail orders — pay securely via UPI. Delivery across India.
          </p>
        </div>

        {/* Category filter */}
        <div className="flex gap-2 flex-wrap justify-center mb-8">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => { setCategory(cat); playTap(); }}
              className="px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide border transition-all"
              style={category === cat
                ? { backgroundColor: "#FF6B00", borderColor: "#FF6B00", color: "#fff" }
                : { backgroundColor: "transparent", borderColor: "#374151", color: "#9ca3af" }
              }
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
          {filtered.map(product => {
            const qty = getQty(product.id);
            const discount = product.mrp ? Math.round((1 - product.price / product.mrp) * 100) : 0;
            return (
              <div key={product.id} className="bg-card/60 border border-border/50 rounded-2xl overflow-hidden flex flex-col hover:border-primary/40 transition-all">
                <div className="aspect-square bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center relative">
                  {product.imageUrl ? (
                    <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-5xl">🪔</span>
                  )}
                  {discount > 0 && (
                    <span className="absolute top-2 left-2 bg-primary text-primary-foreground text-[10px] font-black px-2 py-0.5 rounded-full">
                      -{discount}%
                    </span>
                  )}
                  {product.isFeatured && (
                    <span className="absolute top-2 right-2 bg-secondary/90 text-primary-foreground text-[9px] font-black px-1.5 py-0.5 rounded-full">
                      HOT
                    </span>
                  )}
                </div>
                <div className="p-3 flex flex-col flex-1">
                  <p className="text-[10px] text-muted-foreground/60 font-semibold uppercase tracking-wide">{product.brand}</p>
                  <p className="text-sm font-bold leading-snug mt-0.5 mb-1 line-clamp-2">{product.name}</p>
                  <p className="text-[10px] text-muted-foreground line-clamp-2 mb-2">{product.description}</p>
                  <div className="flex items-baseline gap-1 mb-3 mt-auto">
                    <span className="text-base font-black text-primary">₹{product.price}</span>
                    {product.mrp && <span className="text-xs text-muted-foreground line-through">₹{product.mrp}</span>}
                    <span className="text-[10px] text-muted-foreground ml-auto">/ {product.unit}</span>
                  </div>
                  {qty === 0 ? (
                    <button
                      onClick={() => addToCart(product)}
                      className="w-full bg-primary/10 hover:bg-primary/20 border border-primary/30 text-primary text-xs font-bold py-2 rounded-xl transition-all active:scale-95"
                    >
                      Add to Cart
                    </button>
                  ) : (
                    <div className="flex items-center gap-2">
                      <button onClick={() => decCart(product.id)} className="w-8 h-8 rounded-full border border-border flex items-center justify-center hover:bg-card active:scale-90 transition-all">
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="flex-1 text-center font-bold text-sm">{qty}</span>
                      <button onClick={() => addToCart(product)} className="w-8 h-8 rounded-full bg-primary flex items-center justify-center active:scale-90 transition-all">
                        <Plus className="w-3 h-3 text-primary-foreground" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
