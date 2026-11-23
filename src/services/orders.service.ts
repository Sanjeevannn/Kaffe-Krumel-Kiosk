import type { CartItem, Order } from "@/types";
import { apiClient } from "./api-client";

export interface CreateOrderPayload {
  kioskId: string;
  items: CartItem[];
}

export const ordersService = {
  async createOrder(payload: CreateOrderPayload): Promise<Order> {
    const { data } = await apiClient.post<Order>("/orders", payload);
    return data;
  },

  async getOrderById(id: string): Promise<Order> {
    const { data } = await apiClient.get<Order>(`/orders/${id}`);
    return data;
  },
};
