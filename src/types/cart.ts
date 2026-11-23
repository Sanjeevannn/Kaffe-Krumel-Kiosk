export interface CartItemModifier {
  groupId: string;
  optionId: string;
  name: string;
  priceDelta: number;
}

export interface CartItem {
  lineId: string;
  productId: string;
  name: string;
  unitPrice: number;
  quantity: number;
  imageUrl?: string;
  modifiers: CartItemModifier[];
  note?: string;
}

export interface CartState {
  items: CartItem[];
  updatedAt: number | null;
}
