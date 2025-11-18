<template>
  <div class="min-h-screen bg-white dark:bg-gray-900 pt-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <!-- Header -->
      <div class="mb-8">
        <h1 class="text-4xl font-light text-primary dark:text-gray-100 mb-2">
          Shopping Cart
        </h1>
        <p class="text-gray-600 dark:text-gray-400">
          {{ cartStore.totalItems }} {{ cartStore.totalItems === 1 ? 'item' : 'items' }} in your cart
        </p>
      </div>

      <div v-if="cartStore.items.length === 0" class="text-center py-20">
        <ShoppingBagIcon class="w-24 h-24 mx-auto text-gray-300 dark:text-gray-700 mb-6" />
        <h2 class="text-2xl font-light text-primary dark:text-gray-100 mb-4">
          Your cart is empty
        </h2>
        <p class="text-gray-600 dark:text-gray-400 mb-8">
          Start adding items to your cart to continue shopping
        </p>
        <router-link
          to="/"
          class="inline-block bg-primary dark:bg-gray-800 text-light dark:text-gray-100 px-8 py-3 rounded-lg font-medium hover:bg-secondary dark:hover:bg-gray-700 transition-colors"
        >
          Continue Shopping
        </router-link>
      </div>

      <div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Cart Items -->
        <div class="lg:col-span-2 space-y-4">
          <CartItem
            v-for="item in cartStore.items"
            :key="item.id"
            :item="item"
            @update-quantity="handleUpdateQuantity"
            @remove-item="handleRemoveItem"
          />
        </div>

        <!-- Order Summary -->
        <div class="lg:col-span-1">
          <div class="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 sticky top-24">
            <h2 class="text-2xl font-light text-primary dark:text-gray-100 mb-6">
              Order Summary
            </h2>

            <div class="space-y-4 mb-6">
              <div class="flex justify-between text-gray-700 dark:text-gray-300">
                <span>Subtotal</span>
                <span>${{ cartStore.subtotal.toFixed(2) }}</span>
              </div>
              <div class="flex justify-between text-gray-700 dark:text-gray-300">
                <span>Shipping</span>
                <span class="text-accent">
                  {{ cartStore.shippingCost === 0 ? 'Free' : `$${cartStore.shippingCost.toFixed(2)}` }}
                </span>
              </div>
              <div class="flex justify-between text-gray-700 dark:text-gray-300">
                <span>Tax</span>
                <span>${{ cartStore.tax.toFixed(2) }}</span>
              </div>
              <div class="border-t border-gray-300 dark:border-gray-700 pt-4 mt-4">
                <div class="flex justify-between text-xl font-bold text-primary dark:text-gray-100">
                  <span>Total</span>
                  <span>${{ cartStore.total.toFixed(2) }}</span>
                </div>
              </div>
            </div>

            <button
              @click="handleCheckout"
              class="w-full bg-primary dark:bg-gray-800 text-light dark:text-gray-100 py-4 px-6 rounded-lg font-medium hover:bg-secondary dark:hover:bg-gray-700 transition-all transform hover:scale-105 active:scale-95 mb-4"
            >
              Proceed to Checkout
            </button>

            <router-link
              to="/"
              class="block text-center text-accent hover:text-accent/80 transition-colors text-sm"
            >
              Continue Shopping
            </router-link>

            <!-- Security Badge -->
            <div class="mt-6 pt-6 border-t border-gray-300 dark:border-gray-700">
              <div class="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                <ShieldCheckIcon class="w-5 h-5 text-accent" />
                <span>Secure checkout</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from "vue";
import { useRouter, useRoute } from "vue-router";
import { useCartStore } from "@/stores/cart";
import { useAuthStore } from "@/stores/auth";
import { useToastStore } from "@/stores/toast";
import {
  ShoppingBagIcon,
  ShieldCheckIcon,
} from "@heroicons/vue/24/outline";
import CartItem from "@/components/cart/CartItem.vue";

const router = useRouter();
const route = useRoute();
const cartStore = useCartStore();
const authStore = useAuthStore();
const toastStore = useToastStore();

const handleUpdateQuantity = (itemId: string, quantity: number) => {
  cartStore.updateQuantity(itemId, quantity);
};

const handleRemoveItem = (itemId: string) => {
  cartStore.removeItem(itemId);
};

const handleCheckout = () => {
  // Check if user is authenticated
  if (!authStore.isAuthenticated) {
    toastStore.warning("Please sign in to proceed to checkout");
    router.push("/login?redirect=" + encodeURIComponent(route.fullPath));
    return;
  }

  router.push("/checkout");
};

onMounted(() => {
  cartStore.loadFromLocalStorage();
});
</script>

