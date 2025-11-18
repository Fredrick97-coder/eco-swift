<template>
  <Transition
    enter-active-class="transition-all duration-300"
    enter-from-class="opacity-0 translate-y-4"
    enter-to-class="opacity-100 translate-y-0"
    leave-active-class="transition-all duration-300"
    leave-from-class="opacity-100 translate-y-0"
    leave-to-class="opacity-0 translate-y-4"
  >
    <div
      v-if="isVisible"
      class="fixed bottom-4 right-4 z-50 bg-white dark:bg-gray-800 rounded-lg shadow-2xl border border-gray-200 dark:border-gray-700 p-4 max-w-sm w-full"
    >
      <div class="flex gap-4">
        <div class="w-20 h-20 bg-gray-100 dark:bg-gray-700 rounded-lg overflow-hidden flex-shrink-0">
          <img
            :src="product?.image || 'https://via.placeholder.com/80'"
            :alt="product?.name"
            class="w-full h-full object-cover"
          />
        </div>
        <div class="flex-1 min-w-0">
          <div class="flex items-start justify-between mb-2">
            <h4 class="font-medium text-primary dark:text-gray-100 text-sm">
              Added to Cart!
            </h4>
            <button
              @click="close"
              class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            >
              <XMarkIcon class="w-4 h-4" />
            </button>
          </div>
          <p class="text-sm text-gray-600 dark:text-gray-400 mb-3 truncate">
            {{ product?.name }}
          </p>
          <div class="flex items-center justify-between">
            <div class="text-sm text-gray-600 dark:text-gray-400">
              {{ quantity }} {{ quantity === 1 ? "item" : "items" }} • ${{
                total.toFixed(2)
              }}
            </div>
            <router-link
              to="/cart"
              class="text-sm font-medium text-accent hover:text-accent/80 transition-colors"
            >
              View Cart
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { ref, watch } from "vue";
import { XMarkIcon } from "@heroicons/vue/24/outline";

interface Props {
  isVisible: boolean;
  product?: {
    name: string;
    image: string;
    price: number;
  };
  quantity?: number;
}

const props = withDefaults(defineProps<Props>(), {
  quantity: 1,
});

const emit = defineEmits<{
  close: [];
}>();

const total = ref(0);

const close = () => {
  emit("close");
};

watch(
  () => props.isVisible,
  (isVisible) => {
    if (isVisible && props.product) {
      total.value = props.product.price * props.quantity;
      // Auto-close after 5 seconds
      setTimeout(() => {
        close();
      }, 5000);
    }
  }
);
</script>

