<template>
  <footer class="bg-primary dark:bg-gray-900 text-light dark:text-gray-300">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
        <!-- Brand Column -->
        <div class="col-span-1 lg:col-span-2">
          <div class="flex items-center gap-2 mb-4">
            <ShoppingBagIcon class="w-8 h-8 text-accent" />
            <h3 class="text-2xl font-bold">Eco Swift</h3>
          </div>
          <p class="text-light/80 dark:text-gray-400 mb-4 max-w-md">
            Your trusted partner for sustainable shopping. We're committed to
            making eco-friendly products accessible to everyone.
          </p>
          <div class="flex gap-4">
            <a
              href="#"
              class="w-10 h-10 rounded-full bg-white/10 dark:bg-gray-800 hover:bg-accent flex items-center justify-center transition-colors"
              aria-label="Facebook"
            >
              <span class="text-sm">f</span>
            </a>
            <a
              href="#"
              class="w-10 h-10 rounded-full bg-white/10 dark:bg-gray-800 hover:bg-accent flex items-center justify-center transition-colors"
              aria-label="Twitter"
            >
              <span class="text-sm">t</span>
            </a>
            <a
              href="#"
              class="w-10 h-10 rounded-full bg-white/10 dark:bg-gray-800 hover:bg-accent flex items-center justify-center transition-colors"
              aria-label="Instagram"
            >
              <span class="text-sm">ig</span>
            </a>
          </div>
        </div>

        <!-- Navigation -->
        <div>
          <h4 class="font-semibold mb-4 text-light dark:text-gray-100">Navigation</h4>
          <ul class="space-y-2">
            <li>
              <RouterLink
                to="/"
                class="text-light/80 dark:text-gray-400 hover:text-accent transition-colors"
              >
                Home
              </RouterLink>
            </li>
            <li>
              <a
                href="/#categories"
                @click.prevent="scrollToSection('categories')"
                class="text-light/80 dark:text-gray-400 hover:text-accent transition-colors cursor-pointer"
              >
                Categories
              </a>
            </li>
            <li>
              <a
                href="/#products"
                @click.prevent="scrollToSection('products')"
                class="text-light/80 dark:text-gray-400 hover:text-accent transition-colors cursor-pointer"
              >
                Featured Products
              </a>
            </li>
            <li>
              <a
                href="/#benefits"
                @click.prevent="scrollToSection('benefits')"
                class="text-light/80 dark:text-gray-400 hover:text-accent transition-colors cursor-pointer"
              >
                Benefits
              </a>
            </li>
            <li>
              <a
                href="/#newsletter"
                @click.prevent="scrollToSection('newsletter')"
                class="text-light/80 dark:text-gray-400 hover:text-accent transition-colors cursor-pointer"
              >
                Newsletter
              </a>
            </li>
          </ul>
        </div>

        <!-- Shop -->
        <div>
          <h4 class="font-semibold mb-4 text-light dark:text-gray-100">Shop</h4>
          <ul class="space-y-2">
            <li>
              <RouterLink
                to="/cart"
                class="text-light/80 dark:text-gray-400 hover:text-accent transition-colors"
              >
                Shopping Cart
              </RouterLink>
            </li>
            <li>
              <RouterLink
                to="/wishlist"
                class="text-light/80 dark:text-gray-400 hover:text-accent transition-colors"
              >
                Wishlist
              </RouterLink>
            </li>
            <li>
              <RouterLink
                v-for="category in topCategories"
                :key="category.id"
                :to="`/category/${category.slug}`"
                class="text-light/80 dark:text-gray-400 hover:text-accent transition-colors block"
              >
                {{ category.name }}
              </RouterLink>
            </li>
          </ul>
        </div>

        <!-- Customer Service -->
        <div>
          <h4 class="font-semibold mb-4 text-light dark:text-gray-100">Support</h4>
          <ul class="space-y-2">
            <li>
              <RouterLink
                to="/faq"
                class="text-light/80 dark:text-gray-400 hover:text-accent transition-colors"
              >
                FAQ
              </RouterLink>
            </li>
            <li>
              <RouterLink
                to="/shipping"
                class="text-light/80 dark:text-gray-400 hover:text-accent transition-colors"
              >
                Shipping Info
              </RouterLink>
            </li>
            <li>
              <RouterLink
                to="/returns"
                class="text-light/80 dark:text-gray-400 hover:text-accent transition-colors"
              >
                Returns
              </RouterLink>
            </li>
            <li>
              <RouterLink
                to="/contact"
                class="text-light/80 dark:text-gray-400 hover:text-accent transition-colors"
              >
                Contact Us
              </RouterLink>
            </li>
            <li>
              <RouterLink
                to="/privacy"
                class="text-light/80 dark:text-gray-400 hover:text-accent transition-colors"
              >
                Privacy Policy
              </RouterLink>
            </li>
            <li>
              <RouterLink
                to="/terms"
                class="text-light/80 dark:text-gray-400 hover:text-accent transition-colors"
              >
                Terms of Service
              </RouterLink>
            </li>
          </ul>
        </div>
      </div>

      <div
        class="border-t border-light/20 dark:border-gray-700 mt-8 pt-8 text-center text-sm text-light/60 dark:text-gray-500"
      >
        <p>&copy; {{ currentYear }} Eco Swift. All rights reserved.</p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useRouter, useRoute } from "vue-router";
import { useQuery } from "@vue/apollo-composable";
import { ShoppingBagIcon } from "@heroicons/vue/24/outline";
import { CATEGORIES_QUERY } from "@/graphql/operations/category.queries";

const router = useRouter();
const route = useRoute();
const currentYear = computed(() => new Date().getFullYear());

// Fetch categories for navigation
const { result: categoriesResult } = useQuery(CATEGORIES_QUERY, {}, {
  fetchPolicy: "cache-first",
});

const topCategories = computed(() => {
  if (!categoriesResult.value?.categories) return [];
  return categoriesResult.value.categories.slice(0, 4);
});

// Smooth scroll to section on home page
const scrollToSection = (sectionId: string) => {
  const scrollToElement = () => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 80; // Account for fixed header
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  if (route.path === "/") {
    // Already on home page, just scroll
    scrollToElement();
  } else {
    // Navigate to home page first, then scroll
    router.push("/").then(() => {
      setTimeout(() => {
        scrollToElement();
      }, 300);
    });
  }
};
</script>

