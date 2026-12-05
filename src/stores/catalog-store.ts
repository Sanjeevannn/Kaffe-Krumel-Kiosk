"use client";

import { create } from "zustand";
import {
  CATALOG_PRODUCTS,
  EXAMPLE_OFFERS,
  PRODUCT_FILTER_CHIPS,
  getChipsByKind,
  getProducts,
  type CatalogProduct,
  type ProductFilterChip,
} from "@/constants/products";
import {
  MENU_SUBCATEGORIES,
  getSubcategoriesByKind,
  type MenuSubcategory,
} from "@/constants/menu-categories";
import { productsService } from "@/services/products.service";
import type { MenuCategoryKind } from "./menu-store";

interface CatalogStore {
  loaded: boolean;
  fromApi: boolean;
  error: string | null;
  categories: MenuSubcategory[];
  products: CatalogProduct[];
  offers: CatalogProduct[];
  chips: ProductFilterChip[];
  load: () => Promise<void>;
  getChips: (kind: MenuCategoryKind) => ProductFilterChip[];
  getSubcategories: (kind: MenuCategoryKind) => MenuSubcategory[];
  getCatalog: (options: {
    kind: MenuCategoryKind;
    subcategoryId?: string;
    query?: string;
  }) => CatalogProduct[];
}

const offerChip: ProductFilterChip = {
  id: "offers",
  label: "Offers",
  emoji: "🎁",
  kind: "food",
};

export const useCatalogStore = create<CatalogStore>((set, get) => ({
  loaded: true,
  fromApi: false,
  error: null,
  categories: MENU_SUBCATEGORIES,
  products: CATALOG_PRODUCTS,
  offers: EXAMPLE_OFFERS,
  chips: [...PRODUCT_FILTER_CHIPS, offerChip],

  load: async () => {
    try {
      const [categories, products, offers] = await Promise.all([
        productsService.getCategories().catch(() => [] as MenuSubcategory[]),
        productsService.getProducts(),
        productsService.getOffers().catch(() => [] as CatalogProduct[]),
      ]);

      const hasLive = categories.length > 0 || products.length > 0 || offers.length > 0;
      if (!hasLive) {
        set({
          loaded: true,
          fromApi: false,
          error: null,
          categories: MENU_SUBCATEGORIES,
          products: CATALOG_PRODUCTS,
          offers: EXAMPLE_OFFERS,
          chips: [...PRODUCT_FILTER_CHIPS, offerChip],
        });
        return;
      }

      const chips = [
        ...categories.map((category) => ({
          id: category.id,
          label: category.label,
          emoji: category.kind === "drinks" ? "☕" : "🍰",
          kind: category.kind,
        })),
        ...(offers.length ? [offerChip] : []),
      ];

      set({
        loaded: true,
        fromApi: true,
        error: null,
        categories: categories.length ? categories : MENU_SUBCATEGORIES,
        products: products.length ? products : CATALOG_PRODUCTS,
        offers: offers.length ? offers : EXAMPLE_OFFERS,
        chips: chips.length ? chips : [...PRODUCT_FILTER_CHIPS, offerChip],
      });
    } catch (err) {
      set({
        loaded: true,
        fromApi: false,
        error: err instanceof Error ? err.message : "Could not load kiosk menu",
        categories: MENU_SUBCATEGORIES,
        products: CATALOG_PRODUCTS,
        offers: EXAMPLE_OFFERS,
        chips: [...PRODUCT_FILTER_CHIPS, offerChip],
      });
    }
  },

  getChips: (kind) => {
    const chips = get().chips;
    const filtered = getChipsByKind(kind, chips);
    return filtered.length ? filtered : getChipsByKind(kind);
  },

  getSubcategories: (kind) => {
    const items = get().categories;
    const filtered = getSubcategoriesByKind(kind, items);
    return filtered.length ? filtered : getSubcategoriesByKind(kind);
  },

  getCatalog: (options) => {
    const products =
      options.subcategoryId === "offers"
        ? get().offers.filter((offer) => offer.kind === options.kind || options.kind === "food")
        : get().products;
    return getProducts(options, products);
  },
}));
