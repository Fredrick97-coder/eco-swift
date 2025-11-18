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
          <div class="p-6">
            <!-- Icon -->
            <div class="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 dark:bg-red-900/20 mb-4">
              <ExclamationTriangleIcon class="h-6 w-6 text-red-600 dark:text-red-400" />
            </div>

            <!-- Content -->
            <div class="text-center mb-6">
              <h3 class="text-lg font-medium text-primary dark:text-gray-100 mb-2">
                Delete Product
              </h3>
              <p class="text-sm text-gray-600 dark:text-gray-400">
                Are you sure you want to delete
                <span class="font-medium text-primary dark:text-gray-100">
                  "{{ product?.name }}"
                </span>?
                This action cannot be undone.
              </p>
            </div>

            <!-- Error Message -->
            <div
              v-if="error"
              class="mb-4 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg"
            >
              <p class="text-sm text-red-600 dark:text-red-400">{{ error }}</p>
            </div>

            <!-- Actions -->
            <div class="flex gap-3">
              <button
                @click="close"
                class="flex-1 border border-gray-300 dark:border-gray-700 text-primary dark:text-gray-100 py-2 px-4 rounded-lg font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                Cancel
              </button>
              <button
                @click="handleDelete"
                :disabled="loading"
                class="flex-1 bg-red-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span v-if="loading">Deleting...</span>
                <span v-else>Delete</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useMutation } from "@vue/apollo-composable";
import { gql } from "@apollo/client/core";
import { ExclamationTriangleIcon } from "@heroicons/vue/24/outline";
import { useModalStore } from "@/stores/modal";
import { useToastStore } from "@/stores/toast";

interface Props {
  isOpen: boolean;
  product: any;
}

const props = defineProps<Props>();
const emit = defineEmits<{
  close: [];
  deleted: [];
}>();

const modalStore = useModalStore();
const toastStore = useToastStore();

const loading = ref(false);
const error = ref("");

const DELETE_PRODUCT_MUTATION = gql`
  mutation DeleteProduct($id: ID!) {
    deleteProduct(id: $id)
  }
`;

const { mutate: deleteProductMutation } = useMutation(DELETE_PRODUCT_MUTATION);

const close = () => {
  emit("close");
  modalStore.closeDeleteProduct();
};

const handleDelete = async () => {
  if (!props.product) return;

  error.value = "";
  loading.value = true;

  try {
    const result = await deleteProductMutation({ id: props.product.id });
    if (result?.data?.deleteProduct) {
      toastStore.success("Product deleted successfully");
      emit("deleted");
      close();
    }
  } catch (err: any) {
    error.value = err.message || "Failed to delete product";
    toastStore.error(error.value);
  } finally {
    loading.value = false;
  }
};
</script>

