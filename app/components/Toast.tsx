"use client";

import { useStore } from "./StoreProvider";

export function Toast() {
  const { toastMessage } = useStore();

  if (!toastMessage) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 right-6 z-50 bg-charcoal text-on-primary px-6 py-3.5 font-body text-body-md shadow-sm"
    >
      {toastMessage}
    </div>
  );
}
