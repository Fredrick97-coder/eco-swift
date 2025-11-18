<template>
  <div class="min-h-screen bg-white dark:bg-gray-900 pt-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Loading State -->
      <div v-if="loading" class="text-center py-12">
        <p class="text-gray-600 dark:text-gray-400">Loading product...</p>
      </div>

      <!-- Error State -->
      <div v-else-if="error" class="text-center py-12">
        <p class="text-red-600 dark:text-red-400">
          Failed to load product. Please try again.
        </p>
      </div>

      <!-- Product Not Found -->
      <div v-else-if="!product" class="text-center py-12">
        <p class="text-gray-600 dark:text-gray-400">Product not found</p>
      </div>

      <!-- Product Content -->
      <template v-else>
        <!-- Breadcrumb -->
        <nav class="mb-8 animate-fade-in-up">
          <ol
            class="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400"
          >
            <li>
              <router-link to="/" class="hover:text-accent transition-colors"
                >Home</router-link
              >
            </li>
            <li>/</li>
            <li>
              <router-link
                :to="`/category/${product?.category?.slug || ''}`"
                class="hover:text-accent transition-colors"
              >
                {{ product?.category?.name || "Category" }}
              </router-link>
            </li>
            <li>/</li>
            <li class="text-primary dark:text-gray-200">
              {{ product?.name || "Product" }}
            </li>
          </ol>
        </nav>

        <!-- Main Product Section -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <!-- Image Gallery -->
          <div class="animate-fade-in-up" style="animation-delay: 0.1s">
            <ProductImageGallery :images="product?.images || []" />
          </div>

          <!-- Product Info -->
          <div
            class="space-y-6 animate-fade-in-up"
            style="animation-delay: 0.2s"
          >
            <div>
              <h1
                class="text-4xl font-light text-primary dark:text-gray-100 mb-2"
              >
                {{ product?.name || "Product Name" }}
              </h1>
              <p class="text-lg text-gray-600 dark:text-gray-400">
                SKU: {{ product?.sku || "N/A" }}
              </p>
            </div>

            <!-- Price -->
            <div class="flex items-baseline gap-4">
              <span class="text-3xl font-bold text-primary dark:text-gray-100">
                {{ formatPrice(product?.price || 0, product?.currency) }}
              </span>
              <span
                v-if="product?.originalPrice"
                class="text-xl text-gray-400 line-through"
              >
                {{ formatPrice(product.originalPrice, product?.currency) }}
              </span>
              <span
                v-if="product?.originalPrice"
                class="px-3 py-1 bg-accent/20 text-accent rounded-full text-sm font-medium"
              >
                Save
                {{
                  ((1 - product.price / product.originalPrice) * 100).toFixed(
                    0
                  )
                }}%
              </span>
            </div>

            <!-- Rating -->
            <div v-if="product?.rating" class="flex items-center gap-2">
              <div class="flex items-center">
                <StarIcon
                  v-for="star in 5"
                  :key="star"
                  :class="[
                    'w-5 h-5',
                    star <= Math.round(product.rating)
                      ? 'text-yellow-400 fill-yellow-400'
                      : 'text-gray-300 dark:text-gray-600',
                  ]"
                />
              </div>
              <span class="text-lg font-medium text-primary dark:text-gray-100">
                {{ product.rating.toFixed(1) }}
              </span>
              <span class="text-gray-600 dark:text-gray-400">
                ({{ product.reviewCount || 0 }}
                {{ product.reviewCount === 1 ? "review" : "reviews" }})
              </span>
            </div>

            <!-- Description -->
            <p class="text-gray-700 dark:text-gray-300 leading-relaxed">
              {{ product?.description || "No description available." }}
            </p>

            <!-- Size Selector -->
            <ProductSizeSelector
              :sizes="availableSizes"
              :selected-size="selectedSize"
              :label="sizeLabel"
              :show-size-guide="showSizeGuide"
              @select-size="selectedSize = $event"
            />

            <!-- Color Selector -->
            <ProductColorSelector
              :colors="availableColors"
              :selected-color="selectedColor"
              @select-color="selectedColor = $event"
            />

            <!-- Quantity Selector -->
            <div>
              <label
                class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
              >
                Quantity
              </label>
              <div class="flex items-center gap-4">
                <button
                  @click="decreaseQuantity"
                  :disabled="quantity <= 1"
                  class="w-10 h-10 flex items-center justify-center border border-gray-300 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <MinusIcon class="w-5 h-5" />
                </button>
                <input
                  v-model.number="quantity"
                  type="number"
                  min="1"
                  :max="product?.stock || 1"
                  class="w-20 text-center border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-primary dark:text-gray-100 py-2 focus:outline-none focus:ring-2 focus:ring-accent"
                />
                <button
                  @click="increaseQuantity"
                  :disabled="quantity >= (product?.stock || 1)"
                  class="w-10 h-10 flex items-center justify-center border border-gray-300 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <PlusIcon class="w-5 h-5" />
                </button>
                <span class="text-sm text-gray-600 dark:text-gray-400">
                  {{ product?.stock || 0 }} in stock
                </span>
              </div>
            </div>

            <!-- Action Buttons -->
            <div class="flex gap-4 pt-4">
              <button
                @click="handleAddToCart"
                class="flex-1 bg-primary dark:bg-gray-800 text-light dark:text-gray-100 py-4 px-6 rounded-lg font-medium hover:bg-secondary dark:hover:bg-gray-700 transition-all transform hover:scale-105 active:scale-95"
              >
                Add to Cart
              </button>
              <button
                @click="handleWishlist"
                class="w-14 h-14 flex items-center justify-center border-2 border-gray-300 dark:border-gray-700 rounded-lg hover:border-accent hover:text-accent transition-all"
                :class="{ 'border-accent text-accent': isWishlisted }"
              >
                <HeartIcon
                  :class="isWishlisted ? 'fill-current' : ''"
                  class="w-6 h-6"
                />
              </button>
            </div>

            <!-- Features -->
            <div
              v-if="product?.features && product.features.length > 0"
              class="pt-6 border-t border-gray-200 dark:border-gray-800"
            >
              <h3
                class="text-lg font-medium text-primary dark:text-gray-100 mb-4"
              >
                Features
              </h3>
              <div class="space-y-3">
                <div
                  v-for="(feature, index) in product.features"
                  :key="index"
                  class="flex items-center gap-3 text-gray-700 dark:text-gray-300"
                >
                  <CheckCircleIcon class="w-5 h-5 text-accent flex-shrink-0" />
                  <span>{{ feature }}</span>
                </div>
              </div>
            </div>

            <!-- Default Features if no product features -->
            <div
              v-else
              class="pt-6 border-t border-gray-200 dark:border-gray-800"
            >
              <div class="space-y-3">
                <div
                  class="flex items-center gap-3 text-gray-700 dark:text-gray-300"
                >
                  <CheckCircleIcon class="w-5 h-5 text-accent flex-shrink-0" />
                  <span>Free shipping on orders over $50</span>
                </div>
                <div
                  class="flex items-center gap-3 text-gray-700 dark:text-gray-300"
                >
                  <CheckCircleIcon class="w-5 h-5 text-accent flex-shrink-0" />
                  <span>30-day return policy</span>
                </div>
                <div
                  class="flex items-center gap-3 text-gray-700 dark:text-gray-300"
                >
                  <CheckCircleIcon class="w-5 h-5 text-accent flex-shrink-0" />
                  <span>100% sustainable materials</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Reviews Section -->
        <div class="mb-16 animate-fade-in-up" style="animation-delay: 0.4s">
          <ProductReviews
            :product-id="productId"
            :product-rating="product?.rating"
            :product-review-count="product?.reviewCount"
          />
        </div>

        <!-- Related Products -->
        <RelatedProducts
          :product-id="productId"
          :category-id="product?.category?.id"
        />
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from "vue";
import { useRoute } from "vue-router";
import { useQuery } from "@vue/apollo-composable";
import { formatPrice } from "@/utils/price";
import { getSizeLabel } from "@/utils/sizeLabel";
import { useCartStore } from "@/stores/cart";
import { useWishlistStore } from "@/stores/wishlist";
import { useModalStore } from "@/stores/modal";
import { useToastStore } from "@/stores/toast";
import { PRODUCT_QUERY } from "@/graphql/operations/product.queries";
import {
  MinusIcon,
  PlusIcon,
  HeartIcon,
  CheckCircleIcon,
  StarIcon,
} from "@heroicons/vue/24/outline";
import ProductImageGallery from "@/components/product/ProductImageGallery.vue";
import ProductSizeSelector from "@/components/product/ProductSizeSelector.vue";
import ProductColorSelector from "@/components/product/ProductColorSelector.vue";
import ProductReviews from "@/components/product/ProductReviews.vue";
import RelatedProducts from "@/components/product/RelatedProducts.vue";

const route = useRoute();
// Make productId reactive to route changes
const productId = computed(() => route.params.id as string);
const cartStore = useCartStore();
const wishlistStore = useWishlistStore();
const modalStore = useModalStore();
const toastStore = useToastStore();

// Make query variables reactive
const queryVariables = computed(() => ({
  id: productId.value,
}));

const {
  result: productResult,
  loading,
  error,
} = useQuery(PRODUCT_QUERY, queryVariables, {
  fetchPolicy: "cache-and-network",
});

const product = computed(() => productResult.value?.product || null);

const selectedSize = ref<string>("");
const selectedColor = ref<string>("");
const quantity = ref<number>(1);

const isWishlisted = computed(() => {
  return product.value ? wishlistStore.isInWishlist(product.value.id) : false;
});

const availableSizes = computed(() => {
  return product.value?.sizes && product.value.sizes.length > 0
    ? product.value.sizes
    : ["XS", "S", "M", "L", "XL", "XXL"];
});

console.log(product, "product");

const availableColors = computed(() => {
  return product.value?.colors && product.value.colors.length > 0
    ? product.value.colors
    : [{ name: "Default", value: "#000000" }];
});

// Determine the size label based on category and product name
const sizeLabel = computed(() => {
  return getSizeLabel(
    product.value?.category?.name,
    product.value?.category?.slug,
    product.value?.name,
    availableSizes.value
  );
});

// Show size guide only for clothing/apparel items
const showSizeGuide = computed(() => {
  const categoryLower = (product.value?.category?.name || "").toLowerCase();
  const slugLower = (product.value?.category?.slug || "").toLowerCase();
  const combined = `${categoryLower} ${slugLower}`;

  return (
    combined.includes("clothing") ||
    combined.includes("apparel") ||
    combined.includes("fashion") ||
    combined.includes("shoe") ||
    combined.includes("footwear")
  );
});

// Watch for route changes to refetch product data
watch(
  () => route.params.id,
  (newId, oldId) => {
    if (newId && newId !== oldId) {
      // Reset form state when product changes
      selectedSize.value = "";
      selectedColor.value = "";
      quantity.value = 1;
      // Refetch will happen automatically due to reactive query variables
    }
  }
);

// Set default selections when product loads
watch(
  () => product.value,
  (newProduct) => {
    if (newProduct) {
      // Set default size if available
      if (newProduct.sizes && newProduct.sizes.length > 0) {
        selectedSize.value = newProduct.sizes[0];
      }
      // Set default color if available
      if (newProduct.colors && newProduct.colors.length > 0) {
        selectedColor.value = newProduct.colors[0].value;
      }
    }
  },
  { immediate: true }
);

const decreaseQuantity = () => {
  if (quantity.value > 1) {
    quantity.value--;
  }
};

const increaseQuantity = () => {
  if (product.value && quantity.value < product.value.stock) {
    quantity.value++;
  }
};

const handleAddToCart = () => {
  if (!product.value) {
    toastStore.error("Product not available");
    return;
  }

  if (product.value.stock === 0) {
    toastStore.error("This product is out of stock");
    return;
  }

  if (quantity.value > product.value.stock) {
    toastStore.error(`Only ${product.value.stock} items available`);
    return;
  }

  cartStore.addItem(
    {
      id: product.value.id,
      name: product.value.name,
      price: product.value.price,
      image: product.value.images?.[0] || "",
    },
    quantity.value,
    selectedSize.value,
    selectedColor.value
  );

  // Show notification
  modalStore.showAddToCartNotification(
    {
      name: product.value.name,
      image: product.value.images?.[0] || "",
      price: product.value.price,
    },
    quantity.value
  );

  toastStore.success("Product added to cart");
};

const handleWishlist = () => {
  if (!product.value) return;

  wishlistStore.toggleItem({
    id: product.value.id,
    name: product.value.name,
    price: product.value.price,
    image: product.value.images?.[0] || "",
  });

  if (isWishlisted.value) {
    toastStore.success("Added to wishlist");
  } else {
    toastStore.info("Removed from wishlist");
  }
};
</script>
