import type { PaymentMethod, PaymentSession } from "@/types";
import { apiClient } from "./api-client";

export interface StartPaymentPayload {
  orderId: string;
  method: PaymentMethod;
  amount: number;
  currency: string;
}

export const paymentService = {
  async startPayment(payload: StartPaymentPayload): Promise<PaymentSession> {
    const { data } = await apiClient.post<PaymentSession>("/payments", payload);
    return data;
  },

  async getPaymentStatus(id: string): Promise<PaymentSession> {
    const { data } = await apiClient.get<PaymentSession>(`/payments/${id}`);
    return data;
  },
};
