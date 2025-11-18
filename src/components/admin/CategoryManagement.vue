<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex items-center justify-between">
      <div>
        <h2 class="text-2xl font-light text-primary dark:text-gray-100">
          Category Management
        </h2>
        <p class="text-gray-600 dark:text-gray-400 mt-1">
          Create and manage product categories
        </p>
      </div>
      <button
        @click="handleCreateCategory"
        class="flex items-center gap-2 bg-primary dark:bg-gray-800 text-light dark:text-gray-100 px-6 py-3 rounded-lg font-medium hover:bg-secondary dark:hover:bg-gray-700 transition-colors"
      >
        <PlusIcon class="w-5 h-5" />
        Add Category
      </button>
    </div>

    <!-- Categories Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div
        v-for="category in categories"
        :key="category.id"
        class="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 hover:shadow-lg transition-shadow"
      >
        <div class="flex items-start justify-between mb-4">
          <div class="flex-1">
            <h3 class="text-lg font-medium text-primary dark:text-gray-100 mb-1">
              {{ category.name }}
            </h3>
            <p class="text-sm text-gray-500 dark:text-gray-400 mb-2">
              /{{ category.slug }}
            </p>
            <p
              v-if="category.description"
              class="text-sm text-gray-600 dark:text-gray-400 line-clamp-2"
            >
              {{ category.description }}
            </p>
          </div>
        </div>
        <div class="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
          <span class="text-sm text-gray-600 dark:text-gray-400">
            {{ category.products?.length || 0 }} products
          </span>
          <div class="flex gap-2">
            <button
              @click="handleEditCategory(category)"
              class="px-3 py-1 text-sm text-accent hover:text-accent/80 font-medium"
            >
              Edit
            </button>
            <button
              @click="handleDeleteCategory(category)"
              class="px-3 py-1 text-sm text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 font-medium"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Empty State -->
    <div
      v-if="categories.length === 0 && !loading"
      class="text-center py-12 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700"
    >
      <FolderIcon class="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
      <p class="text-gray-600 dark:text-gray-400 mb-4">No categories yet</p>
      <button
        @click="handleCreateCategory"
        class="text-accent hover:text-accent/80 font-medium"
      >
        Create your first category
      </button>
    </div>

    <!-- Loading State -->
    <div v-if="loading" class="text-center py-12">
      <p class="text-gray-600 dark:text-gray-400">Loading categories...</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, watch, onMounted } from "vue";
import { useQuery } from "@vue/apollo-composable";
import { gql } from "@apollo/client/core";
import { PlusIcon, FolderIcon } from "@heroicons/vue/24/outline";
import { useModalStore } from "@/stores/modal";

const modalStore = useModalStore();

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

const { result, loading, refetch } = useQuery(CATEGORIES_QUERY);

const categories = computed(() => {
  return result.value?.categories || [];
});

const handleCreateCategory = () => {
  modalStore.openCategoryForm();
};

const handleEditCategory = (category: any) => {
  modalStore.openCategoryForm(category);
};

const handleDeleteCategory = (category: any) => {
  modalStore.openDeleteCategory(category);
};

// Refetch when category form closes (might have saved)
watch(
  () => modalStore.categoryForm.isOpen,
  (isOpen) => {
    if (!isOpen) {
      setTimeout(() => refetch(), 500);
    }
  }
);

onMounted(() => {
  refetch();
});
</script>

