<template>
  <header
    :class="
      bgColor === 'white' ? 'bg-white dark:bg-gray-900' : 'bg-transparent'
    "
    class="text-primary dark:text-gray-100 fixed top-0 z-50 w-full transition-all duration-300 border-b border-transparent dark:border-gray-800"
  >
    <div class="flex justify-between items-center p-4 max-w-7xl mx-auto">
      <RouterLink
        to="/"
        class="flex items-center gap-2 hover:text-primary dark:hover:text-accent transition-colors"
      >
        <ShoppingBagIcon
          :class="`w-8 h-8 ${
            bgColor === 'white'
              ? 'text-primary dark:text-gray-200'
              : 'text-light'
          }`"
        />
        <h1
          :class="`text-2xl font-bold ${
            bgColor === 'white'
              ? 'text-primary dark:text-gray-200'
              : 'text-light'
          }`"
        >
          Eco Swift
        </h1>
      </RouterLink>
      <nav class="flex items-center gap-4">
        <CurrencySwitcher />
        <ThemeToggle :color="bgColor === 'white' ? 'gray' : 'light'" />
        <button
          @click="modalStore.openSearch()"
          :class="`hover:text-primary dark:hover:text-accent transition-colors cursor-pointer ${
            bgColor === 'white'
              ? 'text-primary dark:text-gray-200'
              : 'text-light'
          }`"
        >
          <MagnifyingGlassIcon
            :class="`w-6 h-6 ${
              bgColor === 'white'
                ? 'text-primary dark:text-gray-200'
                : 'text-light'
            }`"
          />
        </button>
        <button
          @click="navigateToLogin"
          :class="`hover:text-primary dark:hover:text-accent transition-colors cursor-pointer ${
            bgColor === 'white'
              ? 'text-primary dark:text-gray-200'
              : 'text-light'
          }`"
        >
          <UserIcon
            :class="`w-6 h-6 ${
              bgColor === 'white'
                ? 'text-primary dark:text-gray-200'
                : 'text-light'
            }`"
          />
        </button>
        <button
          @click="navigateToWishlist"
          :class="`hover:text-primary dark:hover:text-accent transition-colors relative cursor-pointer ${
            bgColor === 'white'
              ? 'text-primary dark:text-gray-200'
              : 'text-light'
          }`"
        >
          <HeartIcon
            :class="`w-6 h-6 ${
              bgColor === 'white'
                ? 'text-primary dark:text-gray-200'
                : 'text-light'
            }`"
          />
          <span
            v-if="wishlistStore.totalItems > 0"
            class="absolute -top-2 -right-2 bg-primary dark:bg-accent text-light dark:text-primary text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold"
          >
            {{ wishlistStore.totalItems }}
          </span>
        </button>
        <button
          @click="navigateToCart"
          :class="`hover:text-primary dark:hover:text-accent transition-colors relative cursor-pointer ${
            bgColor === 'white'
              ? 'text-primary dark:text-gray-200'
              : 'text-light'
          }`"
        >
          <ShoppingCartIcon
            :class="`w-6 h-6 ${
              bgColor === 'white'
                ? 'text-primary dark:text-gray-200'
                : 'text-light'
            }`"
          />
          <span
            class="absolute -top-2 -right-2 bg-primary dark:bg-accent text-light dark:text-primary text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold"
          >
            {{ cartStore.totalItems }}
          </span>
        </button>
      </nav>
    </div>

    <!-- Search Modal -->
    <SearchModal
      :is-open="modalStore.search.isOpen"
      @close="modalStore.closeSearch()"
    />
  </header>
</template>

<script setup lang="ts">
const bgColor = ref<string>("transparent");

const setBgColor = (color: string) => {
  bgColor.value = color;
};

onMounted(() => {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 100) {
      setBgColor("white");
    } else {
      setBgColor("transparent");
    }
  });
});

import {
  ShoppingBagIcon,
  MagnifyingGlassIcon,
  UserIcon,
  ShoppingCartIcon,
  HeartIcon,
} from "@heroicons/vue/24/outline";
import { onMounted, ref } from "vue";
import { RouterLink as RouterLink, useRouter } from "vue-router";
import { useModalStore } from "@/stores/modal";
import { useCartStore } from "@/stores/cart";
import { useWishlistStore } from "@/stores/wishlist";
import { useAuthStore } from "@/stores/auth";
import ThemeToggle from "./ThemeToggle.vue";
import SearchModal from "@/components/modals/SearchModal.vue";
import CurrencySwitcher from "./CurrencySwitcher.vue";

const router = useRouter();
const modalStore = useModalStore();
const cartStore = useCartStore();
const wishlistStore = useWishlistStore();
const authStore = useAuthStore();

const navigateToLogin = () => {
  if (authStore.isAuthenticated) {
    // Navigate to appropriate dashboard based on user role
    if (authStore.isAdmin) {
      router.push("/admin");
    } else if (authStore.isVendor) {
      router.push("/vendor");
    } else {
      router.push("/account");
    }
  } else {
    router.push("/login");
  }
};

const navigateToWishlist = () => {
  router.push("/wishlist");
};

const navigateToCart = () => {
  router.push("/cart");
};
</script>
