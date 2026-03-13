"use client";

import { useMemo, useState } from "react";
import Footer from "../../components/Footer";
import SiteHeader from "../../components/SiteHeader";
import { NAV_LINKS } from "../../components/navLinks";

const storeProducts = [
  {
    id: "retatrutide-20",
    name: "Retatrutide 20mg (R&D Only)",
    price: 125,
    image: "/products/retatrutide-20.svg",
  },
  {
    id: "retatrutide-40",
    name: "Retatrutide 40mg (R&D Only)",
    price: 195,
    image: "/products/retatrutide-40.svg",
  },
  {
    id: "glow-70",
    name: "Glow 70mg (R&D Only)",
    price: 75,
    image: "/products/glow-70.svg",
  },
  {
    id: "tirzepatide-40",
    name: "Tirzepatide 40mg (R&D Only)",
    price: 115,
    image: "/products/tirzepatide-40.svg",
  },
];

export default function ShopPage() {
  const [cart, setCart] = useState([]);
  const cartTotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  return (
    <main className="bg-grid min-h-screen overflow-hidden">
      <SiteHeader activePath="/shop" />

      <section className="px-4 pt-32 pb-14 sm:px-6 md:px-12 md:pt-36 lg:px-20">
        <div className="mx-auto max-w-6xl">
          <p className="mb-3 text-xs tracking-[0.4em] text-emerald-300 uppercase">Store</p>
          <h1 className="max-w-4xl text-4xl font-semibold text-white sm:text-6xl">Research Product Catalog</h1>
          <p className="mt-5 max-w-3xl text-base text-slate-300 md:text-lg">
            Review our highlighted R&D products and build your order cart directly from this page.
          </p>
        </div>
      </section>

      <section className="px-4 pb-16 sm:px-6 md:px-12 md:pb-24 lg:px-20">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="grid gap-6 sm:grid-cols-2">
            {storeProducts.map((item) => (
              <article key={item.id} className="glass-card overflow-hidden rounded-3xl">
                <div className="relative h-52 overflow-hidden bg-slate-900">
                  <img src={item.image} alt={item.name} className="h-full w-full object-cover" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07101f]/70 via-transparent to-transparent" />
                  <span className="absolute bottom-4 left-4 rounded-full border border-white/25 bg-black/35 px-3 py-1 text-[11px] tracking-[0.2em] text-emerald-200 uppercase">
                    R&D
                  </span>
                </div>
                <div className="p-5">
                  <h2 className="mb-2 text-xl text-white sm:text-2xl">{item.name}</h2>
                  <p className="mb-4 text-xl font-medium text-emerald-200">£{item.price.toFixed(2)}</p>
                  <button
                    type="button"
                    onClick={() => addToCart(item)}
                    className="w-full rounded-xl bg-gradient-to-r from-[#008f7d] via-[#00c2a8] to-[#ffb84d] px-4 py-3 text-sm font-medium text-white transition hover:opacity-90"
                  >
                    Add To Cart
                  </button>
                </div>
              </article>
            ))}
          </div>

          <aside className="glass-card h-fit rounded-3xl p-6 lg:sticky lg:top-20">
            <p className="mb-4 text-xs tracking-[0.35em] text-emerald-300 uppercase">Order Summary</p>
            {cart.length === 0 ? (
              <p className="text-sm text-slate-300">Your cart is empty. Add products to start checkout.</p>
            ) : (
              <div className="space-y-4">
                {cart.map((item) => (
                  <div key={item.id} className="rounded-2xl border border-white/12 bg-black/25 p-4">
                    <p className="mb-2 text-sm text-white">{item.name}</p>
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-sm text-emerald-200">£{(item.price * item.quantity).toFixed(2)}</p>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, -1)}
                          className="h-7 w-7 rounded-md border border-white/20 text-white"
                        >
                          -
                        </button>
                        <span className="w-6 text-center text-sm text-white">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, 1)}
                          className="h-7 w-7 rounded-md border border-white/20 text-white"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
                <div className="mt-2 border-t border-white/15 pt-4">
                  <div className="mb-4 flex items-center justify-between">
                    <p className="text-sm text-slate-300">Total</p>
                    <p className="text-xl font-semibold text-white">£{cartTotal.toFixed(2)}</p>
                  </div>
                  <button
                    type="button"
                    className="w-full rounded-xl bg-white px-4 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-200"
                  >
                    Proceed to Checkout
                  </button>
                </div>
              </div>
            )}
          </aside>
        </div>
      </section>

      <Footer links={NAV_LINKS} />
    </main>
  );
}
