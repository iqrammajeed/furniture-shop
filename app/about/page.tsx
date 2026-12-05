import Link from "next/link";

export default function AboutPage() {
  return (
    <>
      {/* Editorial Masthead */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16 pt-14 md:pt-24 pb-12">
        <div className="max-w-3xl flex flex-col gap-6">
          <span className="font-body text-label-sm uppercase tracking-widest text-olive-deep">
            Our Philosophy
          </span>
          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            Architecture for everyday quiet.
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
            Founded in 2019, LUNDE designs contemporary furniture rooted in Scandinavian proportion, honest joinery, and natural materials that soften with age.
          </p>
        </div>
      </section>

      {/* Wide Architectural Photograph */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16 pb-16 md:pb-24">
        <div className="aspect-[16/9] w-full bg-surface-container overflow-hidden">
          <img
            src="https://lh3.googleusercontent.com/aida/ALJJyrBr6WFfVkQaFRmsaHKw1hmQgCUALZdV1aKCTyqz2KR9giXO0cLoCbKvnWfo3dcW7B2XJFIf09Cq6RCHd8g9_DOwOqBFO3E18tgg9sNalaqVfBetLyCmaRCQGM5dFh5ZIfEC5Ba0s68huY7-CwXRTysh14jGFwJsBRcnU3TtmKZoilyXQwz3DYtEKlts4PcVtxUDzeJ_i3O_aKxGupbHt_5NGHEVO8caSO1KTUPnGC7BORI4b6zEZA"
            alt="LUNDE architectural furniture design studio and showroom"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Design Principles */}
      <section className="bg-soft-beige/60 py-16 md:py-24">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16">
          <h2 className="font-headline text-display-md-mobile md:text-display-md text-on-surface mb-12">
            Design Principles
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="flex flex-col gap-3 border-t border-outline-variant pt-6">
              <h3 className="font-headline text-headline-md text-on-surface">
                Restrained Proportion
              </h3>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                We remove every decorative flourish until only structural clarity and tactile comfort remain.
              </p>
            </div>
            <div className="flex flex-col gap-3 border-t border-outline-variant pt-6">
              <h3 className="font-headline text-headline-md text-on-surface">
                Honest Craftsmanship
              </h3>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Mortise-and-tenon oak joinery and hand-tailored upholstery built to outlast seasonal trends.
              </p>
            </div>
            <div className="flex flex-col gap-3 border-t border-outline-variant pt-6">
              <h3 className="font-headline text-headline-md text-on-surface">
                Traceable Materials
              </h3>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                100% FSC-certified timber, OEKO-TEX® certified Belgian linens, and zero-VOC natural oil finishes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Materials & Sustainability Split */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-6 aspect-[3/4] bg-surface-container overflow-hidden">
          <img
            src="https://lh3.googleusercontent.com/aida/ALJJyrBeYG5a6jAfb_HmInaKL4HoPaDvV_wpsDhmyH1yyHeDH_uvycakb4_w3NLWJPTfB3dBn354vNOgQdKB_TIPuO3d2RSEURnOZ_hkKBiMgF15qfXyktV6YmtwbKkUJiTCC9JdwIevSZAJqr1TdKR1c4_3dUIiSbOh_v0WeXj0P_JnHFwNJP7DB-NPPR2zTovS8X3D35eM0_JhKjKfDiB3xAKEzQxnFxWz2bBCl9Gi_6OtWg4Z2sc2qnMixQ"
            alt="Natural oak and linen interior composition"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="lg:col-span-6 flex flex-col gap-6">
          <h2 className="font-headline text-display-md-mobile md:text-display-md text-on-surface">
            Materials &amp; Sustainability
          </h2>
          <p className="font-body text-body-lg text-on-surface-variant text-pretty">
            Every LUNDE piece begins in sustainably managed European forests and family-run weaving mills. By producing in small batches and offering replaceable cushion covers, we extend the life of each object across decades.
          </p>
          <div className="border-t border-outline-variant pt-6 flex flex-col gap-2">
            <h3 className="font-body text-title-lg text-on-surface">Our Mission</h3>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              To bring calm, architectural permanence to modern Indian homes through objects crafted with care.
            </p>
          </div>
          <div className="pt-2">
            <Link
              href="/collections/living-room"
              className="inline-flex items-center justify-center bg-primary text-on-primary px-8 py-3.5 font-body text-label-lg uppercase tracking-wider hover:bg-olive-deep transition-colors duration-state-change"
            >
              Explore the Collection
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
