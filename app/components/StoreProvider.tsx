"use client";

import React, { createContext, useContext, useState, useRef, useCallback } from "react";

interface StoreContextType {
  bagCount: number;
  wishlist: string[];
  toastMessage: string | null;
  quickAdd: (name: string) => void;
  toggleWishlist: (name: string) => void;
  showToast: (msg: string) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [bagCount, setBagCount] = useState(2);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    timerRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 2600);
  }, []);

  const quickAdd = useCallback(
    (name: string) => {
      setBagCount((prev) => prev + 1);
      showToast(`${name} added to your shopping bag`);
    },
    [showToast]
  );

  const toggleWishlist = useCallback(
    (name: string) => {
      setWishlist((prev) => {
        const exists = prev.includes(name);
        const next = exists ? prev.filter((item) => item !== name) : [...prev, name];
        showToast(exists ? `Removed ${name} from wishlist` : `Saved ${name} to wishlist`);
        return next;
      });
    },
    [showToast]
  );

  return (
    <StoreContext.Provider
      value={{ bagCount, wishlist, toastMessage, quickAdd, toggleWishlist, showToast }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used within a StoreProvider");
  }
  return ctx;
}
