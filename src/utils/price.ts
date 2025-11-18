import { useCurrencyStore, type Currency } from "@/stores/currency";

/**
 * Format a price with currency symbol
 * @param price - The price value
 * @param productCurrency - The currency the product is listed in (optional, defaults to USD)
 * @returns Formatted price string with currency symbol
 */
export function formatPrice(price: number, productCurrency?: Currency): string {
  const currencyStore = useCurrencyStore();
  return currencyStore.formatPrice(price, productCurrency);
}

/**
 * Convert price from product currency to selected currency
 * @param price - The price value
 * @param fromCurrency - The currency the product is listed in
 * @returns Converted price number
 */
export function convertPrice(price: number, fromCurrency: Currency = "USD"): number {
  const currencyStore = useCurrencyStore();
  return currencyStore.convertPrice(price, fromCurrency);
}

