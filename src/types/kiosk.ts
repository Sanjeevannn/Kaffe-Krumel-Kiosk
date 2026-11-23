export type KioskScreen =
  | "attract"
  | "login"
  | "menu"
  | "product"
  | "cart"
  | "checkout"
  | "payment"
  | "confirmation";

export interface KioskSession {
  startedAt: number | null;
  lastInteractionAt: number | null;
  activeScreen: KioskScreen;
}
