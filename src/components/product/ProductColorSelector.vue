<template>
  <div>
    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
      Color
    </label>
    <div class="flex flex-wrap gap-3">
      <button
        v-for="color in colors"
        :key="color.value"
        @click="$emit('select-color', color.value)"
        :class="[
          'w-12 h-12 rounded-full border-2 transition-all transform hover:scale-110 active:scale-95 relative',
          selectedColor === color.value
            ? 'border-accent ring-4 ring-accent/20'
            : 'border-gray-300 dark:border-gray-700 hover:border-gray-400 dark:hover:border-gray-600',
        ]"
        :style="{ backgroundColor: color.value }"
        :title="color.name"
      >
        <div
          v-if="selectedColor === color.value"
          class="absolute inset-0 flex items-center justify-center"
        >
          <CheckIcon class="w-6 h-6 text-white drop-shadow-lg" />
        </div>
        <!-- Border for light colors -->
        <div
          v-if="isLightColor(color.value)"
          class="absolute inset-0 rounded-full border border-gray-300"
        ></div>
      </button>
    </div>
    <p v-if="selectedColorName" class="mt-2 text-sm text-gray-600 dark:text-gray-400">
      Selected: {{ selectedColorName }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { CheckIcon } from "@heroicons/vue/24/solid";

interface Color {
  name: string;
  value: string;
}

interface Props {
  colors: Color[];
  selectedColor: string;
}

const props = defineProps<Props>();
defineEmits<{
  "select-color": [color: string];
}>();

const selectedColorName = computed(() => {
  const color = props.colors.find((c) => c.value === props.selectedColor);
  return color?.name || "";
});

const isLightColor = (hex: string): boolean => {
  if (hex === "#FFFFFF" || hex === "#FFF8D4") return true;
  // Convert hex to RGB
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  // Calculate luminance
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.7;
};
</script>

