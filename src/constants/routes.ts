export const ROUTES = {
  home: "/",
  login: "/login",
  menu: "/menu",
  product: (id: string) => `/menu/${id}` as const,
  cart: "/cart",
  checkout: "/checkout",
  payment: "/payment",
  orderConfirmation: "/order-confirmation",
} as const;
