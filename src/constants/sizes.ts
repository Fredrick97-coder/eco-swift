/**
 * Size configurations for different product categories
 * Maps category names/slugs to their available size options
 */
export const SIZE_CONFIGS: Record<string, string[]> = {
  // Clothing sizes
  clothing: ["XS", "S", "M", "L", "XL", "XXL", "XXXL"],
  apparel: ["XS", "S", "M", "L", "XL", "XXL", "XXXL"],
  fashion: ["XS", "S", "M", "L", "XL", "XXL", "XXXL"],
  // Shoe sizes
  shoes: ["6", "7", "8", "9", "10", "11", "12", "13"],
  footwear: ["6", "7", "8", "9", "10", "11", "12", "13"],
  // Phone/Mobile sizes (storage)
  phones: ["64GB", "128GB", "256GB", "512GB", "1TB"],
  phone: ["64GB", "128GB", "256GB", "512GB", "1TB"],
  mobile: ["64GB", "128GB", "256GB", "512GB", "1TB"],
  smartphone: ["64GB", "128GB", "256GB", "512GB", "1TB"],
  "phone accessories": ["Small", "Medium", "Large", "Universal"],
  // Electronics - will be detected by product name, default to no sizes
  electronics: [], // Empty - will be determined by product name
  // TV sizes
  tvs: ['32"', '40"', '43"', '50"', '55"', '65"', '75"', '85"'],
  televisions: ['32"', '40"', '43"', '50"', '55"', '65"', '75"', '85"'],
  tv: ['32"', '40"', '43"', '50"', '55"', '65"', '75"', '85"'],
  // Laptop sizes
  laptops: ['13"', '14"', '15"', '16"', '17"'],
  laptop: ['13"', '14"', '15"', '16"', '17"'],
  notebook: ['13"', '14"', '15"', '16"', '17"'],
  // Watch sizes
  watches: ["38mm", "40mm", "42mm", "44mm", "46mm"],
  watch: ["38mm", "40mm", "42mm", "44mm", "46mm"],
  smartwatch: ["38mm", "40mm", "42mm", "44mm", "46mm"],
  // Generic/Default sizes
  default: ["One Size", "Small", "Medium", "Large", "Extra Large"],
};

/**
 * Text-based size values for sorting
 * Maps text size names to numeric values for comparison
 */
export const TEXT_SIZE_VALUES: Record<string, number> = {
  "one size": 0,
  xs: 1,
  small: 2,
  s: 2,
  medium: 3,
  m: 3,
  large: 4,
  l: 4,
  xl: 5,
  "extra large": 6,
  xxl: 6,
  xxxl: 7,
  compact: 1,
  standard: 2,
  universal: 0,
};

