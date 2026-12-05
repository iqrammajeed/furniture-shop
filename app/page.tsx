"use client";

import Link from "next/link";
import { useStore } from "./components/StoreProvider";
import { IMAGES } from "./lib/images";

const categories = [
  {
    name: "Sofas & Sectionals",
    alt: "Sofas and Sectionals",
    image: IMAGES.catSofas,
  },
  {
    name: "Lounge Chairs",
    alt: "Lounge Chairs",
    image: IMAGES.catLoungeChairs,
  },
  {
    name: "Coffee Tables",
    alt: "Coffee Tables",
    image: IMAGES.catCoffeeTables,
  },
  {
    name: "Dining Tables",
    alt: "Dining Tables",
    image: IMAGES.catDiningTables,
  },
  {
    name: "Beds & Bedroom",
    alt: "Beds and Bedroom",
    image: IMAGES.catBeds,
  },
  {
    name: "Lighting",
    alt: "Lighting",
    image: IMAGES.catLighting,
  },
  {
    name: "Storage",
    alt: "Storage",
    image: IMAGES.catStorage,
  },
  {
    name: "Home Accessories",
    alt: "Home Accessories",
    image: IMAGES.catAccessories,
  },
];

const featuredProducts = [
  {
    name: "Oslo Modular Sofa",
    category: "Sofas & Sectionals",
    price: "₹89,999",
    image: IMAGES.osloSofa,
  },
  {
    name: "Forma Lounge Chair",
    category: "Lounge Chairs",
    price: "₹34,999",
    image: IMAGES.formaChair,
  },
  {
    name: "Arc Oak Coffee Table",
    category: "Coffee Tables",
    price: "₹18,500",
    image: IMAGES.arcCoffeeTable,
  },
  {
    name: "Atelier Dining Table",
    category: "Dining Tables",
    price: "₹65,000",
    image: IMAGES.atelierDiningTable,
  },
];

const bestsellers = [
  {
    name: "Kubo Oak Sideboard",
    subtitle: "Natural European Oak",
    price: "₹54,000",
    badge: "Bestseller",
    image: IMAGES.kuboSideboard,
  },
  {
    name: "Sora Brass Floor Lamp",
    subtitle: "Brushed Brass & Linen",
    price: "₹14,900",
    badge: "Bestseller",
    image: IMAGES.soraFloorLamp,
  },
  {
    name: "Oslo Bouclé Ottoman",
    subtitle: "Warm Ivory Bouclé",
    price: "₹22,500",
    badge: "New Arrival",
    image: IMAGES.osloOttoman,
  },
];

export default function HomePage() {
  const { wishlist, quickAdd, toggleWishlist, showToast } = useStore();

  return (
    <>
      {/* 1. Editorial Hero Section */}
      <section className="relative w-full min-h-[560px] md:min-h-[680px] lg:min-h-[760px] flex items-end bg-soft-beige overflow-hidden">
        <img
          src={IMAGES.heroLivingRoom}
          alt="Sunlit contemporary living room with cream bouclé sofa and solid oak coffee table"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/65 to-charcoal/25" />
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 md:px-10 lg:px-16 pb-12 md:pb-20 pt-24">
          <div className="max-w-2xl flex flex-col gap-5">
            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-on-primary text-balance">
              Furniture that feels like home.
            </h1>
            <p className="font-body text-body-lg text-on-primary max-w-prose text-pretty">
              Thoughtfully designed pieces for the way you live.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/collections/living-room"
                className="inline-flex items-center justify-center bg-surface-bright text-charcoal px-8 py-3.5 font-body text-label-lg tracking-wider uppercase transition-colors duration-state-change hover:bg-soft-beige"
              >
                <span>Explore Collection</span>
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center justify-center bg-transparent text-on-primary border border-on-primary px-8 py-3.5 font-body text-label-lg tracking-wider uppercase transition-colors duration-state-change hover:bg-surface-bright hover:text-charcoal"
              >
                <span>Discover Our Story</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Shop by Category (8 Categories) */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16 py-16 md:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 md:mb-12">
          <h2 className="font-headline text-display-md-mobile md:text-display-md text-on-surface">
            Shop by Category
          </h2>
          <Link
            href="/collections/living-room"
            className="font-body text-label-lg uppercase tracking-wider text-on-surface border-b border-charcoal pb-1 self-start md:self-auto hover:text-olive-deep hover:border-olive-deep transition-colors duration-state-change"
          >
            View All Categories
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              href="/collections/living-room"
              className="group flex flex-col gap-3"
            >
              <div className="aspect-[4/3] w-full bg-surface-container overflow-hidden">
                <img
                  src={cat.image}
                  alt={cat.alt}
                  className="w-full h-full object-cover transition-transform duration-image-zoom ease-image-zoom group-hover:scale-105"
                />
              </div>
              <span className="font-body text-title-md text-on-surface">{cat.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Featured Collection */}
      <section className="bg-soft-beige/50 py-16 md:py-24">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 md:mb-12">
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-on-surface">
              Designed for everyday living.
            </h2>
            <Link
              href="/collections/living-room"
              className="font-body text-label-lg uppercase tracking-wider text-on-surface border-b border-charcoal pb-1 self-start md:self-auto hover:text-olive-deep hover:border-olive-deep transition-colors duration-state-change"
            >
              Shop Featured
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-8 items-stretch">
            {featuredProducts.map((product) => {
              const isWishlisted = wishlist.includes(product.name);
              return (
                <article
                  key={product.name}
                  className="group flex flex-col justify-between gap-4 h-full"
                >
                  <div className="flex flex-col gap-4">
                    <div className="relative aspect-[3/4] w-full bg-surface-container overflow-hidden">
                      <Link href="/products/oslo-modular-sofa" className="block w-full h-full">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover transition-transform duration-image-zoom ease-image-zoom group-hover:scale-105"
                        />
                      </Link>
                      <button
                        type="button"
                        onClick={() => toggleWishlist(product.name)}
                        aria-label={`Save ${product.name} to wishlist`}
                        className="absolute top-3 right-3 w-9 h-9 rounded-full bg-surface-bright text-on-surface flex items-center justify-center transition-colors duration-state-change hover:bg-soft-beige"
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
                    <header className="flex flex-col sm:flex-row sm:items-start justify-between gap-1 sm:gap-3">
                      <div className="flex flex-col gap-0.5">
                        <span className="font-body text-label-sm text-on-surface-variant uppercase">
                          {product.category}
                        </span>
                        <Link
                          href="/products/oslo-modular-sofa"
                          className="font-body text-title-md text-on-surface hover:underline"
                        >
                          {product.name}
                        </Link>
                      </div>
                      <span className="font-body text-title-md text-on-surface tabular-nums whitespace-nowrap">
                        {product.price}
                      </span>
                    </header>
                  </div>
                  <footer>
                    <button
                      type="button"
                      onClick={() => quickAdd(product.name)}
                      className="w-full py-2.5 border border-charcoal text-on-surface font-body text-label-lg uppercase tracking-wider transition-colors duration-state-change hover:bg-charcoal hover:text-on-primary"
                    >
                      <span>Quick Add</span>
                    </button>
                  </footer>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Editorial Lifestyle Split Section */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-6 aspect-[3/4] bg-surface-container overflow-hidden">
            <img
              src={IMAGES.editorialSplit}
              alt="Sunlit Scandinavian living and dining room with solid oak furniture"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 flex flex-col gap-6 lg:pl-8">
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-on-surface text-balance">
              Spaces that tell your story.
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              Every piece is thoughtfully crafted to bring together comfort, functionality and timeless design. From kiln-dried European oak to tactile Belgian bouclé, our materials age with quiet grace.
            </p>
            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center justify-center bg-transparent text-on-surface border border-charcoal px-8 py-3.5 font-body text-label-lg tracking-wider uppercase transition-colors duration-state-change hover:bg-charcoal hover:text-on-primary"
              >
                <span>Explore Our Philosophy</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Bestsellers (Horizontal Layout) */}
      <section className="border-t border-outline-variant py-16 md:py-24">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 md:mb-12">
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-on-surface">
              Bestsellers
            </h2>
            <Link
              href="/collections/living-room"
              className="font-body text-label-lg uppercase tracking-wider text-on-surface border-b border-charcoal pb-1 self-start md:self-auto hover:text-olive-deep hover:border-olive-deep transition-colors duration-state-change"
            >
              View All Bestsellers
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {bestsellers.map((item) => (
              <article key={item.name} className="group flex flex-col gap-4">
                <div className="relative aspect-[3/4] w-full bg-surface-container overflow-hidden">
                  <Link href="/products/oslo-modular-sofa" className="block w-full h-full">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-image-zoom ease-image-zoom group-hover:scale-105"
                    />
                  </Link>
                  <span
                    role="status"
                    className="absolute top-3 left-3 inline-flex items-center px-2.5 py-1 bg-olive-deep text-on-olive-deep font-body text-label-sm uppercase tracking-wider"
                  >
                    <span>{item.badge}</span>
                  </span>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-body text-title-md text-on-surface">{item.name}</h3>
                    <p className="font-body text-body-md text-on-surface-variant">
                      {item.subtitle}
                    </p>
                  </div>
                  <span className="font-body text-title-md text-on-surface tabular-nums">
                    {item.price}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Brand Story Section */}
      <section className="bg-soft-beige py-20 md:py-28">
        <div className="max-w-3xl mx-auto px-5 md:px-10 text-center flex flex-col items-center gap-6">
          <h2 className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            Less, but better.
          </h2>
          <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
            We believe great furniture is more than what fills a room. It is what makes a space feel personal, meaningful and timeless.
          </p>
          <div className="pt-2">
            <Link
              href="/about"
              className="inline-flex items-center justify-center bg-primary text-on-primary px-8 py-3.5 font-body text-label-lg tracking-wider uppercase transition-colors duration-state-change hover:bg-olive-deep"
            >
              <span>Our Story</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Newsletter Section */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16 py-16 md:py-24">
        <div className="max-w-xl mx-auto text-center flex flex-col items-center gap-5">
          <h2 className="font-headline text-headline-lg text-on-surface">
            Make room for inspiration.
          </h2>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            Join our community for new collections, design inspiration and exclusive updates.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              showToast("Thank you for subscribing to LUNDE.");
            }}
            className="w-full flex flex-col sm:flex-row items-center gap-3 pt-2"
          >
            <input
              type="email"
              required
              placeholder="Enter your email address"
              aria-label="Email address"
              className="flex-1 w-full bg-surface-bright border border-outline-variant px-4 py-3 rounded-none font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-charcoal focus:ring-0 focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center bg-primary text-on-primary px-8 py-3.5 rounded-none font-body text-label-lg tracking-wider uppercase transition-colors duration-state-change hover:bg-olive-deep"
            >
              <span>Subscribe</span>
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
