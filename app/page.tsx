"use client";

import Link from "next/link";
import { useStore } from "./components/StoreProvider";

const categories = [
  {
    name: "Sofas & Sectionals",
    alt: "Sofas and Sectionals",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrANfAWgj3Dhtp5RkcT66rBTpJsVh1SoBPh9AnYg9Vr1WL3HB8CpxTSWQND4bn4P46jUI1jQ4DRLH7m8-d2wOA02HQvSFeQ_rcQH-GUMF5bu0S08OF60MurH_o6HVh-55LrJOTsi3wlICgfFk4h0e3xYrUhScoYpqYqIgznBpHWpooarnixryhNBvjOfrDUpeuS0LNxmDer0KJWV7z0C5Oq1DUyGtG7HbchISBMFhEeH1_-G",
  },
  {
    name: "Lounge Chairs",
    alt: "Lounge Chairs",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrDTYMuK-x3mJXWlchELREyyITtLFEyXuxaW7Gh8H-Ugu3PZen2Ivz0hp2TXApRDtGV-PlzTIBh3v8JtILGup489v_qJLHwUP3MD58HvHcYG9hroSjZ6NkTva3LQIF3zFqmOtD3XC7bHI0jcRL9mpbIohTHTYwqAyZ-ESDsbJwbDSGU9seiVX9C3kvLV7E1r0SGepr1T5VF6jdtZgxl58KDGJ2-7uDZMCfVpmYqKcYpqFu8qfmUNrgeipgt7",
  },
  {
    name: "Coffee Tables",
    alt: "Coffee Tables",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrD4OKkPzXA2lkrqOrzaouGHCKCtGPkZJVPWPK61W8NxF3RR0nVG1-rVkKUKYbK5X7LpX32uytedCWqybMaxFYlULAwH8nr9q7FqQjeN5bJRFDrY1oQRIHC_tCIgdKs3cRbl6siCJEZzPwBuewTjZjA3Az1pfZLzvy9RphzFn13lh44YC297LYs-e5ckwiqXxm-n_vE2siXglMDu2pLTj5asn-ZUxrm9hnaod8JUw2FkFJEb4LSwEEoSACP5",
  },
  {
    name: "Dining Tables",
    alt: "Dining Tables",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrDSyqAxMjnguqCCGJV3GhNeOLF1EuIlu-UObV2nyGKwj3MFkcoy8U4-zkC-nj5-cXlON0P5UGl5bZtp4JaRDfqOvBF3ZmMFbj0d2jtvBHusnXY2jnMJ5LDVCMPebbzyXSx4XfYgk1e3hTk4Auky80AXacDY5MXg0HbRT70wZSe8Cjr8B4fVF4gS12lucbtYuQ3Vobk4kJDXAYzohFKfdepi_xzNOQqrOIGPeG-8yTgjePvOM1_xMVsLea0",
  },
  {
    name: "Beds & Bedroom",
    alt: "Beds and Bedroom",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrDuAoC4SESR1RVx2GJ9VNvQe70B4bR5_b63gLInnCY-f1vcC5IdFAreURizrcQp0zoR-6RRM_T_u0vr9nXe5fomnasK0-tY_d0wLs0L7CwqpShjbDWBvKbmYnNLuCVglv06q7bBg4s47ecF8O4z3lMWebv_yJqZGM9eVYMw-1cQN-c8j3JviwKS7lkAXfWQNOCoTewqJYbT5e4xAxqVbkuDT7gqQHTHp144S2qWoBLmKIk",
  },
  {
    name: "Lighting",
    alt: "Lighting",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrAs7tn-_4q6YYUIRfouxn4iB01jf0hbj4TW-TwC4mVI5yPwapmvyCJLTQyurmFYp6Jp4Kc0TwhJM4FHY2CaAneJm5DYtRTP2dDNn7yOug-lpfN3JaXbZspoNV6pJUscN_X-xVFeE4NATqvzJue3zNsZOi0uep7yEMeMMGdAid83fKZCJa7oSYu9i8yS1UclrEd7DprXOFgpax3JIru9XRG5x7IwQyIrJlQ5rs_sTMNXHZVrXKLT",
  },
  {
    name: "Storage",
    alt: "Storage",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrAAWz-YYbD4YVidA_u40bV9yq5UXG8Hsajon8R4DM1JKS-ULbW5fREFpjg6EbO8Ye4MTCN82XYf0hZFS480tkxDfXpZif6765BfMVXJQ__y0Y-kGY4Fu2j4NhWJm0ccuL-icvvFxRX-IiXW0nZpDncj12MA6k5Rf-In3QBZjrXGh0e17F6PK9w2GO-C50xKeUzI4cywOkN7ntPFnWehRQNaxcHjtrtf2Ls3ncJUFnwTbScYmw",
  },
  {
    name: "Home Accessories",
    alt: "Home Accessories",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrCjoRYZo4-mCPQekQdsI5Nc0BEHUdxvJZ4X6m_5KdL4x8rD0W3oB34F8to-xBzx_vtxooo8uZFZi9B_0p1PaM4xSH232rBLQmja7ufx_S-ZVXHqozJypTVi7AVQMEQ6NE7AstnAQy-DOIuuxoZlmvbj45LXmTLbje3pH0HvEgiy6DPGEyDtPU9k5fufoRQ9shKjSBmKT3J96hgIdeTdqRMzGcrSHmYqsoLAM-ltfI3p465x6AtpdtYL",
  },
];

const featuredProducts = [
  {
    name: "Oslo Modular Sofa",
    category: "Sofas & Sectionals",
    price: "₹89,999",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrDVM02faw4q-EdNC4k3rsg9iKXBsQgR0vhgpsXhy05OTBKycWsvwuMJxs7s-_izM6yWfS1o25DdGpGxpbpr1Ss84wOzRBAu-4Z3ym3bv7p7RD2BcHsp6I8toPpe48B6t3FX4Hm-pYULS2TiWDkUDdLfoaUD312aJ7L5Xmll-KCWmQsbLrRUjuPl48dpWakikKG4xRJOvT2IxnInrarafJ6rkOm2t8FHkaoyyp-gOsMPKnZAaB4osH8",
  },
  {
    name: "Forma Lounge Chair",
    category: "Lounge Chairs",
    price: "₹34,999",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrBoe--HIcZSBCP_EDhl9Hae9lS1ceAxWs9kSKIkA6oxtNuEEbZKCjeim0CCxK4UUO3uk3WpsdUrvrngbZ9xJBPY_3dc4XNBbxJE7kXp8dTHEMybq3CKrEeg2brw2Zx0whrTcVs2GVM3uKikQWpsFJu_jrmCHd0T3uwJBwQn0w0g-rDFVMFImx6kQRhkhZu9L1Z22xJ86ydNlpUR18c5be1yr8XP8bHyhl7zHZ-Tp9B73cjmHU28ovH5roM",
  },
  {
    name: "Arc Oak Coffee Table",
    category: "Coffee Tables",
    price: "₹18,500",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrBxJ1QB3yX1PHTgHtBGOxx170ks9ClY6nN_aKKqkAnP5ZmTGRmYMWek2PWmUhoLj-3BEpTqrGT5w1bd4J_P96-q6OhrVaZaq8x6m1VoERjaQLGcdiLI0tgSZ_VaEOUH0aVzgWQUaAogmSFYOXxI0JXsFhTr1OsWUkzOctCOgr2I0q3rt5fx5yaxIr-OxJaz9pG5EkAW-Hc59EF8PX6fiH74xdP_fh3fGdPRr6Zz8WKwL7tugmq9wWQM",
  },
  {
    name: "Atelier Dining Table",
    category: "Dining Tables",
    price: "₹65,000",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrD9mwzK62rMDLjpLdviyu780OtrqSe94yLj9nSRBanlGSPa2WQGmzBARzfRh7LkNRUD8qgSRAP_9qiFHqRHRk7QV3PWrAuKC3PhYN2I-8ji4Rb7PGlZu_ICXz0lcgpjoM1utJVoN_einSm4h7VBNQeQBfuzE1hx6eP50rgNpx6xw3EPAlslSm-DIWV1LVh5BdJa0V--S3gOMfm6bs9DzifqeoYhV26WMZSCuVsSFefSAjCbbFcNP53rkchieFg",
  },
];

const bestsellers = [
  {
    name: "Kubo Oak Sideboard",
    subtitle: "Natural European Oak",
    price: "₹54,000",
    badge: "Bestseller",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrD8xeyvpKqhcRLY55kUKOC8E4I9GOEUvw0okIROiH9RLhogSrROu0AqBeeEdWKAx7SQwW2K3BCCJjAOwICK1enzgpVHq8_1HvVAf2yzTF7j1UPp5yDKUdJ4RJWMJRNti1DCSKr0rddMy7O6rqYoh7Njvd2_9nGP8BulY74Szi9m2eC-uteiVkfwIMFcyRhLy7F32I_u7ehzXpS11OHgat8tXW_EqE46wfACOc-tDYfkMnwL052TKtaoQMHPUqE",
  },
  {
    name: "Sora Brass Floor Lamp",
    subtitle: "Brushed Brass & Linen",
    price: "₹14,900",
    badge: "Bestseller",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrBYg5k52DMisqCSLg1oV4uyWTGaIojG5o2xN86vZr4fs_JjWZbUbPflG9XaHkMevpyeCZW4FsPR6z7qDpZhZ15oe_2b5SI_1z-pC8Ggl7_Ernsaw7qYOSATsmF738mRTgI7-uKPbBXCnKW20TwcRKJxfrnZbDDPBSOCam-GqLM0kDjPRAM-49as_do5XcEbI-hY_BEd2FH_LGtBZetcZ3gvp07pj3pnM0m1hXQBvFlGqTVIYCK6SwOr",
  },
  {
    name: "Oslo Bouclé Ottoman",
    subtitle: "Warm Ivory Bouclé",
    price: "₹22,500",
    badge: "New Arrival",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrBlcONvWIZJqETJWvLO9wLGwYOuVATi69ZdhfoAHU5SamMr6YUg8JBUAb2bvNGzOpt6_NvgTfJayAoSxAIKU00vN8TMnWToGm7y376yCKMAUTRoSSi3uAirv76qhC3LmvkhVg6wmRJLzLZz68x3WnaX-NzlFLsMs-uiAsH0RVQOyWjYg7sCXurckmegdYFQXb5YEH5rYmuhGfgF-Kpj3EsZaEAjkGY4id9DeeWFQ2DJsy8dmzdjPb1JrQ8LjTRi",
  },
];

export default function HomePage() {
  const { wishlist, quickAdd, toggleWishlist, showToast } = useStore();

  return (
    <>
      {/* 1. Editorial Hero Section */}
      <section className="relative w-full min-h-[560px] md:min-h-[680px] lg:min-h-[760px] flex items-end bg-soft-beige overflow-hidden">
        <img
          src="https://lh3.googleusercontent.com/aida/ALJJyrCOjZN5chSTHrFsqZVI7DJFBNaqPDQ_RO46Krd9TFA5c8T04uq3flFuauUFcmOuSIwSCKZFuw_Cz5tqiJLHlpNa9xniK5R8TkRmOZ7k3vHWp25oQGEXiPx-zfZ-euSuP0TJCCdn0aCIzsNYDyYGFEEQ9p78NEpUtazH8FFkvcBpXDbviioyiA64XS5YDdEDPhrQV5V3S7fOznmniXeaQm7TjZbl8C8Zsbnfdc5QhmiayBp-LjAxkybSWfg"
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
              src="https://lh3.googleusercontent.com/aida/ALJJyrBeYG5a6jAfb_HmInaKL4HoPaDvV_wpsDhmyH1yyHeDH_uvycakb4_w3NLWJPTfB3dBn354vNOgQdKB_TIPuO3d2RSEURnOZ_hkKBiMgF15qfXyktV6YmtwbKkUJiTCC9JdwIevSZAJqr1TdKR1c4_3dUIiSbOh_v0WeXj0P_JnHFwNJP7DB-NPPR2zTovS8X3D35eM0_JhKjKfDiB3xAKEzQxnFxWz2bBCl9Gi_6OtWg4Z2sc2qnMixQ"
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
