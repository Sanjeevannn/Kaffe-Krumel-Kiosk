import { ASSETS } from "@/constants/assets";
import {
  CHIP_EMOJI,
  type CatalogProduct,
  type ProductFilterChip,
} from "@/constants/products";
import type { MenuSubcategory } from "@/constants/menu-categories";
import { parseEuro } from "@/lib/money";
import { slugify } from "@/lib/slug";
import type { MenuCategoryKind } from "@/stores/menu-store";
import { apiClient } from "./api-client";

type ApiCategory = {
  id: number;
  name: string;
  category: "Food" | "Drinks";
  image?: string;
};

type ApiSize = {
  id: string;
  sizeName: string;
  price: string;
  status?: string;
};

type ApiProduct = {
  id: number;
  type: "food" | "drinks";
  name: string;
  subCategory: string;
  price: string;
  description?: string;
  image?: string;
  sizes?: ApiSize[];
  originalPrice?: string;
};

type ApiOffer = {
  id: number;
  type: "single" | "combo";
  name: string;
  image?: string;
  offerPrice?: string;
  originalPrice?: string;
  validityFrom?: string;
  validityTo?: string;
  description?: string;
  itemsSummary?: string;
};

function unwrap<T>(payload: { data?: T; message?: string }) {
  return payload.data as T;
}

function kindFromCategory(category: string): MenuCategoryKind {
  return category === "Drinks" || category === "drinks" ? "drinks" : "food";
}

function fallbackImage(kind: MenuCategoryKind) {
  return kind === "drinks" ? ASSETS.products.hotChocolate : ASSETS.products.cheeseCake;
}

function productPrice(product: ApiProduct) {
  const direct = parseEuro(product.price);
  if (direct > 0) return direct;
  const size = product.sizes?.find((item) => item.status !== "Inactive") ?? product.sizes?.[0];
  return parseEuro(size?.price);
}

export function mapCategory(category: ApiCategory): MenuSubcategory {
  const kind = kindFromCategory(category.category);
  return {
    id: slugify(category.name),
    label: category.name,
    imageSrc: category.image || (kind === "drinks" ? ASSETS.categories.hotDrinks : ASSETS.categories.cheeseCake),
    kind,
  };
}

export function mapChip(category: MenuSubcategory): ProductFilterChip {
  return {
    id: category.id,
    label: category.label,
    emoji: CHIP_EMOJI[category.id] || (category.kind === "drinks" ? "☕" : "🍰"),
    kind: category.kind,
  };
}

export function mapProduct(product: ApiProduct): CatalogProduct {
  const kind = kindFromCategory(product.type);
  return {
    id: String(product.id),
    numericId: product.id,
    name: product.name,
    tag: product.subCategory || (kind === "drinks" ? "Drinks" : "Food"),
    price: productPrice(product),
    compareAtPrice: product.originalPrice ? parseEuro(product.originalPrice) : undefined,
    imageSrc: product.image || fallbackImage(kind),
    kind,
    subcategoryId: slugify(product.subCategory || kind),
    sizes: product.sizes
      ?.filter((size) => size.status !== "Inactive")
      .map((size) => ({
        id: size.id,
        sizeName: size.sizeName,
        price: parseEuro(size.price),
      })),
    source: "api",
    description: product.description,
  };
}

export function mapOffer(offer: ApiOffer): CatalogProduct {
  const isCombo = offer.type === "combo";
  return {
    id: `offer-${offer.id}`,
    numericId: offer.id,
    comboOfferId: isCombo ? offer.id : undefined,
    name: offer.name,
    tag: isCombo ? "Combo Offer" : "Single Offer",
    price: parseEuro(offer.offerPrice),
    compareAtPrice: offer.originalPrice ? parseEuro(offer.originalPrice) : undefined,
    imageSrc: offer.image || ASSETS.products.cheeseCake,
    kind: "food",
    subcategoryId: "offers",
    source: "api",
    validity: [offer.validityFrom, offer.validityTo].filter(Boolean).join(" - "),
    description: offer.itemsSummary || offer.description,
  };
}

export const productsService = {
  async getCategories(): Promise<MenuSubcategory[]> {
    const { data } = await apiClient.get("/kiosk/menu/categories");
    return (unwrap<ApiCategory[]>(data) ?? []).map(mapCategory);
  },

  async getProducts(): Promise<CatalogProduct[]> {
    const { data } = await apiClient.get("/kiosk/menu/products");
    const body = unwrap<ApiProduct[] | { items: ApiProduct[] }>(data);
    const list = Array.isArray(body) ? body : (body?.items ?? []);
    return list.map(mapProduct);
  },

  async getOffers(): Promise<CatalogProduct[]> {
    const { data } = await apiClient.get("/kiosk/menu/offers");
    return (unwrap<ApiOffer[]>(data) ?? []).map(mapOffer);
  },

  async getProductById(id: string): Promise<CatalogProduct> {
    const { data } = await apiClient.get(`/kiosk/menu/products/${id}`);
    return mapProduct(unwrap<ApiProduct>(data));
  },
};
