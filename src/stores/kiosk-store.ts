"use client";

import { create } from "zustand";
import type { KioskScreen } from "@/types";

interface KioskStore {
  activeScreen: KioskScreen;
  lastInteractionAt: number | null;
  setActiveScreen: (screen: KioskScreen) => void;
  touch: () => void;
  resetSession: () => void;
}

export const useKioskStore = create<KioskStore>((set) => ({
  activeScreen: "attract",
  lastInteractionAt: null,

  setActiveScreen: (screen) =>
    set({
      activeScreen: screen,
      lastInteractionAt: Date.now(),
    }),

  touch: () => set({ lastInteractionAt: Date.now() }),

  resetSession: () =>
    set({
      activeScreen: "attract",
      lastInteractionAt: Date.now(),
    }),
}));
