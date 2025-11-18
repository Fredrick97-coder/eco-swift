<template>
  <div class="space-y-4">
    <div
      v-for="item in data"
      :key="item.status"
      class="flex items-center gap-4"
    >
      <div class="flex-1">
        <div class="flex items-center justify-between mb-2">
          <span class="text-sm font-medium text-primary dark:text-gray-100">
            {{ item.status }}
          </span>
          <span class="text-sm text-gray-600 dark:text-gray-400">{{ item.count }}</span>
        </div>
        <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
          <div
            class="h-2 rounded-full transition-all"
            :style="{
              width: `${(item.count / totalCount) * 100}%`,
              backgroundColor: item.color,
            }"
          ></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";

interface Props {
  data: Array<{ status: string; count: number; color: string }>;
}

const props = defineProps<Props>();

const totalCount = computed(() => {
  return props.data.reduce((sum, item) => sum + item.count, 0);
});
</script>

