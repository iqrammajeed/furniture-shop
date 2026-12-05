"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useStore } from "../../components/StoreProvider";

const galleryImages = [
  {
    src: "https://lh3.googleusercontent.com/aida/ALJJyrDVM02faw4q-EdNC4k3rsg9iKXBsQgR0vhgpsXhy05OTBKycWsvwuMJxs7s-_izM6yWfS1o25DdGpGxpbpr1Ss84wOzRBAu-4Z3ym3bv7p7RD2BcHsp6I8toPpe48B6t3FX4Hm-pYULS2TiWDkUDdLfoaUD312aJ7L5Xmll-KCWmQsbLrRUjuPl48dpWakikKG4xRJOvT2IxnInrarafJ6rkOm2t8FHkaoyyp-gOsMPKnZAaB4osH8",
    alt: "Front studio view",
  },
  {
    src: "https://lh3.googleusercontent.com/aida/ALJJyrCOjZN5chSTHrFsqZVI7DJFBNaqPDQ_RO46Krd9TFA5c8T04uq3flFuauUFcmOuSIwSCKZFuw_Cz5tqiJLHlpNa9xniK5R8TkRmOZ7k3vHWp25oQGEXiPx-zfZ-euSuP0TJCCdn0aCIzsNYDyYGFEEQ9p78NEpUtazH8FFkvcBpXDbviioyiA64XS5YDdEDPhrQV5V3S7fOznmniXeaQm7TjZbl8C8Zsbnfdc5QhmiayBp-LjAxkybSWfg",
    alt: "In living room lifestyle view",
  },
  {
    src: "https://lh3.googleusercontent.com/aida/ALJJyrBlcONvWIZJqETJWvLO9wLGwYOuVATi69ZdhfoAHU5SamMr6YUg8JBUAb2bvNGzOpt6_NvgTfJayAoSxAIKU00vN8TMnWToGm7y376yCKMAUTRoSSi3uAirv76qhC3LmvkhVg6wmRJLzLZz68x3WnaX-NzlFLsMs-uiAsH0RVQOyWjYg7sCXurckmegdYFQXb5YEH5rYmuhGfgF-Kpj3EsZaEAjkGY4id9DeeWFQ2DJsy8dmzdjPb1JrQ8LjTRi",
    alt: "Bouclé fabric and oak joinery detail",
  },
  {
    src: "https://lh3.googleusercontent.com/aida/ALJJyrANfAWgj3Dhtp5RkcT66rBTpJsVh1SoBPh9AnYg9Vr1WL3HB8CpxTSWQND4bn4P46jUI1jQ4DRLH7m8-d2wOA02HQvSFeQ_rcQH-GUMF5bu0S08OF60MurH_o6HVh-55LrJOTsi3wlICgfFk4h0e3xYrUhScoYpqYqIgznBpHWpooarnixryhNBvjOfrDUpeuS0LNxmDer0KJWV7z0C5Oq1DUyGtG7HbchISBMFhEeH1_-G",
    alt: "Side angle configuration",
  },
];

const colorOptions = [
  { name: "Warm Ivory Bouclé", bg: "bg-warm-ivory" },
  { name: "Soft Sand Linen", bg: "bg-soft-beige" },
  { name: "Muted Taupe Weave", bg: "bg-muted-taupe" },
  { name: "Olive Moss Wool", bg: "bg-accent-olive" },
];

export default function OsloModularSofaPage() {
  const { quickAdd } = useStore();
  const [activeImage, setActiveImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState("Warm Ivory Bouclé");
  const [selectedFinish, setSelectedFinish] = useState("Natural European Oak");
  const [qty, setQty] = useState(1);
  const [pincode, setPincode] = useState("");
  const [pinChecked, setPinChecked] = useState(false);

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) {
      quickAdd("Oslo Modular Sofa");
    }
  };

  return (
    <>
      {/* Breadcrumbs */}
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16 pt-6 pb-6">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 font-body text-label-sm text-on-surface-variant"
        >
          <Link href="/" className="hover:text-on-surface">
            Home
          </Link>
          <span>/</span>
          <Link href="/collections/living-room" className="hover:text-on-surface">
            Living Room
          </Link>
          <span>/</span>
          <span className="text-on-surface">Oslo Modular Sofa</span>
        </nav>
      </div>

      {/* Product Hero: Gallery Left + Details Right */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16 pb-16 md:pb-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
        {/* Left: Image Gallery */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="relative aspect-[4/5] w-full bg-surface-container overflow-hidden">
            <img
              src={galleryImages[activeImage].src}
              alt="Oslo Modular Sofa in Warm Ivory Bouclé"
              className="w-full h-full object-cover"
            />
            <span className="absolute bottom-4 right-4 bg-surface-bright/90 px-3 py-1.5 inline-flex items-center gap-1.5 font-body text-label-sm text-on-surface">
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                zoom_in
              </span>
              <span>Hover to zoom</span>
            </span>
          </div>

          <div className="grid grid-cols-4 gap-3">
            {galleryImages.map((img, idx) => (
              <button
                key={img.alt}
                type="button"
                onClick={() => setActiveImage(idx)}
                className={`aspect-[4/5] bg-surface-container overflow-hidden border ${
                  activeImage === idx
                    ? "border-charcoal"
                    : "border-outline-variant hover:border-charcoal"
                }`}
              >
                <img src={img.src} alt={img.alt} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Right: Configuration & Purchase */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="flex flex-col gap-2 border-b border-outline-variant pb-6">
            <span className="font-body text-label-sm uppercase tracking-widest text-on-surface-variant">
              Sofas &amp; Sectionals
            </span>
            <h1 className="font-headline text-display-md-mobile md:text-display-md text-on-surface">
              Oslo Modular Sofa
            </h1>
            <div className="flex items-center justify-between pt-2">
              <span className="font-body text-headline-md text-on-surface tabular-nums">
                ₹89,999
              </span>
              <div className="flex items-center gap-1.5 font-body text-body-md text-on-surface">
                <span
                  className="material-symbols-outlined text-[18px] text-olive-deep"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
                <span className="tabular-nums">4.9</span>
                <span className="text-on-surface-variant">(42 reviews)</span>
              </div>
            </div>
          </div>

          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            Designed with low architectural proportions and deep feather-wrapped cushions, the Oslo Modular Sofa rests on a recessed solid European oak plinth for a calm, grounded silhouette.
          </p>

          {/* Color Swatches */}
          <div className="flex flex-col gap-3">
            <span className="font-body text-label-lg text-on-surface">
              Color: <strong className="font-medium">{selectedColor}</strong>
            </span>
            <div className="flex items-center gap-3">
              {colorOptions.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => setSelectedColor(c.name)}
                  aria-label={c.name}
                  className={`w-8 h-8 rounded-full ${c.bg} ${
                    selectedColor === c.name
                      ? "border-2 border-charcoal"
                      : "border border-outline-variant"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Material Selection */}
          <div className="flex flex-col gap-3">
            <span className="font-body text-label-lg text-on-surface">Base Finish</span>
            <div className="grid grid-cols-2 gap-3">
              {["Natural European Oak", "Smoked Walnut"].map((finish) => (
                <button
                  key={finish}
                  type="button"
                  onClick={() => setSelectedFinish(finish)}
                  className={`py-2.5 px-4 border font-body text-body-md transition-colors duration-state-change ${
                    selectedFinish === finish
                      ? "border-charcoal bg-surface-bright text-on-surface"
                      : "border-outline-variant bg-transparent text-on-surface-variant hover:border-charcoal"
                  }`}
                >
                  {finish}
                </button>
              ))}
            </div>
          </div>

          {/* Dimensions */}
          <div className="bg-soft-beige/60 p-4 flex items-center justify-between">
            <span className="font-body text-label-lg text-on-surface">Dimensions</span>
            <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
              240W × 98D × 74H cm
            </span>
          </div>

          {/* Quantity & Primary CTAs */}
          <div className="flex flex-col gap-3 pt-2">
            <div className="flex items-center gap-4">
              <div className="inline-flex items-center border border-outline-variant bg-surface-bright">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-11 h-12 flex items-center justify-center text-on-surface hover:bg-soft-beige"
                >
                  −
                </button>
                <span className="w-10 text-center font-body text-body-md tabular-nums">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="w-11 h-12 flex items-center justify-center text-on-surface hover:bg-soft-beige"
                >
                  +
                </button>
              </div>
              <button
                type="button"
                onClick={handleAddToCart}
                className="flex-1 bg-primary text-on-primary h-12 font-body text-label-lg uppercase tracking-wider hover:bg-olive-deep transition-colors duration-state-change"
              >
                <span>Add to Cart</span>
              </button>
            </div>
            <Link
              href="/checkout"
              className="w-full h-12 inline-flex items-center justify-center border border-charcoal text-on-surface font-body text-label-lg uppercase tracking-wider hover:bg-charcoal hover:text-on-primary transition-colors duration-state-change"
            >
              <span>Buy Now</span>
            </Link>
          </div>

          {/* Delivery Availability Checker (PIN code) */}
          <div className="border-t border-outline-variant pt-6 flex flex-col gap-3">
            <label htmlFor="pincode" className="font-body text-label-lg text-on-surface">
              Check Delivery Availability
            </label>
            <div className="flex gap-2">
              <input
                id="pincode"
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                placeholder="Enter 6-digit PIN code (e.g. 400001)"
                className="flex-1 bg-surface-bright border border-outline-variant px-4 py-2.5 rounded-none font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-charcoal focus:ring-0 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => {
                  if (pincode.trim().length >= 6) setPinChecked(true);
                }}
                className="px-5 py-2.5 border border-charcoal font-body text-label-lg uppercase tracking-wider text-on-surface hover:bg-charcoal hover:text-on-primary transition-colors duration-state-change"
              >
                Check
              </button>
            </div>
            {pinChecked && (
              <p className="font-body text-body-md text-olive-deep">
                Complimentary white-glove delivery available in 5–7 business days.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Below Main Section: Specifications, Craftsmanship, Shipping */}
      <section className="border-t border-outline-variant bg-soft-beige/40 py-16 md:py-20">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16 grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="flex flex-col gap-3">
            <h2 className="font-headline text-headline-md text-on-surface">
              Product Specifications
            </h2>
            <dl className="flex flex-col gap-2 font-body text-body-md text-on-surface-variant pt-2">
              <div className="flex justify-between border-b border-outline-variant py-2">
                <dt>Seat Height</dt>
                <dd className="tabular-nums text-on-surface">41 cm</dd>
              </div>
              <div className="flex justify-between border-b border-outline-variant py-2">
                <dt>Seat Depth</dt>
                <dd className="tabular-nums text-on-surface">64 cm</dd>
              </div>
              <div className="flex justify-between border-b border-outline-variant py-2">
                <dt>Frame</dt>
                <dd className="text-on-surface">FSC Kiln-Dried Beech &amp; Oak</dd>
              </div>
              <div className="flex justify-between border-b border-outline-variant py-2">
                <dt>Weight</dt>
                <dd className="tabular-nums text-on-surface">78 kg</dd>
              </div>
            </dl>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="font-headline text-headline-md text-on-surface">
              Materials &amp; Craftsmanship
            </h2>
            <p className="font-body text-body-md text-on-surface-variant pt-2 text-pretty">
              Upholstered in 650gsm Belgian cotton-linen bouclé with a Martindale rub count of 65,000. Cushions combine high-resilience CertiPUR foam with ethically sourced duck down chambers.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="font-headline text-headline-md text-on-surface">
              Shipping &amp; Care
            </h2>
            <p className="font-body text-body-md text-on-surface-variant pt-2 text-pretty">
              Includes complimentary white-glove delivery, in-room placement, and packaging removal across major Indian cities. 14-day home trial and 10-year structural warranty.
            </p>
          </div>
        </div>
      </section>

      {/* Reviews & FAQ */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16 py-16 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-6 flex flex-col gap-6">
          <h2 className="font-headline text-headline-lg text-on-surface">
            Customer Reviews (42)
          </h2>
          <div className="border-t border-outline-variant pt-5 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="font-body text-title-md text-on-surface">
                Meera Kapoor — Mumbai
              </span>
              <span className="font-body text-label-sm text-on-surface-variant">
                Verified Buyer
              </span>
            </div>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              “The proportions are effortlessly architectural. The bouclé feels substantial yet soft, and the oak plinth gives the whole living room a warm anchor.”
            </p>
          </div>
          <div className="border-t border-outline-variant pt-5 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="font-body text-title-md text-on-surface">
                Rohan Deshmukh — Bengaluru
              </span>
              <span className="font-body text-label-sm text-on-surface-variant">
                Verified Buyer
              </span>
            </div>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              “Delivery team assembled it in twenty minutes. Supportive enough for reading, deep enough to lounge.”
            </p>
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col gap-6">
          <h2 className="font-headline text-headline-lg text-on-surface">
            Frequently Asked Questions
          </h2>
          <details className="border-t border-outline-variant pt-4" open>
            <summary className="font-body text-title-md text-on-surface cursor-pointer">
              Are the cushion covers removable?
            </summary>
            <p className="font-body text-body-md text-on-surface-variant pt-2">
              Yes, all seat and back cushion covers feature concealed zippers for professional dry cleaning.
            </p>
          </details>
          <details className="border-t border-outline-variant pt-4">
            <summary className="font-body text-title-md text-on-surface cursor-pointer">
              Can I order fabric swatches before purchasing?
            </summary>
            <p className="font-body text-body-md text-on-surface-variant pt-2">
              Complimentary material swatch kits are dispatched within 48 hours upon request.
            </p>
          </details>
        </div>
      </section>

      {/* Related Products */}
      <section className="border-t border-outline-variant py-16 md:py-20">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16">
          <h2 className="font-headline text-headline-lg text-on-surface mb-10">
            Pairs Well With
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
            <Link href="/products/oslo-modular-sofa" className="group flex flex-col gap-3">
              <div className="aspect-[3/4] bg-surface-container overflow-hidden">
                <img
                  src="https://lh3.googleusercontent.com/aida/ALJJyrBxJ1QB3yX1PHTgHtBGOxx170ks9ClY6nN_aKKqkAnP5ZmTGRmYMWek2PWmUhoLj-3BEpTqrGT5w1bd4J_P96-q6OhrVaZaq8x6m1VoERjaQLGcdiLI0tgSZ_VaEOUH0aVzgWQUaAogmSFYOXxI0JXsFhTr1OsWUkzOctCOgr2I0q3rt5fx5yaxIr-OxJaz9pG5EkAW-Hc59EF8PX6fiH74xdP_fh3fGdPRr6Zz8WKwL7tugmq9wWQM"
                  alt="Arc Oak Coffee Table"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-image-zoom"
                />
              </div>
              <div className="flex justify-between items-start gap-2">
                <span className="font-body text-title-md text-on-surface">
                  Arc Oak Coffee Table
                </span>
                <span className="font-body text-title-md text-on-surface tabular-nums">
                  ₹18,500
                </span>
              </div>
            </Link>
            <Link href="/products/oslo-modular-sofa" className="group flex flex-col gap-3">
              <div className="aspect-[3/4] bg-surface-container overflow-hidden">
                <img
                  src="https://lh3.googleusercontent.com/aida/ALJJyrBoe--HIcZSBCP_EDhl9Hae9lS1ceAxWs9kSKIkA6oxtNuEEbZKCjeim0CCxK4UUO3uk3WpsdUrvrngbZ9xJBPY_3dc4XNBbxJE7kXp8dTHEMybq3CKrEeg2brw2Zx0whrTcVs2GVM3uKikQWpsFJu_jrmCHd0T3uwJBwQn0w0g-rDFVMFImx6kQRhkhZu9L1Z22xJ86ydNlpUR18c5be1yr8XP8bHyhl7zHZ-Tp9B73cjmHU28ovH5roM"
                  alt="Forma Lounge Chair"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-image-zoom"
                />
              </div>
              <div className="flex justify-between items-start gap-2">
                <span className="font-body text-title-md text-on-surface">
                  Forma Lounge Chair
                </span>
                <span className="font-body text-title-md text-on-surface tabular-nums">
                  ₹34,999
                </span>
              </div>
            </Link>
            <Link
              href="/products/oslo-modular-sofa"
              className="group flex flex-col gap-3 col-span-2 md:col-span-1"
            >
              <div className="aspect-[3/4] bg-surface-container overflow-hidden">
                <img
                  src="https://lh3.googleusercontent.com/aida/ALJJyrBYg5k52DMisqCSLg1oV4uyWTGaIojG5o2xN86vZr4fs_JjWZbUbPflG9XaHkMevpyeCZW4FsPR6z7qDpZhZ15oe_2b5SI_1z-pC8Ggl7_Ernsaw7qYOSATsmF738mRTgI7-uKPbBXCnKW20TwcRKJxfrnZbDDPBSOCam-GqLM0kDjPRAM-49as_do5XcEbI-hY_BEd2FH_LGtBZetcZ3gvp07pj3pnM0m1hXQBvFlGqTVIYCK6SwOr"
                  alt="Sora Brass Floor Lamp"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-image-zoom"
                />
              </div>
              <div className="flex justify-between items-start gap-2">
                <span className="font-body text-title-md text-on-surface">
                  Sora Brass Floor Lamp
                </span>
                <span className="font-body text-title-md text-on-surface tabular-nums">
                  ₹14,900
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
