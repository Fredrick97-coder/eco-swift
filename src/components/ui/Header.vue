<template>
  <header
    :class="
      bgColor === 'white' ? 'bg-white dark:bg-gray-900' : 'bg-transparent'
    "
    class="text-primary dark:text-gray-100 fixed top-0 z-50 w-full transition-all duration-300 border-b border-transparent dark:border-gray-800"
  >
    <div class="flex justify-between items-center px-3 sm:px-4 md:px-6 py-3 sm:py-4 max-w-7xl mx-auto">
      <RouterLink
        to="/"
        class="flex items-center gap-1.5 sm:gap-2 hover:text-primary dark:hover:text-accent transition-colors"
      >
        <ShoppingBagIcon
          :class="`w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 ${
            bgColor === 'white'
              ? 'text-primary dark:text-gray-200'
              : 'text-light'
          }`"
        />
        <h1
          :class="`text-lg sm:text-xl md:text-2xl font-bold ${
            bgColor === 'white'
              ? 'text-primary dark:text-gray-200'
              : 'text-light'
          }`"
        >
          Eco Swift
        </h1>
      </RouterLink>
      
      <!-- Desktop Navigation -->
      <nav class="hidden md:flex items-center gap-3 lg:gap-4">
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
            :class="`w-5 h-5 lg:w-6 lg:h-6 ${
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
            :class="`w-5 h-5 lg:w-6 lg:h-6 ${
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
            :class="`w-5 h-5 lg:w-6 lg:h-6 ${
              bgColor === 'white'
                ? 'text-primary dark:text-gray-200'
                : 'text-light'
            }`"
          />
          <span
            v-if="wishlistStore.totalItems > 0"
            class="absolute -top-1.5 -right-1.5 sm:-top-2 sm:-right-2 bg-primary dark:bg-accent text-light dark:text-primary text-[10px] sm:text-xs rounded-full w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center font-bold"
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
            :class="`w-5 h-5 lg:w-6 lg:h-6 ${
              bgColor === 'white'
                ? 'text-primary dark:text-gray-200'
                : 'text-light'
            }`"
          />
          <span
            class="absolute -top-1.5 -right-1.5 sm:-top-2 sm:-right-2 bg-primary dark:bg-accent text-light dark:text-primary text-[10px] sm:text-xs rounded-full w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center font-bold"
          >
            {{ cartStore.totalItems }}
          </span>
        </button>
      </nav>

      <!-- Mobile Navigation -->
      <nav class="flex md:hidden items-center gap-2">
        <button
          @click="modalStore.openSearch()"
          :class="`hover:text-primary dark:hover:text-accent transition-colors cursor-pointer ${
            bgColor === 'white'
              ? 'text-primary dark:text-gray-200'
              : 'text-light'
          }`"
        >
          <MagnifyingGlassIcon
            :class="`w-5 h-5 ${
              bgColor === 'white'
                ? 'text-primary dark:text-gray-200'
                : 'text-light'
            }`"
          />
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
            :class="`w-5 h-5 ${
              bgColor === 'white'
                ? 'text-primary dark:text-gray-200'
                : 'text-light'
            }`"
          />
          <span
            v-if="cartStore.totalItems > 0"
            class="absolute -top-1.5 -right-1.5 bg-primary dark:bg-accent text-light dark:text-primary text-[10px] rounded-full w-4 h-4 flex items-center justify-center font-bold"
          >
            {{ cartStore.totalItems }}
          </span>
        </button>
        <button
          @click.stop="toggleMobileMenu"
          :class="`hover:text-primary dark:hover:text-accent transition-colors cursor-pointer ${
            bgColor === 'white'
              ? 'text-primary dark:text-gray-200'
              : 'text-light'
          }`"
          aria-label="Toggle menu"
        >
          <Bars3Icon
            v-if="!isMobileMenuOpen"
            :class="`w-6 h-6 ${
              bgColor === 'white'
                ? 'text-primary dark:text-gray-200'
                : 'text-light'
            }`"
          />
          <XMarkIcon
            v-else
            :class="`w-6 h-6 ${
              bgColor === 'white'
                ? 'text-primary dark:text-gray-200'
                : 'text-light'
            }`"
          />
        </button>
      </nav>
    </div>

    <!-- Mobile Sidebar Drawer Overlay -->
    <div
      v-if="isMobileMenuOpen"
      class="md:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity duration-300"
      @click="toggleMobileMenu"
    ></div>

    <!-- Mobile Sidebar Drawer -->
    <div
      data-drawer
      :class="`md:hidden fixed top-0 right-0 h-full w-80 max-w-[85vw] ${
        bgColor === 'white'
          ? 'bg-white dark:bg-gray-900'
          : 'bg-primary dark:bg-gray-900'
      } shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${
        isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
      }`"
    >
      <!-- Drawer Header -->
      <div class="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-800">
        <h2 class="text-lg font-bold text-primary dark:text-gray-100">Menu</h2>
        <button
          @click="toggleMobileMenu"
          class="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          aria-label="Close menu"
        >
          <XMarkIcon class="w-6 h-6 text-primary dark:text-gray-200" />
        </button>
      </div>

      <!-- Drawer Content -->
      <div class="flex flex-col h-[calc(100vh-64px)] overflow-y-auto">
        <div class="flex-1 px-4 py-6 space-y-2">
          <!-- User Account Section -->
          <button
            @click="navigateToLogin"
            class="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-left"
          >
            <UserIcon class="w-6 h-6 text-primary dark:text-gray-200" />
            <span class="font-medium text-primary dark:text-gray-100">
              {{ authStore.isAuthenticated ? 'My Account' : 'Login / Sign Up' }}
            </span>
          </button>

          <!-- Wishlist -->
          <button
            @click="navigateToWishlist"
            class="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-left relative"
          >
            <HeartIcon class="w-6 h-6 text-primary dark:text-gray-200" />
            <span class="font-medium text-primary dark:text-gray-100">Wishlist</span>
            <span
              v-if="wishlistStore.totalItems > 0"
              class="ml-auto bg-primary dark:bg-accent text-light dark:text-primary text-xs rounded-full w-6 h-6 flex items-center justify-center font-bold"
            >
              {{ wishlistStore.totalItems }}
            </span>
          </button>

          <!-- Search -->
          <button
            @click="() => { modalStore.openSearch(); isMobileMenuOpen = false; }"
            class="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-left"
          >
            <MagnifyingGlassIcon class="w-6 h-6 text-primary dark:text-gray-200" />
            <span class="font-medium text-primary dark:text-gray-100">Search</span>
          </button>

          <!-- Divider -->
          <div class="border-t border-gray-200 dark:border-gray-800 my-4"></div>

          <!-- Settings Section -->
          <div class="space-y-3">
            <div class="px-4 py-2">
              <p class="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">
                Settings
              </p>
              
              <!-- Theme Toggle -->
              <div class="flex items-center justify-between px-4 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                <div class="flex items-center gap-3">
                  <div class="w-6 h-6 flex items-center justify-center">
                    <svg class="w-5 h-5 text-primary dark:text-gray-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                  </div>
                  <span class="font-medium text-primary dark:text-gray-100">Theme</span>
                </div>
                <ThemeToggle :color="bgColor === 'white' ? 'gray' : 'light'" />
              </div>

              <!-- Currency Switcher -->
              <div class="px-4 py-3">
                <p class="text-sm font-medium text-primary dark:text-gray-100 mb-2">Currency</p>
                <CurrencySwitcher />
              </div>
            </div>
          </div>
        </div>

        <!-- Drawer Footer -->
        <div class="border-t border-gray-200 dark:border-gray-800 p-4">
          <div class="text-center">
            <p class="text-xs text-gray-500 dark:text-gray-400">
              © 2024 Eco Swift
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Search Modal -->
    <SearchModal
      :is-open="modalStore.search.isOpen"
      @close="modalStore.closeSearch()"
    />
  </header>
</template>

<script setup lang="ts">
import { onMounted, ref, watch } from "vue";
import { RouterLink as RouterLink, useRouter } from "vue-router";
import {
  ShoppingBagIcon,
  MagnifyingGlassIcon,
  UserIcon,
  ShoppingCartIcon,
  HeartIcon,
  Bars3Icon,
  XMarkIcon,
} from "@heroicons/vue/24/outline";
import { useModalStore } from "@/stores/modal";
import { useCartStore } from "@/stores/cart";
import { useWishlistStore } from "@/stores/wishlist";
import { useAuthStore } from "@/stores/auth";
import ThemeToggle from "./ThemeToggle.vue";
import SearchModal from "@/components/modals/SearchModal.vue";
import CurrencySwitcher from "./CurrencySwitcher.vue";

const bgColor = ref<string>("transparent");
const isMobileMenuOpen = ref<boolean>(false);

const setBgColor = (color: string) => {
  bgColor.value = color;
};

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value;
};

onMounted(() => {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 100) {
      setBgColor("white");
    } else {
      setBgColor("transparent");
    }
  });

  // Close mobile menu when clicking outside (but not on the header itself)
  const handleClickOutside = (event: MouseEvent) => {
    const target = event.target as HTMLElement;
    // Don't close if clicking on header or drawer
    if (!target.closest('header') && !target.closest('[data-drawer]')) {
      isMobileMenuOpen.value = false;
    }
  };
  document.addEventListener('click', handleClickOutside);
  
  // Close mobile menu on route change
  watch(() => router.currentRoute.value.path, () => {
    isMobileMenuOpen.value = false;
  });
});

const router = useRouter();
const modalStore = useModalStore();
const cartStore = useCartStore();
const wishlistStore = useWishlistStore();
const authStore = useAuthStore();

const navigateToLogin = () => {
  isMobileMenuOpen.value = false;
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
  isMobileMenuOpen.value = false;
  router.push("/wishlist");
};

const navigateToCart = () => {
  router.push("/cart");
};
</script>
