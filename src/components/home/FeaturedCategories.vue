<template>
  <section id="categories" class="py-12 bg-white dark:bg-gray-900">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-8">
        <h2 class="text-3xl sm:text-4xl font-bold text-primary dark:text-gray-100 mb-4">
          Shop by Category
        </h2>
        <p class="text-lg text-gray-600 dark:text-gray-400">
          Discover our sustainable product collections
        </p>
      </div>

      <!-- Categories Grid - Show first 8, then expandable -->
      <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4">
        <router-link
          v-for="category in displayedCategories"
          :key="category.id"
          :to="`/category/${category.slug}`"
          class="group relative overflow-hidden rounded-lg bg-gradient-to-br from-accent/10 to-accent/5 dark:from-accent/20 dark:to-accent/10 border border-accent/20 dark:border-accent/30 p-4 cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-lg block"
        >
          <div class="flex flex-col items-center text-center space-y-2">
            <div
              class="w-12 h-12 rounded-full bg-accent/20 dark:bg-accent/30 flex items-center justify-center group-hover:bg-accent/30 dark:group-hover:bg-accent/40 transition-colors"
            >
              <component
                :is="category.icon"
                class="w-6 h-6 text-accent dark:text-accent"
              />
            </div>
            <div>
              <h3 class="font-semibold text-primary dark:text-gray-100 text-sm sm:text-base line-clamp-2">
                {{ category.name }}
              </h3>
              <p class="text-xs text-gray-600 dark:text-gray-400 mt-1">
                {{ category.count }} products
              </p>
            </div>
          </div>
        </router-link>
      </div>

      <!-- Show More/Less Button -->
      <div v-if="categories.length > initialDisplayCount" class="text-center mt-8">
        <button
          @click="showAll = !showAll"
          class="inline-flex items-center gap-2 px-6 py-3 bg-primary dark:bg-gray-800 text-light dark:text-gray-100 font-medium rounded-lg hover:bg-secondary dark:hover:bg-gray-700 transition-colors"
        >
          <span>{{ showAll ? 'Show Less' : `View All ${categories.length} Categories` }}</span>
          <svg
            :class="['w-5 h-5 transition-transform', showAll ? 'rotate-180' : '']"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import { useQuery } from "@vue/apollo-composable";
import { gql } from "@apollo/client/core";
import {
  CubeIcon,
  SparklesIcon,
  TruckIcon,
  ShieldCheckIcon,
} from "@heroicons/vue/24/outline";

// GraphQL Query for Categories
const CATEGORIES_QUERY = gql`
  query Categories {
    categories {
      id
      name
      slug
      description
      products {
        id
      }
    }
  }
`;

const { result: categoriesResult } = useQuery(CATEGORIES_QUERY, {}, {
  fetchPolicy: "cache-and-network",
});

const showAll = ref(false);
const initialDisplayCount = 8;

// Transform GraphQL categories to component format
const categories = computed(() => {
  if (!categoriesResult.value?.categories) {
    // Return default categories if none are available
    return [
      {
        id: "1",
        name: "Eco Products",
        slug: "eco-products",
        count: 0,
        icon: CubeIcon,
      },
      {
        id: "2",
        name: "Organic",
        slug: "organic",
        count: 0,
        icon: SparklesIcon,
      },
      {
        id: "3",
        name: "Recycled",
        slug: "recycled",
        count: 0,
        icon: TruckIcon,
      },
      {
        id: "4",
        name: "Certified",
        slug: "certified",
        count: 0,
        icon: ShieldCheckIcon,
      },
    ];
  }

  // Map categories from GraphQL
  const icons = [CubeIcon, SparklesIcon, TruckIcon, ShieldCheckIcon];
  return categoriesResult.value.categories.map((cat: any, index: number) => ({
    id: cat.id,
    name: cat.name,
    slug: cat.slug,
    count: cat.products?.length || 0,
    icon: icons[index % icons.length], // Cycle through available icons
  }));
});

// Display only initial count or all categories based on showAll state
const displayedCategories = computed(() => {
  if (showAll.value) {
    return categories.value;
  }
  return categories.value.slice(0, initialDisplayCount);
});
</script>

