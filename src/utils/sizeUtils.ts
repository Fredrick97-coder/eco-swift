import { TEXT_SIZE_VALUES } from "@/constants/sizes";

/**
 * Parses a size string and returns a numeric value for comparison
 * Handles various formats: storage (GB/TB), screen sizes (inches), 
 * watch sizes (mm), capacity (L), weight (kg), tonnage, and text-based sizes
 */
export function parseSizeValue(size: string): number {
  if (!size || typeof size !== "string") return 0;

  const sizeLower = size.toLowerCase().trim();

  // Handle text-based sizes
  if (TEXT_SIZE_VALUES[sizeLower]) {
    return TEXT_SIZE_VALUES[sizeLower];
  }

  // Extract numeric value and unit
  const match = size.match(/(\d+\.?\d*)\s*([a-z]+)?/i);
  if (!match) return 0;

  const numericValue = parseFloat(match[1]);
  const unit = match[2]?.toLowerCase() || "";

  // Convert to base unit for comparison
  if (unit.includes("tb")) {
    return numericValue * 1024; // Convert TB to GB equivalent
  } else if (unit.includes("gb")) {
    return numericValue;
  } else if (unit.includes("kg")) {
    return numericValue;
  } else if (unit.includes("l") || unit.includes("liter")) {
    return numericValue;
  } else if (unit.includes("ton")) {
    return numericValue;
  } else if (unit.includes("mm")) {
    return numericValue;
  } else if (unit.includes('"') || unit.includes("inch")) {
    return numericValue;
  } else if (unit === "") {
    // Just a number (like shoe sizes)
    return numericValue;
  }

  return numericValue;
}

/**
 * Sorts an array of sizes from smallest to largest
 * Uses parseSizeValue for comparison, falls back to alphabetical sorting for equal values
 */
export function sortSizes(sizes: string[]): string[] {
  return [...sizes].sort((a, b) => {
    const valueA = parseSizeValue(a);
    const valueB = parseSizeValue(b);

    // If values are equal, sort alphabetically
    if (valueA === valueB) {
      return a.localeCompare(b);
    }

    return valueA - valueB;
  });
}

