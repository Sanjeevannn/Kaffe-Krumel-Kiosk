import type { AuthSession, KioskDevice } from "@/types";
import { apiClient } from "./api-client";
import {
  clearPersistedSession,
  getRefreshToken,
  persistSession,
  setTokens,
} from "./token-store";

export interface LoginPayload {
  username: string;
  password: string;
}

function unwrap<T>(payload: { data?: T; success?: boolean; message?: string }) {
  if (!payload?.data) {
    throw new Error(payload?.message || "Request failed");
  }
  return payload.data;
}

export const authService = {
  async login(payload: LoginPayload): Promise<AuthSession> {
    const { data } = await apiClient.post("/kiosk/auth/login", {
      loginId: payload.username.trim().toLowerCase(),
      password: payload.password,
    });
    const body = unwrap<{
      accessToken: string;
      refreshToken: string;
      kiosk: KioskDevice;
    }>(data);
    const session: AuthSession = {
      accessToken: body.accessToken,
      refreshToken: body.refreshToken,
      kiosk: body.kiosk,
    };
    setTokens(session.accessToken, session.refreshToken);
    persistSession(session);
    return session;
  },

  async logout(): Promise<void> {
    try {
      await apiClient.post("/kiosk/auth/logout", {
        refreshToken: getRefreshToken(),
      });
    } finally {
      setTokens(null, null);
      clearPersistedSession();
    }
  },

  async me(): Promise<KioskDevice> {
    const { data } = await apiClient.get("/kiosk/auth/me");
    return unwrap<KioskDevice>(data);
  },
};
