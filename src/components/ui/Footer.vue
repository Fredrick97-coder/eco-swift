<template>
  <footer class="bg-primary dark:bg-gray-900 text-light dark:text-gray-300">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
        <!-- Brand Column -->
        <div class="col-span-1 md:col-span-2">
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

        <!-- Quick Links -->
        <div>
          <h4 class="font-semibold mb-4 text-light dark:text-gray-100">Quick Links</h4>
          <ul class="space-y-2">
            <li>
              <a
                href="#"
                class="text-light/80 dark:text-gray-400 hover:text-accent transition-colors"
              >
                About Us
              </a>
            </li>
            <li>
              <a
                href="#"
                class="text-light/80 dark:text-gray-400 hover:text-accent transition-colors"
              >
                Contact
              </a>
            </li>
            <li>
              <a
                href="#"
                class="text-light/80 dark:text-gray-400 hover:text-accent transition-colors"
              >
                Shipping Info
              </a>
            </li>
            <li>
              <a
                href="#"
                class="text-light/80 dark:text-gray-400 hover:text-accent transition-colors"
              >
                Returns
              </a>
            </li>
          </ul>
        </div>

        <!-- Customer Service -->
        <div>
          <h4 class="font-semibold mb-4 text-light dark:text-gray-100">Customer Service</h4>
          <ul class="space-y-2">
            <li>
              <a
                href="#"
                class="text-light/80 dark:text-gray-400 hover:text-accent transition-colors"
              >
                FAQ
              </a>
            </li>
            <li>
              <a
                href="#"
                class="text-light/80 dark:text-gray-400 hover:text-accent transition-colors"
              >
                Privacy Policy
              </a>
            </li>
            <li>
              <a
                href="#"
                class="text-light/80 dark:text-gray-400 hover:text-accent transition-colors"
              >
                Terms of Service
              </a>
            </li>
            <li>
              <a
                href="#"
                class="text-light/80 dark:text-gray-400 hover:text-accent transition-colors"
              >
                Sustainability
              </a>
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
import { ShoppingBagIcon } from "@heroicons/vue/24/outline";

const currentYear = computed(() => new Date().getFullYear());
</script>

