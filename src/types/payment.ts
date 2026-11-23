export type PaymentMethod = "card" | "cash" | "mobile" | "other";

export type PaymentStatus =
  | "idle"
  | "awaiting"
  | "processing"
  | "succeeded"
  | "failed"
  | "cancelled";

export interface PaymentSession {
  id: string;
  orderId: string;
  method: PaymentMethod;
  status: PaymentStatus;
  amount: number;
  currency: string;
}
