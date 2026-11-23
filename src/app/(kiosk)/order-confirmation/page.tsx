"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { ROUTES } from "@/constants/routes";
import { useCheckoutStore } from "@/stores/checkout-store";

/** Opens payment success confirmation. */
export default function OrderConfirmationPage() {
  const router = useRouter();
  const openSuccess = useCheckoutStore((s) => s.openSuccess);

  useEffect(() => {
    openSuccess();
    router.replace(ROUTES.menu);
  }, [openSuccess, router]);

  return (
    <main className="flex h-full items-center justify-center bg-[#f7f5f0] text-neutral-500">
      Opening confirmation…
    </main>
  );
}
