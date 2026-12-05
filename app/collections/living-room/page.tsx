"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useStore } from "../../components/StoreProvider";

const products = [
  {
    name: "Oslo Modular Sofa",
    price: "₹89,999",
    originalPrice: null,
    badge: "Bestseller",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrDVM02faw4q-EdNC4k3rsg9iKXBsQgR0vhgpsXhy05OTBKycWsvwuMJxs7s-_izM6yWfS1o25DdGpGxpbpr1Ss84wOzRBAu-4Z3ym3bv7p7RD2BcHsp6I8toPpe48B6t3FX4Hm-pYULS2TiWDkUDdLfoaUD312aJ7L5Xmll-KCWmQsbLrRUjuPl48dpWakikKG4xRJOvT2IxnInrarafJ6rkOm2t8FHkaoyyp-gOsMPKnZAaB4osH8",
  },
  {
    name: "Forma Lounge Chair",
    price: "₹34,999",
    originalPrice: "₹39,500",
    badge: "New Arrival",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrBoe--HIcZSBCP_EDhl9Hae9lS1ceAxWs9kSKIkA6oxtNuEEbZKCjeim0CCxK4UUO3uk3WpsdUrvrngbZ9xJBPY_3dc4XNBbxJE7kXp8dTHEMybq3CKrEeg2brw2Zx0whrTcVs2GVM3uKikQWpsFJu_jrmCHd0T3uwJBwQn0w0g-rDFVMFImx6kQRhkhZu9L1Z22xJ86ydNlpUR18c5be1yr8XP8bHyhl7zHZ-Tp9B73cjmHU28ovH5roM",
  },
  {
    name: "Arc Oak Coffee Table",
    price: "₹18,500",
    originalPrice: null,
    badge: null,
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrBxJ1QB3yX1PHTgHtBGOxx170ks9ClY6nN_aKKqkAnP5ZmTGRmYMWek2PWmUhoLj-3BEpTqrGT5w1bd4J_P96-q6OhrVaZaq8x6m1VoERjaQLGcdiLI0tgSZ_VaEOUH0aVzgWQUaAogmSFYOXxI0JXsFhTr1OsWUkzOctCOgr2I0q3rt5fx5yaxIr-OxJaz9pG5EkAW-Hc59EF8PX6fiH74xdP_fh3fGdPRr6Zz8WKwL7tugmq9wWQM",
  },
  {
    name: "Kubo Oak Sideboard",
    price: "₹54,000",
    originalPrice: null,
    badge: "Bestseller",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrD8xeyvpKqhcRLY55kUKOC8E4I9GOEUvw0okIROiH9RLhogSrROu0AqBeeEdWKAx7SQwW2K3BCCJjAOwICK1enzgpVHq8_1HvVAf2yzTF7j1UPp5yDKUdJ4RJWMJRNti1DCSKr0rddMy7O6rqYoh7Njvd2_9nGP8BulY74Szi9m2eC-uteiVkfwIMFcyRhLy7F32I_u7ehzXpS11OHgat8tXW_EqE46wfACOc-tDYfkMnwL052TKtaoQMHPUqE",
  },
  {
    name: "Sora Brass Floor Lamp",
    price: "₹14,900",
    originalPrice: "₹17,500",
    badge: null,
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrBYg5k52DMisqCSLg1oV4uyWTGaIojG5o2xN86vZr4fs_JjWZbUbPflG9XaHkMevpyeCZW4FsPR6z7qDpZhZ15oe_2b5SI_1z-pC8Ggl7_Ernsaw7qYOSATsmF738mRTgI7-uKPbBXCnKW20TwcRKJxfrnZbDDPBSOCam-GqLM0kDjPRAM-49as_do5XcEbI-hY_BEd2FH_LGtBZetcZ3gvp07pj3pnM0m1hXQBvFlGqTVIYCK6SwOr",
  },
  {
    name: "Oslo Bouclé Ottoman",
    price: "₹22,500",
    originalPrice: null,
    badge: "New Arrival",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrBlcONvWIZJqETJWvLO9wLGwYOuVATi69ZdhfoAHU5SamMr6YUg8JBUAb2bvNGzOpt6_NvgTfJayAoSxAIKU00vN8TMnWToGm7y376yCKMAUTRoSSi3uAirv76qhC3LmvkhVg6wmRJLzLZz68x3WnaX-NzlFLsMs-uiAsH0RVQOyWjYg7sCXurckmegdYFQXb5YEH5rYmuhGfgF-Kpj3EsZaEAjkGY4id9DeeWFQ2DJsy8dmzdjPb1JrQ8LjTRi",
  },
];

function FilterSections({
  selectedColor,
  onSelectColor,
}: {
  selectedColor: string;
  onSelectColor: (color: string) => void;
}) {
  const colors = [
    { name: "Warm Ivory", bg: "bg-warm-ivory" },
    { name: "Soft Beige", bg: "bg-soft-beige" },
    { name: "Muted Taupe", bg: "bg-muted-taupe" },
    { name: "Accent Olive", bg: "bg-accent-olive" },
    { name: "Charcoal", bg: "bg-charcoal" },
  ];

  return (
    <div className="flex flex-col gap-8">
      {/* Category Filter */}
      <div className="border-b border-outline-variant pb-6 flex flex-col gap-3">
        <h2 className="font-body text-label-lg uppercase tracking-wider text-on-surface">
          Category
        </h2>
        <label className="flex items-center gap-3 font-body text-body-md text-on-surface-variant cursor-pointer">
          <input
            type="checkbox"
            defaultChecked
            className="border-outline-variant text-charcoal focus:ring-0 rounded-none"
          />{" "}
          Sofas &amp; Sectionals
        </label>
        <label className="flex items-center gap-3 font-body text-body-md text-on-surface-variant cursor-pointer">
          <input
            type="checkbox"
            className="border-outline-variant text-charcoal focus:ring-0 rounded-none"
          />{" "}
          Lounge Chairs
        </label>
        <label className="flex items-center gap-3 font-body text-body-md text-on-surface-variant cursor-pointer">
          <input
            type="checkbox"
            className="border-outline-variant text-charcoal focus:ring-0 rounded-none"
          />{" "}
          Coffee Tables
        </label>
        <label className="flex items-center gap-3 font-body text-body-md text-on-surface-variant cursor-pointer">
          <input
            type="checkbox"
            className="border-outline-variant text-charcoal focus:ring-0 rounded-none"
          />{" "}
          Storage &amp; Sideboards
        </label>
      </div>

      {/* Price Range */}
      <div className="border-b border-outline-variant pb-6 flex flex-col gap-3">
        <h2 className="font-body text-label-lg uppercase tracking-wider text-on-surface">
          Price Range
        </h2>
        <label className="flex items-center gap-3 font-body text-body-md text-on-surface-variant cursor-pointer">
          <input
            type="checkbox"
            className="border-outline-variant text-charcoal focus:ring-0 rounded-none"
          />{" "}
          Under ₹25,000
        </label>
        <label className="flex items-center gap-3 font-body text-body-md text-on-surface-variant cursor-pointer">
          <input
            type="checkbox"
            defaultChecked
            className="border-outline-variant text-charcoal focus:ring-0 rounded-none"
          />{" "}
          ₹25,000 – ₹75,000
        </label>
        <label className="flex items-center gap-3 font-body text-body-md text-on-surface-variant cursor-pointer">
          <input
            type="checkbox"
            className="border-outline-variant text-charcoal focus:ring-0 rounded-none"
          />{" "}
          Above ₹75,000
        </label>
      </div>

      {/* Material */}
      <div className="border-b border-outline-variant pb-6 flex flex-col gap-3">
        <h2 className="font-body text-label-lg uppercase tracking-wider text-on-surface">
          Material
        </h2>
        <label className="flex items-center gap-3 font-body text-body-md text-on-surface-variant cursor-pointer">
          <input
            type="checkbox"
            className="border-outline-variant text-charcoal focus:ring-0 rounded-none"
          />{" "}
          Belgian Bouclé
        </label>
        <label className="flex items-center gap-3 font-body text-body-md text-on-surface-variant cursor-pointer">
          <input
            type="checkbox"
            className="border-outline-variant text-charcoal focus:ring-0 rounded-none"
          />{" "}
          Solid European Oak
        </label>
        <label className="flex items-center gap-3 font-body text-body-md text-on-surface-variant cursor-pointer">
          <input
            type="checkbox"
            className="border-outline-variant text-charcoal focus:ring-0 rounded-none"
          />{" "}
          Woven Linen
        </label>
        <label className="flex items-center gap-3 font-body text-body-md text-on-surface-variant cursor-pointer">
          <input
            type="checkbox"
            className="border-outline-variant text-charcoal focus:ring-0 rounded-none"
          />{" "}
          Brushed Brass
        </label>
      </div>

      {/* Color */}
      <div className="border-b border-outline-variant pb-6 flex flex-col gap-3">
        <h2 className="font-body text-label-lg uppercase tracking-wider text-on-surface">
          Color
        </h2>
        <div className="flex items-center gap-3">
          {colors.map((c) => (
            <button
              key={c.name}
              type="button"
              onClick={() => onSelectColor(c.name)}
              aria-label={c.name}
              className={`w-7 h-7 rounded-full ${c.bg} border ${
                selectedColor === c.name ? "border-charcoal" : "border-outline-variant"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Availability */}
      <div className="flex flex-col gap-3">
        <h2 className="font-body text-label-lg uppercase tracking-wider text-on-surface">
          Availability
        </h2>
        <label className="flex items-center gap-3 font-body text-body-md text-on-surface-variant cursor-pointer">
          <input
            type="checkbox"
            defaultChecked
            className="border-outline-variant text-charcoal focus:ring-0 rounded-none"
          />{" "}
          In Stock &amp; Ready to Ship
        </label>
        <label className="flex items-center gap-3 font-body text-body-md text-on-surface-variant cursor-pointer">
          <input
            type="checkbox"
            className="border-outline-variant text-charcoal focus:ring-0 rounded-none"
          />{" "}
          Made to Order (4–6 Weeks)
        </label>
      </div>
    </div>
  );
}

export default function LivingRoomCollectionPage() {
  const { wishlist, quickAdd, toggleWishlist } = useStore();
  const [selectedColor, setSelectedColor] = useState("Warm Ivory");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  return (
    <>
      {/* Breadcrumbs */}
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16 pt-6 pb-4">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 font-body text-label-sm text-on-surface-variant"
        >
          <Link href="/" className="hover:text-on-surface">
            Home
          </Link>
          <span>/</span>
          <span className="text-on-surface">Living Room Collection</span>
        </nav>
      </div>

      {/* Editorial Category Banner */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 bg-soft-beige overflow-hidden">
          <div className="lg:col-span-6 p-8 md:p-12 lg:p-14 flex flex-col justify-center gap-4">
            <h1 className="font-headline text-display-md-mobile md:text-headline-lg text-on-surface">
              Living Room Collection
            </h1>
            <p className="font-body text-body-md text-on-surface-variant max-w-prose text-pretty">
              Low-profile seating, solid oak tables, and tactile lighting designed to anchor quiet, sunlit living spaces.
            </p>
          </div>
          <div className="lg:col-span-6 aspect-[16/9] lg:aspect-auto lg:min-h-[340px] bg-surface-container overflow-hidden">
            <img
              src="https://lh3.googleusercontent.com/aida/ALJJyrANfAWgj3Dhtp5RkcT66rBTpJsVh1SoBPh9AnYg9Vr1WL3HB8CpxTSWQND4bn4P46jUI1jQ4DRLH7m8-d2wOA02HQvSFeQ_rcQH-GUMF5bu0S08OF60MurH_o6HVh-55LrJOTsi3wlICgfFk4h0e3xYrUhScoYpqYqIgznBpHWpooarnixryhNBvjOfrDUpeuS0LNxmDer0KJWV7z0C5Oq1DUyGtG7HbchISBMFhEeH1_-G"
              alt="Living Room Collection editorial interior"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Toolbar: Count, Mobile Filter Toggle & Sort */}
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16 pb-6 border-b border-outline-variant flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden inline-flex items-center gap-2 border border-charcoal px-4 py-2 font-body text-label-lg uppercase tracking-wider text-on-surface"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              tune
            </span>
            <span>Filters</span>
          </button>
          <p className="font-body text-body-md text-on-surface-variant tabular-nums">
            Showing 6 pieces
          </p>
        </div>

        <div className="flex items-center gap-3">
          <label
            htmlFor="sort-select"
            className="font-body text-label-lg text-on-surface-variant hidden sm:inline"
          >
            Sort by
          </label>
          <select
            id="sort-select"
            className="bg-surface-bright border border-outline-variant px-4 py-2 rounded-none font-body text-body-md text-on-surface focus:border-charcoal focus:ring-0 focus:outline-none"
          >
            <option>Featured</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
            <option>New Arrivals</option>
          </select>
        </div>
      </div>

      {/* Main Content: Filter Sidebar + Product Grid */}
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16 py-10 md:py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        {/* Desktop Filter Sidebar */}
        <aside aria-label="Product filters" className="hidden lg:block lg:col-span-3">
          <FilterSections
            selectedColor={selectedColor}
            onSelectColor={setSelectedColor}
          />
        </aside>

        {/* Product Grid (2 cols mobile, 3 cols desktop) */}
        <div className="lg:col-span-9 grid grid-cols-2 md:grid-cols-3 gap-x-5 gap-y-10 md:gap-x-8 md:gap-y-12 items-stretch">
          {products.map((product) => {
            const isWishlisted = wishlist.includes(product.name);
            return (
              <article
                key={product.name}
                className="group flex flex-col justify-between gap-4 h-full"
              >
                <div className="flex flex-col gap-3">
                  <div className="relative aspect-[3/4] w-full bg-surface-container overflow-hidden">
                    <Link href="/products/oslo-modular-sofa" className="block w-full h-full">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-image-zoom ease-image-zoom group-hover:scale-105"
                      />
                    </Link>
                    {product.badge && (
                      <span
                        role="status"
                        className="absolute top-3 left-3 inline-flex items-center px-2.5 py-1 bg-olive-deep text-on-olive-deep font-body text-label-sm uppercase tracking-wider"
                      >
                        <span>{product.badge}</span>
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => toggleWishlist(product.name)}
                      aria-label="Save to wishlist"
                      className="absolute top-3 right-3 w-9 h-9 rounded-full bg-surface-bright text-on-surface flex items-center justify-center hover:bg-soft-beige transition-colors duration-state-change"
                    >
                      <span
                        className="material-symbols-outlined text-[18px]"
                        style={{
                          fontVariationSettings: isWishlisted ? "'FILL' 1" : "'FILL' 0",
                        }}
                      >
                        favorite
                      </span>
                    </button>
                  </div>
                  <div className="flex flex-col gap-1">
                    <Link
                      href="/products/oslo-modular-sofa"
                      className="font-body text-title-md text-on-surface hover:underline"
                    >
                      {product.name}
                    </Link>
                    <div className="flex items-center gap-2 tabular-nums">
                      <span className="font-body text-body-md text-on-surface">
                        {product.price}
                      </span>
                      {product.originalPrice && (
                        <span className="font-body text-label-sm text-on-surface-variant line-through">
                          {product.originalPrice}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => quickAdd(product.name)}
                  className="w-full py-2.5 border border-charcoal text-on-surface font-body text-label-lg uppercase tracking-wider hover:bg-charcoal hover:text-on-primary transition-colors duration-state-change"
                >
                  <span>Quick Add</span>
                </button>
              </article>
            );
          })}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 z-50 bg-charcoal/40 lg:hidden"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileFiltersOpen(false);
          }}
        >
          <div className="w-80 max-w-full h-full overflow-y-auto bg-surface p-6 flex flex-col gap-6">
            <div className="flex items-center justify-between border-b border-outline-variant pb-4">
              <span className="font-headline text-headline-md text-on-surface">Filters</span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="w-9 h-9 inline-flex items-center justify-center text-on-surface"
              >
                <span className="material-symbols-outlined text-[22px]">close</span>
              </button>
            </div>
            <FilterSections
              selectedColor={selectedColor}
              onSelectColor={setSelectedColor}
            />
          </div>
        </div>
      )}
    </>
  );
}
