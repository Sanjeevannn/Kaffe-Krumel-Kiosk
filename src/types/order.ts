import type { CartItem } from "./cart";

export type OrderStatus =
  | "draft"
  | "pending_payment"
  | "paid"
  | "preparing"
  | "ready"
  | "completed"
  | "cancelled"
  | "failed";

export interface OrderTotals {
  subtotal: number;
  tax: number;
  total: number;
  currency: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  status: OrderStatus;
  items: CartItem[];
  totals: OrderTotals;
  createdAt: string;
  kioskId: string;
}
