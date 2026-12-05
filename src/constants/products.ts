import type { MenuCategoryKind } from "@/stores/menu-store";
import { ASSETS } from "./assets";

export interface CatalogProductSize {
  id: string;
  sizeName: string;
  price: number;
}

export interface CatalogProduct {
  id: string;
  numericId?: number;
  comboOfferId?: number;
  name: string;
  tag: string;
  price: number;
  compareAtPrice?: number;
  imageSrc: string;
  kind: MenuCategoryKind;
  subcategoryId: string;
  sizes?: CatalogProductSize[];
  source?: "api" | "demo";
  validity?: string;
  description?: string;
}

export interface ProductFilterChip {
  id: string;
  label: string;
  emoji: string;
  kind: MenuCategoryKind;
}

export const CHIP_EMOJI: Record<string, string> = {
  "hot-drinks": "☕",
  tea: "🍵",
  juice: "🍹",
  "cold-drinks": "🥤",
  mojito: "🍹",
  milkshake: "🍫",
  "cheese-cake": "🍰",
  offers: "🎁",
};

export const PRODUCT_FILTER_CHIPS: ProductFilterChip[] = [
  { id: "hot-drinks", label: "Hot Drinks", emoji: "☕", kind: "drinks" },
  { id: "cold-drinks", label: "Cold Drinks", emoji: "🥤", kind: "drinks" },
  { id: "cheese-cake", label: "Cheese cake", emoji: "🍰", kind: "food" },
];

const HOT_CHOCOLATE = encodeURI(ASSETS.products.hotChocolate);
const CHEESE_CAKE = encodeURI(ASSETS.products.cheeseCake);

/** Example catalog used when the kiosk API has no live products yet. */
export const CATALOG_PRODUCTS: CatalogProduct[] = [
  {
    id: "demo-drink-1",
    name: "American Mocha",
    tag: "Hot Drinks",
    price: 3.15,
    compareAtPrice: 3.65,
    imageSrc: HOT_CHOCOLATE,
    kind: "drinks",
    subcategoryId: "hot-drinks",
    source: "demo",
  },
  {
    id: "demo-drink-2",
    name: "Iced Mocha",
    tag: "Cold Drinks",
    price: 3.5,
    compareAtPrice: 4.1,
    imageSrc: HOT_CHOCOLATE,
    kind: "drinks",
    subcategoryId: "cold-drinks",
    source: "demo",
  },
  {
    id: "demo-food-1",
    name: "Cheese Cake",
    tag: "Cake",
    price: 4.5,
    compareAtPrice: 5.2,
    imageSrc: CHEESE_CAKE,
    kind: "food",
    subcategoryId: "cheese-cake",
    source: "demo",
  },
];

export const EXAMPLE_OFFERS: CatalogProduct[] = [
  {
    id: "demo-offer-1",
    comboOfferId: 1,
    name: "Morning Combo",
    tag: "Combo Offer",
    price: 6.5,
    compareAtPrice: 8.79,
    imageSrc: CHEESE_CAKE,
    kind: "food",
    subcategoryId: "offers",
    source: "demo",
    validity: "01/12/2026 - 31/12/2026",
    description: "1 Croissant + 1 Tea + 1 Mocha",
  },
  {
    id: "demo-offer-2",
    comboOfferId: 2,
    name: "Cake & Coffee",
    tag: "Combo Offer",
    price: 7.2,
    compareAtPrice: 9.5,
    imageSrc: CHEESE_CAKE,
    kind: "food",
    subcategoryId: "offers",
    source: "demo",
    validity: "01/12/2026 - 15/01/2027",
    description: "1 Cheese Cake + 1 Hot Chocolate",
  },
  {
    id: "demo-offer-3",
    name: "Summer Mocha",
    tag: "Single Offer",
    price: 2.8,
    compareAtPrice: 3.5,
    imageSrc: HOT_CHOCOLATE,
    kind: "drinks",
    subcategoryId: "offers",
    source: "demo",
    validity: "01/12/2026 - 20/02/2027",
    description: "Iced Mocha at a set offer price",
  },
];

export const EXAMPLE_CUSTOMERS = [
  { id: "cust-1", name: "Anna Müller", email: "anna.mueller@email.com" },
  { id: "cust-2", name: "Lukas Weber", email: "lukas.weber@email.com" },
  { id: "cust-3", name: "Sofia Klein", email: "sofia.klein@email.com" },
];

export const EXAMPLE_ORDERS = [
  { id: "ORD-101", itemCount: 2, amount: 7.65, type: "Normal" as const },
  { id: "ORD-102", itemCount: 3, amount: 6.5, type: "Combo Offer" as const },
  { id: "ORD-103", itemCount: 1, amount: 4.5, type: "Normal" as const },
];

export function getChipsByKind(kind: MenuCategoryKind, chips = PRODUCT_FILTER_CHIPS) {
  return chips.filter((chip) => chip.kind === kind);
}

export function getProducts(
  options: {
    kind: MenuCategoryKind;
    subcategoryId?: string;
    query?: string;
  },
  catalog = CATALOG_PRODUCTS,
) {
  const q = options.query?.trim().toLowerCase() ?? "";

  return catalog.filter((product) => {
    if (product.kind !== options.kind) return false;
    if (options.subcategoryId && product.subcategoryId !== options.subcategoryId) {
      return false;
    }
    if (!q) return true;
    return (
      product.name.toLowerCase().includes(q) ||
      product.tag.toLowerCase().includes(q)
    );
  });
}
