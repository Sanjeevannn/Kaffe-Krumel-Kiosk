"use client";

import { ShoppingBag, X } from "lucide-react";
import { ModalShell } from "@/components/common/modal-shell";
import { formatCurrency } from "@/lib/format";
import { cn } from "@/lib/utils";
import { useCartStore } from "@/stores/cart-store";
import { useCheckoutStore } from "@/stores/checkout-store";
import { CartLineItem } from "./cart-line-item";
import { EmptyCartIllustration } from "./empty-cart-illustration";

interface CartModalProps {
  onClose: () => void;
  onContinue: () => void;
  onProceed: () => void;
}

export function CartModal({ onClose, onContinue, onProceed }: CartModalProps) {
  const items = useCartStore((s) => s.items);
  const clearCart = useCartStore((s) => s.clearCart);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const subtotal = useCartStore((s) => s.getSubtotal());
  const fulfillmentType = useCheckoutStore((s) => s.fulfillmentType);
  const setFulfillmentType = useCheckoutStore((s) => s.setFulfillmentType);
  const isEmpty = items.length === 0;

  return (
    <ModalShell onBackdropClick={onClose}>
      <div className="flex min-h-0 flex-1 flex-col px-[var(--kiosk-pad-x)] pb-[var(--kiosk-pad-y)] pt-[var(--kiosk-pad-y)]">
        <header className="flex shrink-0 items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex size-12 items-center justify-center rounded-full bg-[#00562C] text-white">
              <ShoppingBag className="size-6" />
            </div>
            <h2 className="text-[24px] font-bold text-[#1a1a1a]">Your Cart</h2>
          </div>
          <button
            type="button"
            aria-label="Close cart"
            onClick={onClose}
            className="rounded-lg p-2 text-[#00562C] transition active:scale-95"
          >
            <X className="size-7" strokeWidth={2.25} />
          </button>
        </header>

        <div className="mt-6 flex items-center justify-between">
          <p className="text-[16px] font-semibold text-[#1a1a1a]">Order list</p>
          <button
            type="button"
            onClick={clearCart}
            disabled={isEmpty}
            className="text-[15px] font-semibold text-red-500 disabled:opacity-40"
          >
            Clear Cart
          </button>
        </div>

        <div className="mt-4 min-h-0 flex-1 overflow-y-auto overscroll-contain">
          {isEmpty ? (
            <div className="flex h-full min-h-[320px] flex-col items-center justify-center px-4 text-center">
              <EmptyCartIllustration />
              <p className="mt-6 text-[16px] text-neutral-400">
                You have no active orders right now.
              </p>
            </div>
          ) : (
            <div className="space-y-3 pb-3">
              {items.map((item) => (
                <CartLineItem
                  key={item.lineId}
                  item={item}
                  onIncrease={() =>
                    updateQuantity(item.lineId, item.quantity + 1)
                  }
                  onDecrease={() =>
                    updateQuantity(item.lineId, item.quantity - 1)
                  }
                  onRemove={() => removeItem(item.lineId)}
                />
              ))}
            </div>
          )}
        </div>

        <div className="mt-4 shrink-0 rounded-[20px] border border-[#00562C]/25 bg-white px-5 py-4">
          <div className="flex items-center justify-between">
            <span className="text-[16px] font-medium text-[#1a1a1a]">
              Subtotal:
            </span>
            <span className="text-[18px] font-bold text-[#1a1a1a]">
              {formatCurrency(subtotal)}
            </span>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setFulfillmentType("dine_in")}
              className={cn(
                "h-[48px] rounded-[14px] text-[15px] font-semibold transition",
                fulfillmentType === "dine_in"
                  ? "bg-[#00562C] text-white"
                  : "bg-[#efebe3] text-neutral-500",
              )}
            >
              Dine in
            </button>
            <button
              type="button"
              onClick={() => setFulfillmentType("takeaway")}
              className={cn(
                "h-[48px] rounded-[14px] text-[15px] font-semibold transition",
                fulfillmentType === "takeaway"
                  ? "bg-[#00562C] text-white"
                  : "bg-[#efebe3] text-neutral-500",
              )}
            >
              Takeaway
            </button>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={onContinue}
              className="h-[56px] rounded-[14px] bg-[#efebe3] text-[16px] font-semibold text-neutral-500 transition active:scale-[0.99]"
            >
              Continue Ordering
            </button>
            <button
              type="button"
              onClick={onProceed}
              disabled={isEmpty}
              className="h-[56px] rounded-[14px] bg-[#00562C] text-[16px] font-semibold text-white transition active:scale-[0.99] disabled:opacity-40"
            >
              Proceed Order
            </button>
          </div>
        </div>
      </div>
    </ModalShell>
  );
}
