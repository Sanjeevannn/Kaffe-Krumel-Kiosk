import type { MenuCategoryKind } from "@/stores/menu-store";

export interface MenuSubcategory {
  id: string;
  label: string;
  imageSrc: string;
  kind: MenuCategoryKind;
}

/** Example subcategories — used until live kiosk categories exist. */
export const MENU_SUBCATEGORIES: MenuSubcategory[] = [
  {
    id: "hot-drinks",
    label: "Hot drinks",
    imageSrc: encodeURI("/images/categories/Hot drinks.png"),
    kind: "drinks",
  },
  {
    id: "cold-drinks",
    label: "Cold Drinks",
    imageSrc: encodeURI("/images/categories/cold drinks.png"),
    kind: "drinks",
  },
  {
    id: "cheese-cake",
    label: "Cheese cake",
    imageSrc: encodeURI("/images/categories/Cheese cake.png"),
    kind: "food",
  },
];

export function getSubcategoriesByKind(
  kind: MenuCategoryKind,
  items = MENU_SUBCATEGORIES,
) {
  return items.filter((item) => item.kind === kind);
}
