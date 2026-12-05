"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, CreditCard, Hand, X } from "lucide-react";
import { ModalShell } from "@/components/common/modal-shell";
import { formatCurrency } from "@/lib/format";
import { cn } from "@/lib/utils";

type PaymentPhase = "ready" | "processing" | "approved";

interface PaymentModalProps {
  amount: number;
  error?: string | null;
  onClose: () => void;
  onSuccess: () => void | Promise<void>;
}

export function PaymentModal({ amount, error, onClose, onSuccess }: PaymentModalProps) {
  const [phase, setPhase] = useState<PaymentPhase>("ready");
  const [progress, setProgress] = useState(12);

  useEffect(() => {
    if (phase !== "processing") return;

    setProgress(12);
    const start = Date.now();
    const duration = 1600;

    const tick = window.setInterval(() => {
      const ratio = Math.min(1, (Date.now() - start) / duration);
      setProgress(12 + ratio * 88);
      if (ratio >= 1) {
        window.clearInterval(tick);
        setPhase("approved");
      }
    }, 32);

    return () => window.clearInterval(tick);
  }, [phase]);

  useEffect(() => {
    if (phase !== "approved") return;
    const timer = window.setTimeout(() => {
      void Promise.resolve(onSuccess()).catch(() => {
        setPhase("ready");
      });
    }, 1100);
    return () => window.clearTimeout(timer);
  }, [phase, onSuccess]);

  const startSwipe = () => {
    if (phase !== "ready") return;
    setPhase("processing");
  };

  return (
    <ModalShell onBackdropClick={onClose} className="max-w-[720px]">
      <div className="flex min-h-0 flex-col overflow-y-auto px-[var(--kiosk-pad-x)] pb-[var(--kiosk-pad-y)] pt-[var(--kiosk-pad-y)]">
        <header className="flex items-center justify-between">
          <h2 className="text-[26px] font-bold text-[#1a1a1a]">Payment</h2>
          <button
            type="button"
            aria-label="Close payment"
            onClick={onClose}
            className="rounded-lg p-2 text-[#00562C] transition active:scale-95"
          >
            <X className="size-7" strokeWidth={2.25} />
          </button>
        </header>

        <div className="mt-10 flex flex-col items-center">
          <div className="flex w-full max-w-[280px] flex-col items-center rounded-[22px] bg-white px-8 py-10 shadow-[0_8px_28px_rgba(0,0,0,0.06)]">
            <CreditCard className="size-14 text-[#00562C]" strokeWidth={1.75} />
            <p className="mt-4 text-[18px] font-semibold text-[#00562C]">
              Card payment
            </p>
          </div>

          <p className="mt-8 text-center text-[17px] text-neutral-600">
            Swipe your card to complete the order
          </p>

          <div className="mt-5 rounded-full bg-[#e2ede1] px-6 py-2.5 text-[20px] font-bold text-[#00562C]">
            {formatCurrency(amount)}
          </div>
          {error ? (
            <p className="mt-4 text-center text-[15px] font-medium text-red-500">
              {error}
            </p>
          ) : null}
        </div>

        <button
          type="button"
          onClick={startSwipe}
          disabled={phase !== "ready"}
          className={cn(
            "mt-10 w-full rounded-[24px] border-2 border-dashed border-[#00562C]/45 bg-transparent px-6 py-6 text-left transition",
            phase === "ready" && "active:scale-[0.99]",
          )}
        >
          {phase === "ready" ? (
            <div className="flex flex-col items-center gap-4">
              <div className="flex items-center gap-3 text-[#00562C]">
                <Hand className="size-8" />
                <span className="text-[20px] font-semibold">Swipe card</span>
              </div>
              <div className="h-3 w-full max-w-[280px] overflow-hidden rounded-full bg-[#00562C]/15">
                <div className="h-full w-[18%] rounded-full bg-[#00562C]" />
              </div>
              <p className="text-[15px] text-neutral-400">Ready</p>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-4">
              <div className="flex items-center gap-2 text-[#1f8a4c]">
                <CheckCircle2 className="size-6" />
                <span className="text-[18px] font-semibold">Approved</span>
              </div>
              <div className="h-3 w-full max-w-[320px] overflow-hidden rounded-full bg-[#00562C]/15">
                <div
                  className="h-full rounded-full bg-[#00562C] transition-[width] duration-75"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex items-center gap-2 text-[#1f8a4c]">
                <CheckCircle2 className="size-5" />
                <span className="text-[16px] font-semibold">
                  Payment Successful!
                </span>
              </div>
            </div>
          )}
        </button>
      </div>
    </ModalShell>
  );
}
