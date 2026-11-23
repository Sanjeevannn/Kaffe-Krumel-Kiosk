import { kioskConfig } from "@/config/kiosk.config";

const currencyFormatter = new Intl.NumberFormat(
  `${kioskConfig.locale.language}-${kioskConfig.locale.region}`,
  {
    style: "currency",
    currency: kioskConfig.locale.currency,
  },
);

export function formatCurrency(amount: number): string {
  return currencyFormatter.format(amount);
}

export function formatQuantity(quantity: number): string {
  return new Intl.NumberFormat(
    `${kioskConfig.locale.language}-${kioskConfig.locale.region}`,
  ).format(quantity);
}
