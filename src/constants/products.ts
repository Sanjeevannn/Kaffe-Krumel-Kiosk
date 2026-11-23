import type { MenuCategoryKind } from "@/stores/menu-store";

export interface CatalogProduct {
  id: string;
  name: string;
  tag: string;
  price: number;
  compareAtPrice?: number;
  imageSrc: string;
  kind: MenuCategoryKind;
  subcategoryId: string;
}

export interface ProductFilterChip {
  id: string;
  label: string;
  emoji: string;
  kind: MenuCategoryKind;
}

export const PRODUCT_FILTER_CHIPS: ProductFilterChip[] = [
  { id: "hot-drinks", label: "Hot Drinks", emoji: "☕", kind: "drinks" },
  { id: "tea", label: "Tea", emoji: "🍵", kind: "drinks" },
  { id: "juice", label: "Juice", emoji: "🍹", kind: "drinks" },
  { id: "cold-drinks", label: "Cold Drinks", emoji: "🥤", kind: "drinks" },
  { id: "mojito", label: "Mojito", emoji: "🍹", kind: "drinks" },
  { id: "milkshake", label: "Milkshake", emoji: "🍫", kind: "drinks" },
  { id: "cheese-cake", label: "Cheese cake", emoji: "🍰", kind: "food" },
];

const HOT_CHOCOLATE = encodeURI("/images/products/Hot chocolate.png");
const CHEESE_CAKE = encodeURI("/images/products/Cheese cake.png");

function drinkProduct(
  index: number,
  subcategoryId: string,
  name: string,
  tag: string,
): CatalogProduct {
  return {
    id: `drink-${subcategoryId}-${index}`,
    name,
    tag,
    price: 3.15,
    compareAtPrice: 2.15,
    imageSrc: HOT_CHOCOLATE,
    kind: "drinks",
    subcategoryId,
  };
}

function foodProduct(
  index: number,
  subcategoryId: string,
  name: string,
  tag: string,
): CatalogProduct {
  return {
    id: `food-${subcategoryId}-${index}`,
    name,
    tag,
    price: 3.15,
    compareAtPrice: 2.15,
    imageSrc: CHEESE_CAKE,
    kind: "food",
    subcategoryId,
  };
}

/** Catalog used until backend products are wired. */
export const CATALOG_PRODUCTS: CatalogProduct[] = [
  ...Array.from({ length: 9 }, (_, i) =>
    drinkProduct(i + 1, "hot-drinks", "American Mocha", "Hot Drinks"),
  ),
  ...Array.from({ length: 6 }, (_, i) =>
    drinkProduct(i + 1, "tea", "Chai Tea Latte", "Tea"),
  ),
  ...Array.from({ length: 6 }, (_, i) =>
    drinkProduct(i + 1, "juice", "Fresh Juice", "Juice"),
  ),
  ...Array.from({ length: 6 }, (_, i) =>
    drinkProduct(i + 1, "cold-drinks", "Iced Mocha", "Cold Drinks"),
  ),
  ...Array.from({ length: 6 }, (_, i) =>
    drinkProduct(i + 1, "mojito", "Classic Mojito", "Mojito"),
  ),
  ...Array.from({ length: 6 }, (_, i) =>
    drinkProduct(i + 1, "milkshake", "Chocolate Milkshake", "Milkshake"),
  ),
  ...Array.from({ length: 9 }, (_, i) =>
    foodProduct(i + 1, "cheese-cake", "Cheese Cake", "Cake"),
  ),
];

export function getChipsByKind(kind: MenuCategoryKind) {
  return PRODUCT_FILTER_CHIPS.filter((chip) => chip.kind === kind);
}

export function getProducts(options: {
  kind: MenuCategoryKind;
  subcategoryId?: string;
  query?: string;
}) {
  const q = options.query?.trim().toLowerCase() ?? "";

  return CATALOG_PRODUCTS.filter((product) => {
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
