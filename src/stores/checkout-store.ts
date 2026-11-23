"use client";

import { create } from "zustand";

export type CheckoutStep = "closed" | "cart" | "payment" | "success";

interface CheckoutStore {
  step: CheckoutStep;
  openCart: () => void;
  openPayment: () => void;
  openSuccess: () => void;
  close: () => void;
}

export const useCheckoutStore = create<CheckoutStore>((set) => ({
  step: "closed",
  openCart: () => set({ step: "cart" }),
  openPayment: () => set({ step: "payment" }),
  openSuccess: () => set({ step: "success" }),
  close: () => set({ step: "closed" }),
}));
