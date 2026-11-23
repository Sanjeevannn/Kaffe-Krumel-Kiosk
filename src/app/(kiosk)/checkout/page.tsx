"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { ROUTES } from "@/constants/routes";
import { useCheckoutStore } from "@/stores/checkout-store";

/** Opens cart review (03 Review & pay). */
export default function CheckoutPage() {
  const router = useRouter();
  const openCart = useCheckoutStore((s) => s.openCart);

  useEffect(() => {
    openCart();
    router.replace(ROUTES.menu);
  }, [openCart, router]);

  return (
    <main className="flex h-full items-center justify-center bg-[#f7f5f0] text-neutral-500">
      Opening checkout…
    </main>
  );
}
