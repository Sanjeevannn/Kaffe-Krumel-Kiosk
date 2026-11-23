import axios from "axios";
import { env } from "@/config/env";

/**
 * Shared Axios instance for kiosk API calls.
 * Interceptors and auth headers can be added when backend is wired.
 */
export const apiClient = axios.create({
  baseURL: env.apiBaseUrl,
  timeout: 15_000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Centralized error surface — expand when API contracts exist
    return Promise.reject(error);
  },
);
