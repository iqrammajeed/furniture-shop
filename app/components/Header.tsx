"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useStore } from "./StoreProvider";

export function Header() {
  const { bagCount } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-charcoal text-on-primary py-2.5 px-4 text-center">
        <p className="font-body text-label-sm uppercase tracking-widest">
          Complimentary shipping on orders above ₹25,000
        </p>
      </div>

      {/* Global Navigation Header */}
      <header className="sticky top-0 z-40 bg-surface border-b border-outline-variant">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16 h-16 md:h-20 flex items-center justify-between gap-4">
          {/* Left: Mobile Menu + Brand Logo */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 text-on-surface hover:bg-soft-beige transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-[22px]">menu</span>
            </button>
            <Link
              href="/"
              className="font-headline text-headline-md tracking-wider text-on-surface"
            >
              <span>LUNDE</span>
            </Link>
          </div>

          {/* Center: Primary Navigation */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
            <Link
              href="/collections/living-room"
              className="font-body text-label-lg text-on-surface hover:text-olive-deep transition-colors duration-state-change"
            >
              New Arrivals
            </Link>
            <Link
              href="/collections/living-room"
              className="font-body text-label-lg text-on-surface hover:text-olive-deep transition-colors duration-state-change"
            >
              Living
            </Link>
            <Link
              href="/collections/living-room"
              className="font-body text-label-lg text-on-surface hover:text-olive-deep transition-colors duration-state-change"
            >
              Bedroom
            </Link>
            <Link
              href="/collections/living-room"
              className="font-body text-label-lg text-on-surface hover:text-olive-deep transition-colors duration-state-change"
            >
              Dining
            </Link>
            <Link
              href="/collections/living-room"
              className="font-body text-label-lg text-on-surface hover:text-olive-deep transition-colors duration-state-change"
            >
              Lighting
            </Link>
            <Link
              href="/collections/living-room"
              className="font-body text-label-lg text-on-surface hover:text-olive-deep transition-colors duration-state-change"
            >
              Decor
            </Link>
            <Link
              href="/collections/living-room"
              className="font-body text-label-lg text-on-surface hover:text-olive-deep transition-colors duration-state-change"
            >
              Collections
            </Link>
          </nav>

          {/* Right: Utility Icons */}
          <div className="flex items-center gap-1 md:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Search"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full text-on-surface hover:bg-soft-beige transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-[20px]">search</span>
            </button>
            <Link
              href="/about"
              aria-label="Account"
              className="hidden sm:inline-flex items-center justify-center w-10 h-10 rounded-full text-on-surface hover:bg-soft-beige transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-[20px]">person</span>
            </Link>
            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full text-on-surface hover:bg-soft-beige transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-[20px]">favorite</span>
            </Link>
            <Link
              href="/cart"
              aria-label={`Shopping bag with ${bagCount} items`}
              className="relative inline-flex items-center justify-center w-10 h-10 rounded-full text-on-surface hover:bg-soft-beige transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-[20px]">shopping_bag</span>
              <span
                role="status"
                aria-hidden="true"
                className="absolute top-1 right-0.5 inline-flex items-center justify-center min-w-4 h-4 px-1 rounded-full bg-charcoal text-on-primary font-body text-label-sm tabular-nums"
              >
                <span>{bagCount}</span>
              </span>
            </Link>
          </div>
        </div>

        {/* Expandable Search Bar */}
        {searchOpen && (
          <div className="border-t border-outline-variant bg-surface-bright">
            <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16 py-4 flex items-center gap-4">
              <span
                className="material-symbols-outlined text-[20px] text-on-surface-variant"
                aria-hidden="true"
              >
                search
              </span>
              <input
                type="search"
                placeholder="Search sofas, oak dining tables, lighting..."
                className="w-full bg-transparent border-0 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:ring-0 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="text-on-surface-variant hover:text-on-surface"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 bg-charcoal/40"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileMenuOpen(false);
          }}
        >
          <div className="w-80 max-w-full min-h-screen bg-surface p-6 flex flex-col justify-between">
            <div className="flex flex-col gap-6">
              <div className="flex items-center justify-between border-b border-outline-variant pb-4">
                <span className="font-headline text-headline-md text-on-surface">LUNDE</span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close menu"
                  className="w-9 h-9 inline-flex items-center justify-center text-on-surface"
                >
                  <span className="material-symbols-outlined text-[22px]">close</span>
                </button>
              </div>
              <nav className="flex flex-col gap-4">
                <Link
                  href="/collections/living-room"
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-body text-title-md text-on-surface py-1"
                >
                  New Arrivals
                </Link>
                <Link
                  href="/collections/living-room"
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-body text-title-md text-on-surface py-1"
                >
                  Living
                </Link>
                <Link
                  href="/collections/living-room"
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-body text-title-md text-on-surface py-1"
                >
                  Bedroom
                </Link>
                <Link
                  href="/collections/living-room"
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-body text-title-md text-on-surface py-1"
                >
                  Dining
                </Link>
                <Link
                  href="/collections/living-room"
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-body text-title-md text-on-surface py-1"
                >
                  Lighting
                </Link>
                <Link
                  href="/collections/living-room"
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-body text-title-md text-on-surface py-1"
                >
                  Decor
                </Link>
                <Link
                  href="/collections/living-room"
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-body text-title-md text-on-surface py-1"
                >
                  Collections
                </Link>
                <Link
                  href="/about"
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-body text-title-md text-on-surface py-1 border-t border-outline-variant pt-4"
                >
                  About Us
                </Link>
                <Link
                  href="/wishlist"
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-body text-title-md text-on-surface py-1"
                >
                  Wishlist
                </Link>
              </nav>
            </div>
            <p className="font-body text-body-md text-on-surface-variant">
              Complimentary shipping above ₹25,000
            </p>
          </div>
        </div>
      )}
    </>
  );
}
