"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useStore } from "../components/StoreProvider";

interface WishlistItem {
  id: string;
  name: string;
  status: string;
  inStock: boolean;
  price: string;
  image: string;
}

const initialWishlist: WishlistItem[] = [
  {
    id: "forma-lounge-chair",
    name: "Forma Lounge Chair",
    status: "In Stock · Ready to Ship",
    inStock: true,
    price: "₹34,999",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrBoe--HIcZSBCP_EDhl9Hae9lS1ceAxWs9kSKIkA6oxtNuEEbZKCjeim0CCxK4UUO3uk3WpsdUrvrngbZ9xJBPY_3dc4XNBbxJE7kXp8dTHEMybq3CKrEeg2brw2Zx0whrTcVs2GVM3uKikQWpsFJu_jrmCHd0T3uwJBwQn0w0g-rDFVMFImx6kQRhkhZu9L1Z22xJ86ydNlpUR18c5be1yr8XP8bHyhl7zHZ-Tp9B73cjmHU28ovH5roM",
  },
  {
    id: "atelier-dining-table",
    name: "Atelier Dining Table",
    status: "Made to Order · 3–4 Weeks",
    inStock: false,
    price: "₹65,000",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrD9mwzK62rMDLjpLdviyu780OtrqSe94yLj9nSRBanlGSPa2WQGmzBARzfRh7LkNRUD8qgSRAP_9qiFHqRHRk7QV3PWrAuKC3PhYN2I-8ji4Rb7PGlZu_ICXz0lcgpjoM1utJVoN_einSm4h7VBNQeQBfuzE1hx6eP50rgNpx6xw3EPAlslSm-DIWV1LVh5BdJa0V--S3gOMfm6bs9DzifqeoYhV26WMZSCuVsSFefSAjCbbFcNP53rkchieFg",
  },
  {
    id: "sora-brass-lamp",
    name: "Sora Brass Floor Lamp",
    status: "In Stock · Ready to Ship",
    inStock: true,
    price: "₹14,900",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrBYg5k52DMisqCSLg1oV4uyWTGaIojG5o2xN86vZr4fs_JjWZbUbPflG9XaHkMevpyeCZW4FsPR6z7qDpZhZ15oe_2b5SI_1z-pC8Ggl7_Ernsaw7qYOSATsmF738mRTgI7-uKPbBXCnKW20TwcRKJxfrnZbDDPBSOCam-GqLM0kDjPRAM-49as_do5XcEbI-hY_BEd2FH_LGtBZetcZ3gvp07pj3pnM0m1hXQBvFlGqTVIYCK6SwOr",
  },
];

export default function WishlistPage() {
  const { quickAdd } = useStore();
  const [items, setItems] = useState<WishlistItem[]>(initialWishlist);

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="max-w-[1440px] w-full mx-auto px-5 md:px-10 lg:px-16 py-10 md:py-16">
      <div className="flex items-baseline justify-between border-b border-outline-variant pb-6 mb-10">
        <h1 className="font-headline text-display-md-mobile md:text-display-md text-on-surface">
          Saved Wishlist
        </h1>
        <span className="font-body text-body-md text-on-surface-variant tabular-nums">
          {items.length} saved {items.length === 1 ? "piece" : "pieces"}
        </span>
      </div>

      {items.length === 0 ? (
        <div className="py-16 text-center flex flex-col items-center gap-4">
          <p className="font-body text-body-lg text-on-surface-variant">
            Your wishlist is currently empty.
          </p>
          <Link
            href="/collections/living-room"
            className="inline-flex items-center justify-center bg-primary text-on-primary px-8 py-3.5 font-body text-label-lg uppercase tracking-wider hover:bg-olive-deep transition-colors duration-state-change"
          >
            Explore Collection
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {items.map((item) => (
            <article key={item.id} className="flex flex-col justify-between gap-4 h-full">
              <div className="flex flex-col gap-3">
                <div className="relative aspect-[3/4] w-full bg-surface-container overflow-hidden">
                  <Link href="/products/oslo-modular-sofa" className="block w-full h-full">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </Link>
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    aria-label="Remove from wishlist"
                    className="absolute top-3 right-3 w-9 h-9 rounded-full bg-surface-bright text-on-surface flex items-center justify-center hover:bg-soft-beige"
                  >
                    <span className="material-symbols-outlined text-[18px]">close</span>
                  </button>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <Link
                      href="/products/oslo-modular-sofa"
                      className="font-body text-title-md text-on-surface hover:underline"
                    >
                      {item.name}
                    </Link>
                    <p
                      className={`font-body text-label-sm pt-0.5 ${
                        item.inStock ? "text-olive-deep" : "text-on-surface-variant"
                      }`}
                    >
                      {item.status}
                    </p>
                  </div>
                  <span className="font-body text-title-md text-on-surface tabular-nums">
                    {item.price}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => quickAdd(item.name)}
                  className="flex-1 py-3 bg-primary text-on-primary font-body text-label-lg uppercase tracking-wider hover:bg-olive-deep transition-colors duration-state-change"
                >
                  Move to Cart
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
