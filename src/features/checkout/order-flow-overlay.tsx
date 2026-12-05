"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { CartModal } from "@/features/cart/cart-modal";
import { PaymentModal } from "@/features/payment/payment-modal";
import { PaymentSuccessModal } from "@/features/payment/payment-success-modal";
import { ROUTES } from "@/constants/routes";
import { cartToCheckoutItems, ordersService } from "@/services/orders.service";
import { useCartStore } from "@/stores/cart-store";
import { useCheckoutStore } from "@/stores/checkout-store";
import { useMenuStore } from "@/stores/menu-store";
import axios from "axios";

export function OrderFlowOverlay() {
  const router = useRouter();
  const step = useCheckoutStore((s) => s.step);
  const fulfillmentType = useCheckoutStore((s) => s.fulfillmentType);
  const lastOrderId = useCheckoutStore((s) => s.lastOrderId);
  const openPayment = useCheckoutStore((s) => s.openPayment);
  const openSuccess = useCheckoutStore((s) => s.openSuccess);
  const close = useCheckoutStore((s) => s.close);
  const items = useCartStore((s) => s.items);
  const subtotal = useCartStore((s) => s.getSubtotal());
  const clearCart = useCartStore((s) => s.clearCart);
  const clearSelection = useMenuStore((s) => s.clearSelection);
  const [payError, setPayError] = useState<string | null>(null);

  const handleSuccess = useCallback(async () => {
    const live = items.length > 0 && items.every((item) => item.source === "api");
    if (!live) {
      openSuccess();
      return;
    }
    try {
      setPayError(null);
      const result = await ordersService.checkout({
        fulfillmentType,
        ...cartToCheckoutItems(items),
      });
      openSuccess(result.orderId);
    } catch (err) {
      const message = axios.isAxiosError(err)
        ? (err.response?.data as { message?: string } | undefined)?.message ||
          err.message
        : "Checkout failed.";
      setPayError(message);
      throw err;
    }
  }, [fulfillmentType, items, openSuccess]);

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
        onProceed={() => {
          setPayError(null);
          openPayment();
        }}
      />
    );
  }

  if (step === "payment") {
    return (
      <PaymentModal
        amount={subtotal}
        error={payError}
        onClose={close}
        onSuccess={handleSuccess}
      />
    );
  }

  return (
    <PaymentSuccessModal
      orderId={lastOrderId}
      onClose={close}
      onNewOrder={handleNewOrder}
    />
  );
}
