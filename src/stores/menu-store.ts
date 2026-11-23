"use client";

import { create } from "zustand";

export type MenuCategoryKind = "drinks" | "food";

interface MenuStore {
  selectedKind: MenuCategoryKind | null;
  setSelectedKind: (kind: MenuCategoryKind) => void;
  clearSelection: () => void;
}

export const useMenuStore = create<MenuStore>((set) => ({
  selectedKind: null,
  setSelectedKind: (kind) => set({ selectedKind: kind }),
  clearSelection: () => set({ selectedKind: null }),
}));
