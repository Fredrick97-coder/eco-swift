<template>
  <Transition
    enter-active-class="transition-opacity duration-300"
    enter-from-class="opacity-0"
    enter-to-class="opacity-100"
    leave-active-class="transition-opacity duration-300"
    leave-from-class="opacity-100"
    leave-to-class="opacity-0"
  >
    <div
      v-if="isOpen"
      class="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
      @click="close"
    >
      <div
        class="absolute top-0 left-0 right-0 bg-white dark:bg-gray-900 shadow-2xl"
        @click.stop
      >
        <div class="max-w-4xl mx-auto p-6">
          <!-- Search Input -->
          <div class="relative mb-6">
            <MagnifyingGlassIcon
              class="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400"
            />
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Search for products..."
              class="w-full pl-12 pr-4 py-4 text-lg border-2 border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-primary dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
              @input="handleSearch"
              @keydown.esc="close"
              ref="searchInput"
            />
            <button
              @click="close"
              class="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            >
              <XMarkIcon class="w-6 h-6" />
            </button>
          </div>

          <!-- Loading State -->
          <div v-if="searchLoading && searchQuery.trim().length >= 2" class="text-center py-12">
            <div class="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-accent"></div>
            <p class="text-gray-600 dark:text-gray-400 mt-4">Searching...</p>
          </div>

          <!-- Search Results -->
          <div v-else-if="searchQuery.trim().length >= 2 && searchResults.length > 0" class="max-h-96 overflow-y-auto">
            <div class="space-y-2">
              <div
                v-for="result in searchResults"
                :key="result.id"
                @click="handleSelectProduct(result.id)"
                class="flex items-center gap-4 p-4 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg cursor-pointer transition-colors"
              >
                <div class="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-lg overflow-hidden flex-shrink-0">
                  <img
                    v-if="result.image"
                    :src="result.image"
                    :alt="result.name"
                    class="w-full h-full object-cover"
                  />
                  <div v-else class="w-full h-full flex items-center justify-center">
                    <MagnifyingGlassIcon class="w-8 h-8 text-gray-400" />
                  </div>
                </div>
                <div class="flex-1 min-w-0">
                  <h4 class="font-medium text-primary dark:text-gray-100 mb-1">
                    {{ result.name }}
                  </h4>
                  <p class="text-sm text-gray-600 dark:text-gray-400">
                    {{ result.category }}
                  </p>
                </div>
                <div class="text-lg font-bold text-primary dark:text-gray-100">
                  ${{ result.price.toFixed(2) }}
                </div>
              </div>
            </div>
          </div>

          <!-- No Results -->
          <div
            v-else-if="searchQuery.trim().length >= 2 && !searchLoading && searchResults.length === 0"
            class="text-center py-12"
          >
            <MagnifyingGlassIcon class="w-16 h-16 mx-auto text-gray-300 dark:text-gray-700 mb-4" />
            <p class="text-gray-600 dark:text-gray-400">
              No products found for "{{ searchQuery }}"
            </p>
          </div>

          <!-- Search Hint -->
          <div
            v-else-if="searchQuery.trim().length > 0 && searchQuery.trim().length < 2"
            class="text-center py-12"
          >
            <p class="text-gray-600 dark:text-gray-400">
              Type at least 2 characters to search
            </p>
          </div>

          <!-- Recent Searches -->
          <div v-else class="space-y-4">
            <h3 class="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
              Recent Searches
            </h3>
            <div class="flex flex-wrap gap-2">
              <button
                v-for="term in recentSearches"
                :key="term"
                @click="searchQuery = term; handleSearch()"
                class="px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full text-sm hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              >
                {{ term }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { ref, watch, nextTick, computed } from "vue";
import { useRouter } from "vue-router";
import { useQuery } from "@vue/apollo-composable";
import { MagnifyingGlassIcon, XMarkIcon } from "@heroicons/vue/24/outline";
import { SEARCH_PRODUCTS_QUERY } from "@/graphql/operations/search.queries";
import { DEFAULT_RECENT_SEARCHES } from "@/constants/search";

interface Props {
  isOpen: boolean;
}

const props = defineProps<Props>();
const emit = defineEmits<{
  close: [];
}>();

const router = useRouter();
const searchInput = ref<HTMLInputElement | null>(null);
const searchQuery = ref("");
const recentSearches = ref([...DEFAULT_RECENT_SEARCHES]);

const searchEnabled = computed(() => searchQuery.value.trim().length >= 2);

const { result: searchResult, loading: searchLoading } = useQuery(
  SEARCH_PRODUCTS_QUERY,
  () => ({
    search: searchQuery.value.trim(),
    limit: 20,
  }),
  {
    enabled: searchEnabled,
    fetchPolicy: "network-only",
  }
);

const searchResults = computed(() => {
  if (!searchResult.value?.products) return [];
  return searchResult.value.products.map((product: any) => ({
    id: product.id,
    name: product.name,
    category: product.category?.name || "Uncategorized",
    price: product.price,
    image: product.images?.[0] || undefined,
  }));
});

const handleSearch = () => {
  // Search is handled automatically by the query
};

const handleSelectProduct = (productId: string | number) => {
  router.push(`/product/${productId}`);
  close();
};

const close = () => {
  emit("close");
  searchQuery.value = "";
};

watch(
  () => props.isOpen,
  async (isOpen) => {
    if (isOpen) {
      await nextTick();
      searchInput.value?.focus();
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }
);
</script>

