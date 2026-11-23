/**
 * Portrait kiosk display & interaction configuration.
 * Reference design: 1080 × 1920 (9:16).
 */
export const kioskConfig = {
  brand: {
    name: "Kaffee Krümel",
    nameShort: "Kaffee Krümel",
    tagline: "Made for a smoother service.",
    productLine: "Point of Sales",
  },
  display: {
    /** Reference design width in CSS pixels */
    referenceWidth: 1080,
    /** Reference design height in CSS pixels */
    referenceHeight: 1920,
    aspectRatio: "9 / 16",
    /** Soft minimum touch target size (px) for kiosk UI */
    minTouchTarget: 48,
  },
  session: {
    /** Idle timeout before returning to attract / home screen (ms) */
    idleTimeoutMs: 90_000,
    /** Cart abandonment warning before reset (ms) */
    cartWarningMs: 60_000,
  },
  locale: {
    language: "de",
    region: "DE",
    currency: "EUR",
  },
} as const;
