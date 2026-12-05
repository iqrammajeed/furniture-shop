import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-soft-beige border-t border-outline-variant">
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-outline-variant">
          <div className="md:col-span-4 flex flex-col gap-4">
            <Link
              href="/"
              className="font-headline text-headline-md tracking-wider text-on-surface"
            >
              LUNDE
            </Link>
            <p className="font-body text-body-md text-on-surface-variant max-w-xs">
              Architectural Scandinavian furniture crafted for calm, contemporary living.
            </p>
          </div>

          <div className="md:col-span-5 grid grid-cols-2 gap-6">
            <div className="flex flex-col gap-3">
              <Link href="/about" className="font-body text-body-md text-on-surface hover:text-olive-deep">
                About Us
              </Link>
              <Link href="/about" className="font-body text-body-md text-on-surface hover:text-olive-deep">
                Contact
              </Link>
              <Link
                href="/collections/living-room"
                className="font-body text-body-md text-on-surface hover:text-olive-deep"
              >
                Shipping &amp; Returns
              </Link>
            </div>
            <div className="flex flex-col gap-3">
              <Link
                href="/products/oslo-modular-sofa"
                className="font-body text-body-md text-on-surface hover:text-olive-deep"
              >
                FAQs
              </Link>
              <Link href="/about" className="font-body text-body-md text-on-surface hover:text-olive-deep">
                Privacy Policy
              </Link>
              <Link href="/about" className="font-body text-body-md text-on-surface hover:text-olive-deep">
                Terms &amp; Conditions
              </Link>
            </div>
          </div>

          <div className="md:col-span-3 flex md:justify-end items-start gap-4">
            <a
              href="#instagram"
              aria-label="Instagram"
              className="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center text-on-surface hover:bg-surface-bright transition-colors duration-state-change"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
            <a
              href="#pinterest"
              aria-label="Pinterest"
              className="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center text-on-surface hover:bg-surface-bright transition-colors duration-state-change"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="10"></circle>
                <path d="M8 20l4-9"></path>
                <path d="M10.7 14c.437 1.263 1.43 2 2.55 2c2.071 0 3.75-1.554 3.75-4a5 5 0 1 0-9.7 1.7"></path>
              </svg>
            </a>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-label-sm text-on-surface-variant">
            © 2026 LUNDE Studio. All rights reserved.
          </p>
          <p className="font-body text-label-sm text-on-surface-variant">
            Mumbai · Bengaluru · New Delhi
          </p>
        </div>
      </div>
    </footer>
  );
}
