import axios, { type AxiosError, type InternalAxiosRequestConfig } from "axios";
import { env } from "@/config/env";
import {
  clearPersistedSession,
  getAccessToken,
  getRefreshToken,
  setTokens,
} from "./token-store";

export const apiClient = axios.create({
  baseURL: env.apiBaseUrl,
  timeout: 15_000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

apiClient.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

let refreshPromise: Promise<string | null> | null = null;

async function refreshAccessToken() {
  const token = getRefreshToken();
  if (!token) return null;
  if (!refreshPromise) {
    refreshPromise = apiClient
      .post("/kiosk/auth/refresh", { refreshToken: token })
      .then((res) => {
        const next = res.data?.data?.accessToken as string | undefined;
        if (!next) return null;
        setTokens(next, token);
        return next;
      })
      .catch(() => {
        setTokens(null, null);
        clearPersistedSession();
        return null;
      })
      .finally(() => {
        refreshPromise = null;
      });
  }
  return refreshPromise;
}

apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const original = error.config as
      | (InternalAxiosRequestConfig & { _retry?: boolean })
      | undefined;
    if (
      error.response?.status !== 401 ||
      !original ||
      original._retry ||
      original.url?.includes("/kiosk/auth/refresh") ||
      original.url?.includes("/kiosk/auth/login")
    ) {
      return Promise.reject(error);
    }
    original._retry = true;
    const next = await refreshAccessToken();
    if (!next) return Promise.reject(error);
    original.headers.Authorization = `Bearer ${next}`;
    return apiClient(original);
  },
);
