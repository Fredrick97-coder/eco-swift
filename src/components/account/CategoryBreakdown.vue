<template>
  <div class="space-y-4">
    <div
      v-for="item in data"
      :key="item.category"
      class="space-y-2"
    >
      <div class="flex items-center justify-between">
        <span class="text-sm font-medium text-primary dark:text-gray-100">
          {{ item.category }}
        </span>
        <span class="text-sm text-gray-600 dark:text-gray-400">
          ${{ item.amount.toFixed(2) }} ({{ item.percentage }}%)
        </span>
      </div>
      <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
        <div
          class="h-3 rounded-full transition-all"
          :style="{
            width: `${item.percentage}%`,
            backgroundColor: item.color,
          }"
        ></div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  data: Array<{
    category: string;
    amount: number;
    percentage: number;
    color: string;
  }>;
}>();
</script>

