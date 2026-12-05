"use client";

import { create } from "zustand";
import type { AuthSession, KioskDevice } from "@/types";
import {
  clearPersistedSession,
  hydrateTokensFromStorage,
  persistSession,
  readStoredSession,
  setTokens,
} from "@/services/token-store";

interface AuthStore {
  kiosk: KioskDevice | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  hydrated: boolean;
  hydrate: () => void;
  setSession: (session: AuthSession) => void;
  clearSession: () => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  kiosk: null,
  accessToken: null,
  refreshToken: null,
  isAuthenticated: false,
  hydrated: false,

  hydrate: () => {
    hydrateTokensFromStorage();
    const stored = readStoredSession<AuthSession>();
    if (!stored?.accessToken || !stored.kiosk) {
      set({ hydrated: true });
      return;
    }
    setTokens(stored.accessToken, stored.refreshToken);
    set({
      kiosk: stored.kiosk,
      accessToken: stored.accessToken,
      refreshToken: stored.refreshToken,
      isAuthenticated: true,
      hydrated: true,
    });
  },

  setSession: (session) => {
    setTokens(session.accessToken, session.refreshToken);
    persistSession(session);
    set({
      kiosk: session.kiosk,
      accessToken: session.accessToken,
      refreshToken: session.refreshToken,
      isAuthenticated: true,
      hydrated: true,
    });
  },

  clearSession: () => {
    setTokens(null, null);
    clearPersistedSession();
    set({
      kiosk: null,
      accessToken: null,
      refreshToken: null,
      isAuthenticated: false,
      hydrated: true,
    });
  },
}));
