<template>
  <div class="min-h-screen flex">
    <!-- Left Side - Image & Text -->
    <div
      class="hidden overflow-hidden lg:flex lg:w-1/2 relative bg-gradient-to-br from-primary to-secondary dark:from-gray-900 dark:to-gray-800"
    >
      <div
        class="absolute inset-0 bg-[url('@/assets/background.jpg')] bg-cover bg-center opacity-20"
      ></div>
      <div
        class="relative z-10 flex flex-col justify-center items-center p-12 text-light dark:text-gray-100"
      >
        <div class="max-w-md text-center">
          <div class="mb-8">
            <h1
              class="text-7xl font-bold mb-6 tracking-tight text-light dark:text-gray-100"
            >
              Eco Swift
            </h1>
            <p class="text-lg text-light/90 dark:text-gray-300 leading-relaxed">
              {{ subtitle }}
            </p>
          </div>
          <div class="space-y-4 mt-12">
            <div
              class="flex items-center gap-3 text-light/80 dark:text-gray-400"
            >
              <CheckCircleIcon class="w-5 h-5 text-accent" />
              <span>100% Sustainable Products</span>
            </div>
            <div
              class="flex items-center gap-3 text-light/80 dark:text-gray-400"
            >
              <CheckCircleIcon class="w-5 h-5 text-accent" />
              <span>Carbon Neutral Shipping</span>
            </div>
            <div
              class="flex items-center gap-3 text-light/80 dark:text-gray-400"
            >
              <CheckCircleIcon class="w-5 h-5 text-accent" />
              <span>Eco Certified</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Diagonal Product Images at Bottom Right -->
      <div class="absolute bottom-8 right-8 z-20 w-full h-full">
        <!-- First image - left of diagonal -->
        <div
          class="absolute w-[200px] h-[350px] rounded-[24px] overflow-hidden transform rotate-[310deg] transition-all duration-500 group"
          style="
            bottom: -180px;
            right: -50px;
            opacity: 0.75;
            filter: blur(0.5px);
          "
        >
          <img
            src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=200"
            alt="Product"
            class="w-full h-full object-cover"
          />
          <!-- Elegant radial fade -->
          <div
            class="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-primary/40 dark:to-gray-900/40"
            style="
              background: radial-gradient(
                circle at 30% 70%,
                transparent 0%,
                transparent 40%,
                rgba(49, 54, 71, 0.3) 100%
              );
            "
          ></div>
          <div
            class="absolute inset-0 bg-gradient-to-t from-primary/50 via-transparent to-transparent dark:from-gray-900/50"
          ></div>
        </div>
        <!-- Second image - middle of diagonal -->
        <div
          class="absolute w-[200px] h-[350px] rounded-[24px] overflow-hidden transform rotate-[310deg] transition-all duration-500 group"
          style="bottom: 50px; right: -100px; opacity: 0.8; filter: blur(0.3px)"
        >
          <img
            src="https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=200"
            alt="Product"
            class="w-full h-full object-cover"
          />
          <!-- Elegant radial fade -->
          <div
            class="absolute inset-0"
            style="
              background: radial-gradient(
                circle at 25% 65%,
                transparent 0%,
                transparent 45%,
                rgba(49, 54, 71, 0.25) 100%
              );
            "
          ></div>
          <div
            class="absolute inset-0 bg-gradient-to-t from-primary/40 via-transparent to-transparent dark:from-gray-900/40"
          ></div>
        </div>
        <!-- Third image - right of diagonal -->
        <div
          class="absolute w-[200px] h-[350px] rounded-[24px] overflow-hidden transform rotate-[310deg] transition-all duration-500 group"
          style="
            bottom: 320px;
            right: -100px;
            opacity: 0.65;
            filter: blur(0.7px);
          "
        >
          <img
            src="https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=200"
            alt="Product"
            class="w-full h-full object-cover"
          />
          <!-- Elegant radial fade -->
          <div
            class="absolute inset-0"
            style="
              background: radial-gradient(
                circle at 35% 75%,
                transparent 0%,
                transparent 35%,
                rgba(49, 54, 71, 0.35) 100%
              );
            "
          ></div>
          <div
            class="absolute inset-0 bg-gradient-to-t from-primary/55 via-transparent to-transparent dark:from-gray-900/55"
          ></div>
        </div>
      </div>
    </div>

    <!-- Right Side - Form -->
    <div
      class="flex-1 flex items-center justify-center p-4 sm:p-8 bg-white dark:bg-gray-900"
    >
      <div class="w-full max-w-md">
        <slot />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { CheckCircleIcon } from "@heroicons/vue/24/outline";

interface Props {
  subtitle: string;
}

defineProps<Props>();
</script>
