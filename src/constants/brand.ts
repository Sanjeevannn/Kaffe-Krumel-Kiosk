import { ASSETS } from "./assets";

/**
 * Brand tokens from Figma.
 */
export const BRAND = {
  colors: {
    primary: "#00562C",
    primaryForeground: "#ffffff",
    cream: "#e8dcc8",
    surface: "#f7f5f0",
    surfaceElevated: "#ffffff",
    mint: "#e2ede1",
    muted: "#6b7280",
    card: "#f0eee8",
  },
  assets: {
    logo: ASSETS.logo,
    hero: ASSETS.hero,
    drinks: ASSETS.drinks,
    food: ASSETS.food,
  },
} as const;
