<template>
  <div
    :class="[
      'group relative',
      variant === 'large' && 'md:col-span-2 lg:row-span-2',
      size,
    ]"
  >
    <!-- Large Featured Variant -->
    <div
      v-if="variant === 'large'"
      class="relative h-full min-h-[600px] bg-white dark:bg-gray-900 overflow-hidden"
    >
      <div class="grid md:grid-cols-2 h-full">
        <!-- Image Section -->
        <div class="relative bg-gray-100 dark:bg-gray-800 overflow-hidden">
          <div class="absolute inset-0 flex items-center justify-center">
            <!-- <CubeIcon class="w-32 h-32 text-gray-300 dark:text-gray-700" /> -->
            <img
              :src="product.image || 'https://via.placeholder.com/400'"
              alt="Product Image"
              class="w-full h-full object-cover"
            />
          </div>
          <!-- Wishlist Button -->
          <button
            @click.stop="handleWishlist"
            :class="[
              'absolute top-4 right-4 w-10 h-10 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center shadow-md hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors z-10',
              isWishlisted && 'bg-red-50 dark:bg-red-900/20',
            ]"
            aria-label="Add to wishlist"
          >
            <HeartIcon
              :class="[
                'w-5 h-5',
                isWishlisted
                  ? 'fill-red-500 text-red-500'
                  : 'text-gray-600 dark:text-gray-400',
              ]"
            />
          </button>
        </div>

        <!-- Content Section -->
        <div
          class="p-8 lg:p-12 flex flex-col justify-center bg-white dark:bg-gray-900"
        >
          <div
            v-if="product.badge"
            class="inline-block mb-4 text-xs font-semibold text-accent uppercase tracking-wider"
          >
            {{ product.badge }}
          </div>
          <h3
            class="text-3xl lg:text-4xl font-light text-primary dark:text-gray-100 mb-4"
          >
            {{ product.name }}
          </h3>
          <p class="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed line-clamp-6 text-sm">
            {{ product.description }}
          </p>
          <div class="mb-8">
            <span class="text-3xl font-light text-primary dark:text-gray-100">
              {{ formatPrice(product.price, product.currency as Currency | undefined) }}
            </span>
            <span
              v-if="product.originalPrice"
              class="text-lg text-gray-400 line-through ml-3"
            >
              {{ formatPrice(product.originalPrice, product.currency as Currency | undefined) }}
            </span>
          </div>
          <div class="flex gap-3">
            <button
              @click="$emit('add-to-cart', product.id)"
              class="flex-1 bg-primary dark:bg-gray-800 text-light dark:text-gray-100 py-3 px-6 font-medium hover:bg-secondary dark:hover:bg-gray-700 transition-colors"
            >
              Add to Cart
            </button>
            <button
              @click="$emit('view-details', product.id)"
              class="flex-1 border border-gray-300 dark:border-gray-700 text-primary dark:text-gray-100 py-3 px-6 font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            >
              View Details
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Standard Variant - Clean Minimal Design -->
    <div
      v-else
      class="relative bg-white dark:bg-gray-900 overflow-hidden group cursor-pointer"
      @click="router.push(`/product/${product.id}`)"
    >
      <!-- Image Section -->
      <div
        class="relative aspect-square bg-gray-50 dark:bg-gray-800 overflow-hidden"
      >
        <div class="absolute inset-0 flex items-center justify-center">
          <img
            v-if="product.image"
            :src="product.image"
            :alt="product.name"
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <CubeIcon
            v-else
            class="w-24 h-24 text-gray-200 dark:text-gray-700 group-hover:scale-105 transition-transform duration-300"
          />
        </div>

        <!-- Wishlist Button - Top Right -->
        <button
          @click.stop="handleWishlist"
          :class="[
            'absolute top-3 right-3 w-8 h-8 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow-sm hover:bg-gray-50 dark:hover:bg-gray-700 z-20',
            isWishlisted && 'opacity-100',
          ]"
          aria-label="Add to wishlist"
        >
          <HeartIcon
            :class="[
              'w-4 h-4',
              isWishlisted
                ? 'fill-red-500 text-red-500'
                : 'text-gray-600 dark:text-gray-400',
            ]"
          />
        </button>

        <!-- Badge - Top Left -->
        <div
          v-if="product.badge"
          class="absolute top-3 left-3 bg-white dark:bg-gray-800 px-2 py-1 text-xs font-medium text-primary dark:text-gray-100 z-10"
        >
          {{ product.badge }}
        </div>

        <!-- Quick View Button -->
        <button
          @click.stop="handleQuickView"
          class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
        >
          <div
            class="bg-white dark:bg-gray-800 px-6 py-3 rounded-lg shadow-lg font-medium text-primary dark:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            Quick View
          </div>
        </button>
      </div>

      <!-- Product Info - Clean Typography -->
      <div class="p-4">
        <h3
          class="text-sm font-normal text-primary dark:text-gray-100 mb-1 line-clamp-2 group-hover:text-accent dark:group-hover:text-accent transition-colors"
        >
          {{ product.name }}
        </h3>
        <div class="flex items-center justify-between mt-2">
          <div>
            <span class="text-base font-medium text-primary dark:text-gray-100">
              {{ formatPrice(product.price, product.currency as Currency | undefined) }}
            </span>
            <span
              v-if="product.originalPrice"
              class="text-sm text-gray-400 line-through ml-2"
            >
              {{ formatPrice(product.originalPrice, product.currency as Currency | undefined) }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useRouter } from "vue-router";
import { useModalStore } from "@/stores/modal";
import { useWishlistStore } from "@/stores/wishlist";
import { useToastStore } from "@/stores/toast";
import { CubeIcon, HeartIcon } from "@heroicons/vue/24/outline";
import { formatPrice } from "@/utils/price";
import type { Currency } from "@/stores/currency";

const router = useRouter();
const modalStore = useModalStore();
const wishlistStore = useWishlistStore();
const toastStore = useToastStore();

// Load wishlist store immediately (synchronously)
wishlistStore.loadFromLocalStorage();

export interface Product {
  id: string | number;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  currency?: string;
  badge?: string;
  image?: string;
  images?: string[];
  sizes?: string[];
  category?: {
    name?: string;
    slug?: string;
  };
}

interface Props {
  product: Product;
  variant?: "large" | "medium" | "small";
  size?: string; // For grid column span classes
}

const props = withDefaults(defineProps<Props>(), {
  variant: "medium",
  size: "",
});

const emit = defineEmits<{
  "add-to-cart": [id: string | number];
  "quick-add": [id: string | number];
  "view-details": [id: string | number];
  wishlist: [id: string | number];
}>();

const isWishlisted = computed(() => {
  if (!props.product?.id) return false;
  // Access state.items directly for reactivity
  const idStr = String(props.product.id);
  return wishlistStore.items.some((item) => String(item.id) === idStr);
});

const handleQuickView = () => {
  modalStore.openQuickView({
    id: props.product.id,
    name: props.product.name,
    price: props.product.price,
    originalPrice: props.product.originalPrice,
    currency: props.product.currency,
    description: props.product.description || "",
    images: props.product.images || [props.product.image || ""],
    sizes: props.product.sizes,
    category: props.product.category,
  });
};

const handleWishlist = () => {
  const wasInWishlist = wishlistStore.isInWishlist(props.product.id);
  wishlistStore.toggleItem({
    id: props.product.id,
    name: props.product.name,
    price: props.product.price,
    image: props.product.image || props.product.images?.[0] || "",
  });
  // Don't emit - component handles wishlist internally
  // emit("wishlist", props.product.id);

  // Show toast notification
  if (wasInWishlist) {
    toastStore.success("Removed from wishlist");
  } else {
    toastStore.success("Added to wishlist");
  }
};

console.log(props.product);
</script>
