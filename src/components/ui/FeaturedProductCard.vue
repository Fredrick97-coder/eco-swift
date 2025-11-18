<template>
  <div class="group relative bg-white dark:bg-gray-900 overflow-hidden">
    <div class="grid md:grid-cols-2 min-h-[500px]">
      <!-- Image Section -->
      <div class="relative bg-gray-50 dark:bg-gray-800 overflow-hidden">
        <div class="absolute inset-0 flex items-center justify-center">
          <img
            v-if="product.image"
            :src="product.image"
            :alt="product.name"
            class="w-full h-full object-cover"
          />
          <CubeIcon v-else class="w-48 h-48 text-gray-200 dark:text-gray-700" />
        </div>
        <!-- Wishlist Button -->
        <button
          @click.stop="handleWishlist"
          :class="[
            'absolute top-6 right-6 w-12 h-12 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center shadow-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors z-10',
            isWishlisted && 'bg-red-50 dark:bg-red-900/20',
          ]"
          aria-label="Add to wishlist"
        >
          <HeartIcon
            :class="[
              'w-6 h-6',
              isWishlisted
                ? 'fill-red-500 text-red-500'
                : 'text-gray-600 dark:text-gray-400',
            ]"
          />
        </button>
        <!-- Badge -->
        <div
          v-if="product.badge"
          class="absolute top-6 left-6 bg-white dark:bg-gray-800 px-4 py-2 text-sm font-semibold text-primary dark:text-gray-100 z-10"
        >
          {{ product.badge }}
        </div>
      </div>

      <!-- Content Section -->
      <div
        class="p-12 lg:p-16 flex flex-col justify-center bg-white dark:bg-gray-900"
      >
        <div
          class="inline-block mb-6 text-xs font-semibold text-accent uppercase tracking-wider"
        >
          Featured Product
        </div>
        <h2
          class="text-4xl lg:text-5xl font-light text-primary dark:text-gray-100 mb-6 leading-tight"
        >
          {{ product.name }}
        </h2>
        <p
          class="text-lg text-gray-600 dark:text-gray-400 mb-8 leading-relaxed max-w-md line-clamp-6"
        >
          {{ product.description }}
        </p>
        <div class="mb-10">
          <span
            class="text-4xl lg:text-5xl font-light text-primary dark:text-gray-100"
          >
            {{
              formatPrice(
                product.price,
                product.currency as Currency | undefined
              )
            }}
          </span>
          <span
            v-if="product.originalPrice"
            class="text-2xl text-gray-400 line-through ml-4"
          >
            {{
              formatPrice(
                product.originalPrice,
                product.currency as Currency | undefined
              )
            }}
          </span>
        </div>
        <div class="flex gap-4">
          <button
            @click="$emit('add-to-cart', product.id)"
            class="flex-1 bg-primary dark:bg-gray-800 text-light dark:text-gray-100 py-4 px-8 font-medium hover:bg-secondary dark:hover:bg-gray-700 transition-colors"
          >
            Add to Cart
          </button>
          <button
            @click="$emit('view-details', product.id)"
            class="flex-1 border border-gray-300 dark:border-gray-700 text-primary dark:text-gray-100 py-4 px-8 font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { CubeIcon, HeartIcon } from "@heroicons/vue/24/outline";
import { useWishlistStore } from "@/stores/wishlist";
import { useToastStore } from "@/stores/toast";
import { formatPrice } from "@/utils/price";
import type { Currency } from "@/stores/currency";
import type { Product } from "./ProductCard.vue";

interface Props {
  product: Product;
}

const props = defineProps<Props>();

const emit = defineEmits<{
  "add-to-cart": [id: string | number];
  "view-details": [id: string | number];
  wishlist: [id: string | number];
}>();

const wishlistStore = useWishlistStore();
const toastStore = useToastStore();

// Load wishlist store immediately (synchronously)
wishlistStore.loadFromLocalStorage();

const isWishlisted = computed(() => {
  if (!props.product?.id) return false;
  // Access state.items directly for reactivity
  const idStr = String(props.product.id);
  return wishlistStore.items.some((item) => String(item.id) === idStr);
});

const handleWishlist = (e?: Event) => {
  if (e) {
    e.stopPropagation();
    e.preventDefault();
  }

  if (!props.product?.id) return;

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
</script>
