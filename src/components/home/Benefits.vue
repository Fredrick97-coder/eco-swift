<template>
  <section id="benefits" class="py-16 bg-white dark:bg-gray-900">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-12">
        <h2 class="text-3xl sm:text-4xl font-bold text-primary dark:text-gray-100 mb-4">
          Why Choose Eco Swift?
        </h2>
        <p class="text-lg text-gray-600 dark:text-gray-400">
          We're committed to sustainability and quality
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div
          v-for="benefit in benefits"
          :key="benefit.id"
          class="text-center"
        >
          <div
            class="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-accent/20 to-accent/10 dark:from-accent/30 dark:to-accent/20 flex items-center justify-center"
          >
            <component
              :is="benefit.icon"
              class="w-10 h-10 text-accent"
            />
          </div>
          <h3 class="text-xl font-semibold text-primary dark:text-gray-100 mb-3">
            {{ benefit.title }}
          </h3>
          <p class="text-gray-600 dark:text-gray-400">
            {{ benefit.description }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import {
  TruckIcon,
  ShieldCheckIcon,
  ArrowPathIcon,
  GlobeAltIcon,
} from "@heroicons/vue/24/solid";

const benefits = [
  {
    id: 1,
    title: "Free Shipping",
    description: "On orders over $50, carbon-neutral delivery",
    icon: TruckIcon,
  },
  {
    id: 2,
    title: "Eco Certified",
    description: "All products meet strict sustainability standards",
    icon: ShieldCheckIcon,
  },
  {
    id: 3,
    title: "Easy Returns",
    description: "30-day return policy, hassle-free process",
    icon: ArrowPathIcon,
  },
  {
    id: 4,
    title: "Carbon Neutral",
    description: "100% carbon-neutral shipping and operations",
    icon: GlobeAltIcon,
  },
];
</script>

