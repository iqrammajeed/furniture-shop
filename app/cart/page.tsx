"use client";

import React, { useState } from "react";
import Link from "next/link";

interface CartItem {
  id: string;
  name: string;
  variant: string;
  price: number;
  qty: number;
  image: string;
}

const initialItems: CartItem[] = [
  {
    id: "oslo-sofa",
    name: "Oslo Modular Sofa",
    variant: "Warm Ivory Bouclé · Natural European Oak",
    price: 89999,
    qty: 1,
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrDVM02faw4q-EdNC4k3rsg9iKXBsQgR0vhgpsXhy05OTBKycWsvwuMJxs7s-_izM6yWfS1o25DdGpGxpbpr1Ss84wOzRBAu-4Z3ym3bv7p7RD2BcHsp6I8toPpe48B6t3FX4Hm-pYULS2TiWDkUDdLfoaUD312aJ7L5Xmll-KCWmQsbLrRUjuPl48dpWakikKG4xRJOvT2IxnInrarafJ6rkOm2t8FHkaoyyp-gOsMPKnZAaB4osH8",
  },
  {
    id: "arc-coffee-table",
    name: "Arc Oak Coffee Table",
    variant: "Natural Matte Oak · 110 cm",
    price: 18500,
    qty: 1,
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrBxJ1QB3yX1PHTgHtBGOxx170ks9ClY6nN_aKKqkAnP5ZmTGRmYMWek2PWmUhoLj-3BEpTqrGT5w1bd4J_P96-q6OhrVaZaq8x6m1VoERjaQLGcdiLI0tgSZ_VaEOUH0aVzgWQUaAogmSFYOXxI0JXsFhTr1OsWUkzOctCOgr2I0q3rt5fx5yaxIr-OxJaz9pG5EkAW-Hc59EF8PX6fiH74xdP_fh3fGdPRr6Zz8WKwL7tugmq9wWQM",
  },
];

function formatINR(amount: number) {
  return "₹" + amount.toLocaleString("en-IN");
}

export default function ShoppingCartPage() {
  const [items, setItems] = useState<CartItem[]>(initialItems);
  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);

  const updateQty = (id: string, delta: number) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item
      )
    );
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const totalItems = items.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="max-w-[1440px] w-full mx-auto px-5 md:px-10 lg:px-16 py-10 md:py-16">
      <div className="flex items-baseline justify-between border-b border-outline-variant pb-6 mb-10">
        <h1 className="font-headline text-display-md-mobile md:text-display-md text-on-surface">
          Shopping Bag
        </h1>
        <span className="font-body text-body-md text-on-surface-variant tabular-nums">
          {totalItems} {totalItems === 1 ? "item" : "items"}
        </span>
      </div>

      {items.length === 0 ? (
        <div className="py-16 text-center flex flex-col items-center gap-4">
          <p className="font-body text-body-lg text-on-surface-variant">
            Your shopping bag is currently empty.
          </p>
          <Link
            href="/collections/living-room"
            className="inline-flex items-center justify-center bg-primary text-on-primary px-8 py-3.5 font-body text-label-lg uppercase tracking-wider hover:bg-olive-deep transition-colors duration-state-change"
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Cart Items */}
          <div className="lg:col-span-7 flex flex-col divide-y divide-outline-variant">
            {items.map((item) => (
              <article key={item.id} className="py-6 flex gap-5 sm:gap-6">
                <Link
                  href="/products/oslo-modular-sofa"
                  className="w-28 sm:w-32 aspect-[3/4] bg-surface-container shrink-0 overflow-hidden"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </Link>
                <div className="flex-1 flex flex-col justify-between gap-4">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                    <div>
                      <Link
                        href="/products/oslo-modular-sofa"
                        className="font-body text-title-lg text-on-surface hover:underline"
                      >
                        {item.name}
                      </Link>
                      <p className="font-body text-body-md text-on-surface-variant pt-1">
                        {item.variant}
                      </p>
                    </div>
                    <span className="font-body text-title-md text-on-surface tabular-nums">
                      {formatINR(item.price * item.qty)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <div className="inline-flex items-center border border-outline-variant bg-surface-bright">
                      <button
                        type="button"
                        onClick={() => updateQty(item.id, -1)}
                        aria-label="Decrease quantity"
                        className="w-9 h-9 flex items-center justify-center text-on-surface hover:bg-soft-beige"
                      >
                        −
                      </button>
                      <span className="w-8 text-center font-body text-body-md tabular-nums">
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQty(item.id, 1)}
                        aria-label="Increase quantity"
                        className="w-9 h-9 flex items-center justify-center text-on-surface hover:bg-soft-beige"
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      className="font-body text-label-lg text-on-surface-variant underline hover:text-on-surface"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Right Column: Order Summary */}
          <aside className="lg:col-span-5 bg-soft-beige p-8 md:p-10 flex flex-col gap-6">
            <h2 className="font-headline text-headline-md text-on-surface">
              Order Summary
            </h2>

            <div className="flex flex-col gap-3 border-b border-outline-variant pb-6 font-body text-body-md">
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Subtotal</span>
                <span className="text-on-surface tabular-nums">
                  {formatINR(subtotal)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Shipping Estimate</span>
                <span className="text-olive-deep font-medium">Complimentary</span>
              </div>
            </div>

            {/* Discount Code */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (promoCode.trim()) setPromoApplied(true);
              }}
              className="flex flex-col gap-2"
            >
              <label
                htmlFor="discount-code"
                className="font-body text-label-lg text-on-surface"
              >
                Discount Code
              </label>
              <div className="flex gap-2">
                <input
                  id="discount-code"
                  type="text"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  placeholder="Enter promo code"
                  className="flex-1 bg-surface-bright border border-outline-variant px-4 py-2.5 rounded-none font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-charcoal focus:ring-0 focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 border border-charcoal font-body text-label-lg uppercase tracking-wider text-on-surface hover:bg-charcoal hover:text-on-primary transition-colors duration-state-change"
                >
                  Apply
                </button>
              </div>
              {promoApplied && (
                <p className="font-body text-label-sm text-olive-deep">
                  Code applied to your order summary.
                </p>
              )}
            </form>

            <div className="flex justify-between items-baseline border-t border-outline-variant pt-6">
              <span className="font-body text-title-lg text-on-surface">
                Order Total
              </span>
              <span className="font-body text-headline-md text-on-surface tabular-nums">
                {formatINR(subtotal)}
              </span>
            </div>

            <Link
              href="/checkout"
              className="w-full py-4 bg-primary text-on-primary text-center font-body text-label-lg uppercase tracking-wider hover:bg-olive-deep transition-colors duration-state-change"
            >
              <span>Proceed to Checkout</span>
            </Link>

            <Link
              href="/collections/living-room"
              className="text-center font-body text-label-lg text-on-surface-variant underline hover:text-on-surface"
            >
              Continue Shopping
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
