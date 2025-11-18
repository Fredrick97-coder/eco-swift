<template>
  <div class="space-y-4">
    <div
      v-for="(product, index) in products"
      :key="index"
      class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-700 rounded-lg"
    >
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center text-accent font-bold">
          {{ index + 1 }}
        </div>
        <div>
          <div class="font-medium text-primary dark:text-gray-100 text-sm">
            {{ product.name }}
          </div>
          <div class="text-xs text-gray-600 dark:text-gray-400">
            {{ product.purchases }} {{ product.purchases === 1 ? 'purchase' : 'purchases' }}
          </div>
        </div>
      </div>
      <div class="text-right">
        <div class="font-bold text-primary dark:text-gray-100">
          ${{ product.total.toFixed(2) }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  products: Array<{
    name: string;
    purchases: number;
    total: number;
  }>;
}>();
</script>

