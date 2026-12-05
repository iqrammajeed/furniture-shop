"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useStore } from "../../components/StoreProvider";
import { IMAGES } from "../../lib/images";

const products = [
  {
    name: "Oslo Modular Sofa",
    price: "₹89,999",
    originalPrice: null,
    badge: "Bestseller",
    image: IMAGES.osloSofa,
  },
  {
    name: "Forma Lounge Chair",
    price: "₹34,999",
    originalPrice: "₹39,500",
    badge: "New Arrival",
    image: IMAGES.formaChair,
  },
  {
    name: "Arc Oak Coffee Table",
    price: "₹18,500",
    originalPrice: null,
    badge: null,
    image: IMAGES.arcCoffeeTable,
  },
  {
    name: "Kubo Oak Sideboard",
    price: "₹54,000",
    originalPrice: null,
    badge: "Bestseller",
    image: IMAGES.kuboSideboard,
  },
  {
    name: "Sora Brass Floor Lamp",
    price: "₹14,900",
    originalPrice: "₹17,500",
    badge: null,
    image: IMAGES.soraFloorLamp,
  },
  {
    name: "Oslo Bouclé Ottoman",
    price: "₹22,500",
    originalPrice: null,
    badge: "New Arrival",
    image: IMAGES.osloOttoman,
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
              src={IMAGES.catSofas}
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
