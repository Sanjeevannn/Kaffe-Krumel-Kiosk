export type DrinkSizeId = "small" | "medium" | "large";

export interface DrinkSizeOption {
  id: DrinkSizeId;
  label: string;
  priceDelta: number;
}

export interface DrinkChoiceOption {
  id: string;
  name: string;
  priceDelta: number;
}

export interface DrinkPumpOption {
  id: string;
  name: string;
  pricePerPump: number;
  defaultPumps: number;
  maxPumps: number;
}

export const DRINK_SIZES: DrinkSizeOption[] = [
  { id: "small", label: "Small", priceDelta: 0 },
  { id: "medium", label: "Medium", priceDelta: 0.4 },
  { id: "large", label: "Large", priceDelta: 0.8 },
];

export const DRINK_MILKS: DrinkChoiceOption[] = [
  { id: "whole", name: "Signature Whole Milk", priceDelta: 0 },
  { id: "oat", name: "Oat Milk", priceDelta: 0.5 },
  { id: "almond", name: "Almond Milk", priceDelta: 0.5 },
  { id: "soy", name: "Soy Milk", priceDelta: 0.4 },
  { id: "skim", name: "Skim Milk", priceDelta: 0 },
];

export const DRINK_FLAVOR_PUMPS: DrinkPumpOption[] = [
  {
    id: "white-chocolate",
    name: "White Chocolate Sauce Pumps",
    pricePerPump: 0.35,
    defaultPumps: 1,
    maxPumps: 6,
  },
  {
    id: "dark-caramel",
    name: "Dark Caramel Sauce",
    pricePerPump: 0.35,
    defaultPumps: 0,
    maxPumps: 6,
  },
  {
    id: "vanilla",
    name: "Vanilla Syrup Pumps",
    pricePerPump: 0.3,
    defaultPumps: 0,
    maxPumps: 6,
  },
  {
    id: "hazelnut",
    name: "Hazelnut Syrup Pumps",
    pricePerPump: 0.3,
    defaultPumps: 0,
    maxPumps: 6,
  },
];

export const DRINK_ADD_INS: DrinkChoiceOption[] = [
  { id: "soy-milk-add", name: "Soy Milk", priceDelta: 0.4 },
  { id: "extra-ice", name: "Extra Ice", priceDelta: 0 },
  { id: "light-ice", name: "Light Ice", priceDelta: 0 },
];

export const DRINK_TOPPINGS: DrinkChoiceOption[] = [
  { id: "whipped-cream", name: "Whipped Cream", priceDelta: 0.4 },
  { id: "chocolate-drizzle", name: "Chocolate Drizzle", priceDelta: 0.3 },
  { id: "cinnamon", name: "Cinnamon Dust", priceDelta: 0.2 },
];

export const DRINK_ESPRESSO: DrinkChoiceOption[] = [
  { id: "long-shot", name: "Add Long Shot", priceDelta: 0.6 },
  { id: "extra-shot", name: "Extra Espresso Shot", priceDelta: 0.7 },
  { id: "decaf", name: "Decaf Shot", priceDelta: 0 },
];

export const DEFAULT_INCLUDED = [
  "Signature espresso",
  "Steamed milk",
  "Mocha sauce",
];

export function createDefaultPumpState() {
  return Object.fromEntries(
    DRINK_FLAVOR_PUMPS.map((flavor) => [flavor.id, flavor.defaultPumps]),
  ) as Record<string, number>;
}
