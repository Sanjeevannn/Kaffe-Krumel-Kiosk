/**
 * Static assets served from /public.
 */
export const ASSETS = {
  logo: "/images/logo.png",
  hero: "/images/hero.png",
  /** Drinks category — matches public/Drink.png */
  drinks: "/images/Drink.png",
  /** Food category — matches public/Food.png */
  food: "/images/Food.png",
  categories: {
    hotDrinks: "/images/categories/Hot drinks.png",
    tea: "/images/categories/Tea.png",
    coldDrinks: "/images/categories/cold drinks.png",
    cheeseCake: "/images/categories/Cheese cake.png",
  },
  products: {
    hotChocolate: "/images/products/Hot chocolate.png",
    cheeseCake: "/images/products/Cheese cake.png",
  },
} as const;
