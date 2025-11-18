/**
 * Determines the appropriate label for product sizes based on category and product name
 * @param categoryName - The name of the product category
 * @param categorySlug - The slug of the product category
 * @param productName - The name of the product (optional, for better detection)
 * @param sizes - The actual sizes array (optional, for pattern detection)
 * @returns The label to display (e.g., "Size", "Storage", "Screen Size", etc.)
 */
export function getSizeLabel(
  categoryName?: string | null,
  categorySlug?: string | null,
  productName?: string | null,
  sizes?: string[]
): string {
  if (!categoryName && !categorySlug && !productName) {
    return "Size";
  }

  const categoryLower = (categoryName || "").toLowerCase();
  const slugLower = (categorySlug || "").toLowerCase();
  const productLower = (productName || "").toLowerCase();
  const combined = `${categoryLower} ${slugLower} ${productLower}`;

  // Phone/Mobile detection
  if (
    combined.includes("phone") ||
    combined.includes("smartphone") ||
    combined.includes("mobile") ||
    combined.includes("cell phone") ||
    combined.includes("iphone") ||
    combined.includes("android")
  ) {
    // Check if sizes look like storage sizes
    if (sizes && sizes.some((s) => /^\d+GB$|^\d+TB$/i.test(s.trim()))) {
      return "Storage";
    }
    return "Storage";
  }

  // TV/Television detection
  if (
    combined.includes("tv") ||
    combined.includes("television") ||
    combined.includes("smart tv")
  ) {
    return "Screen Size";
  }

  // Laptop detection
  if (
    combined.includes("laptop") ||
    combined.includes("notebook") ||
    combined.includes("macbook")
  ) {
    return "Screen Size";
  }

  // Watch detection
  if (
    combined.includes("watch") ||
    combined.includes("smartwatch") ||
    combined.includes("timepiece")
  ) {
    return "Case Size";
  }

  // Iron/Appliance detection
  if (
    combined.includes("iron") ||
    combined.includes("steam iron") ||
    combined.includes("clothing iron")
  ) {
    return "Capacity";
  }

  // Blender/Mixer detection
  if (
    combined.includes("blender") ||
    combined.includes("mixer") ||
    combined.includes("food processor")
  ) {
    return "Capacity";
  }

  // Vacuum cleaner detection
  if (
    combined.includes("vacuum") ||
    combined.includes("cleaner") ||
    combined.includes("hoover")
  ) {
    return "Size";
  }

  // Air conditioner detection
  if (
    combined.includes("air conditioner") ||
    combined.includes("ac unit") ||
    combined.includes("cooling")
  ) {
    return "Cooling Capacity";
  }

  // Refrigerator detection
  if (
    combined.includes("refrigerator") ||
    combined.includes("fridge") ||
    combined.includes("freezer")
  ) {
    return "Capacity";
  }

  // Washing machine detection
  if (
    combined.includes("washing machine") ||
    combined.includes("washer") ||
    combined.includes("laundry")
  ) {
    return "Load Capacity";
  }

  // Shoe/Footwear detection
  if (
    combined.includes("shoe") ||
    combined.includes("footwear") ||
    combined.includes("sneaker") ||
    combined.includes("boot")
  ) {
    return "Size";
  }

  // Clothing/Apparel detection
  if (
    combined.includes("clothing") ||
    combined.includes("apparel") ||
    combined.includes("fashion") ||
    combined.includes("shirt") ||
    combined.includes("pants") ||
    combined.includes("dress")
  ) {
    return "Size";
  }

  // Check sizes pattern for storage (GB/TB)
  if (sizes && sizes.some((s) => /^\d+GB$|^\d+TB$/i.test(s.trim()))) {
    return "Storage";
  }

  // Check sizes pattern for screen sizes (inches)
  if (sizes && sizes.some((s) => /^\d+[""]$/.test(s.trim()))) {
    return "Screen Size";
  }

  // Check sizes pattern for watch sizes (mm)
  if (sizes && sizes.some((s) => /^\d+mm$/i.test(s.trim()))) {
    return "Case Size";
  }

  // Default
  return "Size";
}

