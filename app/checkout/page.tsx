"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function CheckoutPage() {
  const [deliveryMethod, setDeliveryMethod] = useState<"white-glove" | "weekend">(
    "white-glove"
  );
  const [paymentMethod, setPaymentMethod] = useState<"card" | "upi" | "netbanking">(
    "card"
  );
  const [orderConfirmed, setOrderConfirmed] = useState(false);

  const subtotal = 108499;
  const shippingCost = deliveryMethod === "weekend" ? 1500 : 0;
  const total = subtotal + shippingCost;
  const formattedTotal = "₹" + total.toLocaleString("en-IN");

  return (
    <div className="max-w-[1440px] w-full mx-auto px-5 md:px-10 lg:px-16 py-10 md:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left: Form Sections */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setOrderConfirmed(true);
          }}
          className="lg:col-span-7 flex flex-col gap-10"
        >
          {/* Contact Information */}
          <section className="flex flex-col gap-4 border-b border-outline-variant pb-8">
            <h2 className="font-headline text-headline-md text-on-surface">
              Contact Information
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-body text-label-lg text-on-surface">
                  Email address
                </span>
                <input
                  type="email"
                  required
                  placeholder="aarav.mehta@domain.com"
                  className="bg-surface-bright border border-outline-variant px-4 py-3 rounded-none font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-charcoal focus:ring-0 focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-body text-label-lg text-on-surface">
                  Phone number
                </span>
                <input
                  type="tel"
                  required
                  placeholder="+91 98201 44120"
                  className="bg-surface-bright border border-outline-variant px-4 py-3 rounded-none font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-charcoal focus:ring-0 focus:outline-none"
                />
              </label>
            </div>
          </section>

          {/* Shipping Address */}
          <section className="flex flex-col gap-4 border-b border-outline-variant pb-8">
            <h2 className="font-headline text-headline-md text-on-surface">
              Shipping Address
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5 sm:col-span-2">
                <span className="font-body text-label-lg text-on-surface">
                  Full name
                </span>
                <input
                  type="text"
                  required
                  placeholder="Aarav Mehta"
                  className="bg-surface-bright border border-outline-variant px-4 py-3 rounded-none font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-charcoal focus:ring-0 focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-1.5 sm:col-span-2">
                <span className="font-body text-label-lg text-on-surface">
                  Street address
                </span>
                <input
                  type="text"
                  required
                  placeholder="14 Pali Hill, Bandra West"
                  className="bg-surface-bright border border-outline-variant px-4 py-3 rounded-none font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-charcoal focus:ring-0 focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-body text-label-lg text-on-surface">City</span>
                <input
                  type="text"
                  required
                  placeholder="Mumbai"
                  className="bg-surface-bright border border-outline-variant px-4 py-3 rounded-none font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-charcoal focus:ring-0 focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-body text-label-lg text-on-surface">
                  PIN Code
                </span>
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  required
                  placeholder="400050"
                  className="bg-surface-bright border border-outline-variant px-4 py-3 rounded-none font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-charcoal focus:ring-0 focus:outline-none"
                />
              </label>
            </div>
          </section>

          {/* Delivery Options */}
          <section className="flex flex-col gap-4 border-b border-outline-variant pb-8">
            <h2 className="font-headline text-headline-md text-on-surface">
              Delivery Options
            </h2>
            <label
              className={`flex items-start justify-between gap-4 p-4 border bg-surface-bright cursor-pointer ${
                deliveryMethod === "white-glove"
                  ? "border-charcoal"
                  : "border-outline-variant"
              }`}
            >
              <div className="flex items-start gap-3">
                <input
                  type="radio"
                  name="delivery"
                  checked={deliveryMethod === "white-glove"}
                  onChange={() => setDeliveryMethod("white-glove")}
                  className="mt-1 text-charcoal focus:ring-0"
                />
                <div>
                  <p className="font-body text-title-md text-on-surface">
                    White-Glove Room Placement
                  </p>
                  <p className="font-body text-body-md text-on-surface-variant">
                    In-room assembly and packaging removal · 5–7 business days
                  </p>
                </div>
              </div>
              <span className="font-body text-body-md text-olive-deep font-medium">
                Complimentary
              </span>
            </label>
            <label
              className={`flex items-start justify-between gap-4 p-4 border bg-surface-bright cursor-pointer ${
                deliveryMethod === "weekend"
                  ? "border-charcoal"
                  : "border-outline-variant"
              }`}
            >
              <div className="flex items-start gap-3">
                <input
                  type="radio"
                  name="delivery"
                  checked={deliveryMethod === "weekend"}
                  onChange={() => setDeliveryMethod("weekend")}
                  className="mt-1 text-charcoal focus:ring-0"
                />
                <div>
                  <p className="font-body text-title-md text-on-surface">
                    Scheduled Weekend Delivery
                  </p>
                  <p className="font-body text-body-md text-on-surface-variant">
                    Choose a Saturday or Sunday morning window
                  </p>
                </div>
              </div>
              <span className="font-body text-body-md text-on-surface tabular-nums">
                ₹1,500
              </span>
            </label>
          </section>

          {/* Payment Method */}
          <section className="flex flex-col gap-4">
            <h2 className="font-headline text-headline-md text-on-surface">
              Payment Method
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { id: "card" as const, label: "Card" },
                { id: "upi" as const, label: "UPI" },
                { id: "netbanking" as const, label: "Net Banking" },
              ].map((method) => (
                <label
                  key={method.id}
                  className={`flex items-center gap-2.5 p-3.5 border bg-surface-bright cursor-pointer ${
                    paymentMethod === method.id
                      ? "border-charcoal"
                      : "border-outline-variant"
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === method.id}
                    onChange={() => setPaymentMethod(method.id)}
                    className="text-charcoal focus:ring-0"
                  />
                  <span className="font-body text-body-md text-on-surface">
                    {method.label}
                  </span>
                </label>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <label className="flex flex-col gap-1.5 sm:col-span-2">
                <span className="font-body text-label-lg text-on-surface">
                  Card number
                </span>
                <input
                  type="text"
                  placeholder="4242 •••• •••• 4242"
                  className="bg-surface-bright border border-outline-variant px-4 py-3 rounded-none font-mono text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-charcoal focus:ring-0 focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-body text-label-lg text-on-surface">
                  Expiry (MM/YY)
                </span>
                <input
                  type="text"
                  placeholder="09/29"
                  className="bg-surface-bright border border-outline-variant px-4 py-3 rounded-none font-mono text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-charcoal focus:ring-0 focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-body text-label-lg text-on-surface">CVV</span>
                <input
                  type="password"
                  maxLength={4}
                  placeholder="•••"
                  className="bg-surface-bright border border-outline-variant px-4 py-3 rounded-none font-mono text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-charcoal focus:ring-0 focus:outline-none"
                />
              </label>
            </div>
          </section>

          <button
            type="submit"
            className="w-full py-4 bg-primary text-on-primary font-body text-label-lg uppercase tracking-wider hover:bg-olive-deep transition-colors duration-state-change"
          >
            <span>Place Order · {formattedTotal}</span>
          </button>
        </form>

        {/* Right: Order Summary */}
        <aside className="lg:col-span-5 bg-soft-beige p-8 md:p-10 flex flex-col gap-6">
          <h2 className="font-headline text-headline-md text-on-surface">
            Order Summary
          </h2>

          <div className="flex flex-col gap-4 border-b border-outline-variant pb-6">
            <div className="flex items-center gap-4">
              <img
                src="https://lh3.googleusercontent.com/aida/ALJJyrDVM02faw4q-EdNC4k3rsg9iKXBsQgR0vhgpsXhy05OTBKycWsvwuMJxs7s-_izM6yWfS1o25DdGpGxpbpr1Ss84wOzRBAu-4Z3ym3bv7p7RD2BcHsp6I8toPpe48B6t3FX4Hm-pYULS2TiWDkUDdLfoaUD312aJ7L5Xmll-KCWmQsbLrRUjuPl48dpWakikKG4xRJOvT2IxnInrarafJ6rkOm2t8FHkaoyyp-gOsMPKnZAaB4osH8"
                alt="Oslo Modular Sofa"
                className="w-16 h-20 object-cover bg-surface-container"
              />
              <div className="flex-1">
                <p className="font-body text-title-md text-on-surface">
                  Oslo Modular Sofa
                </p>
                <p className="font-body text-label-sm text-on-surface-variant">
                  Warm Ivory · Qty 1
                </p>
              </div>
              <span className="font-body text-body-md text-on-surface tabular-nums">
                ₹89,999
              </span>
            </div>
            <div className="flex items-center gap-4">
              <img
                src="https://lh3.googleusercontent.com/aida/ALJJyrBxJ1QB3yX1PHTgHtBGOxx170ks9ClY6nN_aKKqkAnP5ZmTGRmYMWek2PWmUhoLj-3BEpTqrGT5w1bd4J_P96-q6OhrVaZaq8x6m1VoERjaQLGcdiLI0tgSZ_VaEOUH0aVzgWQUaAogmSFYOXxI0JXsFhTr1OsWUkzOctCOgr2I0q3rt5fx5yaxIr-OxJaz9pG5EkAW-Hc59EF8PX6fiH74xdP_fh3fGdPRr6Zz8WKwL7tugmq9wWQM"
                alt="Arc Oak Coffee Table"
                className="w-16 h-20 object-cover bg-surface-container"
              />
              <div className="flex-1">
                <p className="font-body text-title-md text-on-surface">
                  Arc Oak Coffee Table
                </p>
                <p className="font-body text-label-sm text-on-surface-variant">
                  Natural Oak · Qty 1
                </p>
              </div>
              <span className="font-body text-body-md text-on-surface tabular-nums">
                ₹18,500
              </span>
            </div>
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Discount code"
              aria-label="Discount code"
              className="flex-1 bg-surface-bright border border-outline-variant px-4 py-2.5 rounded-none font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-charcoal focus:ring-0 focus:outline-none"
            />
            <button
              type="button"
              className="px-5 py-2.5 border border-charcoal font-body text-label-lg uppercase tracking-wider text-on-surface hover:bg-charcoal hover:text-on-primary"
            >
              Apply
            </button>
          </div>

          <div className="flex flex-col gap-2.5 border-t border-outline-variant pt-5 font-body text-body-md">
            <div className="flex justify-between">
              <span className="text-on-surface-variant">Subtotal</span>
              <span className="tabular-nums">₹1,08,499</span>
            </div>
            <div className="flex justify-between">
              <span className="text-on-surface-variant">White-Glove Shipping</span>
              <span className={shippingCost === 0 ? "text-olive-deep" : "tabular-nums"}>
                {shippingCost === 0 ? "Complimentary" : "₹1,500"}
              </span>
            </div>
            <div className="flex justify-between pt-3 border-t border-outline-variant items-baseline">
              <span className="font-body text-title-lg text-on-surface">
                Total (incl. GST)
              </span>
              <span className="font-body text-headline-md text-on-surface tabular-nums">
                {formattedTotal}
              </span>
            </div>
          </div>
        </aside>
      </div>

      {/* Order Confirmation Modal */}
      {orderConfirmed && (
        <div className="fixed inset-0 z-50 bg-charcoal/50 flex items-center justify-center p-5">
          <div className="bg-surface max-w-md w-full p-8 md:p-10 flex flex-col gap-4 text-center">
            <span className="material-symbols-outlined text-[36px] text-olive-deep mx-auto">
              check_circle
            </span>
            <h2 className="font-headline text-headline-lg text-on-surface">
              Thank you for your order.
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Order #LUN-4092 is confirmed. Our concierge will reach out within 24 hours to schedule your white-glove delivery.
            </p>
            <Link
              href="/"
              className="mt-2 py-3.5 bg-primary text-on-primary font-body text-label-lg uppercase tracking-wider"
            >
              Return to Homepage
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
