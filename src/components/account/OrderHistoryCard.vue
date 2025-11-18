<template>
  <div class="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 hover:border-accent transition-colors">
    <div class="flex items-start justify-between">
      <div class="flex-1">
        <div class="flex items-center gap-4 mb-3">
          <span class="text-lg font-medium text-primary dark:text-gray-100">{{ order.id }}</span>
          <span
            :class="[
              'px-3 py-1 rounded-full text-sm font-medium',
              getStatusClass(order.status),
            ]"
          >
            {{ order.status }}
          </span>
        </div>
        <div class="text-sm text-gray-600 dark:text-gray-400 mb-4">
          {{ formatDate(order.date) }} • {{ order.items }} {{ order.items === 1 ? 'item' : 'items' }}
        </div>
        <div class="space-y-2">
          <div
            v-for="(item, index) in order.itemsList"
            :key="index"
            class="flex items-center justify-between text-sm"
          >
            <span class="text-gray-700 dark:text-gray-300">
              {{ item.quantity }}x {{ item.name }}
            </span>
            <button
              v-if="order.status === 'Delivered' && item.id"
              @click="$emit('rate-product', order.id, item.id)"
              class="ml-4 text-xs text-accent hover:text-accent/80 font-medium"
            >
              Rate
            </button>
          </div>
        </div>
      </div>
      <div class="text-right ml-6">
        <div class="text-2xl font-bold text-primary dark:text-gray-100 mb-4">
          ${{ order.total.toFixed(2) }}
        </div>
        <div class="flex gap-2">
          <button
            @click="$emit('view-details', order.id)"
            class="px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg text-sm font-medium text-primary dark:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            View Details
          </button>
          <button
            v-if="order.status === 'Delivered'"
            @click="$emit('reorder', order.id)"
            class="px-4 py-2 bg-accent text-primary rounded-lg text-sm font-medium hover:bg-accent/80 transition-colors"
          >
            Reorder
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  order: {
    id: string;
    date: string;
    total: number;
    status: string;
    items: number;
    itemsList: Array<{ id?: string; name: string; quantity: number }>;
  };
}

defineProps<Props>();
defineEmits<{
  "view-details": [orderId: string];
  reorder: [orderId: string];
  "rate-product": [orderId: string, productId: string];
}>();

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
};

const getStatusClass = (status: string) => {
  const classes: Record<string, string> = {
    Delivered: "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400",
    Cancelled: "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400",
    Refunded: "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400",
  };
  return classes[status] || "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-400";
};
</script>

