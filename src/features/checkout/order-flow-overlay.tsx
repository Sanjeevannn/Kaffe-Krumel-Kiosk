"use client";

import { useCallback } from "react";
import { useRouter } from "next/navigation";
import { CartModal } from "@/features/cart/cart-modal";
import { PaymentModal } from "@/features/payment/payment-modal";
import { PaymentSuccessModal } from "@/features/payment/payment-success-modal";
import { ROUTES } from "@/constants/routes";
import { useCartStore } from "@/stores/cart-store";
import { useCheckoutStore } from "@/stores/checkout-store";
import { useMenuStore } from "@/stores/menu-store";

export function OrderFlowOverlay() {
  const router = useRouter();
  const step = useCheckoutStore((s) => s.step);
  const openPayment = useCheckoutStore((s) => s.openPayment);
  const openSuccess = useCheckoutStore((s) => s.openSuccess);
  const close = useCheckoutStore((s) => s.close);
  const subtotal = useCartStore((s) => s.getSubtotal());
  const clearCart = useCartStore((s) => s.clearCart);
  const clearSelection = useMenuStore((s) => s.clearSelection);

  const handleSuccess = useCallback(() => {
    openSuccess();
  }, [openSuccess]);

  const handleNewOrder = () => {
    clearCart();
    clearSelection();
    close();
    router.push(ROUTES.home);
  };

  if (step === "closed") return null;

  if (step === "cart") {
    return (
      <CartModal
        onClose={close}
        onContinue={close}
        onProceed={openPayment}
      />
    );
  }

  if (step === "payment") {
    return (
      <PaymentModal
        amount={subtotal}
        onClose={close}
        onSuccess={handleSuccess}
      />
    );
  }

  return (
    <PaymentSuccessModal onClose={close} onNewOrder={handleNewOrder} />
  );
}
