"use client";

import { CreditCard } from "lucide-react";
import { useState } from "react";

type CheckoutButtonProps = {
  packageId: string;
  templateSlug?: string;
  label?: string;
};

export function CheckoutButton({ packageId, templateSlug = "minimal-ivory", label = "Buy now" }: CheckoutButtonProps) {
  const [isLoading, setIsLoading] = useState(false);

  async function checkout() {
    setIsLoading(true);
    const response = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ packageId, templateSlug }),
    });
    const data = await response.json();

    if (data.url) {
      window.location.href = data.url;
      return;
    }

    setIsLoading(false);
    alert(data.error ?? "Checkout is not configured yet. Add payment keys first.");
  }

  return (
    <button
      type="button"
      onClick={checkout}
      disabled={isLoading}
      className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full bg-stone-950 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-stone-800 focus:outline-none focus:ring-4 focus:ring-stone-950/15 disabled:cursor-not-allowed disabled:opacity-60"
    >
      <CreditCard className="h-4 w-4" />
      {isLoading ? "Opening checkout..." : label}
    </button>
  );
}
