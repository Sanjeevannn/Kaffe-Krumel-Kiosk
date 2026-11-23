"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { ROUTES } from "@/constants/routes";
import { useCartStore } from "@/stores/cart-store";
import { useCheckoutStore } from "@/stores/checkout-store";

/** Opens payment modal when cart has items. */
export default function PaymentPage() {
  const router = useRouter();
  const itemCount = useCartStore((s) => s.getItemCount());
  const openCart = useCheckoutStore((s) => s.openCart);
  const openPayment = useCheckoutStore((s) => s.openPayment);

  useEffect(() => {
    if (itemCount > 0) {
      openPayment();
    } else {
      openCart();
    }
    router.replace(ROUTES.menu);
  }, [itemCount, openCart, openPayment, router]);

  return (
    <main className="flex h-full items-center justify-center bg-[#f7f5f0] text-neutral-500">
      Opening payment…
    </main>
  );
}
