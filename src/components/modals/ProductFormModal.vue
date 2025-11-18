<template>
  <Transition
    enter-active-class="transition-opacity duration-300"
    enter-from-class="opacity-0"
    enter-to-class="opacity-100"
    leave-active-class="transition-opacity duration-300"
    leave-from-class="opacity-100"
    leave-to-class="opacity-0"
  >
    <div
      v-if="isOpen"
      class="fixed inset-0 z-50 overflow-y-auto"
      @click.self="close"
    >
      <!-- Backdrop -->
      <div class="fixed inset-0 bg-black/60 backdrop-blur-sm"></div>

      <!-- Modal -->
      <div class="relative min-h-screen flex items-center justify-center p-4">
        <div
          class="relative bg-white dark:bg-gray-900 rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden transform transition-all"
          @click.stop
        >
          <!-- Close Button -->
          <button
            @click="close"
            class="absolute top-4 right-4 z-10 w-10 h-10 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center shadow-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            <XMarkIcon class="w-6 h-6 text-gray-600 dark:text-gray-400" />
          </button>

          <div class="p-8 overflow-y-auto max-h-[90vh]">
            <h2
              class="text-2xl font-light text-primary dark:text-gray-100 mb-6"
            >
              {{ mode === "create" ? "Add New Product" : "Edit Product" }}
            </h2>

            <form @submit.prevent="handleSubmit" class="space-y-6">
              <!-- Basic Information -->
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div class="md:col-span-2">
                  <label
                    class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                  >
                    Product Name *
                  </label>
                  <input
                    v-model="form.name"
                    type="text"
                    required
                    class="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-primary dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>

                <div class="md:col-span-2">
                  <label
                    class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                  >
                    Description
                  </label>
                  <textarea
                    v-model="form.description"
                    rows="4"
                    class="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-primary dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent"
                  ></textarea>
                </div>

                <div>
                  <label
                    class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                  >
                    Price *
                  </label>
                  <input
                    v-model.number="form.price"
                    type="number"
                    step="0.01"
                    min="0"
                    required
                    class="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-primary dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>

                <div>
                  <label
                    class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                  >
                    Original Price
                  </label>
                  <input
                    v-model.number="form.originalPrice"
                    type="number"
                    step="0.01"
                    min="0"
                    class="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-primary dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>

                <div>
                  <label
                    class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                  >
                    Currency *
                  </label>
                  <select
                    v-model="form.currency"
                    required
                    class="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-primary dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent"
                  >
                    <option value="USD">USD ($)</option>
                    <option value="EUR">EUR (€)</option>
                    <option value="GBP">GBP (£)</option>
                    <option value="GHS">GHS (₵)</option>
                    <option value="NGN">NGN (₦)</option>
                    <option value="ZAR">ZAR (R)</option>
                  </select>
                </div>

                <div>
                  <label
                    class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                  >
                    Stock Quantity *
                  </label>
                  <input
                    v-model.number="form.stock"
                    type="number"
                    min="0"
                    required
                    class="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-primary dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>

                <div>
                  <label
                    class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                  >
                    SKU *
                  </label>
                  <input
                    v-model="form.sku"
                    type="text"
                    required
                    class="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-primary dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>

                <div>
                  <label
                    class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                  >
                    Category *
                  </label>
                  <select
                    v-model="form.categoryId"
                    required
                    class="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-primary dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent"
                  >
                    <option value="">Select Category</option>
                    <option
                      v-for="category in categories"
                      :key="category.id"
                      :value="category.id"
                    >
                      {{ category.name }}
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                  >
                    Badge
                  </label>
                  <input
                    v-model="form.badge"
                    type="text"
                    placeholder="New, Bestseller, Eco, etc."
                    class="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-primary dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>

                <div class="md:col-span-2">
                  <label class="flex items-center cursor-pointer group">
                    <div class="relative">
                      <input
                        v-model="form.isFeatured"
                        type="checkbox"
                        class="sr-only"
                      />
                      <div
                        :class="[
                          'w-5 h-5 rounded-md border-2 transition-all duration-200 flex items-center justify-center',
                          form.isFeatured
                            ? 'bg-accent border-accent shadow-sm'
                            : 'bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 group-hover:border-accent/50',
                        ]"
                      >
                        <svg
                          v-if="form.isFeatured"
                          class="w-3.5 h-3.5 text-primary dark:text-gray-900"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="3"
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </div>
                    </div>
                    <span
                      class="ml-3 text-sm font-medium text-gray-700 dark:text-gray-300"
                    >
                      Feature this product
                    </span>
                  </label>
                </div>
              </div>

              <!-- Sizes -->
              <div>
                <label
                  class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                >
                  Available Sizes
                  <span class="text-xs text-gray-500 dark:text-gray-400 ml-2">
                    (Automatically detected based on category and product name)
                  </span>
                </label>
                <!-- Selected Sizes (All sizes currently in the product) -->
                <div v-if="form.sizes.length > 0" class="mb-4">
                  <p class="text-xs text-gray-500 dark:text-gray-400 mb-2">
                    Selected sizes (click to remove):
                  </p>
                  <div class="flex flex-wrap gap-2">
                    <button
                      v-for="size in sortedSizes"
                      :key="size"
                      type="button"
                      @click.stop="removeSize(size)"
                      :class="[
                        'px-4 py-2 rounded-lg border-2 border-accent bg-accent/10 text-accent transition-all hover:bg-accent/20 flex items-center gap-2 cursor-pointer',
                      ]"
                    >
                      {{ size }}
                      <span class="text-xs font-bold">×</span>
                    </button>
                  </div>
                </div>

                <!-- Standard Sizes from Config (suggestions) -->
                <div v-if="availableSizes.length > 0" class="mb-4">
                  <p class="text-xs text-gray-500 dark:text-gray-400 mb-2">
                    Suggested sizes (click to add/remove):
                  </p>
                  <div class="flex flex-wrap gap-2">
                    <button
                      v-for="size in availableSizes"
                      :key="`suggested-${size}`"
                      type="button"
                      @click.stop.prevent="() => handleSizeClick(size)"
                      :class="[
                        'px-4 py-2 rounded-lg border transition-all cursor-pointer select-none focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2',
                        form.sizes.includes(size)
                          ? 'bg-accent text-primary border-accent'
                          : 'bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-accent hover:bg-accent/5 active:scale-95',
                      ]"
                    >
                      {{ size }}
                    </button>
                  </div>
                </div>

                <div
                  v-if="form.sizes.length === 0 && availableSizes.length === 0"
                >
                  <div
                    v-if="form.categoryId && !form.name?.trim()"
                    class="text-sm text-amber-600 dark:text-amber-400 italic"
                  >
                    💡 Enter product name to see suggested sizes, or add custom
                    sizes below
                  </div>
                  <div
                    v-else-if="form.categoryId && form.name?.trim()"
                    class="text-sm text-gray-500 dark:text-gray-400 italic"
                  >
                    No suggested sizes for this product type. Add custom sizes
                    below.
                  </div>
                  <p v-else class="text-sm text-gray-500 dark:text-gray-400">
                    Select a category to see suggested sizes
                  </p>
                </div>
                <!-- Manual size input for custom sizes -->
                <div v-if="form.categoryId" class="mt-4">
                  <label
                    class="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-2"
                  >
                    Add custom sizes (comma-separated):
                  </label>
                  <input
                    v-model="customSizesInput"
                    @blur="addCustomSizes"
                    @keyup.enter="addCustomSizes"
                    type="text"
                    placeholder="e.g., 32GB, 64GB, 128GB or Small, Medium, Large"
                    class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 text-sm focus:ring-2 focus:ring-accent focus:border-accent"
                  />
                  <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    Press Enter or click outside to add sizes
                  </p>
                </div>
              </div>

              <!-- Colors -->
              <div>
                <label
                  class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                >
                  Available Colors
                </label>
                <div class="space-y-3">
                  <div
                    v-for="(color, index) in form.colors"
                    :key="index"
                    class="flex items-center gap-3"
                  >
                    <input
                      v-model="color.name"
                      type="text"
                      placeholder="Color name"
                      class="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-primary dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                    <input
                      v-model="color.value"
                      type="color"
                      class="w-16 h-10 rounded border border-gray-300 dark:border-gray-700"
                    />
                    <button
                      v-if="form.colors.length > 1"
                      type="button"
                      @click="removeColor(index)"
                      class="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300"
                    >
                      <TrashIcon class="w-5 h-5" />
                    </button>
                  </div>
                  <button
                    type="button"
                    @click="addColor"
                    class="text-accent hover:text-accent/80 text-sm font-medium"
                  >
                    + Add Color
                  </button>
                </div>
              </div>

              <!-- Features -->
              <div>
                <label
                  class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                >
                  Features
                </label>
                <div class="space-y-2">
                  <div
                    v-for="(_feature, index) in form.features"
                    :key="index"
                    class="flex items-center gap-2"
                  >
                    <input
                      v-model="form.features[index]"
                      type="text"
                      placeholder="e.g., Free shipping, 30-day return"
                      class="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-primary dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                    <button
                      v-if="form.features.length > 1"
                      type="button"
                      @click="removeFeature(index)"
                      class="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300"
                    >
                      <TrashIcon class="w-5 h-5" />
                    </button>
                  </div>
                  <button
                    type="button"
                    @click="addFeature"
                    class="text-accent hover:text-accent/80 text-sm font-medium"
                  >
                    + Add Feature
                  </button>
                </div>
              </div>

              <!-- Images -->
              <div>
                <label
                  class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                >
                  Product Images (URLs)
                </label>
                <div class="space-y-2">
                  <div
                    v-for="(_image, index) in form.images"
                    :key="index"
                    class="flex items-center gap-2"
                  >
                    <input
                      v-model="form.images[index]"
                      type="url"
                      placeholder="https://example.com/image.jpg"
                      class="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-primary dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                    <button
                      v-if="form.images.length > 1"
                      type="button"
                      @click="removeImage(index)"
                      class="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300"
                    >
                      <TrashIcon class="w-5 h-5" />
                    </button>
                  </div>
                  <button
                    type="button"
                    @click="addImage"
                    class="text-accent hover:text-accent/80 text-sm font-medium"
                  >
                    + Add Image
                  </button>
                </div>
              </div>

              <!-- Error Message -->
              <div
                v-if="error"
                class="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg"
              >
                <p class="text-sm text-red-600 dark:text-red-400">
                  {{ error }}
                </p>
              </div>

              <!-- Actions -->
              <div class="flex gap-4 pt-4">
                <button
                  type="button"
                  @click="close"
                  class="flex-1 border border-gray-300 dark:border-gray-700 text-primary dark:text-gray-100 py-3 px-6 rounded-lg font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  :disabled="loading"
                  class="flex-1 bg-primary dark:bg-gray-800 text-light dark:text-gray-100 py-3 px-6 rounded-lg font-medium hover:bg-secondary dark:hover:bg-gray-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span v-if="loading">Saving...</span>
                  <span v-else>{{
                    mode === "create" ? "Create Product" : "Update Product"
                  }}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { ref, watch, computed } from "vue";
import { useMutation, useQuery } from "@vue/apollo-composable";
import { XMarkIcon, TrashIcon } from "@heroicons/vue/24/outline";
import { useModalStore } from "@/stores/modal";
import { useToastStore } from "@/stores/toast";
import type { Currency } from "@/stores/currency";
import { SIZE_CONFIGS } from "@/constants/sizes";
import { sortSizes } from "@/utils/sizeUtils";
import { CATEGORIES_QUERY } from "@/graphql/operations/category.queries";
import {
  CREATE_PRODUCT_MUTATION,
  UPDATE_PRODUCT_MUTATION,
} from "@/graphql/operations/product.mutations";

interface Props {
  isOpen: boolean;
  product: any;
  mode: "create" | "edit";
}

const props = defineProps<Props>();
const emit = defineEmits<{
  close: [];
  saved: [];
}>();

const modalStore = useModalStore();
const toastStore = useToastStore();

const loading = ref(false);
const error = ref("");
const categories = ref<any[]>([]);
const customSizesInput = ref("");

// Computed property for sorted sizes
const sortedSizes = computed(() => {
  return sortSizes(form.value.sizes);
});

// Get available sizes based on selected category and product name
const availableSizes = computed(() => {
  if (!form.value.categoryId) {
    return SIZE_CONFIGS.default;
  }

  const category = categories.value.find((c) => c.id === form.value.categoryId);
  if (!category) {
    return SIZE_CONFIGS.default;
  }

  const categoryName = category.name.toLowerCase();
  const categorySlug = category.slug.toLowerCase();
  const productName = (form.value.name || "").toLowerCase();
  const combined = `${categoryName} ${categorySlug} ${productName}`;

  // Check for phone/mobile in product name or category (even if under electronics)
  if (
    combined.includes("phone") ||
    combined.includes("smartphone") ||
    combined.includes("mobile") ||
    combined.includes("cell phone") ||
    combined.includes("iphone") ||
    combined.includes("android")
  ) {
    return SIZE_CONFIGS.phones;
  }

  // Check for TV in product name or category
  if (
    combined.includes("tv") ||
    combined.includes("television") ||
    combined.includes("smart tv")
  ) {
    return SIZE_CONFIGS.tvs;
  }

  // Check for laptop in product name or category
  if (
    combined.includes("laptop") ||
    combined.includes("notebook") ||
    combined.includes("macbook")
  ) {
    return SIZE_CONFIGS.laptops;
  }

  // Check for watch in product name or category
  if (
    combined.includes("watch") ||
    combined.includes("smartwatch") ||
    combined.includes("timepiece")
  ) {
    return SIZE_CONFIGS.watches;
  }

  // Check for iron/appliances (usually don't need sizes, but can have capacity)
  if (
    combined.includes("iron") ||
    combined.includes("steam iron") ||
    combined.includes("clothing iron")
  ) {
    // Irons typically don't have sizes, but might have capacity/weight
    return ["1.5L", "2.0L", "2.5L"]; // Water tank capacity
  }

  // Check for other appliances that might have capacity
  if (
    combined.includes("blender") ||
    combined.includes("mixer") ||
    combined.includes("food processor")
  ) {
    return ["500ml", "1L", "1.5L", "2L"]; // Capacity
  }

  // Check for vacuum cleaners
  if (
    combined.includes("vacuum") ||
    combined.includes("cleaner") ||
    combined.includes("hoover")
  ) {
    return ["Compact", "Standard", "Large"]; // Size categories
  }

  // Check for air conditioners
  if (
    combined.includes("air conditioner") ||
    combined.includes("ac unit") ||
    combined.includes("cooling")
  ) {
    return ["0.5 Ton", "1 Ton", "1.5 Ton", "2 Ton", "2.5 Ton"]; // Cooling capacity
  }

  // Check for refrigerators
  if (
    combined.includes("refrigerator") ||
    combined.includes("fridge") ||
    combined.includes("freezer")
  ) {
    return [
      "Small (150L)",
      "Medium (250L)",
      "Large (350L)",
      "Extra Large (500L+)",
    ]; // Capacity
  }

  // Check for washing machines
  if (
    combined.includes("washing machine") ||
    combined.includes("washer") ||
    combined.includes("laundry")
  ) {
    return ["6kg", "7kg", "8kg", "9kg", "10kg", "12kg"]; // Load capacity
  }

  // For generic electronics without specific product name, return empty array
  // This allows vendors to manually add sizes if needed
  if (categoryName === "electronics" || categorySlug === "electronics") {
    // If no product name yet, suggest they enter product name first
    if (!productName || productName.trim().length < 3) {
      return []; // Empty - will show message to enter product name
    }
    // If product name exists but doesn't match any pattern, return empty
    // Vendor can manually add sizes
    return [];
  }

  // Check for exact matches first
  if (SIZE_CONFIGS[categoryName]) {
    return SIZE_CONFIGS[categoryName];
  }
  if (SIZE_CONFIGS[categorySlug]) {
    return SIZE_CONFIGS[categorySlug];
  }

  // Check for partial matches
  for (const [key, sizes] of Object.entries(SIZE_CONFIGS)) {
    if (categoryName.includes(key) || categorySlug.includes(key)) {
      return sizes;
    }
  }

  return SIZE_CONFIGS.default;
});

// Get custom sizes (sizes in form that are not in availableSizes)
// Note: Currently unused but kept for potential future use
// const customSizes = computed(() => {
//   return form.value.sizes.filter(
//     (size) => !availableSizes.value.includes(size)
//   );
// });

const { result: categoriesResult } = useQuery(CATEGORIES_QUERY);
const { mutate: createProductMutation } = useMutation(CREATE_PRODUCT_MUTATION);
const { mutate: updateProductMutation } = useMutation(UPDATE_PRODUCT_MUTATION);

const form = ref({
  name: "",
  description: "",
  price: 0,
  originalPrice: undefined as number | undefined,
  currency: "USD" as Currency,
  stock: 0,
  sku: "",
  categoryId: "",
  badge: "",
  isFeatured: false,
  sizes: [] as string[],
  colors: [{ name: "", value: "#000000" }] as Array<{
    name: string;
    value: string;
  }>,
  features: [""] as string[],
  images: [""] as string[],
});

// Load product data when editing
watch(
  () => props.product,
  (product) => {
    if (product && props.mode === "edit") {
      form.value = {
        name: product.name || "",
        description: product.description || "",
        price: product.price || 0,
        originalPrice: product.originalPrice,
        currency: (product.currency || "USD") as Currency,
        stock: product.stock || 0,
        sku: product.sku || "",
        categoryId: product.category?.id || "",
        badge: product.badge || "",
        isFeatured: product.isFeatured || false,
        sizes: product.sizes ? sortSizes(product.sizes) : [],
        colors: product.colors?.length
          ? product.colors.map((c: any) => ({ name: c.name, value: c.value }))
          : [{ name: "", value: "#000000" }],
        features: product.features?.length ? product.features : [""],
        images: product.images?.length ? product.images : [""],
      };
    } else {
      // Reset form for create mode
      form.value = {
        name: "",
        description: "",
        price: 0,
        originalPrice: undefined,
        currency: "USD" as Currency,
        stock: 0,
        sku: "",
        categoryId: "",
        badge: "",
        isFeatured: false,
        sizes: [],
        colors: [{ name: "", value: "#000000" }],
        features: [""],
        images: [""],
      };
    }
  },
  { immediate: true }
);

const handleSizeClick = (size: string) => {
  try {
    console.log("Size clicked:", size);
    toggleSize(size);
  } catch (error) {
    console.error("Error handling size click:", error);
  }
};

const toggleSize = (size: string) => {
  if (!size || typeof size !== "string") {
    console.error("Invalid size:", size);
    return;
  }

  // Create a new array to ensure reactivity
  const currentSizes = [...form.value.sizes];
  const index = currentSizes.indexOf(size);

  if (index > -1) {
    // Remove the size
    currentSizes.splice(index, 1);
  } else {
    // Add the size
    currentSizes.push(size);
  }

  // Sort and update the form with the new array
  form.value.sizes = sortSizes(currentSizes);
};

// Add size (only if not already present)
// Note: Currently unused but kept for potential future use
// const addSize = (size: string) => {
//   if (!form.value.sizes.includes(size)) {
//     form.value.sizes.push(size);
//   }
// };

// Remove size
const removeSize = (size: string) => {
  const index = form.value.sizes.indexOf(size);
  if (index > -1) {
    form.value.sizes.splice(index, 1);
  }
};

const addCustomSizes = () => {
  if (!customSizesInput.value.trim()) return;

  // Split by comma and clean up each size
  const newSizes = customSizesInput.value
    .split(",")
    .map((s) => s.trim())
    .filter((s) => s.length > 0);

  if (newSizes.length === 0) return;

  // Create a new array with existing sizes
  const currentSizes = [...form.value.sizes];

  // Add sizes that don't already exist
  newSizes.forEach((size) => {
    if (!currentSizes.includes(size)) {
      currentSizes.push(size);
    }
  });

  // Sort and update the form with the new array
  form.value.sizes = sortSizes(currentSizes);

  // Clear input
  customSizesInput.value = "";
};

// Reset sizes when category changes
watch(
  () => form.value.categoryId,
  () => {
    // Optionally clear sizes when category changes
    // form.value.sizes = [];
  }
);

const addColor = () => {
  form.value.colors.push({ name: "", value: "#000000" });
};

const removeColor = (index: number) => {
  form.value.colors.splice(index, 1);
};

const addFeature = () => {
  form.value.features.push("");
};

const removeFeature = (index: number) => {
  form.value.features.splice(index, 1);
};

const addImage = () => {
  form.value.images.push("");
};

const removeImage = (index: number) => {
  form.value.images.splice(index, 1);
};

const close = () => {
  emit("close");
  modalStore.closeProductForm();
};

const handleSubmit = async () => {
  error.value = "";
  loading.value = true;

  try {
    // Filter out empty values
    const submitData = {
      name: form.value.name,
      description: form.value.description || undefined,
      price: form.value.price,
      originalPrice: form.value.originalPrice || undefined,
      currency: form.value.currency,
      images: form.value.images.filter((i) => i.trim()),
      categoryId: form.value.categoryId,
      stock: form.value.stock,
      sku: form.value.sku,
      sizes: form.value.sizes,
      colors: form.value.colors
        .filter((c) => c.name && c.value)
        .map((c) => ({ name: c.name, value: c.value })),
      badge: form.value.badge || undefined,
      features: form.value.features.filter((f) => f.trim()),
      isFeatured: form.value.isFeatured,
    };

    if (props.mode === "create") {
      const result = await createProductMutation({ input: submitData });
      if (result?.data?.createProduct) {
        toastStore.success("Product created successfully");
        emit("saved");
        close();
      }
    } else {
      const result = await updateProductMutation({
        id: props.product.id,
        input: submitData,
      });
      if (result?.data?.updateProduct) {
        toastStore.success("Product updated successfully");
        emit("saved");
        close();
      }
    }
  } catch (err: any) {
    error.value = err.message || "Failed to save product";
    toastStore.error(error.value);
  } finally {
    loading.value = false;
  }
};

// Load categories from GraphQL
watch(
  () => categoriesResult.value,
  (result) => {
    if (result?.categories) {
      categories.value = result.categories;
    }
  },
  { immediate: true }
);
</script>
