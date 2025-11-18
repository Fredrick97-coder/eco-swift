<template>
  <div class="space-y-4">
    <div
      v-for="order in orders"
      :key="order.id"
      class="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-accent transition-colors"
    >
      <div class="flex-1">
        <div class="flex items-center gap-4 mb-2">
          <span class="font-medium text-primary dark:text-gray-100">{{ order.id }}</span>
          <span
            :class="[
              'px-2 py-1 rounded-full text-xs font-medium',
              getStatusClass(order.status),
            ]"
          >
            {{ order.status }}
          </span>
        </div>
        <div class="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
          <span>{{ formatDate(order.date) }}</span>
          <span>•</span>
          <span>{{ order.items }} {{ order.items === 1 ? 'item' : 'items' }}</span>
        </div>
      </div>
      <div class="text-right">
        <div class="text-lg font-bold text-primary dark:text-gray-100 mb-1">
          ${{ order.total.toFixed(2) }}
        </div>
        <button
          class="text-sm text-accent hover:text-accent/80 font-medium"
          @click="$emit('view-order', order.id)"
        >
          View Details
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  orders: Array<{
    id: string;
    date: string;
    total: number;
    status: string;
    items: number;
  }>;
}>();

defineEmits<{
  "view-order": [orderId: string];
}>();

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

const getStatusClass = (status: string) => {
  const classes: Record<string, string> = {
    Delivered: "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400",
    "In Transit": "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400",
    Processing: "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400",
    Cancelled: "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400",
  };
  return classes[status] || "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-400";
};
</script>

