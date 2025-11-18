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
      class="fixed inset-0 z-50 overflow-y-auto"
      @click.self="close"
    >
      <!-- Backdrop -->
      <div class="fixed inset-0 bg-black/60 backdrop-blur-sm"></div>

      <!-- Modal -->
      <div class="relative min-h-screen flex items-center justify-center p-4">
        <div
          class="relative bg-white dark:bg-gray-900 rounded-2xl shadow-2xl max-w-md w-full transform transition-all"
          @click.stop
        >
          <!-- Close Button -->
          <button
            @click="close"
            class="absolute top-4 right-4 z-10 w-10 h-10 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center shadow-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            <XMarkIcon class="w-6 h-6 text-gray-600 dark:text-gray-400" />
          </button>

          <div class="p-8">
            <h2 class="text-2xl font-light text-primary dark:text-gray-100 mb-6">
              {{ mode === 'create' ? 'Create Category' : 'Edit Category' }}
            </h2>

            <form @submit.prevent="handleSubmit" class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Category Name *
                </label>
                <input
                  v-model="form.name"
                  type="text"
                  required
                  class="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-primary dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent"
                  @input="autoGenerateSlug"
                />
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Slug *
                </label>
                <input
                  v-model="form.slug"
                  type="text"
                  required
                  class="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-primary dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent"
                  placeholder="category-slug"
                />
                <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  URL-friendly identifier (auto-generated from name)
                </p>
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Description
                </label>
                <textarea
                  v-model="form.description"
                  rows="3"
                  class="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-primary dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent"
                ></textarea>
              </div>

              <!-- Error Message -->
              <div
                v-if="error"
                class="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg"
              >
                <p class="text-sm text-red-600 dark:text-red-400">{{ error }}</p>
              </div>

              <!-- Actions -->
              <div class="flex gap-4 pt-4">
                <button
                  type="button"
                  @click="close"
                  class="flex-1 border border-gray-300 dark:border-gray-700 text-primary dark:text-gray-100 py-3 px-6 rounded-lg font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  :disabled="loading"
                  class="flex-1 bg-primary dark:bg-gray-800 text-light dark:text-gray-100 py-3 px-6 rounded-lg font-medium hover:bg-secondary dark:hover:bg-gray-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span v-if="loading">Saving...</span>
                  <span v-else>{{ mode === 'create' ? 'Create' : 'Update' }}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { ref, watch } from "vue";
import { useMutation } from "@vue/apollo-composable";
import { XMarkIcon } from "@heroicons/vue/24/outline";
import { useModalStore } from "@/stores/modal";
import { useToastStore } from "@/stores/toast";
import { CREATE_CATEGORY_MUTATION, UPDATE_CATEGORY_MUTATION } from "@/graphql/operations/category.mutations";

interface Props {
  isOpen: boolean;
  category: any;
  mode: "create" | "edit";
}

const props = defineProps<Props>();
const emit = defineEmits<{
  close: [];
  saved: [];
}>();

const modalStore = useModalStore();
const toastStore = useToastStore();

const loading = ref(false);
const error = ref("");

const form = ref({
  name: "",
  slug: "",
  description: "",
});


const { mutate: createCategoryMutation } = useMutation(CREATE_CATEGORY_MUTATION);
const { mutate: updateCategoryMutation } = useMutation(UPDATE_CATEGORY_MUTATION);

// Auto-generate slug from name
const autoGenerateSlug = () => {
  if (!props.category || props.mode === 'create') {
    form.value.slug = form.value.name
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }
};

// Load category data when editing
watch(
  () => props.category,
  (category) => {
    if (category && props.mode === "edit") {
      form.value = {
        name: category.name || "",
        slug: category.slug || "",
        description: category.description || "",
      };
    } else {
      form.value = {
        name: "",
        slug: "",
        description: "",
      };
    }
  },
  { immediate: true }
);

const close = () => {
  emit("close");
  modalStore.closeCategoryForm();
};

const handleSubmit = async () => {
  error.value = "";
  loading.value = true;

  try {
    const submitData = {
      name: form.value.name,
      slug: form.value.slug,
      description: form.value.description || undefined,
    };

    if (props.mode === "create") {
      const result = await createCategoryMutation({ input: submitData });
      if (result?.data?.createCategory) {
        toastStore.success("Category created successfully");
        emit("saved");
        close();
      }
    } else {
      const result = await updateCategoryMutation({
        id: props.category.id,
        input: submitData,
      });
      if (result?.data?.updateCategory) {
        toastStore.success("Category updated successfully");
        emit("saved");
        close();
      }
    }
  } catch (err: any) {
    error.value = err.message || "Failed to save category";
    toastStore.error(error.value);
  } finally {
    loading.value = false;
  }
};
</script>

