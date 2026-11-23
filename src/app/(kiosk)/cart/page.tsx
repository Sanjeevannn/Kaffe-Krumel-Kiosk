"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { ROUTES } from "@/constants/routes";
import { useCheckoutStore } from "@/stores/checkout-store";

/**
 * Cart route opens the shared cart modal overlay.
 */
export default function CartPage() {
  const router = useRouter();
  const openCart = useCheckoutStore((s) => s.openCart);

  useEffect(() => {
    openCart();
    router.replace(ROUTES.menu);
  }, [openCart, router]);

  return (
    <main className="flex h-full items-center justify-center bg-[#f7f5f0] text-neutral-500">
      Opening cart…
    </main>
  );
}
