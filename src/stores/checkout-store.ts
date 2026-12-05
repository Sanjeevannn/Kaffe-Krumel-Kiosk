"use client";

import { create } from "zustand";
import type { FulfillmentType } from "@/services/orders.service";

export type CheckoutStep = "closed" | "cart" | "payment" | "success";

interface CheckoutStore {
  step: CheckoutStep;
  fulfillmentType: FulfillmentType;
  lastOrderId: string | null;
  openCart: () => void;
  openPayment: () => void;
  openSuccess: (orderId?: string) => void;
  setFulfillmentType: (type: FulfillmentType) => void;
  close: () => void;
}

export const useCheckoutStore = create<CheckoutStore>((set) => ({
  step: "closed",
  fulfillmentType: "dine_in",
  lastOrderId: null,
  openCart: () => set({ step: "cart" }),
  openPayment: () => set({ step: "payment" }),
  openSuccess: (orderId) => set({ step: "success", lastOrderId: orderId ?? null }),
  setFulfillmentType: (type) => set({ fulfillmentType: type }),
  close: () => set({ step: "closed" }),
}));
