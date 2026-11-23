"use client";

import { create } from "zustand";
import type { CartItem, CartItemModifier } from "@/types";

interface CartStore {
  items: CartItem[];
  updatedAt: number | null;
  addItem: (item: Omit<CartItem, "lineId">) => void;
  removeItem: (lineId: string) => void;
  updateQuantity: (lineId: string, quantity: number) => void;
  clearCart: () => void;
  getItemCount: () => number;
  getSubtotal: () => number;
}

function createLineId(): string {
  return `line_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

function lineTotal(item: CartItem): number {
  const modifiersTotal = item.modifiers.reduce(
    (sum: number, modifier: CartItemModifier) => sum + modifier.priceDelta,
    0,
  );
  return (item.unitPrice + modifiersTotal) * item.quantity;
}

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],
  updatedAt: null,

  addItem: (item) =>
    set((state) => ({
      items: [...state.items, { ...item, lineId: createLineId() }],
      updatedAt: Date.now(),
    })),

  removeItem: (lineId) =>
    set((state) => ({
      items: state.items.filter((item) => item.lineId !== lineId),
      updatedAt: Date.now(),
    })),

  updateQuantity: (lineId, quantity) =>
    set((state) => ({
      items:
        quantity <= 0
          ? state.items.filter((item) => item.lineId !== lineId)
          : state.items.map((item) =>
              item.lineId === lineId ? { ...item, quantity } : item,
            ),
      updatedAt: Date.now(),
    })),

  clearCart: () => set({ items: [], updatedAt: Date.now() }),

  getItemCount: () =>
    get().items.reduce((sum, item) => sum + item.quantity, 0),

  getSubtotal: () => get().items.reduce((sum, item) => sum + lineTotal(item), 0),
}));
