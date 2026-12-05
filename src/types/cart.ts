export interface CartItemModifier {
  groupId: string;
  optionId: string;
  name: string;
  priceDelta: number;
}

export interface CheckoutCustomization {
  customizationId: number;
  groupId: string;
  optionId: string;
}

export interface CartItem {
  lineId: string;
  productId: string;
  numericProductId?: number;
  comboOfferId?: number;
  sizeId?: string;
  name: string;
  unitPrice: number;
  quantity: number;
  imageUrl?: string;
  modifiers: CartItemModifier[];
  note?: string;
  source?: "api" | "demo";
}

export interface CartState {
  items: CartItem[];
  updatedAt: number | null;
}
