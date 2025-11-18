<template>
  <div class="min-h-screen bg-white dark:bg-gray-900 pt-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Header -->
      <div class="mb-8">
        <h1 class="text-3xl font-light text-primary dark:text-gray-100 mb-2">
          My Wishlist
        </h1>
        <p class="text-gray-600 dark:text-gray-400">
          {{ wishlistStore.totalItems }} {{ wishlistStore.totalItems === 1 ? 'item' : 'items' }} saved
        </p>
      </div>

      <!-- Wishlist Items -->
      <div v-if="wishlistItems.length > 0" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <div
          v-for="item in wishlistItems"
          :key="item.id"
          class="group relative bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-lg transition-shadow"
        >
          <!-- Image -->
          <div
            class="relative aspect-square bg-gray-50 dark:bg-gray-700 overflow-hidden cursor-pointer"
            @click="router.push(`/product/${item.id}`)"
          >
            <img
              v-if="item.image"
              :src="item.image"
              :alt="item.name"
              class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div
              v-else
              class="w-full h-full flex items-center justify-center"
            >
              <CubeIcon class="w-24 h-24 text-gray-300 dark:text-gray-600" />
            </div>

            <!-- Remove from Wishlist Button -->
            <button
              @click.stop="handleRemoveFromWishlist(item.id)"
              class="absolute top-3 right-3 w-10 h-10 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center shadow-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors z-10"
              aria-label="Remove from wishlist"
            >
              <HeartIcon class="w-5 h-5 fill-red-500 text-red-500" />
            </button>
          </div>

          <!-- Product Info -->
          <div class="p-4">
            <h3
              class="font-medium text-primary dark:text-gray-100 mb-2 cursor-pointer hover:text-accent transition-colors"
              @click="router.push(`/product/${item.id}`)"
            >
              {{ item.name }}
            </h3>
            <div class="flex items-center justify-between">
              <span class="text-lg font-bold text-primary dark:text-gray-100">
                ${{ item.price.toFixed(2) }}
              </span>
              <button
                @click="handleAddToCart(item)"
                class="px-4 py-2 bg-accent text-primary rounded-lg text-sm font-medium hover:bg-accent/90 transition-colors"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div v-else class="text-center py-20">
        <HeartIcon class="w-24 h-24 mx-auto text-gray-300 dark:text-gray-700 mb-6" />
        <h2 class="text-2xl font-light text-primary dark:text-gray-100 mb-4">
          Your wishlist is empty
        </h2>
        <p class="text-gray-600 dark:text-gray-400 mb-8">
          Start adding items you love to your wishlist!
        </p>
        <router-link
          to="/"
          class="inline-block bg-primary dark:bg-gray-800 text-light dark:text-gray-100 px-8 py-3 rounded-lg font-medium hover:bg-secondary dark:hover:bg-gray-700 transition-colors"
        >
          Continue Shopping
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from "vue";
import { useRouter } from "vue-router";
import { HeartIcon, CubeIcon } from "@heroicons/vue/24/outline";
import { useWishlistStore } from "@/stores/wishlist";
import { useCartStore } from "@/stores/cart";
import { useToastStore } from "@/stores/toast";

const router = useRouter();
const wishlistStore = useWishlistStore();
const cartStore = useCartStore();
const toastStore = useToastStore();

const wishlistItems = computed(() => wishlistStore.items);

onMounted(() => {
  wishlistStore.loadFromLocalStorage();
  cartStore.loadFromLocalStorage();
});

const handleRemoveFromWishlist = (productId: string | number) => {
  wishlistStore.removeItem(productId);
  toastStore.success("Removed from wishlist");
};

const handleAddToCart = (item: any) => {
  cartStore.addItem(
    {
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
    },
    1,
    ""
  );
  toastStore.success("Added to cart");
};
</script>

