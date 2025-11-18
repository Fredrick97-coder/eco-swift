import { defineStore } from "pinia";
import { ref, computed } from "vue";

export type Currency = "USD" | "EUR" | "GBP" | "GHS" | "NGN" | "ZAR";

export interface CurrencyInfo {
  code: Currency;
  symbol: string;
  name: string;
  rate: number; // Exchange rate relative to USD
}

// Exchange rates (relative to USD)
// Rate represents: 1 USD = rate units of currency
// Example: EUR rate 0.92 means 1 USD = 0.92 EUR, or 1 EUR = 1.087 USD
// In production, these should be fetched from a real-time API like exchangerate-api.com
const CURRENCY_RATES: Record<Currency, CurrencyInfo> = {
  USD: { code: "USD", symbol: "$", name: "US Dollar", rate: 1.0 },
  EUR: { code: "EUR", symbol: "€", name: "Euro", rate: 0.92 }, // 1 USD = 0.92 EUR (1 EUR ≈ 1.087 USD)
  GBP: { code: "GBP", symbol: "£", name: "British Pound", rate: 0.79 }, // 1 USD = 0.79 GBP (1 GBP ≈ 1.266 USD)
  GHS: { code: "GHS", symbol: "₵", name: "Ghanaian Cedi", rate: 12.5 }, // 1 USD = 12.5 GHS
  NGN: { code: "NGN", symbol: "₦", name: "Nigerian Naira", rate: 1500 }, // 1 USD = 1500 NGN
  ZAR: { code: "ZAR", symbol: "R", name: "South African Rand", rate: 18.5 }, // 1 USD = 18.5 ZAR
};

export const useCurrencyStore = defineStore("currency", () => {
  const selectedCurrency = ref<Currency>("USD");

  // Load from localStorage on initialization
  const loadFromLocalStorage = () => {
    const saved = localStorage.getItem("selectedCurrency");
    if (saved && saved in CURRENCY_RATES) {
      selectedCurrency.value = saved as Currency;
    }
  };

  // Save to localStorage
  const saveToLocalStorage = () => {
    localStorage.setItem("selectedCurrency", selectedCurrency.value);
  };

  // Initialize from localStorage
  loadFromLocalStorage();

  const setCurrency = (currency: Currency) => {
    selectedCurrency.value = currency;
    saveToLocalStorage();
  };

  const currentCurrency = computed(() => CURRENCY_RATES[selectedCurrency.value]);

  const availableCurrencies = computed(() => Object.values(CURRENCY_RATES));

  // Convert price from product currency to selected currency
  // Rates represent: 1 USD = rate units of currency
  // So to convert: price in currency / rate = price in USD
  // Then: price in USD * targetRate = price in target currency
  const convertPrice = (
    price: number,
    fromCurrency: Currency = "USD"
  ): number => {
    if (fromCurrency === selectedCurrency.value) {
      return price;
    }

    // Get exchange rates
    // Rate represents how many units of currency = 1 USD
    const fromRate = CURRENCY_RATES[fromCurrency].rate; // e.g., 0.92 for EUR means 1 USD = 0.92 EUR
    const toRate = CURRENCY_RATES[selectedCurrency.value].rate;

    // Step 1: Convert from source currency to USD
    // If price is in EUR and rate is 0.92 (1 USD = 0.92 EUR), then:
    // price in USD = price in EUR / 0.92
    const priceInUSD = price / fromRate;

    // Step 2: Convert from USD to target currency
    // If target is GBP and rate is 0.79 (1 USD = 0.79 GBP), then:
    // price in GBP = price in USD * 0.79
    const priceInTarget = priceInUSD * toRate;

    return priceInTarget;
  };

  // Format price with currency symbol
  const formatPrice = (
    price: number,
    productCurrency?: Currency
  ): string => {
    const convertedPrice = productCurrency
      ? convertPrice(price, productCurrency)
      : price;

    const currency = currentCurrency.value;
    const formatted = new Intl.NumberFormat("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(convertedPrice);

    return `${currency.symbol}${formatted}`;
  };

  return {
    selectedCurrency,
    currentCurrency,
    availableCurrencies,
    setCurrency,
    convertPrice,
    formatPrice,
    loadFromLocalStorage,
  };
});

