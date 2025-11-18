<template>
  <div>
    <div class="flex items-center justify-between mb-3">
      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300">
        {{ label }}
      </label>
      <button
        v-if="showSizeGuide"
        type="button"
        @click="openSizeGuide"
        class="text-sm text-accent hover:text-accent/80 transition-colors"
      >
        Size Guide
      </button>
    </div>
    <div class="flex flex-wrap gap-3">
      <button
        v-for="size in sizes"
        :key="size"
        @click="$emit('select-size', size)"
        :class="[
          'px-6 py-3 border-2 rounded-lg font-medium transition-all transform hover:scale-105 active:scale-95',
          selectedSize === size
            ? 'border-accent bg-accent/10 text-accent'
            : 'border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-gray-400 dark:hover:border-gray-600',
        ]"
      >
        {{ size }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useModalStore } from "@/stores/modal";

interface Props {
  sizes: string[];
  selectedSize: string;
  label?: string;
  showSizeGuide?: boolean;
}

withDefaults(defineProps<Props>(), {
  label: "Size",
  showSizeGuide: true,
});
defineEmits<{
  "select-size": [size: string];
}>();

const modalStore = useModalStore();

const openSizeGuide = () => {
  modalStore.openSizeGuide();
};
</script>

