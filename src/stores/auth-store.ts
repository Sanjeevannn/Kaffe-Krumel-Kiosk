"use client";

import { create } from "zustand";
import type { AuthSession, StaffUser } from "@/types";

interface AuthStore {
  user: StaffUser | null;
  token: string | null;
  expiresAt: string | null;
  isAuthenticated: boolean;
  setSession: (session: AuthSession) => void;
  clearSession: () => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  token: null,
  expiresAt: null,
  isAuthenticated: false,

  setSession: (session) =>
    set({
      user: session.user,
      token: session.token,
      expiresAt: session.expiresAt,
      isAuthenticated: true,
    }),

  clearSession: () =>
    set({
      user: null,
      token: null,
      expiresAt: null,
      isAuthenticated: false,
    }),
}));
