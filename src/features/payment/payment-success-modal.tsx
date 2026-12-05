"use client";

import { Check, X } from "lucide-react";
import { ModalShell } from "@/components/common/modal-shell";

interface PaymentSuccessModalProps {
  orderId?: string | null;
  onClose: () => void;
  onNewOrder: () => void;
}

export function PaymentSuccessModal({
  orderId,
  onClose,
  onNewOrder,
}: PaymentSuccessModalProps) {
  return (
    <ModalShell onBackdropClick={onClose} className="max-w-[720px]">
      <div className="flex min-h-0 flex-col overflow-y-auto px-[var(--kiosk-pad-x)] pb-[var(--kiosk-pad-y)] pt-[var(--kiosk-pad-y)]">
        <div className="flex justify-end">
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="rounded-lg p-2 text-[#00562C] transition active:scale-95"
          >
            <X className="size-7" strokeWidth={2.25} />
          </button>
        </div>

        <div className="mt-2 flex flex-col items-center rounded-[24px] bg-white px-8 py-14 shadow-[0_8px_28px_rgba(0,0,0,0.05)]">
          <div className="flex size-24 items-center justify-center rounded-full bg-[#22c55e] text-white shadow-[0_8px_24px_rgba(34,197,94,0.35)]">
            <Check className="size-12" strokeWidth={3} />
          </div>
          <h2 className="mt-8 text-center text-[32px] font-bold text-[#00562C]">
            Payment Successful!
          </h2>
          <p className="mt-3 text-center text-[17px] text-neutral-600">
            Your order has been placed. Thank you!
          </p>
          {orderId ? (
            <p className="mt-2 text-center text-[15px] font-semibold text-[#00562C]">
              {orderId}
            </p>
          ) : null}
        </div>

        <button
          type="button"
          onClick={onNewOrder}
          className="mt-8 h-[64px] w-full rounded-full bg-[#00562C] text-[20px] font-semibold text-white shadow-[0_8px_24px_rgba(0,86,44,0.28)] transition active:scale-[0.99]"
        >
          New Order
        </button>
      </div>
    </ModalShell>
  );
}
