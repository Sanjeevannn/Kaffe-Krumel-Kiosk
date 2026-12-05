import type { CartItem } from "@/types";
import { apiClient } from "./api-client";

export type FulfillmentType = "dine_in" | "takeaway";

export type CheckoutBody = {
  fulfillmentType: FulfillmentType;
  items?: Array<{
    productId: number;
    quantity: number;
    sizeId?: string;
    specialInstructions?: string;
  }>;
  comboOfferId?: number;
  comboQuantity?: number;
  idempotencyKey?: string;
};

export type QuoteResult = {
  fulfillmentType: FulfillmentType | null;
  itemCount: number;
  orderType: string;
  subtotal: number;
  taxAmount: number;
  taxRatePercent: number;
  total: number;
};

export type CheckoutResult = {
  orderId: string;
  clientSecret: string | null;
  amount: number;
  status: string;
};

function unwrap<T>(payload: { data?: T; message?: string }) {
  if (!payload?.data) throw new Error(payload?.message || "Request failed");
  return payload.data;
}

export function cartToCheckoutItems(items: CartItem[]) {
  const combo = items.find((item) => item.comboOfferId);
  if (combo?.comboOfferId) {
    return {
      comboOfferId: combo.comboOfferId,
      comboQuantity: combo.quantity,
    };
  }
  return {
    items: items
      .filter((item) => item.numericProductId)
      .map((item) => ({
        productId: item.numericProductId as number,
        quantity: item.quantity,
        sizeId: item.sizeId,
        specialInstructions: [
          ...item.modifiers.map((m) => m.name),
          item.note,
        ]
          .filter(Boolean)
          .join(", ")
          .slice(0, 500) || undefined,
      })),
  };
}

export const ordersService = {
  async quote(body: Omit<CheckoutBody, "idempotencyKey">): Promise<QuoteResult> {
    const { data } = await apiClient.post("/kiosk/checkout/quote", body);
    return unwrap<QuoteResult>(data);
  },

  async checkout(body: CheckoutBody): Promise<CheckoutResult> {
    const { data } = await apiClient.post("/kiosk/checkout", {
      ...body,
      idempotencyKey:
        body.idempotencyKey ??
        `kiosk-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    });
    return unwrap<CheckoutResult>(data);
  },

  async getOrderById(id: string) {
    const { data } = await apiClient.get(`/kiosk/orders/${id}`);
    return unwrap(data);
  },
};
