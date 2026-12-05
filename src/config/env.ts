/**
 * Centralized environment configuration.
 * Only NEXT_PUBLIC_* values are available in the browser.
 */
export const env = {
  apiBaseUrl: process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:5000/api",
  appEnv: process.env.NEXT_PUBLIC_APP_ENV ?? "development",
  kioskId: process.env.NEXT_PUBLIC_KIOSK_ID ?? "kiosk-001",
  locale: process.env.NEXT_PUBLIC_LOCALE ?? "de-DE",
  currency: process.env.NEXT_PUBLIC_CURRENCY ?? "EUR",
} as const;
