import type { Product, ProductCategory } from "@/types";
import { apiClient } from "./api-client";

export const productsService = {
  async getCategories(): Promise<ProductCategory[]> {
    const { data } = await apiClient.get<ProductCategory[]>("/categories");
    return data;
  },

  async getProducts(categoryId?: string): Promise<Product[]> {
    const { data } = await apiClient.get<Product[]>("/products", {
      params: categoryId ? { categoryId } : undefined,
    });
    return data;
  },

  async getProductById(id: string): Promise<Product> {
    const { data } = await apiClient.get<Product>(`/products/${id}`);
    return data;
  },
};
