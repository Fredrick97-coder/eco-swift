<template>
  <div class="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 sticky top-20 z-40">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
      <div class="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
        <!-- Filter Buttons -->
        <div class="flex flex-wrap gap-2">
          <button
            v-for="filter in filters"
            :key="filter.id"
            @click="toggleFilter(filter.id)"
            :class="[
              'px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
              activeFilters.includes(filter.id)
                ? 'bg-accent text-primary'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
            ]"
          >
            {{ filter.label }}
          </button>
        </div>

        <!-- Sort & View Options -->
        <div class="flex items-center gap-4">
          <select
            v-model="sortBy"
            @change="$emit('sort-change', sortBy)"
            class="px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-none focus:outline-none focus:ring-2 focus:ring-accent text-sm"
          >
            <option value="newest">Newest First</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="popular">Most Popular</option>
          </select>

          <button
            @click="showFilters = !showFilters"
            class="px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors text-sm font-medium flex items-center gap-2"
          >
            <FunnelIcon class="w-4 h-4" />
            More Filters
          </button>
        </div>
      </div>

      <!-- Expanded Filters -->
      <div
        v-if="showFilters"
        class="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 grid grid-cols-1 md:grid-cols-3 gap-4"
      >
        <!-- Price Range -->
        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Price Range
          </label>
          <div class="flex gap-2">
            <input
              v-model.number="priceRange.min"
              type="number"
              placeholder="Min"
              class="w-full px-3 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-none focus:outline-none focus:ring-2 focus:ring-accent text-sm"
            />
            <input
              v-model.number="priceRange.max"
              type="number"
              placeholder="Max"
              class="w-full px-3 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-none focus:outline-none focus:ring-2 focus:ring-accent text-sm"
            />
          </div>
        </div>

        <!-- Rating -->
        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Minimum Rating
          </label>
          <select
            v-model="minRating"
            class="w-full px-3 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-none focus:outline-none focus:ring-2 focus:ring-accent text-sm"
          >
            <option value="0">Any Rating</option>
            <option value="4">4+ Stars</option>
            <option value="3">3+ Stars</option>
          </select>
        </div>

        <!-- Clear Filters -->
        <div class="flex items-end">
          <button
            @click="clearFilters"
            class="w-full px-4 py-2 rounded-lg bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors text-sm font-medium"
          >
            Clear All
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { FunnelIcon } from "@heroicons/vue/24/outline";

interface Filter {
  id: string;
  label: string;
}

const props = defineProps<{
  filters?: Filter[];
}>();

const emit = defineEmits<{
  "filter-change": [filters: string[]];
  "sort-change": [sort: string];
  "price-change": [range: { min: number; max: number }];
  "rating-change": [rating: number];
}>();

const defaultFilters: Filter[] = [
  { id: "eco", label: "Eco Certified" },
  { id: "organic", label: "Organic" },
  { id: "recycled", label: "Recycled" },
  { id: "bestseller", label: "Bestseller" },
  { id: "new", label: "New Arrivals" },
  { id: "sale", label: "On Sale" },
];

const filters = props.filters || defaultFilters;
const activeFilters = ref<string[]>([]);
const showFilters = ref(false);
const sortBy = ref("newest");
const priceRange = ref({ min: 0, max: 1000 });
const minRating = ref(0);

const toggleFilter = (filterId: string) => {
  const index = activeFilters.value.indexOf(filterId);
  if (index > -1) {
    activeFilters.value.splice(index, 1);
  } else {
    activeFilters.value.push(filterId);
  }
  emit("filter-change", activeFilters.value);
};

const clearFilters = () => {
  activeFilters.value = [];
  priceRange.value = { min: 0, max: 1000 };
  minRating.value = 0;
  emit("filter-change", []);
  emit("price-change", priceRange.value);
  emit("rating-change", 0);
};
</script>

