export interface ProductCategory {
  id: string;
  name: string;
  slug: string;
  sortOrder: number;
  imageUrl?: string;
}

export interface ProductModifierOption {
  id: string;
  name: string;
  priceDelta: number;
}

export interface ProductModifierGroup {
  id: string;
  name: string;
  required: boolean;
  minSelect: number;
  maxSelect: number;
  options: ProductModifierOption[];
}

export interface Product {
  id: string;
  name: string;
  description?: string;
  categoryId: string;
  basePrice: number;
  imageUrl?: string;
  isAvailable: boolean;
  modifiers?: ProductModifierGroup[];
}
